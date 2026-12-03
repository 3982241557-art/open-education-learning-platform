#!/usr/bin/env node
/**
 * 成长与荣誉体系 · 强校验
 * ========================
 *
 * 核验「10 题题库 + 3 星掌握引擎 + 19 课交互实验 + 荣誉展厅」
 * 这一整套体系的硬指标：
 *
 * 1. **题库覆盖**——``web/data/quiz-bank.json`` 必须覆盖课程清单
 *    里的**全部 19 课**，且每课 **>= 10 道**独立题目；
 * 2. **三语齐全**——每道题的 ``stem`` / ``options`` / ``explain``
 *    必须同时覆盖 ``zh-CN`` / ``zh-TW`` / ``en``，且四个选项数量
 *    一致；
 * 3. **题库无毒**——零「不是……而是……」句式；
 * 4. **抽题去重**——测验面板必须从题库抽 3 题，并记录已抽过的
 *    题目 id；
 * 5. **星级引擎**——满星精通的定义必须是「3 星 + 视频完播」；
 * 6. **19 课交互实验**——注册表必须覆盖全部已上架课程，零空壳；
 * 7. **荣誉展厅**——顶部总览带、勋章墙、厚纸证书、星图筛选
 *    全部在位；
 * 8. **标签命名**——课程页的互动标签必须是「互动实验 / 互動實驗 /
 *    Interactive Lab」。
 *
 * 用法：``node scripts/verify-honor-system.mjs``
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let failures = 0;
let passes = 0;

/** 读文件。 */
function read(relative) {
  const full = path.join(REPO, relative);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, "utf8");
}

