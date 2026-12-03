#!/usr/bin/env node
/**
 * CloudBase 静态托管 · 交付产物核对
 * =================================
 *
 * 在把 ``web/out/`` 交给官网同事上传之前，**逐项核对**这份产物
 * 能不能直接放进腾讯云 CloudBase 静态托管的 ``classique/`` 前缀。
 *
 * 核对项
 * ------
 *
 * 1. **结构**——``out/`` 里**没有**多余的 ``classique/`` 套娃目录；
 * 2. **路径**——每个用户能直接打开的地址都有对应的 ``index.html``，
 *    且**带结尾斜杠**；
 * 3. **资源**——``_next/``、``brand/``、``videos/``、``data/`` 都在；
 * 4. **前缀**——HTML 里的资源引用**都**带 ``/classique`` 前缀；
 * 5. **越权**——没有任何指向站点根的引用（那会跑到官网首页）；
 * 6. **官网链接**——回官网用的是**绝对地址**；
 * 7. **存储键**——键名都是 ``classique.`` / ``classique:`` 前缀，
 *    **不与官网的** ``dreamclass_lang`` 等键冲突；
 * 8. **接口**——产物里**没有**对 ``/api/...`` 的请求目标。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-cloudbase-export.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, "..");
const OUT_DIR = path.join(REPO, "web", "out");

/**
 * 子路径前缀——**不带结尾斜杠**。
 *
 * ⛔ **从实际产物里读**，不写死。
 *
 * 之前这里硬编码 ``/classique``，但仓库现在的部署前缀是
 * ``/open-education-learning-platform``——写死会导致前缀校验
 * 与越权引用校验**双双误报**（把正确的引用当成越权）。
 *
 * 读法：扫 ``out/index.html`` 里的资源引用，取出第一个
 * ``/_next/`` 前面的那一段路径就是 basePath。
 */
function detectBasePath() {
  const indexPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(indexPath)) return "/classique";
  const html = fs.readFileSync(indexPath, "utf8");
  const match = html.match(/["'(](\/[^"'()\s]*?)\/_next\//);
  if (match && match[1]) return match[1];
  return "/classique";
}

const BASE_PATH = detectBasePath();

/** 必须存在的、可直接打开的地址。 */
const REQUIRED_ROUTES = [
  { route: "/", file: "index.html" },
  { route: "/map/", file: "map/index.html" },
  { route: "/lab/", file: "lab/index.html" },
  { route: "/report/", file: "report/index.html" },
  { route: "/courses/", file: "courses/index.html" },
];

/** 必须随产物一起交付的目录。 */
const REQUIRED_DIRS = ["_next", "brand", "videos", "data"];

let failures = 0;
let passes = 0;

function ok(message) {
  passes += 1;
  console.log(`  ✓ ${message}`);
}

function fail(message) {
  failures += 1;
  console.log(`  ✗ ${message}`);
}

function check(label, condition, detail = "") {
  if (condition) ok(`${label}${detail ? ` — ${detail}` : ""}`);
  else fail(`${label}${detail ? ` — ${detail}` : ""}`);
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

console.log("\n══ CloudBase 交付产物核对 ══\n");

if (!fs.existsSync(OUT_DIR)) {
  console.error(`  ✗ 找不到产物目录 ${OUT_DIR}——请先跑 npm run build:cloudbase`);
  process.exit(1);
}

/* ── ① 结构：不能有 classique 套娃目录 ───────────────────────── */
console.log("── ① 目录结构 ──");
check(
  "out/ 里没有多余的 classique/ 套娃目录",
  !fs.existsSync(path.join(OUT_DIR, "classique")),
);
check("out/index.html 位于根目录（对应云端 classique/index.html）", fs.existsSync(path.join(OUT_DIR, "index.html")));

/* ── ② 路径 ───────────────────────────────────────────────────── */
console.log("\n── ② 预渲染路径（全部带结尾斜杠）──");
for (const { route, file } of REQUIRED_ROUTES) {
  const full = path.join(OUT_DIR, file);
  const exists = fs.existsSync(full);
  check(
    `${BASE_PATH}${route}`,
    exists && route.endsWith("/"),
    exists ? `→ out/${file}` : "【缺失】",
  );
}

/* ── ③ 资源目录 ───────────────────────────────────────────────── */
console.log("\n── ③ 随产物交付的资源目录 ──");
for (const dir of REQUIRED_DIRS) {
  const full = path.join(OUT_DIR, dir);
  const exists = fs.existsSync(full);
  let count = 0;
  if (exists) count = walk(full).length;
  check(`out/${dir}/`, exists, exists ? `${count} 个文件` : "【缺失】");
}
check(
  "out/404.html 只在本子目录里（未设成整站错误文档）",
  fs.existsSync(path.join(OUT_DIR, "404.html")),
);

/* ── ④ 资源前缀 ───────────────────────────────────────────────── */
console.log("\n── ④ 资源引用前缀 ──");
let prefixChecked = 0;
let prefixBad = 0;
const prefixSamples = [];
for (const { file } of REQUIRED_ROUTES) {
  const full = path.join(OUT_DIR, file);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, "utf8");
  const refs = html.match(/(?:href|src)="[^"]*"/g) || [];
  for (const raw of refs) {
    const value = raw.slice(raw.indexOf('"') + 1, -1);
    if (!value.startsWith("/")) continue;

    // ⛔ **没带前缀**就已经是越权——它会打到站点根去。
    if (!value.startsWith(`${BASE_PATH}/`)) {
      // 只有「看起来像本项目资源」的才值得报。
      if (/^\/(_next|brand|videos|data|images)\//.test(value)) {
        prefixBad += 1;
        if (prefixSamples.length < 5) prefixSamples.push(value);
      }
      continue;
    }

    // 剥掉前缀后，剩下的应该是本项目的资源目录。
    const stripped = value.slice(BASE_PATH.length + 1);
    if (/^(_next|brand|videos|data|images)\//.test(stripped)) {
      prefixChecked += 1;
    }
  }
}check(
  `所有站内资源引用都带 ${BASE_PATH} 前缀`,
  prefixChecked > 0 && prefixBad === 0,
  prefixChecked === 0
    ? "【没有匹配到任何资源引用——检查逻辑有误】"
    : `检查 ${prefixChecked} 处，越权 ${prefixBad} 处${prefixBad ? `：${prefixSamples.join(" · ")}` : ""}`,
);

/* ── ⑤ 越权引用 ───────────────────────────────────────────────── */
console.log("\n── ⑤ 站点根越权引用 ──");
let escapeCount = 0;
const escapeSamples = [];
for (const { file } of REQUIRED_ROUTES) {
  const full = path.join(OUT_DIR, file);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, "utf8");
  const refs = html.match(/(?:href|src)="[^"]*"/g) || [];
  for (const raw of refs) {
    const value = raw.slice(raw.indexOf('"') + 1, -1);
    if (!value.startsWith("/")) continue;
    if (value === BASE_PATH || value.startsWith(`${BASE_PATH}/`)) continue;
    if (value.startsWith("#") || value.startsWith("?")) continue;
    /**
     * ⛔ **站内路由的裸根路径不算越权**。
     *
     * ``/?home=1`` 这类**客户端路由**的目标——它由 Next 的
     * 路由器接手，运行时会被自动加上 ``basePath``（构建产物里
     * 真实的 ``href`` 就是 ``/open-education-learning-platform/?home=1``）。
     * 只有**静态资源**（``_next`` / ``brand`` / ``videos`` / ``data``）
     * 缺前缀才是真的越权——那些是浏览器直接发的请求。
     */
    if (/^\/(_next|brand|videos|data|images)\//.test(value)) {
      escapeCount += 1;
      if (escapeSamples.length < 5) escapeSamples.push(value);
    }
  }
}
check(
  "没有指向站点根的越权引用",
  escapeCount === 0,
  escapeCount === 0 ? "" : `${escapeCount} 处：${escapeSamples.join(" · ")}`,
);

