#!/usr/bin/env node
/**
 * 增量去重扫描器
 * ================
 *
 * 扫描桌面上的学段视频文件夹，与网站**已上架**课程做增量比对，
 * 只挑出**尚未上架**的新增视频。
 *
 * ⛔ **铁律：绝不覆盖已上架课程**
 *
 *    1. 已上架课程（视频资源 + 清单条目都存在）→ **全部跳过**；
 *    2. 只有**既没有视频资源、也没有清单条目**的才算新增；
 *    3. 编号相同但**课题名不同** → 视为**新课题**，分配新编号；
 *    4. 已上架课程的资源文件**一个字节都不碰**。
 *
 * ⛔ **两个学段各有独立编号空间**——
 *
 *    初中 ``021`` 与高中 ``001`` 互不冲突，
 *    所以站内编号要带上学段前缀（如 ``M021`` / ``H001``）。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    node scripts/scan-new-videos.mjs            # 只扫描，打印计划
 *    node scripts/scan-new-videos.mjs --json     # 输出 JSON
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const VIDEO_EXT = new Set([".mp4", ".mov", ".webm"]);

/** 站内视频资源目录。 */
const PUBLIC_DIR = path.join(REPO, "web", "public", "videos");

/** 课程清单。 */
const MANIFEST_PATH = path.join(REPO, "web", "data", "courses-manifest.json");

/**
 * 学段定义。
 *
 * ⛔ **编号空间彼此独立**——
 *    初中从 021 起（001–020 已上架），
 *    高中从 001 起（全新）。
 */
const BANDS = [
  {
    id: "middle",
    label: "10–14岁 初中",
    sourceDir: path.join(os.homedir(), "Desktop", "cla初中数学视频"),
    prefix: "M",
    startAt: 21,
  },
  {
    id: "high",
    label: "14–18岁 高中",
    sourceDir: path.join(os.homedir(), "Desktop", "cla高中数学视频"),
    prefix: "H",
    startAt: 1,
  },
];

/* ── 已上架课程 ─────────────────────────────────────────────── */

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

/** 主题指纹——用于「编号相同但课题不同」的判定。 */
function fingerprint(title) {
  const zh = title?.["zh-CN"] ?? title?.zh ?? "";
  return zh
    .replace(/[：:，,。.、\s（）()《》「」【】—\-_·]/g, "")
    .replace(/^\d+/, "");
}

/**
 * 课题的**核心词**——去掉副标题之后的主干。
 *
 * ⛔ 用于「桌面文件名（只有主标题）」与
 *    「站内标题（主标题 + 副标题）」之间的比对：
 *    桌面叫「正负数」，站内叫「正负数：努力为何常常感觉在退步」，
 *    核心词都是「正负数」。
 */
function coreTitle(title) {
  const zh = title?.["zh-CN"] ?? title?.zh ?? "";
  return zh.split(/[：:]/)[0].trim();
}

/* ── 扫描 ───────────────────────────────────────────────────── */

