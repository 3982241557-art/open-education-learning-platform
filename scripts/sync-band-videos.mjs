#!/usr/bin/env node
/**
 * 桌面学段课程视频 · 批量同步流水线（双学段版）
 * ===============================================
 *
 * 一条命令把桌面两个学段视频文件夹里的**新增**视频，
 * 变成站点上的**完整课程**：
 *
 *     桌面 .mp4
 *        │  ① ffmpeg 精确裁掉片尾 3 秒水印 → web/public/videos/<站内编号>.mp4
 *        │  ② ffmpeg 在 25% 处截封面      → web/public/videos/posters/<站内编号>.jpg
 *        │  ③ Whisper 中文听写 + 英译      → scripts/.cache/transcripts/<站内编号>.json
 *        │  ④ 时间戳对齐生成英文字幕       → web/public/videos/subtitles/<站内编号>.en.vtt
 *        ▼
 *     web/data/courses-manifest.json（三语课程数据）
 *
 * ⛔ **铁律**
 *
 * 1. **只处理尚未上架的视频**——已上架课程的资源与数据**一个字节都不碰**；
 * 2. **绝不**修改或删除桌面原文件——只读；
 * 3. 转写内容**必须**来自真实 Whisper 听写，**严禁编造**；
 * 4. 两个学段**编号空间彼此独立**——初中 ``M###`` / 高中 ``H###``；
 * 5. 中间缓存放 ``scripts/.cache/``，已进 ``.gitignore``。
 *
 * ⛔ **站内编号**
 *
 * .. code-block:: text
 *
 *   001–020   历史遗留（裸编号，全部属于初中）
 *   M021…     初中新增
 *   H001…     高中
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    node scripts/sync-band-videos.mjs                # 双学段增量同步
 *    node scripts/sync-band-videos.mjs --band=middle  # 只同步初中
 *    node scripts/sync-band-videos.mjs --band=high    # 只同步高中
 *    node scripts/sync-band-videos.mjs --force        # 强制重做
 *    node scripts/sync-band-videos.mjs --no-transcribe
 *
 * 环境变量
 * --------
 *
 * - ``NEXT_PUBLIC_VIDEO_BASE_URL`` —— 视频 CDN 基址（留空则走 ``basePath``）。
 * - ``OE_WHISPYTHON`` —— Whisper 用的 Python 解释器路径。
 */

import { execFile, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { lookupEnglish, normalizeZh } from "./subtitle-translations.mjs";

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

/**
 * ⛔ **只裁底部、绝不左右裁切**。
 *
 * NotebookLM 的水印贴在下边缘，所以只从底部裁掉 ``CROP_H`` 像素，
 * 宽度 ``iw`` 原样保留。``CROP_H`` 由 :mod:`detect-watermark` 逐片分析
 * 得到（不同画面构图的底边高度不一样），并夹在画幅高度 6% 以内，
 * 防止把字幕框一起裁掉。
 *
 * 旧做法「裁掉片尾 3 秒」已废止：它既没去掉水印，又丢失了结尾的口播。
 */

/** 兜底裁剪高度（像素）——检测失败时使用。 */
const BOTTOM_CROP_H = (() => {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith("--crop=")) {
      const value = Number.parseInt(arg.slice("--crop=".length), 10);
      if (Number.isFinite(value) && value >= 0) return value;
    }
  }
  return 8;
})();

/**
 * 读某个源视频的推荐裁剪高度。
 *
 * 调用 :mod:`detect-watermark` 的多帧分析；结果夹在
 * ``[0, 画幅高度的 6%]`` 之间并按偶数取整，防止把字幕框裁掉。
 */
function detectCropHeight(sourcePath) {
  const script = path.join(HERE, "detect-watermark.mjs");
  try {
    const out = execFileSync(process.execPath, [script, sourcePath], {
      encoding: "utf8",
    });
    const match = out.match(/推荐 CROP_H = (\d+)px/);
    if (!match) return BOTTOM_CROP_H;
    const height = probeHeight(sourcePath);
    const raw = Number(match[1]);
    const cap = Math.floor((height * 0.06) / 2) * 2;
    const bounded = Math.max(0, Math.min(raw, cap));
    return bounded - (bounded % 2);
  } catch {
    return BOTTOM_CROP_H;
  }
}

/** 读视频高度。 */
function probeHeight(file) {
  const out = execFileSync(FFPROBE, [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=height",
    "-of",
    "csv=p=0",
    file,
  ]).toString();
  return Number.parseInt(out.trim(), 10);
}

/**
 * 学段定义。
 *
 * ⛔ **编号空间彼此独立**——初中与高中的 ``001`` 互不冲突，
 *    所以站内编号一律带学段前缀（``M`` / ``H``）。
 */
const BANDS = [
  {
    id: "primary",
    label: "6–10岁 小学",
    prefix: "P",
    age: "6–10",
    sourceDir: path.join(os.homedir(), "Desktop", "cla小学数学视频"),
    startAt: 1,
  },
  {
    id: "middle",
    label: "10–14岁 初中",
    prefix: "M",
    age: "10–14",
    sourceDir: path.join(os.homedir(), "Desktop", "cla初中数学视频"),
    startAt: 21,
  },
  {
    id: "high",
    label: "14–18岁 高中",
    prefix: "H",
    age: "14–18",
    sourceDir: path.join(os.homedir(), "Desktop", "cla高中数学视频"),
    startAt: 1,
  },
  {
    id: "university",
    label: "18岁+ 大学",
    prefix: "U",
    age: "18+",
    sourceDir: path.join(os.homedir(), "Desktop", "cla大学数学视频"),
    startAt: 1,
  },
];

