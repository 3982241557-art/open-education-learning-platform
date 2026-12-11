#!/usr/bin/env node
/**
 * 组装题库
 * ==========
 *
 * 把 ``scripts/quiz-bank-parts/`` 下按课拆分的片段合并成
 * ``web/data/quiz-bank.json``。
 *
 * 每个片段文件导出形如：
 *
 * .. code-block:: js
 *
 *   module.exports = {
 *     "course-001": [ 题目数组 ],
 *   };
 *
 * ⛔ 同一课的多片段用 ``course-XXXa.js`` / ``course-XXXb.js`` 命名，
 *    组装时按文件名字母序拼接。
 *
 * ⛔ 每课至少 10 道题，且每题必须三语齐全。
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PARTS_DIR = join(__dirname, "quiz-bank-parts");
const OUT_FILE = join(ROOT, "web", "data", "quiz-bank.json");

/** 题库版本——结构变化时递增。 */
const VERSION = 1;

/** 读所有片段。 */
const files = readdirSync(PARTS_DIR)
  .filter((f) => f.endsWith(".js"))
  .sort();

/** 合并结果。 */
const merged = new Map();

/** 校验问题收集。 */
const problems = [];

for (const file of files) {
  const mod = readFileSync(join(PARTS_DIR, file), "utf8");
  const moduleObj = { exports: {} };
  // eslint-disable-next-line no-new-func
  new Function("module", "exports", mod)(moduleObj, moduleObj.exports);
  const questions = moduleObj.exports;
  if (!Array.isArray(questions)) {
    problems.push(`${file} 没有导出数组`);
    continue;
  }
  /*
   * 课程 id 从文件名推导——
   *
   *   ``001.js``  → ``course-001``   （历史遗留的裸编号）
   *   ``M021.js`` → ``course-M021`` （双学段新增，带学段前缀）
   *
   * ⛔ 前缀是**学段编号空间**的一部分——
   *    初中 ``M`` 与高中 ``H`` 的编号彼此独立，
   *    所以文件名必须带前缀，不能只留数字。
   */
  const partName = file.replace(/\.js$/, "");
  // 历史题库允许用 003a.js / 003b.js 分片，但它们仍属于 course-003。
  const courseNo = partName.match(/^\d+/)?.[0] ?? partName;
  const courseId = `course-${courseNo}`;
  const list = merged.get(courseId) ?? [];
  list.push(...questions);
  merged.set(courseId, list);
}

/** 校验。 */
for (const [courseId, questions] of merged) {
  if (questions.length < 10) {
    problems.push(`${courseId} 只有 ${questions.length} 题（要求 >= 10）`);
  }
  const ids = new Set();
  questions.forEach((q, index) => {
    if (ids.has(q.id)) {
      problems.push(`${courseId} 第 ${index + 1} 题 id 重复：${q.id}`);
    }
    ids.add(q.id);
    const type = q.type ?? "single";
    if (!["single", "multiple", "fill"].includes(type)) {
      problems.push(`${courseId} / ${q.id} 的 type 非法：${type}`);
    }
    for (const locale of ["zh-CN", "zh-TW", "en"]) {
      if (!q.stem?.[locale]) {
        problems.push(`${courseId} / ${q.id} 缺少 stem.${locale}`);
      }
      if (!q.explain?.[locale]) {
        problems.push(`${courseId} / ${q.id} 缺少 explain.${locale}`);
      }
      if (type !== "fill") {
        const options = q.options?.[locale];
        if (!Array.isArray(options) || options.length !== 4) {
          problems.push(`${courseId} / ${q.id} 的 options.${locale} 不是 4 个选项`);
        }
        const explains = q.optionExplains?.[locale];
        if (q.optionExplains && (!Array.isArray(explains) || explains.length !== 4)) {
          problems.push(`${courseId} / ${q.id} 的 optionExplains.${locale} 不是 4 条`);
        }
      }
    }
    if (type === "fill") {
      if (typeof q.fillAnswer !== "string" || q.fillAnswer.trim() === "") {
        problems.push(`${courseId} / ${q.id} 填空题缺少 fillAnswer`);
      }
    } else if (type === "multiple") {
      if (
        !Array.isArray(q.answer) ||
        q.answer.length < 2 ||
        q.answer.some((a) => !Number.isInteger(a) || a < 0 || a > 3)
      ) {
        problems.push(`${courseId} / ${q.id} 的多选 answer 非法`);
      }
    } else if (typeof q.answer !== "number" || q.answer < 0 || q.answer > 3) {
      problems.push(`${courseId} / ${q.id} 的 answer 越界`);
    }
    // 严禁 AI 排比句式。
    // ⛔ 只拦「对比式」排比——「不是质数」这种事实陈述不在此列。
    const allText = [
      ...Object.values(q.stem ?? {}),
      ...Object.values(q.explain ?? {}),
      ...Object.values(q.options ?? {}).flat(),
    ].join(" ");
    for (const re of [
      /不是[^。！？\n]{0,30}而是/,
      /并非[^。！？\n]{0,30}而是/,
      /而是[^。！？\n]{0,30}不是/,
      /而非/,
    ]) {
      const hit = allText.match(re);
      if (hit) {
        problems.push(`${courseId} / ${q.id} 出现禁用句式「${hit[0]}」`);
        break;
      }
    }
  });
}

/** 与课程清单对齐。 */
const manifest = JSON.parse(
  readFileSync(join(ROOT, "web", "data", "courses-manifest.json"), "utf8"),
);
const manifestIds = manifest.courses.map((c) => c.id);

for (const id of manifestIds) {
  if (!merged.has(id)) problems.push(`课程清单中的 ${id} 没有题目`);
}
for (const id of merged.keys()) {
  if (!manifestIds.includes(id)) problems.push(`题库中的 ${id} 不在课程清单里`);
}

if (problems.length) {
  console.error("✗ 题库校验未通过：");
  for (const p of problems) console.error(`  · ${p}`);
  process.exit(1);
}

/** 输出。 */
const output = {
  version: VERSION,
  generatedAt: new Date().toISOString(),
  courses: Object.fromEntries(
    [...merged.entries()].sort(([a], [b]) => a.localeCompare(b)),
  ),
};

writeFileSync(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`, "utf8");

// 新增学段课程的内嵌测验与完整题库保持同源，历史课程条目保持原样。
for (const course of manifest.courses) {
  if (/^[MPHU]\d+$/.test(course.no)) {
    course.quiz = merged.get(course.id).slice(0, 3);
  }
}
for (const relative of ["web/data/courses-manifest.json", "web/public/data/courses-manifest.json"]) {
  writeFileSync(join(ROOT, relative), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

console.log(`✓ 题库已生成：${OUT_FILE}`);
console.log(`  课程数：${merged.size}`);
console.log(
  `  题目总数：${[...merged.values()].reduce((s, q) => s + q.length, 0)}`,
);
for (const [courseId, questions] of merged) {
  console.log(`  · ${courseId}：${questions.length} 题`);
}