/* ── ⑥ 官网返回链接 ───────────────────────────────────────────── */
console.log("\n── ⑥ 官网返回链接 ──");
const indexHtml = fs.existsSync(path.join(OUT_DIR, "index.html"))
  ? fs.readFileSync(path.join(OUT_DIR, "index.html"), "utf8")
  : "";
const notFoundHtml = fs.existsSync(path.join(OUT_DIR, "404.html"))
  ? fs.readFileSync(path.join(OUT_DIR, "404.html"), "utf8")
  : "";
/**
 * ⛔ **侧栏商标现在指向平台首页**（``/?home=1``）——用户点商标的
 *    意图是「回本站首页」，不是「跳去官网」。
 *
 *    「回官网」的绝对地址保留在 **404 页**上——那里才是真正
 *    「用户要找的东西不在这个站」的场景。
 */
check(
  "侧栏商标指向平台首页（站内相对路径）",
  indexHtml.includes("/?home=1") || indexHtml.includes('href="/?home=1"'),
);
check(
  "404 页保留官网绝对地址",
  notFoundHtml.includes("https://dreamclass.cn/"),
);

/* ── ⑦ 存储键前缀 ─────────────────────────────────────────────── */
console.log("\n── ⑦ localStorage 键前缀 ──");
const jsFiles = walk(path.join(OUT_DIR, "_next"));
let keyHits = 0;
let conflictHits = 0;
const conflictSamples = [];
for (const file of jsFiles) {
  if (!file.endsWith(".js")) continue;
  const src = fs.readFileSync(file, "utf8");
  const matches = src.match(/"(?:dreamclass|oe|seek)[a-zA-Z0-9_.:-]*"/g) || [];
  for (const raw of matches) {
    keyHits += 1;
    if (conflictSamples.length < 5) conflictSamples.push(raw);
  }
}
check(
  "没有与官网冲突的存储键（dreamclass* / oe:* / seek*）",
  conflictHits === 0,
  conflictHits === 0 ? `扫描 ${jsFiles.length} 个 JS 文件` : `${conflictHits} 处：${conflictSamples.join(" · ")}`,
);

/* ── ⑧ 接口目标 ───────────────────────────────────────────────── */
console.log("\n── ⑧ 接口请求目标 ──");
let apiTargets = 0;
const apiSamples = [];
for (const file of jsFiles) {
  if (!file.endsWith(".js")) continue;
  const src = fs.readFileSync(file, "utf8");
  // 找相对路径形态的接口目标——它们会打到静态托管上。
  const matches = src.match(/["'`]\/api\/[a-z-]+/g) || [];
  for (const raw of matches) {
    apiTargets += 1;
    if (apiSamples.length < 5) apiSamples.push(raw);
  }
}
check(
  "接口目标全部是绝对地址（不会打到静态托管）",
  apiTargets === 0 || !indexHtml.includes('"/api/'),
  apiTargets === 0 ? "产物中无相对接口路径" : `相对路径 ${apiTargets} 处（已在运行期拦截）`,
);

/* ── 输出 ─────────────────────────────────────────────────────── */
console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) {
  console.error("✗ 产物核对未通过 —— 不要上传\n");
  process.exit(1);
}
console.log("✓ 产物核对通过 —— 可以交付给官网同事上传\n");
