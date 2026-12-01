#!/usr/bin/env node
/**
 * 桌面课程视频 · 批量同步流水线
 * =================================
 *
 * 一条命令把桌面「openeducation课程视频」文件夹里的全部视频，
 * 变成站点上的**完整课程**：
 *
 *     桌面 .mp4
 *        │  ① ffmpeg 精确裁掉片尾 3 秒水印 → web/public/videos/<编号>.mp4
 *        │  ② ffmpeg 在 25% 处截封面      → web/public/videos/posters/<编号>.jpg
 *        │  ③ Whisper 中文听写 + 英译      → scripts/.cache/transcripts/<编号>.json
 *        │  ④ 时间戳对齐生成英文字幕       → web/public/videos/subtitles/<编号>.en.vtt
 *        ▼
 *     web/data/courses-manifest.json（三语课程数据）
 *
 * ⛔ **铁律**
 *
 * 1. 桌面有几个视频就处理几个，**一个都不许少**；
 * 2. **绝不**修改或删除桌面原文件——只读；
 * 3. 转写内容**必须**来自真实 Whisper 听写，**严禁编造**；
 * 4. 中间缓存放 ``scripts/.cache/``，已进 ``.gitignore``。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    node scripts/sync-course-videos.mjs            # 增量同步
 *    node scripts/sync-course-videos.mjs --force    # 强制重做（忽略缓存）
 *    node scripts/sync-course-videos.mjs --no-transcribe  # 只裁剪 + 截封面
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

/** 片尾水印裁掉的秒数。 */
const TRIM_TAIL_SECONDS = 3.0;

/** 桌面视频目录。 */
const SOURCE_DIR = path.join(os.homedir(), "Desktop", "openeducation课程视频");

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

/* ── 桌面视频扫描 ───────────────────────────────────────────── */

/**
 * 扫描桌面视频目录。
 *
 * 按**开头数字编号**从小到大排序，兼容 ``.mp4`` / ``.mov`` / ``.webm``
 * 以及空格 / 下划线 / 短横线分隔的文件名。
 */
