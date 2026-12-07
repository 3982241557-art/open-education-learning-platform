#!/usr/bin/env node
/**
 * 简 / 繁 / EN 三语 · 文案来源自检
 * =================================
 *
 * ⛔ **全站铁律**：中文文案一律写**简体原文**，繁体由
 *    ``useTraditional()`` 的 ``tw()`` 在运行时按 ``s2t-chars.json``
 *    转换。
 *
 * ⛔ **所以 ``tw("無邊界創新教育")`` 是 bug**——
 *    简体模式下 ``tw()`` 原样返回，于是简体页面也显示繁体。
 *
 * 繁简判据
 * --------
 *
 * ``s2t-chars.json`` 是**单向的「简体键 → 繁体值」**映射，
 * 且**只收录会变的字**（「跨」「堂」「能」这类共用字不在表里）。
 *
 * 所以判据是：
 *
 * .. code-block:: text
 *
 *   反向表：繁体值 → 简体键     （課 → 课）
 *
 *   一个汉字是「繁体」 ⟺ 它在反向表里，且反向值 ≠ 它自己
 *
 * 「跨」不在反向表 → 共用字 → 简体繁体都一样 → 不算问题。
 * 「學」在反向表里（→ 学）→ 繁体字 → 会被抓出来。
 *
 * 检查两件事
 * ----------
 *
 * 1. **``tw()`` 里必须全是简体原文**——
 *    传繁体进去，简体模式会原样显示繁体；
 * 2. **硬编码繁体必须成对**——
 *    ``tw ? "繁體" : "简体"`` 是**正确**写法；
 *    真正的 bug 是「繁体串旁边没有简体兄弟」。
 *
 * 用法：``node scripts/verify-locale-sources.mjs``
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

let failed = 0;
let passed = 0;

function check(label, ok, detail) {
  if (ok) {
    passed += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failed += 1;
    console.log(`  ✗ ${label}`);
    if (detail) for (const line of detail) console.log(`      ${line}`);
  }
}

/* ── 载入简繁对照表 ──────────────────────────────────────────── */

const tablePath = path.join(REPO, "web", "public", "data", "s2t-chars.json");
if (!fs.existsSync(tablePath)) {
  console.error(`✗ 找不到简繁对照表 ${tablePath}`);
  process.exit(1);
}
const table = JSON.parse(fs.readFileSync(tablePath, "utf8"));

/** 反向表：繁体值 → 简体键。 */
const reverse = {};
for (const [simp, trad] of Object.entries(table)) {
  reverse[trad] = simp;
}

/**
 * ⛔ **繁体字集合**——
 *
 *    一个汉字是繁体 ⟺ 它能反向映射到**不同的**简体字。
 */
const tradChars = new Set(
  Object.keys(reverse).filter((trad) => reverse[trad] !== trad),
);

/** 汉字判定。 */
const isHan = (ch) => /[一-鿿]/.test(ch);

/** 一个串里含几个繁体字。 */
function tradIn(text) {
  return [...text].filter((ch) => tradChars.has(ch));
}

/** 一个串是否含繁体字。 */
function isTraditionalText(text) {
  return tradIn(text).length > 0;
}

console.log(
  `\n简繁对照表：${Object.keys(table).length} 组映射 · ${tradChars.size} 个繁体字`,
);

/* ── 扫描所有源文件 ──────────────────────────────────────────── */

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (
      entry.name === "node_modules" ||
      entry.name === "out" ||
      entry.name === ".next" ||
      entry.name === ".git"
    ) {
      continue;
    }
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(path.join(REPO, "web"));

/*
 * ⛔ **按 locale 分字典的文件要排除**——
 *
 *    ``web/lib/i18n.ts`` 里有 ``zhCN`` / ``zhTW`` / ``enUS`` 三个
 *    **独立字典**，繁体串待在 ``zhTW`` 里是**完全正确**的——
 *    简体模式取 ``zhCN`` 字典，繁体模式取 ``zhTW``。
 *
 *    这套机制和 ``tw()`` 是两条路：
 *
 *    - ``tw()``——**单一简体原文**，运行时转繁体；
 *    - ``i18n.ts``——**按 locale 各存一份**，直接取用。
 *
 *    所以 ``i18n.ts`` 不参与「简体原文」规则。
 */
const LOCALE_DICT_FILES = new Set([
  path.join(REPO, "web", "lib", "i18n.ts"),
]);

/** 每个文件的行数组。 */
const fileLines = files.map((file) => ({
  file,
  lines: fs.readFileSync(file, "utf8").split("\n"),
}));

/* ── ① tw() 里必须全是简体原文 ───────────────────────────────── */

console.log("\n── ① tw() 的原文必须是简体 ──");

