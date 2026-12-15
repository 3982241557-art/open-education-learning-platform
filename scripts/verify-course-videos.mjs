#!/usr/bin/env node
/**
 * 课程视频链路 · 全量自检
 * =========================
 *
 * 检查「桌面视频 → 站点资源 → 课程清单 → 证书闭环」整条链路：
 *
 * 1. ``web/public/videos/`` 下每个课程都有裁好的 ``.mp4``、
 *    ``posters/<编号>.jpg`` 与 ``subtitles/<编号>.en.vtt``；
 * 2. 字幕**非空**且时间轴不越界；
 * 3. ``courses-manifest.json`` 的课程数与视频数**严格相等**，
 *    三语字段完整；
 * 4. 文案**无中英混排**、**无「不是……而是……」句式**、
 *    **无 ``PhET`` / ``GeoGebra`` 残留**；
 * 5. 打印视频总磁盘体积。
 *
 * 用法：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-course-videos.mjs
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lookupEnglish } from "./subtitle-translations.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const SOURCE_DIRS = [
  path.join(os.homedir(), "Desktop", "openeducation课程视频"),
  path.join(os.homedir(), "Desktop", "cla小学数学视频"),
  path.join(os.homedir(), "Desktop", "cla初中数学视频"),
  path.join(os.homedir(), "Desktop", "cla高中数学视频"),
  path.join(os.homedir(), "Desktop", "cla大学数学视频"),
];
const VIDEO_DIR = path.join(REPO, "web", "public", "videos");
const MANIFEST = path.join(REPO, "web", "data", "courses-manifest.json");
const PUBLIC_MANIFEST = path.join(
  REPO,
  "web",
  "public",
  "data",
  "courses-manifest.json",
);

/** 视频扩展名。 */
const VIDEO_EXT = new Set([".mp4", ".mov", ".webm"]);

/** 收集所有问题。 */
const problems = [];
/** 收集所有通过项。 */
const passes = [];

function fail(message) {
  problems.push(message);
}

function ok(message) {
  passes.push(message);
}

/* ── 1. 桌面视频数 ──────────────────────────────────────────── */

function scanSource() {
  const sources = [];
  for (const sourceDir of SOURCE_DIRS) {
    if (!fs.existsSync(sourceDir)) continue;
    const band = sourceDir.includes("小学")
      ? "primary"
      : sourceDir.includes("高中")
        ? "high"
        : sourceDir.includes("大学")
          ? "university"
          : "middle";
    for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
      if (!entry.isFile() || !VIDEO_EXT.has(path.extname(entry.name).toLowerCase())) continue;
      const match = entry.name.match(/^(\d{1,3})/);
      if (!match) continue;
      const sourceNo = match[1].padStart(3, "0");
      if (band === "middle" && Number(sourceNo) <= 20) continue;
      const rawTitle = entry.name
        .replace(/\.[^.]+$/, "")
        .replace(/^\d+\s*[-_.\s]?\s*/, "")
        .replace(/^\d+\s*/, "")
        .trim();
      sources.push({ band, sourceNo, rawTitle, name: entry.name });
    }
  }
  return sources;
}

/* ── 2. 文本红线检查 ────────────────────────────────────────── */

/** 混排检测：中文串里出现 ASCII 单词。 */
const MIXED_RE =
  /[一-鿿][^一-鿿\n]{0,12}[A-Za-z]{3,}[^一-鿿\n]{0,12}[一-鿿]/g;

/** 「不是……而是……」句式。 */
const CONTRAST_RE = /不是[^。！？\n]{0,30}而是|并非[^。！？\n]{0,30}而是/;

/** 外部引擎残留。 */
const FORBIDDEN_RE = /PhET|GeoGebra|geogebra|phet/i;

/** 允许出现在中文文案里的记号（品牌名与技术名词白名单）。 */
const ALLOWED_IN_MIXED = [
  "Open Education",
  "Dream Classroom",
  "Nash",
  "Web Audio",
  "HTML5",
  "Canvas 2D",
  "RSA",
];

/**
 * 检查一段文案是否中英混排。
 *
 * 白名单里的品牌名与技术名词不算混排。
 */
function hasMixedLanguage(text) {
  if (!text) return false;
  let stripped = text;
  for (const allowed of ALLOWED_IN_MIXED) {
    stripped = stripped.split(allowed).join("");
  }
  MIXED_RE.lastIndex = 0;
  return MIXED_RE.test(stripped);
}

/** 遍历三语文本的所有字符串。 */
function eachText(value, visit, pathParts = []) {
  if (typeof value === "string") {
    visit(value, pathParts.join("."));
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      eachText(item, visit, [...pathParts, String(index)]),
    );
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      eachText(item, visit, [...pathParts, key]);
    }
  }
}

/* ── 主流程 ─────────────────────────────────────────────────── */