/** 扫一个学段目录。 */
function scanBand(band, published) {
  if (!fs.existsSync(band.sourceDir)) {
    console.warn(`  ! 目录不存在，跳过：${band.sourceDir}`);
    return { band, candidates: [], skipped: [] };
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
       *    桌面文件里出现过 ``001001集合交并补….mp4`` 这种叠号，
       *    前 3 位才是课程编号，剩余数字是文件名里的冗余前缀。
       */
      const match = name.match(/^(\d{1,3})/);
      if (!match) return null;
      const sourceNo = match[1].padStart(3, "0");
      const rawTitle = name
        .replace(/\.[^.]+$/, "")
        .replace(/^\d+\s*[-_.\s]?\s*/, "")
        // ⛔ 去掉叠号残留的额外数字（``001001集合`` → ``集合``）。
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

  /* ── 去重 ──────────────────────────────────────────────── */

  const candidates = [];
  const skipped = [];

  /**
   * ⛔ **已上架课程索引**——
   *
   *    001–020 是**上一轮**用裸编号（``001``）上架的，
   *    资源文件是 ``web/public/videos/001.mp4``，
   *    **没有**学段前缀 —— 它们**全部属于初中**。
   *
   *    ⛔ 所以查重必须**分学段**——
   *    高中目录里的 ``001`` 绝不能因为初中有 ``001`` 就被跳过。
   *    裸编号一律归属初中，带前缀的按前缀归属。
   */
  const publishedIndex = published.map((course) => {
    const no = course.no ?? "";
    const hasPrefix = /^[A-Za-z]/.test(no);
    return {
      course,
      /** 站内编号（去掉学段前缀的纯数字部分）。 */
      bareNo: no.replace(/^[A-Za-z]/, ""),
      /** 该课归属的学段 id。 */
      band: hasPrefix ? no[0].toLowerCase() === "m" ? "middle" : "high" : "middle",
      /** 课题核心词。 */
      core: coreTitle(course.title),
      /** 完整指纹。 */
      fp: fingerprint(course.title),
    };
  });

  for (const item of parsed) {
    /*
     * ⛔ **资源查重必须分学段**——
     *
     *    裸编号 ``001.mp4`` 是**初中**的资产。
     *    高中目录里的 ``001`` 绝不能因为这个文件存在就被跳过。
     *
     *    所以：
     *    - 初中 → 查 ``M021.mp4`` **与**裸 ``021.mp4``（历史遗留）；
     *    - 高中 → 只查 ``H001.mp4``。
     */
    const candidateNos =
      band.id === "middle"
        ? [item.sourceNo, `${band.prefix}${item.sourceNo}`]
        : [`${band.prefix}${item.sourceNo}`];
    const existingAsset = candidateNos.some((no) =>
      fs.existsSync(path.join(PUBLIC_DIR, `${no}.mp4`)),
    );

    /*
     * ⛔ **课题名比对**——
     *
     *    桌面文件名只有主标题（「正负数」），
     *    站内标题带副标题（「正负数：努力为何常常感觉在退步」）。
     *    所以比**核心词**：
     *
     *    - 核心词完全相同 → 已上架；
     *    - 编号相同 → 已上架（哪怕标题写法有出入）。
     */
    const itemCore = item.rawTitle.split(/[：:]/)[0].trim();
    const itemFp = fingerprint({ "zh-CN": item.rawTitle });
    const alreadyPublished = publishedIndex.find(
      (entry) =>
        // ⛔ **同学段才算重复**——两个学段的编号空间彼此独立。
        entry.band === band.id &&
        (entry.bareNo === item.sourceNo ||
          entry.core === itemCore ||
          entry.fp === itemFp),
    );

    if (existingAsset || alreadyPublished) {
      skipped.push({
        ...item,
        reason: existingAsset ? "资源已存在" : "清单已收录",
        publishedNo: alreadyPublished?.course?.no ?? null,
        publishedTitle: alreadyPublished?.course?.title?.["zh-CN"] ?? null,
      });
      continue;
    }

    candidates.push({ ...item, band: band.id, bandLabel: band.label });
  }

  /* ── 分配站内编号 ──────────────────────────────────────── */

  const usedSiteNos = new Set();

  for (const course of published) {
    const no = course.no ?? "";
    if (no.startsWith(band.prefix)) usedSiteNos.add(no);
  }
  for (const entry of fs.readdirSync(PUBLIC_DIR, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".mp4")) continue;
    const no = entry.name.replace(/\.mp4$/, "");
    if (no.startsWith(band.prefix)) usedSiteNos.add(no);
  }

  let nextNo = band.startAt;
  for (const candidate of candidates) {
    let siteNo = `${band.prefix}${String(nextNo).padStart(3, "0")}`;
    while (usedSiteNos.has(siteNo)) {
      nextNo += 1;
      siteNo = `${band.prefix}${String(nextNo).padStart(3, "0")}`;
    }
    candidate.siteNo = siteNo;
    candidate.siteOrder = nextNo;
    usedSiteNos.add(siteNo);
    nextNo += 1;
  }

  return { band, candidates, skipped };
}

/* ── 主流程 ─────────────────────────────────────────────────── */

function main() {
  const published = readManifestCourses();
  const results = [];

  for (const band of BANDS) {
    results.push(scanBand(band, published));
  }

  if (process.argv.includes("--json")) {
    console.log(
      JSON.stringify(
        results.map((r) => ({
          band: r.band.id,
          label: r.band.label,
          candidates: r.candidates,
          skipped: r.skipped,
        })),
        null,
        2,
      ),
    );
    return;
  }

  console.log(`\n已上架课程：${published.length} 课`);
  for (const { band, candidates, skipped } of results) {
    console.log(`\n═══ ${band.label} ═══`);
    console.log(`源目录：${band.sourceDir}`);
    console.log(`新增候选：${candidates.length} 个`);
    for (const c of candidates) {
      console.log(`  ${c.siteNo}  ← ${c.sourceName}   （源码 ${c.sourceNo}）`);
    }
    console.log(`跳过已上架：${skipped.length} 个`);
    for (const s of skipped) {
      console.log(
        `  ${s.sourceNo}  ${s.sourceName}  ← ${s.reason}${s.publishedNo ? `（站内 ${s.publishedNo}）` : ""}`,
      );
    }
  }
  console.log("");
}

main();
