#!/usr/bin/env node
/**
 * 规范化题库片段
 * ==============
 *
 * 把 ``scripts/quiz-bank-parts/`` 下的片段统一成一种格式：
 *
 *   module.exports = [ 题目数组 ];
 *
 * 课程 id 从**文件名**推导——``001.js`` 对应 ``course-001``，
 * ``003a.js`` 对应 ``course-003``。
 *
 * 这一步只做格式归一，题目内容不动。
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PARTS_DIR = join(__dirname, "quiz-bank-parts");

const files = readdirSync(PARTS_DIR)
  .filter((f) => f.endsWith(".js"))
  .sort();

for (const file of files) {
  const path = join(PARTS_DIR, file);
  const src = readFileSync(path, "utf8");

  // 已经是「导出数组」的片段——跳过。
  if (/module\.exports\s*=\s*\[/.test(src)) {
    continue;
  }

  // 「导出对象」的片段——把对象里的数组取出来。
  const objMatch = src.match(
    /module\.exports\s*=\s*\{[\s\S]*?("course-[0-9]+")\s*:\s*(\[[\s\S]*)\n\};\s*$/,
  );
  if (objMatch) {
    writeFileSync(path, `module.exports = ${objMatch[2]};\n`, "utf8");
    console.log(`· ${file} → 数组`);
    continue;
  }

  // 裸片段——补上导出语句。
  const trimmed = src.trimEnd();
  // 去掉结尾多余的逗号（形如 ``],;``）。
  const cleaned = trimmed.replace(/,\s*\]$/, "]");
  writeFileSync(path, `module.exports = [\n${cleaned}\n];\n`, "utf8");
  console.log(`· ${file} → 数组`);
}