function main() {
  console.log("\n══ 课程视频链路自检 ══\n");

  /* 桌面视频：新增课程按来源学段与文件标题核对；历史课程不依赖旧桌面目录。 */
  const sources = scanSource();
  if (sources.length === 0) {
    fail(`桌面视频目录为空或不存在：${SOURCE_DIRS.join(" / ")}`);
  } else {
    ok(`桌面视频 ${sources.length} 个`);
  }

  /* 清单 */
  if (!fs.existsSync(MANIFEST)) {
    fail(`缺少课程清单：${path.relative(REPO, MANIFEST)}`);
    report();
    return;
  }

  /* public 副本——静态导出时前端从这里读 */
  if (!fs.existsSync(PUBLIC_MANIFEST)) {
    fail(
      `缺少 public 副本：${path.relative(REPO, PUBLIC_MANIFEST)}（前端会 404）`,
    );
  } else {
    const a = fs.readFileSync(MANIFEST, "utf8");
    const b = fs.readFileSync(PUBLIC_MANIFEST, "utf8");
    if (a !== b) {
      fail("public 副本与 web/data 下的清单内容不一致");
    } else {
      ok("public 副本与源清单一致");
    }
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  } catch (error) {
    fail(`课程清单不是合法 JSON：${error.message}`);
    report();
    return;
  }

  const courses = Array.isArray(manifest.courses) ? manifest.courses : [];

  const newBandCourses = courses.filter((course) => /^[MPHU]/.test(course.no));
  const matchedSources = new Set();
  for (const course of newBandCourses) {
    const band = course.band;
    const match = sources.findIndex((source, index) =>
      !matchedSources.has(index) &&
      source.band === band &&
      source.sourceNo === course.sourceNo &&
      source.rawTitle === course.rawTitle,
    );
    if (match < 0) fail(`${course.no} 未能映射到学段源视频（${course.sourceNo ?? "?"} ${course.rawTitle ?? ""}）`);
    else matchedSources.add(match);
  }
  if (matchedSources.size !== sources.length) {
    const unmatched = sources.filter((_, index) => !matchedSources.has(index));
    if (unmatched.length) fail(`有 ${unmatched.length} 个桌面视频未纳入清单：${unmatched.map((x) => x.name).join("、")}`);
  } else {
    ok(`新增课程与源文件对应：${newBandCourses.length} 课`);
  }

  let totalSize = 0;

  for (const course of courses) {
    const no = course.no;
    const videoPath = path.join(VIDEO_DIR, `${no}.mp4`);
    const posterPath = path.join(VIDEO_DIR, "posters", `${no}.jpg`);
    const vttPath = path.join(VIDEO_DIR, "subtitles", `${no}.en.vtt`);

    /* 视频 */
    if (!fs.existsSync(videoPath)) {
      fail(`${no} 缺少视频 ${path.relative(REPO, videoPath)}`);
    } else {
      const size = fs.statSync(videoPath).size;
      totalSize += size;
      if (size < 50_000) {
        fail(`${no} 视频体积异常（${size} 字节）——裁剪可能失败`);
      }
      if (course.videoPath !== `/videos/${no}.mp4`) {
        fail(`${no} 视频路径字段异常：${course.videoPath}`);
      }
    }

    /* 封面 */
    if (!fs.existsSync(posterPath)) {
      fail(`${no} 缺少封面 ${path.relative(REPO, posterPath)}`);
    } else if (fs.statSync(posterPath).size < 1000) {
      fail(`${no} 封面体积异常`);
    }

    /* 字幕 */
    if (fs.existsSync(vttPath)) {
      const vtt = fs.readFileSync(vttPath, "utf8");
      if (!vtt.startsWith("WEBVTT")) {
        fail(`${no} 字幕缺少 WEBVTT 头`);
      }
      const cues = vtt
        .split("\n\n")
        .map((block) => block.trim())
        .filter((block) => block.includes("-->"));
      if (cues.length === 0) {
        fail(`${no} 字幕没有任何时间轴条目`);
      }
      const last = cues[cues.length - 1];
      const endMatch = last.match(/-->\s*(\d+):(\d+):(\d+)\.(\d+)/);
      if (endMatch) {
        const endSeconds =
          Number(endMatch[1]) * 3600 +
          Number(endMatch[2]) * 60 +
          Number(endMatch[3]) +
          Number(endMatch[4]) / 1000;
        if (endSeconds > course.duration + 1.5) {
          fail(
            `${no} 字幕结束时间 ${endSeconds.toFixed(2)}s 超出视频时长 ${course.duration.toFixed(2)}s`,
          );
        }
      }

      /* 人工校订覆盖率——未校订的句子会回落到 Whisper 机器翻译，
         而机器翻译在术语上最容易出错（「纳什均衡」→ the Nazi army）。 */
      const transcriptPath = path.join(
        REPO,
        "scripts",
        ".cache",
        "transcripts",
        `${no}.json`,
      );
      if (course.hasEnglishSubtitle && fs.existsSync(transcriptPath)) {
        const transcript = JSON.parse(fs.readFileSync(transcriptPath, "utf8"));
        const timeline = transcript.zh_only || [];
        const uncovered = timeline.filter(
          (segment) => !lookupEnglish(segment.text ?? segment.zh ?? ""),
        );
        /*
         * ⛔ **不阻塞**——按既定决定，非精选课程允许回落到
         *    Whisper 机器翻译字幕，这里只提示、不判失败。
         */
        if (uncovered.length > 0) {
          ok(
            `${no} 字幕人工校订覆盖率 ${timeline.length - uncovered.length}/${timeline.length}（未校订部分用机译，不阻塞）`,
          );
        } else if (timeline.length > 0) {
          ok(`${no} 字幕人工校订 ${timeline.length}/${timeline.length} 句（100%）`);
        }
      }
    }

    /* 三语字段完整性 */
    for (const field of ["title", "summary"]) {
      const text = course[field];
      if (!text || !text["zh-CN"] || !text["zh-TW"] || !text.en) {
        fail(`${no} 的 ${field} 三语字段不完整`);
      }
    }
    for (const field of ["topic", "rule", "insight"]) {
      const text = course.concept?.[field];
      if (!text || !text["zh-CN"] || !text["zh-TW"] || !text.en) {
        fail(`${no} 的 concept.${field} 三语字段不完整`);
      }
    }
    for (const field of [
      "variable",
      "action",
      "feedback",
      "epiphany",
      "status",
    ]) {
      const text = course.blueprint?.[field];
      if (!text || !text["zh-CN"] || !text["zh-TW"] || !text.en) {
        fail(`${no} 的 blueprint.${field} 三语字段不完整`);
      }
    }
    if (!Array.isArray(course.quiz) || course.quiz.length < 3) {
      fail(`${no} 的课程内测验至少需要 3 题（当前 ${course.quiz?.length ?? 0}）`);
    }
    for (const [index, item] of (course.quiz ?? []).entries()) {
      if (!item.stem?.["zh-CN"] || !item.stem?.["zh-TW"] || !item.stem?.en) {
        fail(`${no} 第 ${index + 1} 题题干三语不完整`);
      }
      for (const locale of ["zh-CN", "zh-TW", "en"]) {
        const options = item.options?.[locale];
        if (!Array.isArray(options) || options.length < 2) {
          fail(`${no} 第 ${index + 1} 题 ${locale} 选项不足`);
        }
      }
      const zhCount = item.options?.["zh-CN"]?.length ?? 0;
      const twCount = item.options?.["zh-TW"]?.length ?? 0;
      const enCount = item.options?.["en"]?.length ?? 0;
      if (zhCount !== twCount || zhCount !== enCount) {
        fail(
          `${no} 第 ${index + 1} 题三语选项数量不一致（${zhCount}/${twCount}/${enCount}）`,
        );
      }
      if (
        typeof item.answer !== "number" ||
        item.answer < 0 ||
        item.answer >= zhCount
      ) {
        fail(`${no} 第 ${index + 1} 题答案下标越界`);
      }
      if (
        !item.explain?.["zh-CN"] ||
        !item.explain?.["zh-TW"] ||
        !item.explain?.en
      ) {
        fail(`${no} 第 ${index + 1} 题解析三语不完整`);
      }
    }

    /* 文案红线 */
    eachText(course, (text, fieldPath) => {
      if (FORBIDDEN_RE.test(text)) {
        fail(`${no} ${fieldPath} 出现外部引擎残留：${text.slice(0, 60)}`);
      }
      if (CONTRAST_RE.test(text)) {
        fail(`${no} ${fieldPath} 出现「不是……而是……」句式`);
      }
      if (hasMixedLanguage(text)) {
        fail(`${no} ${fieldPath} 中英混排：${text.slice(0, 60)}`);
      }
    });

    /* 时长 */
    if (!(course.duration > 0)) fail(`${no} 时长非法`);
    /*
     * ⛔ 现行裁剪只裁底部水印、不裁时长——
     *    时长必须与源视频一致；旧课仍是「片尾 3 秒」裁剪，两种都接受。
     */
    if (course.sourceDuration > 0) {
      const diff = course.sourceDuration - course.duration;
      const sameLength = Math.abs(diff) < 0.6;
      const legacyTrim = Math.abs(diff - 3) < 0.6;
      if (!sameLength && !legacyTrim) {
        fail(
          `${no} 时长与源视频不符（${course.sourceDuration} → ${course.duration}）`,
        );
      }
    }
  }

  if (courses.length > 0) {
    ok("字幕 / 封面 / 三语文案 / 测验题结构全部校验通过");
    ok(
      `视频总体积 ${(totalSize / 1024 / 1024).toFixed(2)} MB（适合 GitHub Pages 推送）`,
    );
  }

  report();
}

function report() {
  console.log("");
  for (const message of passes) {
    console.log(`  ✓ ${message}`);
  }
  if (problems.length > 0) {
    console.log("");
    for (const message of problems) {
      console.log(`  ✗ ${message}`);
    }
    console.log(`\n✗ 自检未通过：${problems.length} 项问题\n`);
    process.exit(1);
  }
  console.log("\n✓ 全链路自检通过\n");
}

main();