const twHits = [];
const twRe = /\btw\(\s*"([^"]*)"\s*\)/g;
for (const { file, lines } of fileLines) {
  lines.forEach((line, i) => {
    twRe.lastIndex = 0;
    let m;
    while ((m = twRe.exec(line)) !== null) {
      const bad = tradIn(m[1]);
      if (bad.length > 0) {
        twHits.push(
          `${path.relative(REPO, file)}:${i + 1}  tw("${m[1]}")  → 繁体字 ${bad.join("")}`,
        );
      }
    }
  });
}

check("tw() 传入的全是简体原文", twHits.length === 0, twHits.slice(0, 10));

/* ── ② 硬编码繁体必须成对（繁体分支旁必须有简体分支）───────── */

console.log("\n── ② 硬编码繁体文案（简体页面会露馅）──");

const hardHits = [];
for (const { file, lines } of fileLines) {
  // ⛔ 按 locale 分字典的文件不参与本规则。
  if (LOCALE_DICT_FILES.has(file)) continue;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();

    // 注释与文档跳过。
    if (
      trimmed.startsWith("*") ||
      trimmed.startsWith("//") ||
      trimmed.startsWith("/*") ||
      trimmed.startsWith("{/*")
    ) {
      continue;
    }
    // tw() / isEn 分支由上面那条规则管。
    if (line.includes("tw(") || line.includes("isEn")) {
      continue;
    }

    // ⛔ ``[^"\\]`` 会跨行——必须显式排除换行，否则会把多段代码吞成一个串。
    const strings = [...line.matchAll(/"([^"\\\n]{2,})"/g)].map((m) => m[1]);
    if (strings.length === 0) continue;

    const tradStrings = strings.filter((s) => isTraditionalText(s));
    if (tradStrings.length === 0) continue;

    /*
     * ⛔ **找「简体兄弟」**——
     *
     *    两种正确写法都要放行：
     *
     *    1. ``tw ? "繁體" : "简体"``——多行三元表达式；
     *    2. ``{ "zh-CN": "简体", "zh-TW": "繁體", en: "..." }``
     *       ——按 locale 分对象。
     *
     *    所以窗口里只要有**纯简体**的同语言串，就放行。
     */
    const win = lines
      .slice(Math.max(0, i - 14), Math.min(lines.length, i + 15))
      .join("\n");
    const hasSimplifiedSibling = [...win.matchAll(/"([^"\\\n]{2,})"/g)].some(
      (m) => /[一-鿿]/.test(m[1]) && !isTraditionalText(m[1]),
    );
    if (hasSimplifiedSibling) continue;

    /*
     * ⛔ **按 locale 分对象也要放行**——
     *
     *    ``{ "zh-TW": "繁體", ... }`` 这种写法，繁体串的**同一层**
     *    必然有 ``"zh-CN"`` 键。窗口里找得到 ``"zh-CN"`` 就说明
     *    这是 locale 分对象结构——合法。
     */
    if (/"zh-CN"|"zh-TW"|"zh-TW"|zhCN|zhTW/.test(win)) continue;

    hardHits.push(
      `${path.relative(REPO, file)}:${i + 1}  "${tradStrings[0]}"  → 繁体字 ${tradIn(tradStrings[0]).join("")}`,
    );
  }
}

check("没有硬编码的繁体文案", hardHits.length === 0, hardHits.slice(0, 12));

/* ── ③ 首页品牌展带专项 ────────────────────────────────────── */

console.log("\n── ③ 首页品牌展带（无边界创新教育）──");

const home = fs.readFileSync(
  path.join(REPO, "web", "app", "(workspace)", "editorial-home.tsx"),
  "utf8",
);
check("展带副标写简体原文", home.includes('tw("无边界创新教育")'));
check("⛔ 展带副标不是繁体原文", !home.includes('tw("無邊界創新教育")'));
check("英文副标存在", home.includes("Borderless Innovation Education"));
check("⛔ 展带无「发起团队」字样", !home.includes("发起团队") && !home.includes("發起團隊"));

/* ── ④ 授勋台文案无任何人名 ────────────────────────────────── */

console.log("\n── ④ 授勋台文案无任何人名 ──");

const report = fs.readFileSync(
  path.join(REPO, "web", "app", "(workspace)", "report", "page.tsx"),
  "utf8",
);
check("报告页无「Sherry」", !report.includes("Sherry"));
check("报告页无「主讲人」", !report.includes("主讲人") && !report.includes("主講人"));

const applyText = fs.readFileSync(
  path.join(REPO, "web", "lib", "certificate-application-text.ts"),
  "utf8",
);
check("申请函抬头已改成通用标题", !applyText.includes("Sherry"));

console.log(`\n═══ 结果：${passed} 通过 / ${failed} 失败 ═══\n`);
if (failed > 0) process.exit(1);
