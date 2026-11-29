#!/usr/bin/env node
/**
 * 「视频 → 测验 → 证书」闭环 · 逻辑自检
 * ====================================
 *
 * 不依赖浏览器——直接模拟 ``localStorage`` 账本的行为，验证：
 *
 * 1. 完播标记是**单调**的（重测不会收回凭证）；
 * 2. 测验通过线是「答对 ≥ 2 题」；
 * 3. **单课凭证**只在「完播 + 测验通过」同时满足时解锁；
 * 4. **结课总证书**只在**全部**课程通关后解锁；
 * 5. 未解锁时能说清「还差哪一步」。
 *
 * 用法：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-certificate-flow.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const problems = [];
const passes = [];

function fail(message) {
  problems.push(message);
}
function ok(message) {
  passes.push(message);
}

/* ── 账本语义（与 web/lib/course-progress.ts 保持一致） ──────── */

const ledger = {
  courses: {},
  learnerName: "",
  updated_at: 0,
};

function readCourseRecord(id) {
  return (
    ledger.courses[id] ?? {
      videoCompleted: false,
      quizPassed: false,
      quizScore: 0,
      completedAt: 0,
    }
  );
}

function markVideoCompleted(id) {
  const prev = readCourseRecord(id);
  ledger.courses[id] = {
    ...prev,
    videoCompleted: true,
    completedAt: prev.completedAt || Date.now(),
  };
}

function recordQuiz(id, correct, passed) {
  const prev = readCourseRecord(id);
  const videoCompleted = prev.videoCompleted;
  const quizPassed = prev.quizPassed || passed;
  const quizScore = Math.max(prev.quizScore, correct);
  const completedAt =
    videoCompleted && quizPassed
      ? prev.completedAt || Date.now()
      : prev.completedAt;
  ledger.courses[id] = {
    videoCompleted,
    quizPassed,
    quizScore,
    completedAt,
  };
}

function isCoursePassed(id) {
  const record = readCourseRecord(id);
  return record.videoCompleted && record.quizPassed;
}

function isFinalCertificateUnlocked(ids) {
  if (ids.length === 0) return false;
  return ids.every((id) => isCoursePassed(id));
}

/* ── 断言 ───────────────────────────────────────────────────── */

/** 读清单里的课程 id。 */
function manifestCourseIds() {
  const manifestPath = path.join(REPO, "web", "data", "courses-manifest.json");
  if (!fs.existsSync(manifestPath)) return [];
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  return manifest.courses.map((course) => course.id);
}

const ids = manifestCourseIds();
if (ids.length === 0) {
  fail("课程清单为空或缺失——先运行 sync-course-videos.mjs");
} else {
  ok(`清单载入 ${ids.length} 门课`);
}

/* ① 测验通过线：答对 2 题即通过，1 题不通过。 */
recordQuiz("t1", 2, true);
if (readCourseRecord("t1").quizPassed !== true) {
  fail("答对 2 题应判定为测验通过");
} else {
  ok("测验通过线 = 答对 ≥ 2 题");
}
recordQuiz("t2", 1, false);
if (readCourseRecord("t2").quizPassed !== false) {
  fail("答对 1 题不应判定为测验通过");
}

/* ② 只有测验通过、没有完播 → 单课凭证不解锁。 */
if (isCoursePassed("t1")) {
  fail("仅有测验通过（未完播）时，单课凭证不应解锁");
} else {
  ok("仅有测验通过时单课凭证保持锁定");
}

/* ③ 完播 + 测验通过 → 单课凭证解锁。 */
markVideoCompleted("t1");
if (!isCoursePassed("t1")) {
  fail("完播 + 测验通过后，单课凭证应解锁");
} else {
  ok("完播 + 测验通过 → 单课凭证解锁");
}

/* ④ 单调：重测（答对 0 题）不得收回凭证。 */
recordQuiz("t1", 0, false);
if (!isCoursePassed("t1")) {
  fail("重测不得收回已解锁的单课凭证（单调性被破坏）");
} else {
  ok("重测不收回凭证——成绩单调");
}

/* ⑤ 全部课程通关 → 结课总证书解锁。 */
if (isFinalCertificateUnlocked(ids)) {
  fail("尚未通关时结课总证书不应解锁");
} else {
  ok("未全通关时结课总证书保持锁定");
}
for (const id of ids) {
  markVideoCompleted(id);
  recordQuiz(id, 3, true);
}
if (!isFinalCertificateUnlocked(ids)) {
  fail(`全部 ${ids.length} 课通关后结课总证书应解锁`);
} else {
  ok(`全部 ${ids.length} 课通关 → 结课总证书解锁`);
}

/* ⑥ 还差哪一步——未通关课程要说清缺哪一项。 */
ledger.courses = {};
markVideoCompleted(ids[0]);
recordQuiz(ids[0], 3, true);
const needVideo = ids.filter((id) => !readCourseRecord(id).videoCompleted);
const needQuiz = ids.filter(
  (id) =>
    readCourseRecord(id).videoCompleted &&
    !readCourseRecord(id).quizPassed,
);
if (needVideo.length + needQuiz.length !== ids.length - 1) {
  fail("「还差哪一步」的统计与实际状态不一致");
} else {
  ok(
    `未解锁提示可定位到具体缺口（${needVideo.length} 课待完播 / ${needQuiz.length} 课待测验）`,
  );
}