/** 输出根目录。 */
const PUBLIC_DIR = path.join(REPO, "web", "public", "videos");

/**
 * 生成课程清单（``web/data/courses-manifest.json``）。
 *
 * ⛔ 放在 ``web/data/`` **而不是** ``web/public/data/``——因为
 *    ``web/public/data/`` 整个目录被 ``.gitignore`` 排除（那是
 *    ``backend/data/`` 的构建期镜像），课程清单必须进版本库。
 *
 * 前端通过 ``staticUrl("/data/courses-manifest.json")`` 读取时，
 * 走的是 ``public/`` 下的静态目录——所以构建前把它同步一份到
 * ``web/public/data/``（由 ``prebuild`` 里的 ``sync:data`` 负责）。
 */
const MANIFEST_PATH = path.join(REPO, "web", "data", "courses-manifest.json");

/** 转写缓存目录。 */
const CACHE_DIR = path.join(HERE, ".cache", "transcripts");

/** 支持的视频扩展名。 */
const VIDEO_EXT = new Set([".mp4", ".mov", ".webm"]);

const argv = new Set(process.argv.slice(2));
const FORCE = argv.has("--force");
const NO_TRANSCRIBE = argv.has("--no-transcribe");

/**
 * 编号区间过滤——``--min=11 --max=20``。
 *
 * ⛔ **纯增量上架的关键**：只处理区间内的视频，区间外的**一个都不碰**。
 *    已上线的 ``001–010`` 的 mp4 / jpg / vtt 与清单数据因此绝对安全。
 *
 * 不传 ``--min`` / ``--max`` 时处理**全部**视频（保持旧行为）。
 */
function readRangeFlag(name) {
  const prefix = `--${name}=`;
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith(prefix)) {
      const value = Number.parseInt(arg.slice(prefix.length), 10);
      if (Number.isFinite(value)) return value;
    }
  }
  return null;
}

const MIN_ORDER = readRangeFlag("min");
const MAX_ORDER = readRangeFlag("max");

/** 只跑某一个学段（不传则两个都跑）。 */
const BAND_FILTER = (() => {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith("--band=")) return arg.slice("--band=".length);
  }
  return null;
})();

/**
 * ⛔ **分阶段模式**——
 *
 * ``--stage=transcribe``：只做「裁剪 + 封面 + 听写 + 字幕」，
 * **不写清单**——这样可以先拿到真实听写，再据此撰写文案。
 *
 * ``--stage=full``（默认）：全流程并写清单。
 *
 * ⛔ ``--stage=repair``：**补做**已有资源但缺听写 / 字幕的课——
 *    资源文件已存在，不重做裁剪与封面，只补听写与字幕。
 *    场景：上一轮在听写前中断，资源已落盘但字幕还没生成。
 */
const STAGE = (() => {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith("--stage=")) return arg.slice("--stage=".length);
  }
  return "full";
})();

/**
 * ⛔ **补做模式**——
 *
 * 只处理「资源已存在、但听写缓存缺失」的课——
 * 裁剪与封面都跳过，只补听写与字幕。
 */
const REPAIR = process.argv.includes("--repair");

/* ── 工具二进制定位 ─────────────────────────────────────────── */

/**
 * 找一个可执行的二进制。
 *
 * 优先用系统 ``PATH``；找不到就用本仓库约定的 ``~/.local/bin``；
 * 再找不到就报错——**绝不静默跳过**。
 */
function resolveBinary(name) {
  const extra = path.join(os.homedir(), ".local", "bin");
  const envPath = process.env.PATH || "";
  const dirs = envPath.split(path.delimiter).filter(Boolean);
  dirs.unshift(extra);
  for (const dir of dirs) {
    const candidate = path.join(dir, name);
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      return candidate;
    } catch {
      /* 继续找下一个 */
    }
  }
  return null;
}

const FFMPEG = resolveBinary("ffmpeg");
const FFPROBE = resolveBinary("ffprobe");

if (!FFMPEG || !FFPROBE) {
  console.error(
    [
      "✗ 找不到 ffmpeg / ffprobe。",
      "",
      "安装方式（任选其一）：",
      "  brew install ffmpeg",
      "  pip3 install static-ffmpeg",
      "",
      "也可以直接下载静态构建放到 ~/.local/bin/：",
      "  https://evermeet.cx/ffmpeg/ （macOS）",
    ].join("\n"),
  );
  process.exit(1);
}

/* ── 已上架课程索引 ─────────────────────────────────────────── */