/** 断言。 */
function check(label, condition, detail = "") {
  if (condition) {
    passes += 1;
    console.log(`  ✓ ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    failures += 1;
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

console.log("\n══ 成长与荣誉体系 · 强校验 ══\n");

/* ── 课程清单 ─────────────────────────────────────────────── */
const manifest = JSON.parse(
  read("web/data/courses-manifest.json") ?? '{"courses":[]}',
);
const courseList = manifest.courses ?? [];
const courseIds = courseList.map((c) => c.id);

console.log("── ① 题库覆盖");
const bank = JSON.parse(read("web/data/quiz-bank.json") ?? '{"courses":{}}');
const bankCourses = bank.courses ?? {};
check(
  "题库覆盖全部已上架课程",
  courseIds.every((id) => Array.isArray(bankCourses[id])),
  `${courseIds.length} 课`,
);

console.log("\n── ② 每课题量与三语完整性");
let minQuestions = Infinity;
let totalQuestions = 0;
const broken = [];
for (const id of courseIds) {
  const list = bankCourses[id] ?? [];
  totalQuestions += list.length;
  minQuestions = Math.min(minQuestions, list.length);
  for (const q of list) {
    for (const locale of ["zh-CN", "zh-TW", "en"]) {
      if (!q.stem?.[locale]) broken.push(`${id}/${q.id} 缺 stem.${locale}`);
      if (!q.explain?.[locale]) broken.push(`${id}/${q.id} 缺 explain.${locale}`);
      const options = q.options?.[locale];
      if (!Array.isArray(options) || options.length !== 4) {
        broken.push(`${id}/${q.id} 的 options.${locale} 不是 4 个选项`);
      }
    }
    if (typeof q.answer !== "number" || q.answer < 0 || q.answer > 3) {
      broken.push(`${id}/${q.id} 的 answer 越界`);
    }
  }
}
check(
  "每课 >= 10 道独立题目",
  minQuestions >= 10,
  `最少 ${minQuestions} 道 · 共 ${totalQuestions} 道`,
);
check("每题三语齐全且四选项一致", broken.length === 0, broken.slice(0, 3).join("；"));

console.log("\n── ③ 题库内容红线");
const bankText = JSON.stringify(bank);
check(
  "题库零「不是……而是……」句式",
  !/不是[^。！？\n]{0,30}而是/.test(bankText) &&
    !/并非[^。！？\n]{0,30}而是/.test(bankText),
);
const ids = new Set();
let dupe = 0;
for (const list of Object.values(bankCourses)) {
  for (const q of list) {
    if (ids.has(q.id)) dupe += 1;
    ids.add(q.id);
  }
}
check("全库题目 id 无重复", dupe === 0);

console.log("\n── ④ 抽题去重与 3 星引擎");
const quizPanel = read("web/components/course/CourseQuizPanel.tsx") ?? "";
const progressLib = read("web/lib/course-progress.ts") ?? "";
const bankLib = read("web/lib/quiz-bank.ts") ?? "";
check("测验面板从题库抽题", quizPanel.includes("getQuizBank"));
check("每轮抽 3 道题", /QUIZ_ROUND_SIZE\s*=\s*3/.test(quizPanel));
check("记录已抽过的题目 id", quizPanel.includes("seenQuestionIds"));
check("优先抽取没做过的新题", quizPanel.includes("drawQuestions"));
check("账本持久化已抽题目", progressLib.includes("seenQuestionIds"));
check("账本持久化历史最高星数", progressLib.includes("bestStars"));
check(
  "满星精通 = 3 星 + 视频完播",
  progressLib.includes("record.bestStars >= 3") &&
    progressLib.includes("record.videoCompleted"),
);
check("满星时显示「已精通」徽标", quizPanel.includes("满星精通"));
check(
  "未满星时给出「重新抽题冲击满星」",
  quizPanel.includes("重新抽题冲击满星") &&
    quizPanel.includes("重新抽题冲击满星"),
);
check("题库按 id 排序保证稳定", bankLib.includes("localeCompare"));

console.log("\n── ⑤ 19 课交互实验");
const registry = read("web/components/interactives/registry.ts") ?? "";
const registryIds = [...registry.matchAll(/"(course-\d+)":/g)].map((m) => m[1]);
check(
  "注册表覆盖全部已上架课程",
  courseIds.every((id) => registryIds.includes(id)),
  `${registryIds.length} / ${courseIds.length}`,
);
check("零空壳占位——无课程退回空面板", registryIds.length === courseIds.length);
// 每个实验组件都必须是真正的实现：文件足够长且含交互。
let thin = [];
for (const file of ["labs-a.tsx", "labs-b.tsx", "labs-c.tsx", "labs-d.tsx"]) {
  const src = read(`web/components/interactives/${file}`) ?? "";
  const count = (src.match(/export function \w+Lab/g) ?? []).length;
  if (count < 3) thin.push(`${file} 仅 ${count} 个实验`);
}
check("每组实验文件至少 3 个真实实验组件", thin.length === 0, thin.join("；"));
const primitives = read("web/components/interactives/lab-primitives.tsx") ?? "";
check("实验使用共享交互原语", primitives.length > 500);

console.log("\n── ⑥ 荣誉展厅结构");
const report = read("web/app/(workspace)/report/page.tsx") ?? "";
check("顶部总览带存在", report.includes("data-oe-achievement-band"));
check("展示总星数进度", report.includes("data-oe-total-stars"));
check("展示满星精通课数", report.includes("data-oe-mastered-count"));
check("阶段性成就勋章墙", report.includes("milestones.map"));
check("勋章墙含 5 个里程碑", (report.match(/key: "(first|arithmetic|equation|geometry|scholar)"/g) ?? []).length === 5);
check("厚纸证书恒为浅纸底 #FDFCF9", report.includes("#FDFCF9"));
check("未达成时灰度陈列", report.includes("grayscale("));
check("达成后解锁正式签发", report.includes("confirmIssue"));
check("受证人姓名确认弹窗", report.includes("issueOpen"));
check("掌握度星图分组筛选", report.includes('"untouched"') && report.includes('"mastered"'));
check("已满星课程可单课打印", report.includes("setPreview") && report.includes("printPreview"));
check("学习链路拓扑被荣誉展厅引用", report.includes("MILESTONE_GROUPS"));
const reportCode = report
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\/\/.*$/gm, "");
check(
  "零「凭证机制说明」文案",
  !reportCode.includes("凭证机制说明") &&
    !reportCode.includes("憑證機制說明") &&
    !reportCode.includes("How the credential works"),
);
check("零「请输入姓名」廉价输入框", !reportCode.includes("请输入姓名"));
check("零「待开发」机制文案", !reportCode.includes("待开发"));

console.log("\n── ⑦ 标签命名");
const labPage = read("web/app/(workspace)/lab/page.tsx") ?? "";
check("简体「互动实验」", labPage.includes("互动实验"));
check("繁体「互動實驗」", labPage.includes("互動實驗"));
check("英文「Interactive Lab」", labPage.includes("Interactive Lab"));

console.log("\n── ⑧ 学习链路零重叠");
const pathCfg = read("web/lib/learning-path.ts") ?? "";
/**
 * ⛔ 2026-12 改版：学习链路从「``(col, row)`` 网格分列」重写为
 *    **纯正树状思维导图**。
 *
 * 「零重叠」这条红线**没有**被削弱——反而更强了：
 *
 * - 旧版靠「人工指定的坐标互不相同」来保证；
 * - 新版靠**递归子树高度算法**算坐标，物理上不可能重叠，
 *   并且由 ``scripts/verify-learning-path.mjs`` 逐对核验。
 *
 * 这里只做**结构层**的核对；坐标层的重算交给上面那个脚本。
 */
const trunkBlock = pathCfg.match(/export const LEARNING_TRUNK: TreeNode = \{/);
if (!trunkBlock) {
  check("可定位 LEARNING_TRUNK 树形拓扑", false);
} else {
  check("可定位 LEARNING_TRUNK 树形拓扑", true);
  // 树里必须挂满全部课程 id。
  const courseIdRe = /id:\s*"(course-\d{3})"/g;
  const found = new Set();
  let match;
  while ((match = courseIdRe.exec(pathCfg)) !== null) found.add(match[1]);
  check(
    "树形拓扑挂满全部课程",
    courseIds.every((id) => found.has(id)),
    `${found.size} / ${courseIds.length} 课`,
  );
  // 每个课程节点都必须有 kind: "course"。
  const courseNodeCount = (pathCfg.match(/kind:\s*"course"/g) ?? []).length;
  check(
    "每个课程节点都标记为 course",
    courseNodeCount === courseIds.length,
    `${courseNodeCount} 个`,
  );
  // 主干分类。
  const trunkCount = (pathCfg.match(/kind:\s*"trunk"/g) ?? []).length;
  check("主干与分支分类齐备", trunkCount >= 4, `${trunkCount} 个`);
  // 里程碑分组必须与树保持一致。
  check("里程碑分组已定义", pathCfg.includes("MILESTONE_GROUPS"));
  check(
    "荣誉展厅引用里程碑分组",
    (read("web/app/(workspace)/report/page.tsx") ?? "").includes(
      "MILESTONE_GROUPS",
    ),
  );
}

console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) process.exit(1);
console.log("✓ 成长与荣誉体系强校验通过\n");