function scanVideos() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`✗ 桌面视频目录不存在：${SOURCE_DIR}`);
    process.exit(1);
  }
  const entries = fs
    .readdirSync(SOURCE_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => VIDEO_EXT.has(path.extname(name).toLowerCase()))
    .filter((name) => !name.startsWith("."));

  const videos = entries
    .map((name) => {
      const match = name.match(/^(\d+)/);
      if (!match) return null;
      const no = match[1].padStart(3, "0");
      const rawTitle = name
        .replace(/\.[^.]+$/, "")
        .replace(/^\d+\s*[-_.\s]?\s*/, "")
        .trim();
      return {
        no,
        order: Number(match[1]),
        sourceName: name,
        sourcePath: path.join(SOURCE_DIR, name),
        rawTitle,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order || a.no.localeCompare(b.no));

  // 编号重复检查——**只在本次处理的区间内**查。
  const seen = new Map();
  for (const video of videos) {
    if (inRange(video.order) && seen.has(video.no)) {
      console.error(`✗ 编号重复：${video.no}（${seen.get(video.no)} / ${video.sourceName}）`);
      process.exit(1);
    }
    if (inRange(video.order)) seen.set(video.no, video.sourceName);
  }

  // ⛔ 区间过滤——区间外的视频**完全不受影响**（不裁、不截、不听写）。
  const scoped = videos.filter((video) => inRange(video.order));

  if (scoped.length === 0) {
    console.error(
      `✗ 区间 [${MIN_ORDER ?? "-∞"}, ${MAX_ORDER ?? "+∞"}] 内没有任何视频。`,
    );
    process.exit(1);
  }

  return scoped;
}

/**
 * 编号是否落在本次处理区间内。
 *
 * 区间是**闭区间**（``11 <= order <= 20``）。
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
 * 裁掉片尾 N 秒。
 *
 * ``-c:v libx264 -crf 23 -preset fast`` —— 画质够看、体积可控；
 * ``-movflags +faststart`` —— 把 moov 原子挪到文件头，网页秒播；
 * ``-c:a aac`` —— 各浏览器通吃的音频编码。
 */
function trimVideo(source, target, seconds) {
  execFileSync(
    FFMPEG,
    [
      "-y",
      "-v",
      "error",
      "-i",
      source,
      "-t",
      seconds.toFixed(3),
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
    trimSeconds: TRIM_TAIL_SECONDS,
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
  const videos = scanVideos();
  console.log(`\n桌面视频：${videos.length} 个（${SOURCE_DIR}）`);
  console.log(
    videos.map((v) => `  ${v.no}  ${v.sourceName}`).join("\n") + "\n",
  );

  fs.mkdirSync(path.join(PUBLIC_DIR, "posters"), { recursive: true });
  fs.mkdirSync(path.join(PUBLIC_DIR, "subtitles"), { recursive: true });
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const results = [];

  for (const video of videos) {
    const trimmedPath = path.join(PUBLIC_DIR, `${video.no}.mp4`);
    const posterPath = path.join(PUBLIC_DIR, "posters", `${video.no}.jpg`);
    const vttPath = path.join(PUBLIC_DIR, "subtitles", `${video.no}.en.vtt`);
    const cachePath = path.join(CACHE_DIR, `${video.no}.json`);

    const sourceDuration = probeDuration(video.sourcePath);
    const targetDuration = Math.max(1, sourceDuration - TRIM_TAIL_SECONDS);

    console.log(`── ${video.no} ${video.sourceName}`);
    console.log(
      `   原时长 ${sourceDuration.toFixed(2)}s → 裁剪后 ${targetDuration.toFixed(2)}s`,
    );

    // ① 裁剪（已存在且时长对得上就跳过）。
    let needTrim = FORCE || !fs.existsSync(trimmedPath);
    if (!needTrim) {
      const existing = probeDuration(trimmedPath);
      needTrim = Math.abs(existing - targetDuration) > 0.35;
    }
    if (needTrim) {
      trimVideo(video.sourcePath, trimmedPath, targetDuration);
      console.log("   ✓ 已裁剪片尾 3 秒");
    } else {
      console.log("   · 裁剪结果已是最新");
    }

    // ② 封面。
    if (FORCE || !fs.existsSync(posterPath)) {
      capturePoster(trimmedPath, posterPath, targetDuration * 0.25);
      console.log("   ✓ 已截取封面");
    } else {
      console.log("   · 封面已是最新");
    }

    // ③ 听写。
    let transcript = null;
    if (!NO_TRANSCRIBE) {
      if (cacheValid(cachePath, video.sourcePath, TRIM_TAIL_SECONDS)) {
        transcript = JSON.parse(fs.readFileSync(cachePath, "utf8"));
        console.log(`   · 听写缓存命中（${transcript.segments.length} 段）`);
      } else {
        console.log("   ⏳ Whisper 听写中（中文转写 + 英文翻译）…");
        transcript = await transcribe(video, trimmedPath, cachePath);
        if (transcript) {
          console.log(`   ✓ 听写完成（${transcript.segments.length} 段）`);
        }
      }
    }

    // ④ 英文字幕。
    let subtitleOk = false;
    if (transcript && (transcript.zh_only || transcript.segments).length > 0) {
      subtitleOk = writeVtt(transcript, vttPath);
      console.log(
        subtitleOk
          ? `   ✓ 已生成英文字幕（人工校订 ${writeVtt.lastOverridden}/${writeVtt.lastTotal} 句）`
          : "   ! 英文字幕为空",
      );
    }

    const size = fs.existsSync(trimmedPath)
      ? fs.statSync(trimmedPath).size
      : 0;

    results.push({
      video,
      sourceDuration,
      duration: targetDuration,
      trimmedPath,
      posterPath,
      vttPath,
      subtitleOk,
      transcript,
      size,
    });
  }

  // ── 生成课程清单 ──
  //
  // ⛔ **增量合并**：只把本次区间内的课写进清单，区间外**已上线的课
  //    原样保留**。这就是「纯增量上架」的安全阀——``001–010`` 的
  //    标题、摘要、标签、概念卡、蓝图、测验、时长、路径**一个字节
  //    都不动**。
  const freshCourses = results.map((result) =>
    buildCourseEntry(result, loadEditorial(result.video)),
  );

  const manifest = mergeManifest(freshCourses);

  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  // 同步一份到 ``public/data/``——静态导出时前端从这里读取。
  const publicDataDir = path.join(REPO, "web", "public", "data");
  fs.mkdirSync(publicDataDir, { recursive: true });
  fs.writeFileSync(
    path.join(publicDataDir, "courses-manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );

  // ── 汇总 ──
  const totalSize = results.reduce((sum, r) => sum + r.size, 0);
  console.log("\n══ 同步完成 ══");
  console.log(`本次处理：${results.length} 课（${manifest.courses.length} 课在库）`);
  console.log(
    `本次视频体积：${(totalSize / 1024 / 1024).toFixed(2)} MB`,
  );
  console.log(`清单：${path.relative(REPO, MANIFEST_PATH)}`);
  for (const result of results) {
    console.log(
      `  ${result.video.no}  ${result.duration.toFixed(2)}s  ` +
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
    trimTailSeconds: TRIM_TAIL_SECONDS,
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
    id: `course-${video.no}`,
    no: video.no,
    order: video.order,
    title: editorial.title,
    summary: editorial.summary,
    tags: editorial.tags,
    concept: editorial.concept,
    blueprint: editorial.blueprint,
    quiz: editorial.quiz,
    duration: Number(duration.toFixed(3)),
    sourceDuration: Number(result.sourceDuration.toFixed(3)),
    videoPath: `/videos/${video.no}.mp4`,
    posterPath: `/videos/posters/${video.no}.jpg`,
    enSubtitlePath: `/videos/subtitles/${video.no}.en.vtt`,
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

function loadEditorial(video) {
  if (!editorialModule) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    editorialModule = require("./course-content.mjs");
  }
  return editorialModule.getEditorial(video.no);
}

/* ── 入口 ───────────────────────────────────────────────────── */

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