/** 读清单里的课程。 */
function readManifestCourses() {
  if (!fs.existsSync(MANIFEST_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    return parsed.courses ?? [];
  } catch {
    return [];
  }
}

/** 课题核心词——去掉副标题之后的主干。 */
function coreTitle(title) {
  const zh = title?.["zh-CN"] ?? title?.zh ?? "";
  return zh.split(/[：:]/)[0].trim();
}

/** 完整指纹——去掉所有标点。 */
function fingerprint(title) {
  const zh = title?.["zh-CN"] ?? title?.zh ?? "";
  return zh
    .replace(/[：:，,。.、\s（）()《》「」【】—\-_·]/g, "")
    .replace(/^\d+/, "");
}

/**
 * 查重索引。
 *
 * ⛔ **裸编号（``001``）一律归属初中**——
 *    那是历史遗留的资产。高中从 ``H001`` 起、大学从 ``U001`` 起，
 *    各学段编号空间彼此独立，绝不混号。
 */
function buildPublishedIndex(published) {
  return published.map((course) => {
    const no = course.no ?? "";
    const hasPrefix = /^[A-Za-z]/.test(no);
    const prefix = hasPrefix ? no[0].toLowerCase() : "";
    return {
      course,
      bareNo: no.replace(/^[A-Za-z]/, ""),
      band: !hasPrefix
        ? "middle"
        : prefix === "p"
          ? "primary"
          : prefix === "h"
            ? "high"
            : prefix === "u"
              ? "university"
              : "middle",
      core: coreTitle(course.title),
      fp: fingerprint(course.title),
    };
  });
}

/* ── 桌面视频扫描 + 增量去重 ────────────────────────────────── */

/**
 * 扫一个学段目录，只挑出**尚未上架**的视频。
 *
 * ⛔ **已上架的绝不重做**——资源文件存在、或清单里已有同一课题，
 *    都直接跳过，绝不覆盖。
 */
function scanBand(band, publishedIndex) {
  if (!fs.existsSync(band.sourceDir)) {
    console.warn(`  ! 目录不存在，跳过：${band.sourceDir}`);
    return { candidates: [], skipped: [] };
  }

  const entries = fs
    .readdirSync(band.sourceDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => VIDEO_EXT.has(path.extname(name).toLowerCase()))
    .filter((name) => !name.startsWith("."));

  const parsed = entries
    .map((name) => {
      /*
       * ⛔ **只取前 3 位数字**——
       *
       *    桌面文件里出现过 ``001001集合….mp4`` 这种叠号，
       *    前 3 位才是课程编号，剩余数字是文件名里的冗余前缀。
       */
      const match = name.match(/^(\d{1,3})/);
      if (!match) return null;
      const sourceNo = match[1].padStart(3, "0");
      const rawTitle = name
        .replace(/\.[^.]+$/, "")
        .replace(/^\d+\s*[-_.\s]?\s*/, "")
        .replace(/^\d+\s*/, "")
        .trim();
      return {
        sourceNo,
        sourceOrder: Number(sourceNo),
        sourceName: name,
        sourcePath: path.join(band.sourceDir, name),
        rawTitle,
      };
    })
    .filter(Boolean)
    .sort(
      (a, b) =>
        a.sourceOrder - b.sourceOrder || a.sourceName.localeCompare(b.sourceName),
    );

  /*
   * ⛔ **顺序：先按桌面序定号，再查资源，最后查清单**——
   *
   *    站内编号是**按桌面顺序**分配的连续号：
   *
   * .. code-block:: text
   *
   *   桌面序1  021凸多边形外角和.mp4   →  M021
   *   桌面序2  021补充外角和秒杀技巧.mp4 →  M022
   *   …
   *
   *    它与桌面文件名里的数字**不是一回事**——
   *    桌面 ``023 将军饮马问题.mp4`` 拿到的是站内 ``M024``。
   *
   *    ⛔ 三步的顺序不能乱：
   *
   *    1. **先滤掉已上架的**（按课题核心词，不依赖编号）；
   *    2. **再给剩下的按桌面序连续定号**；
   *    3. **最后拿定好的号去查资源**——
   *       资源在 → 只补听写与字幕；不在 → 全流程做。
   *
   *    反过来做就会出现「文件叫 M024、清单写 M035」的错位。
   */
  const candidates = [];
  const skipped = [];

  /* ── ① 滤掉已上架（按课题核心词 + 裸编号，不依赖站内号）─── */

  /*
   * ⛔ **补做模式**：已上架的课也参与「素材补做」——
   *    只要它缺有效字幕，就按清单里的站内编号补做。
   *
   *    正常模式下已上架的课一律跳过，绝不重做。
   */
  const repairing = REPAIR || STAGE === "repair";
  const needsRepair = (no) => {
    const vttPath = path.join(PUBLIC_DIR, "subtitles", `${no}.en.vtt`);
    if (!fs.existsSync(vttPath)) return true;
    return !/\d{2}:\d{2}:\d{2}\.\d{3}\s+-->/.test(
      fs.readFileSync(vttPath, "utf8"),
    );
  };

  const fresh = [];
  for (const item of parsed) {
    const itemCore = item.rawTitle.split(/[：:]/)[0].trim();
    const itemFp = fingerprint({ "zh-CN": item.rawTitle });

    /*
     * ⛔ **空标题绝不参与查重**——桌面文件只叫 ``006.mp4`` 时，
     *    rawTitle 会被剥成空串；若拿空串去比对，任何空标题的旧课
     *    都会匹配上，导致新视频被误判为「已上架」。
     * ⛔ **裸编号只归属无前缀的历史资产**——带学段前缀的课
     *    （P001 / M021 / H001 …）各有独立编号空间，不能按裸号互认。
     */
    const alreadyPublished = publishedIndex.find((entry) => {
      /* 同号且同标题（两边都为空也算同）才算同一课。 */
      const sameSource =
        entry.course.sourceNo === item.sourceNo &&
        (entry.course.rawTitle ?? "") === item.rawTitle;
      const sameTitle =
        item.rawTitle.length > 0 &&
        (entry.course.rawTitle === item.rawTitle || entry.core === itemCore);
      return (
        entry.band === band.id &&
        (sameSource ||
          (!/^[A-Za-z]/.test(entry.course.no) && entry.bareNo === item.sourceNo) ||
          sameTitle ||
          (item.rawTitle.length > 0 && entry.fp === itemFp))
      );
    });

    /*
     * ⛔ **显式刷新**：``--force`` 时已上架的课也重新进入流程，
     *    只为把最新文案写进清单；素材已存在，不会重做裁剪与封面。
     */
    if (alreadyPublished && FORCE) {
      fresh.push({
        ...item,
        band: band.id,
        bandLabel: band.label,
        siteNo: alreadyPublished.course.no,
        siteOrder: Number(String(alreadyPublished.course.no).replace(/^[A-Za-z]/, "")),
        reuseNo: true,
        reuseAssets: true,
      });
      continue;
    }

    if (alreadyPublished && repairing && needsRepair(alreadyPublished.course.no)) {
      fresh.push({
        ...item,
        band: band.id,
        bandLabel: band.label,
        siteNo: alreadyPublished.course.no,
        siteOrder: Number(String(alreadyPublished.course.no).replace(/^[A-Za-z]/, "")),
        repairOnly: true,
        reuseNo: true,
      });
      continue;
    }

    if (alreadyPublished) {
      skipped.push({
        ...item,
        reason: "清单已收录",
        publishedNo: alreadyPublished.course.no,
        publishedTitle: alreadyPublished.course.title?.["zh-CN"] ?? null,
      });
      continue;
    }

    fresh.push({ ...item, band: band.id, bandLabel: band.label });
  }

  /* ── ② 按桌面序连续定号 ────────────────────────────────── */

  const used = new Set();
  for (const entry of publishedIndex) {
    if (entry.band === band.id) used.add(entry.bareNo);
  }
  /* 资源文件不参与编号占用判断：它们可能是上一轮中断留下的、
   * 尚未写入清单的素材，必须按当前源文件顺序重新绑定。 */

  /*
   * ⛔ **起始号取「配置下限」与「已用最大号 + 1」的较大者**——
   *
   *    初中已经上架到 M032，再配置 ``startAt: 21`` 就会从 21 开始找空位；
   *    这里显式跳过已占用的编号，保证新号永远排在最末尾，
   *    不会插进历史课程的中间。
   */
  let nextNo = Math.max(
    band.startAt,
    ...[...used].map((no) => Number(no) + 1).filter(Number.isFinite),
  );
  for (const item of fresh) {
    if (item.reuseNo) continue;
    let siteNo;
    do {
      siteNo = `${band.prefix}${String(nextNo).padStart(3, "0")}`;
      nextNo += 1;
    } while (used.has(siteNo.replace(band.prefix, "")));
    item.siteNo = siteNo;
    item.siteOrder = Number(siteNo.slice(band.prefix.length));
    used.add(siteNo.replace(band.prefix, ""));
  }

  /* ── ③ 拿定好的号查资源：齐了就跳过，缺了就补做 ────────── */

  for (const item of fresh) {
    const assetPath = path.join(PUBLIC_DIR, `${item.siteNo}.mp4`);
    const cachePath = path.join(CACHE_DIR, `${item.siteNo}.json`);
    const vttPath = path.join(PUBLIC_DIR, "subtitles", `${item.siteNo}.en.vtt`);

    const assetOk = fs.existsSync(assetPath);
    const cacheOk = fs.existsSync(cachePath);
    const vttOk = fs.existsSync(vttPath);

    if (assetOk && cacheOk && vttOk) {
      /* 课程尚未写入清单时，即使素材已齐，也必须进入 results，
       * 让 full 阶段能够构建课程条目；这里只跳过转码步骤。 */
      item.reuseAssets = true;
      candidates.push(item);
      continue;
    }

    if (assetOk) {
      // ⛔ 资源已落盘 → 只补听写与字幕，**绝不重做裁剪与封面**。
      item.repairOnly = true;
    }

    candidates.push(item);
  }

  return { candidates, skipped };
}

/**
 * 编号是否落在本次处理区间内（区间按**站内编号**的数字部分判）。
 */
function inRange(order) {
  if (MIN_ORDER !== null && order < MIN_ORDER) return false;
  if (MAX_ORDER !== null && order > MAX_ORDER) return false;
  return true;
}

/* ── ffmpeg 步骤 ────────────────────────────────────────────── */

/** 读视频时长（秒）。 */
function probeDuration(file) {
  const out = execFileSync(FFPROBE, [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "csv=p=0",
    file,
  ]).toString();
  return Number.parseFloat(out.trim());
}

/**
 * 裁掉底部 ``cropH`` 像素的水印条。
 *
 * ⛔ ``crop=iw:ih-cropH:0:0`` —— 宽度 ``iw`` 原样保留，
 *    只从底边往上收，绝不左右裁切、绝不等比拉伸。
 *
 * ``-c:v libx264 -crf 23 -preset fast`` —— 画质够看、体积可控；
 * ``-movflags +faststart`` —— 把 moov 原子挪到文件头，网页秒播；
 * ``-c:a aac`` —— 各浏览器通吃的音频编码。
 */
function cropBottomVideo(source, target, cropH) {
  const height = probeHeight(source);
  const outHeight = height - cropH;
  const evenHeight = outHeight - (outHeight % 2);
  const filter = cropH > 0 ? `crop=iw:${evenHeight}:0:0` : "crop=iw:ih:0:0";
  execFileSync(
    FFMPEG,
    [
      "-y",
      "-v",
      "error",
      "-i",
      source,
      "-vf",
      filter,
      "-c:v",
      "libx264",
      "-crf",
      "23",
      "-preset",
      "fast",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      target,
    ],
    { stdio: "inherit" },
  );
}

/** 在指定秒数处截一张高清封面。 */
function capturePoster(source, target, seconds) {
  execFileSync(
    FFMPEG,
    [
      "-y",
      "-v",
      "error",
      "-ss",
      seconds.toFixed(3),
      "-i",
      source,
      "-frames:v",
      "1",
      "-q:v",
      "3",
      target,
    ],
    { stdio: "inherit" },
  );
}

/* ── Whisper 听写 ───────────────────────────────────────────── */

/** 定位 Whisper 用的 Python 解释器。 */
function resolvePython() {
  const candidates = [
    process.env.OE_WHISPER_PYTHON,
    "/tmp/wmenv/bin/python",
    "/tmp/whisperenv/bin/python",
    path.join(os.homedir(), ".local", "whisperenv", "bin", "python"),
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

/**
 * 判断缓存是否可用。
 *
 * 缓存键包含**源文件大小 + mtime + 裁切秒数 + 模型名**——
 * 任何一个变了就重做。
 */
function cacheValid(cachePath, source, trim) {
  if (!fs.existsSync(cachePath)) return false;
  try {
    const stat = fs.statSync(source);
    const cached = JSON.parse(fs.readFileSync(cachePath, "utf8"));
    return (
      cached.sourceSize === stat.size &&
      cached.sourceMtime === Math.floor(stat.mtimeMs) &&
      cached.trimSeconds === trim &&
      Array.isArray(cached.segments) &&
      cached.segments.length > 0
    );
  } catch {
    return false;
  }
}

/**
 * 现有字幕是否与听写缓存对得上。
 *
 * 取字幕里第一条英文，反查它属于哪条中文句子，再看这句中文
 * 是否出现在缓存的听写里。字幕缺省时返回 true（交给下游处理）。
 */
function subtitleMatchesCache(cachePath, vttPath) {
  if (!fs.existsSync(cachePath) || !fs.existsSync(vttPath)) return true;
  const vtt = fs.readFileSync(vttPath, "utf8");
  const firstEn = vtt
    .split("\n")
    .map((line) => line.trim())
    .find((line) => line && !line.includes("-->") && line !== "WEBVTT" && !/^\d+$/.test(line));
  if (!firstEn) return true;
  const cached = JSON.parse(fs.readFileSync(cachePath, "utf8"));
  const timeline = cached.zh_only?.length ? cached.zh_only : cached.segments || [];
  const zhSentences = timeline.map((seg) => seg.text ?? seg.zh ?? "");
  const owned = zhSentences.find((zh) => lookupEnglish(zh) === firstEn);
  /* 字幕第一句在这份听写里找不到出处 → 是别的课的字幕，判为不匹配。 */
  if (!owned) return false;
  const key = normalizeZh(owned);
  return (cached.segments || []).some((seg) => normalizeZh(seg.zh ?? "") === key);
}

/** 缓存里是否有可用的听写句子（不比对源文件指纹）。 */
function cacheHasSegments(cachePath) {
  if (!fs.existsSync(cachePath)) return false;
  try {
    const cached = JSON.parse(fs.readFileSync(cachePath, "utf8"));
    return (
      Array.isArray(cached.segments) &&
      cached.segments.length > 0 &&
      Array.isArray(cached.zh_only)
    );
  } catch {
    return false;
  }
}

/** 跑一次听写（中文转写 + 英文翻译）。 */
async function transcribe(video, trimmedPath, cachePath) {
  const python = resolvePython();
  if (!python) {
    console.warn(
      "  ! 未找到 Whisper Python 环境——跳过听写（本课无字幕）。",
    );
    return null;
  }
  const script = path.join(HERE, "whisper_transcribe.py");
  const rawPath = `${cachePath}.raw`;
  try {
    await execFileAsync(
      python,
      [script, trimmedPath, rawPath],
      { maxBuffer: 64 * 1024 * 1024, cwd: HERE },
    );
  } catch (error) {
    console.warn(`  ! 听写失败：${error.shortMessage || error.message}`);
    return null;
  }
  const raw = JSON.parse(fs.readFileSync(rawPath, "utf8"));
  const stat = fs.statSync(video.sourcePath);
  const payload = {
    sourceSize: stat.size,
    sourceMtime: Math.floor(stat.mtimeMs),
    /* 缓存键记录底部裁剪高度——换裁剪参数即重做听写。 */
    trimSeconds: video.cropH ?? BOTTOM_CROP_H,
    model: raw.model,
    segments: raw.segments,
    zh_only: raw.zh_only,
  };
  fs.writeFileSync(cachePath, JSON.stringify(payload, null, 1));
  fs.rmSync(rawPath, { force: true });
  return payload;
}

/* ── 英文字幕 ───────────────────────────────────────────────── */

/** 时间戳格式（WebVTT 用的 ``HH:MM:SS.mmm``）。 */
function vttTime(seconds) {
  const total = Math.max(0, seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = Math.floor(total % 60);
  const millis = Math.round((total - Math.floor(total)) * 1000);
  return (
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(secs).padStart(2, "0")}.` +
    `${String(millis).padStart(3, "0")}`
  );
}

/**
 * 生成英文字幕。
 *
 * 时间轴取**中文转写**（``task="transcribe"``）的时间戳——这一路才是
 * 句子的真实边界；Whisper 的翻译任务会把同一句话切成不同的片段，
 * 直接拿来当时间轴会让字幕跟口播错位一整句。
 *
 * 文本优先取人工校订表（``subtitle-translations.mjs``）——Whisper 的
 * 机器翻译在术语上会翻车（「纳什均衡」→ *the Nazi army*），
 * 校订表按中文原句匹配，命中率不足时回落到机器翻译。
 */
function writeVtt(transcript, target) {
  const lines = ["WEBVTT", ""];
  // 中文时间轴是权威来源——句子的真实边界在这里。
  const timeline = (transcript.zh_only || []).length
    ? transcript.zh_only
    : transcript.segments || [];
  // 机器翻译按时间戳装进一张 map，命中中文句子时作为回落文本。
  const machine = new Map();
  for (const segment of transcript.segments || []) {
    const key = normalizeZh(segment.zh);
    if (key && !machine.has(key)) machine.set(key, segment.en);
  }

  let overridden = 0;
  let emitted = 0;
  timeline.forEach((segment) => {
    const zhText = segment.text ?? segment.zh ?? "";
    const curated = lookupEnglish(zhText);
    if (curated) overridden += 1;
    const en = (
      curated ||
      machine.get(normalizeZh(zhText)) ||
      ""
    )
      .replace(/\s+/g, " ")
      .trim();
    if (!en) return;
    emitted += 1;
    lines.push(String(emitted));
    lines.push(`${vttTime(segment.start)} --> ${vttTime(segment.end)}`);
    lines.push(en);
    lines.push("");
  });
  fs.writeFileSync(target, lines.join("\n"), "utf8");
  writeVtt.lastOverridden = overridden;
  writeVtt.lastTotal = timeline.length;
  return emitted > 0;
}

/* ── 主流程 ─────────────────────────────────────────────────── */

async function main() {
  const published = readManifestCourses();
  const publishedIndex = buildPublishedIndex(published);

  fs.mkdirSync(path.join(PUBLIC_DIR, "posters"), { recursive: true });
  fs.mkdirSync(path.join(PUBLIC_DIR, "subtitles"), { recursive: true });
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const results = [];

  for (const band of BANDS) {
    if (BAND_FILTER && BAND_FILTER !== band.id) continue;

    const { candidates, skipped } = scanBand(band, publishedIndex);

    console.log(`\n═══ ${band.label} ═══`);
    console.log(`源目录：${band.sourceDir}`);
    console.log(`跳过已上架：${skipped.length} 个（资源与数据一字不动）`);
    console.log(`本次新增：${candidates.length} 个`);

    if (candidates.length === 0) continue;

    for (const video of candidates) {
      if (!inRange(video.siteOrder)) {
        console.log(`── ${video.siteNo} ${video.sourceName}  · 区间外，跳过`);
        continue;
      }

      /*
       * ⛔ **素材与清单条目都已齐备的课，一字不动**——
       *    重新生成会拿当前文案覆盖已上架的数据；
       *    文案更新必须走显式的补做 / 全量模式。
       */
      if (video.reuseAssets && !FORCE && !REPAIR && STAGE !== "repair") {
        console.log(`── ${video.siteNo} ${video.sourceName}  · 素材与清单已齐，保持原样`);
        continue;
      }

      const trimmedPath = path.join(PUBLIC_DIR, `${video.siteNo}.mp4`);
      const posterPath = path.join(PUBLIC_DIR, "posters", `${video.siteNo}.jpg`);
      const vttPath = path.join(PUBLIC_DIR, "subtitles", `${video.siteNo}.en.vtt`);
      const cachePath = path.join(CACHE_DIR, `${video.siteNo}.json`);

      const sourceDuration = probeDuration(video.sourcePath);
      /* ⛔ 只裁底部水印，不裁时长——整段口播完整保留。 */
      const targetDuration = sourceDuration;
      const cropH = detectCropHeight(video.sourcePath);
      video.cropH = cropH;
      const sourceHeight = probeHeight(video.sourcePath);

      console.log(`\n── ${video.siteNo}  ${video.sourceName}`);
      console.log(
        `   时长 ${sourceDuration.toFixed(2)}s · 底部裁剪 ${cropH}px` +
          `（720×${sourceHeight} → 720×${sourceHeight - cropH}）`,
      );

      // ① 底部去水印裁剪。
      /* ⛔ 补做模式绝不重新裁剪——已有视频一字不动。 */
      let needTrim = (FORCE && !video.repairOnly) || !fs.existsSync(trimmedPath);
      if (REPAIR || STAGE === "repair") needTrim = !fs.existsSync(trimmedPath);
      if (!needTrim) {
        const existingHeight = probeHeight(trimmedPath);
        needTrim = existingHeight !== sourceHeight - cropH;
      }
      if (needTrim) {
        cropBottomVideo(video.sourcePath, trimmedPath, cropH);
        console.log("   ✓ 已裁掉底部水印");
      } else {
        console.log("   · 裁剪结果已是最新");
      }

      // ② 封面。
      if ((FORCE && !video.repairOnly) || !fs.existsSync(posterPath)) {
        capturePoster(trimmedPath, posterPath, targetDuration * 0.25);
        console.log("   ✓ 已截取封面");
      } else {
        console.log("   · 封面已是最新");
      }

      // ③ 听写。
      let transcript = null;
      if (!NO_TRANSCRIBE) {
        /*
         * ⛔ **补做模式下缓存只按「有内容」判断**——
         *    源文件的 mtime 会随拷贝 / 同步变化，若严格比对
         *    sourceSize+mtime，真实听写会被判失效而重新转写。
         *    补做模式的语义是「资源已存在，只补缺失的字幕」，
         *    所以这里只要缓存里有句子就直接复用。
         */
        const cachedOk =
          REPAIR || STAGE === "repair"
            ? cacheHasSegments(cachePath)
            : cacheValid(cachePath, video.sourcePath, cropH);
        if (cachedOk) {
          transcript = JSON.parse(fs.readFileSync(cachePath, "utf8"));
          /*
           * ⛔ 缓存按站内编号存，但编号可能对错了课（历史遗留）。
           *    补做模式下核对：字幕里的中文句子必须真出现在视频听写里，
           *    对不上就视为无缓存，绝不把别的课的字幕安到这课上。
           */
          const mismatch =
            (REPAIR || STAGE === "repair") &&
            !subtitleMatchesCache(cachePath, vttPath);
          if (mismatch) {
            console.log("   ! 现有字幕与听写不匹配（编号错位），跳过、不重写");
            transcript = null;
          } else {
            console.log(`   · 听写缓存命中（${transcript.segments.length} 段）`);
          }
        } else {
          console.log("   ⏳ Whisper 听写中（中文转写 + 英文翻译）…");
          transcript = await transcribe(video, trimmedPath, cachePath);
          if (transcript) {
            console.log(`   ✓ 听写完成（${transcript.segments.length} 段）`);
          }
        }
      }

      // ④ 英文字幕。
      let subtitleOk = fs.existsSync(vttPath) &&
        /\d{2}:\d{2}:\d{2}\.\d{3}\s+-->/.test(fs.readFileSync(vttPath, "utf8"));
      /*
       * ⛔ **补做模式下已有的有效字幕一字不动**（需求红线）；
       *    只有字幕缺失或为空时才重新生成。
       */
      if ((REPAIR || STAGE === "repair") && subtitleOk) {
        console.log("   · 英文字幕已存在且有效，保持原样");
        if (transcript) {
          results.push({
            video,
            sourceDuration,
            duration: targetDuration,
            trimmedPath,
            posterPath,
            vttPath,
            subtitleOk,
            transcript,
            size: fs.existsSync(trimmedPath) ? fs.statSync(trimmedPath).size : 0,
          });
        }
        continue;
      }
      if (transcript && (transcript.zh_only || transcript.segments).length > 0) {
        subtitleOk = writeVtt(transcript, vttPath);
        console.log(
          subtitleOk
            ? `   ✓ 已生成英文字幕（人工校订 ${writeVtt.lastOverridden}/${writeVtt.lastTotal} 句）`
            : "   ! 英文字幕为空",
        );
      }

      results.push({
        video,
        sourceDuration,
        duration: targetDuration,
        trimmedPath,
        posterPath,
        vttPath,
        subtitleOk,
        transcript,
        size: fs.existsSync(trimmedPath) ? fs.statSync(trimmedPath).size : 0,
      });
    }
  }

  if (results.length === 0) {
    console.log("\n✓ 没有新增视频——已上架数据一字未动。");
    return;
  }

  /* ⛔ **补做模式：只补素材，不写清单**——清单条目已存在，一字不动。 */
  if (REPAIR || STAGE === "repair") {
    console.log("\n══ 补做完成（清单未写）══");
    for (const result of results) {
      console.log(
        `  ${result.video.siteNo}  ${result.video.bandLabel}  ` +
          `字幕 ${result.subtitleOk ? "✓" : "✗"}  ` +
          `听写 ${result.transcript?.segments?.length ?? 0} 段`,
      );
    }
    return;
  }

  /* ⛔ **分阶段模式：只做素材，不写清单**——清单要等文案就位后再写。 */
  if (STAGE === "transcribe") {
    console.log("\n══ 素材阶段完成（清单未写）══");
    console.log(`本次新增：${results.length} 课`);
    for (const result of results) {
      console.log(
        `  ${result.video.siteNo}  ${result.video.bandLabel}  ` +
          `${result.duration.toFixed(2)}s  ` +
          `字幕 ${result.subtitleOk ? "✓" : "✗"}  ` +
          `听写 ${result.transcript?.segments?.length ?? 0} 段`,
      );
    }
    return;
  }

  /* ── 生成课程清单 ──
   *
   * ⛔ **增量合并**——只把本次新增的课写进清单，
   *    已上架的课**原样保留**，一个字节都不动。
   */
  const freshCourses = results.map((result) =>
    buildCourseEntry(result, loadEditorial(result.video)),
  );

  const manifest = mergeManifest(freshCourses);
  fs.writeFileSync(
    MANIFEST_PATH,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );

  const publicDataDir = path.join(REPO, "web", "public", "data");
  fs.mkdirSync(publicDataDir, { recursive: true });
  fs.writeFileSync(
    path.join(publicDataDir, "courses-manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );

  const totalSize = results.reduce((sum, r) => sum + r.size, 0);
  console.log("\n══ 同步完成 ══");
  console.log(
    `本次新增：${results.length} 课（清单共 ${manifest.courses.length} 课）`,
  );
  console.log(`本次视频体积：${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  for (const result of results) {
    console.log(
      `  ${result.video.siteNo}  ${result.video.bandLabel}  ` +
        `${result.duration.toFixed(2)}s  ` +
        `${(result.size / 1024 / 1024).toFixed(2)}MB  ` +
        `字幕 ${result.subtitleOk ? "✓" : "✗"}`,
    );
  }
}

/**
 * 把本次结果**合并**进已有清单。
 *
 * 规则：
 *
 * 1. 已有的课（区间外的）——**原样保留**，一个字节都不改；
 * 2. 本次处理的课——用新结果覆盖（编号相同即替换）；
 * 3. 全部课程按 ``order`` 升序排列。
 *
 * @param {object[]} freshCourses 本次处理得到的课程条目。
 */
function mergeManifest(freshCourses) {
  /** @type {Map<string, object>} */
  const byNo = new Map();

  // ① 先装入已有清单里的课（保持原样）。
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      const existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
      for (const course of existing.courses ?? []) {
        byNo.set(course.no, course);
      }
    } catch {
      console.warn("  ! 已有清单解析失败——将只写本次结果。");
    }
  }

  // ② 本次结果覆盖同编号的课。
  for (const course of freshCourses) {
    byNo.set(course.no, course);
  }

  const courses = [...byNo.values()].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0) || a.no.localeCompare(b.no),
  );

  return {
    generatedAt: new Date().toISOString(),
    /* ⛔ 只裁底部水印，不裁片尾。 */
    trimTailSeconds: 0,
    bottomCrop: true,
    totalCourses: courses.length,
    courses,
  };
}

/* ── 课程条目构造 ───────────────────────────────────────────── */

/**
 * 构造一节课的清单条目。
 *
 * 文案（三语）由 :mod:`course-editorial` 提供；这里只负责把
 * 真实视频资源与文案拼在一起。
 */
function buildCourseEntry(result, editorial) {
  const { video, duration } = result;
  return {
    id: `course-${video.siteNo}`,
    no: video.siteNo,
    order: video.siteOrder,
    /** 学段归属——目录页据此分栏。 */
    band: video.band,
    /** 学科归属——数学视频归入《万物皆数学》。 */
    subject: "math",
    bandAge:
      video.band === "university"
        ? "18+"
        : video.band === "high"
          ? "14–18"
          : video.band === "primary"
            ? "6–10"
            : "10–14",
    /** 桌面源文件的编号与课题名——供后续增量去重比对。 */
    sourceNo: video.sourceNo,
    rawTitle: video.rawTitle,
    title: editorial.title,
    summary: editorial.summary,
    tags: editorial.tags,
    concept: editorial.concept,
    blueprint: editorial.blueprint,
    quiz: editorial.quiz,
    duration: Number(duration.toFixed(3)),
    sourceDuration: Number(result.sourceDuration.toFixed(3)),
    videoPath: `/videos/${video.siteNo}.mp4`,
    posterPath: `/videos/posters/${video.siteNo}.jpg`,
    enSubtitlePath: `/videos/subtitles/${video.siteNo}.en.vtt`,
    hasEnglishSubtitle: result.subtitleOk,
    /** 听写节选（中文口播原文，去重后取前 6 句）。 */
    transcriptExcerpt: [
      ...new Set(
        (result.transcript?.segments ?? [])
          .map((segment) => segment.zh)
          .filter((text) => text && text.length > 4),
      ),
    ].slice(0, 6),
  };
}

/* ── 编辑文案（由 scripts/course-editorial.mjs 提供） ───────── */

let editorialModule = null;
let universityEditorialModule = null;

function loadEditorial(video) {
  if (
    video.band === "primary" ||
    video.band === "middle" ||
    video.band === "high"
  ) {
    if (!editorialModule) {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      editorialModule = require("./course-editorial-band.mjs");
    }
    const editorial = editorialModule.EDITORIAL_BAND[video.siteNo];
    if (!editorial) throw new Error(`缺少课程文案：${video.siteNo}`);
    return editorial;
  }
  if (video.band === "university") {
    if (!universityEditorialModule) {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      universityEditorialModule = require("./course-editorial-university.mjs");
    }
    const editorial =
      universityEditorialModule.EDITORIAL_UNIVERSITY[video.siteNo];
    if (!editorial) throw new Error(`缺少课程文案：${video.siteNo}`);
    return editorial;
  }
  if (!editorialModule) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    editorialModule = require("./course-content.mjs");
  }
  return editorialModule.getEditorial(video.siteNo);
}

/* ── 入口 ───────────────────────────────────────────────────── */

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