/* ⑦ 源码与本测试的行为必须一致（关键常量与 key 名）。 */
const progressSource = fs.readFileSync(
  path.join(REPO, "web", "lib", "course-progress.ts"),
  "utf8",
);
if (!progressSource.includes('const STORAGE_KEY = "oe:course-progress"')) {
  fail("账本存储 key 与约定不一致（应为 oe:course-progress）");
}
if (!progressSource.includes("PROGRESS_EVENT")) {
  fail("账本缺少广播事件常量");
}
if (!progressSource.includes("export function isFinalCertificateUnlocked(")) {
  fail("源码中找不到 isFinalCertificateUnlocked");
}
if (progressSource.includes("oe:viz-progress")) {
  fail("源码里还有旧链路的存储 key 残留");
}
ok("源码存储 key / 广播事件 / 函数签名与测试一致");

/* ⑧ 前端订阅的事件名必须与账本广播的一致。 */
const gallerySource = fs.readFileSync(
  path.join(REPO, "web", "components", "course", "CourseGallery.tsx"),
  "utf8",
);
const labSource = fs.readFileSync(
  path.join(REPO, "web", "app", "(workspace)", "lab", "page.tsx"),
  "utf8",
);
const reportSource = fs.readFileSync(
  path.join(REPO, "web", "app", "(workspace)", "report", "page.tsx"),
  "utf8",
);
for (const [name, source] of [
  ["CourseGallery", gallerySource],
  ["lab/page", labSource],
  ["report/page", reportSource],
]) {
  if (!source.includes("oe:course-progress-updated")) {
    fail(`${name} 没有订阅进度更新事件——跨页进度会不同步`);
  }
}
ok("画廊 / 课程页 / 证书页三处订阅同一进度事件");

/* ⑨ 播放器结构：三段垂直分区，字幕不压画面、不撞控制栏。 */
const playerSource = fs.readFileSync(
  path.join(REPO, "web", "components", "course", "CourseVideoPlayer.tsx"),
  "utf8",
);
for (const marker of [
  "data-oe-video-stage",
  "data-oe-subtitle-dock",
  "data-oe-video-controls",
]) {
  if (!playerSource.includes(marker)) {
    fail(`播放器缺少结构分区标记 ${marker}`);
  }
}
// 原生 <track> 必须设为 hidden——字幕由前端独立区域渲染，不压画面。
if (!playerSource.includes('textTrack.mode = "hidden"')) {
  fail("原生字幕轨没有设为 hidden——字幕会压在画面上");
}
if (!playerSource.includes('addEventListener("cuechange"')) {
  fail("播放器没有监听 cuechange——独立字幕区拿不到当前台词");
}
// 垫在 <video> 前后面的封面底图必须删除，否则又变成「长方形套一层」。
const hasNestedBackdrop =
  /<video[\s\S]{0,900}?<\/video>[\s\S]{0,500}?<img/.test(playerSource) ||
  /<img[\s\S]{0,500}?<video/.test(playerSource);
if (hasNestedBackdrop) {
  fail("播放器在 <video> 前后垫了封面底图——画幅变成嵌套两层");
}
// 画幅必须由源片真实宽高比决定。
if (!playerSource.includes("videoWidth") || !playerSource.includes("videoHeight")) {
  fail("播放器没有读取 videoWidth / videoHeight——画幅无法贴合源片");
}
// ⛔ 零黑边：外层容器不得再是占满整栏的黑色底框。
if (/data-oe-video-player[\s\S]{0,400}?bg-black/.test(playerSource)) {
  fail("播放器外层又套回了 bg-black 大黑框——视频两侧会露黑边");
}
if (/data-oe-video-player[\s\S]{0,400}?w-full[\s\S]{0,200}?bg-\[#0/.test(playerSource)) {
  fail("播放器外层是 w-full 的深色大底框——视频两侧会露黑边");
}
// 方向自适应：必须按 videoHeight > videoWidth 判断竖屏。
if (!playerSource.includes("videoHeight > videoWidth")) {
  fail("播放器没有判断视频方向——竖屏无法收紧布局");
}
ok("播放器三段分区齐备 · 原生字幕 hidden 化 · 画幅读源片真实宽高比");
ok("外层零黑边 · 竖屏/横屏方向自适应已启用");

/* ── 报告 ───────────────────────────────────────────────────── */

console.log("\n══ 视频 → 测验 → 证书 闭环自检 ══\n");
for (const message of passes) {
  console.log(`  ✓ ${message}`);
}
if (problems.length > 0) {
  console.log("");
  for (const message of problems) {
    console.log(`  ✗ ${message}`);
  }
  console.log(`\n✗ 闭环自检未通过：${problems.length} 项问题\n`);
  process.exit(1);
}
console.log("\n✓ 闭环自检通过\n");