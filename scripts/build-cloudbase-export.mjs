#!/usr/bin/env node
/**
 * 腾讯云 CloudBase 静态托管 · 导出构建
 * ===================================
 *
 * 目标
 * ----
 *
 * 把本项目导出成一份**可以直接上传到 CloudBase 静态托管**的产物，
 * 挂到 ``https://dreamclass.cn/classique/`` 下作为官网的一个子栏目。
 *
 * 产物约定
 * --------
 *
 * .. code-block:: text
 *
 *   web/out/index.html              →  classique/index.html
 *   web/out/map/index.html          →  classique/map/index.html
 *   web/out/_next/...               →  classique/_next/...
 *   web/out/brand/...               →  classique/brand/...
 *   web/out/videos/...              →  classique/videos/...
 *   web/out/404.html                →  classique/404.html
 *
 * ⛔ **不要在 ``out/`` 里再套一层 ``classique`` 文件夹**——云端的
 *    ``classique/`` 前缀由**上传时的目标路径**表达，产物里多一层
 *    就变成了 ``classique/classique/``。
 *
 * ⛔ **``out/404.html`` 只放在这个子目录里**——不要把它设成整站
 *    错误文档。官网自己有自己的 404 页，被覆盖会坏掉。
 *
 * 构建参数
 * --------
 *
 * - ``basePath = /classique``
 * - ``assetPrefix = /classique``
 * - ``trailingSlash = true`` —— CloudBase 只把**目录请求**转到该目录
 *   的 ``index.html``，不会把 ``/classique/about`` 改写成
 *   ``/classique/about.html``。开着它，Next 才会把每个用户能直接
 *   打开的地址都导出成 ``<route>/index.html``。
 *
 * AI 助教
 * -------
 *
 * 通过环境变量 ``OE_AI_BACKEND_ORIGIN`` 注入**后端绝对地址**。
 *
 * ⛔ 静态导出没有接口、没有 Server Action——``/api/*`` 那个路径上只
 *    有静态托管的 404。绝不能把接口指到 ``https://ai.dreamclass.cn``
 *    （那是官网自己的顾问服务）。
 *
 * ⛔ **没有配置后端时，本版本不带 AI 助教**——前端自动退到「本课
 *    预装导读」，页面照常工作，不会报错。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    cd web
 *    npm run build:cloudbase
 *    # 有后端时：
 *    OE_AI_BACKEND_ORIGIN=https://your-backend.example.com \
 *      npm run build:cloudbase
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, "..", "web");
const REPO = path.resolve(__dirname, "..");
const OUT_DIR = path.join(WEB_DIR, "out");

/** 子路径前缀——**不带结尾斜杠**。 */
const BASE_PATH = "/classique";

/** AI 后端绝对地址（可为空）。 */
const AI_BACKEND_ORIGIN = (process.env.OE_AI_BACKEND_ORIGIN || "").trim();

/** AI 转发代理绝对地址（可为空）。 */
const AI_PROXY_URL = (process.env.OE_AI_PROXY_URL || "").trim();

/**
 * 必须预渲染的路由。
 *
 * ⛔ 每一个用户能**直接打开**的地址都要在这里列出——静态托管只
 *    会把「目录请求」转到该目录的 ``index.html``，路径写错一点
 *    就是 404。
 *
 * ⚠️ 路由是**不带 basePath** 的——basePath 由 Next 自己加。
 */
const REQUIRED_ROUTES = [
  { route: "/", file: "index.html" },
  { route: "/map/", file: "map/index.html" },
  { route: "/lab/", file: "lab/index.html" },
  { route: "/report/", file: "report/index.html" },
  { route: "/courses/", file: "courses/index.html" },
];

function log(message) {
  console.log(message);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    cwd: options.cwd || WEB_DIR,
    env: { ...process.env, ...(options.env || {}) },
    shell: false,
  });
  if (result.status !== 0) {
    throw new Error(`命令失败：${command} ${args.join(" ")}`);
  }
}

/**
 * 预渲染路由清单。
 *
 * ⛔ 这里的每一项都会在构建后被**逐个核对**——缺一个就是线上 404。
 */
function checkRoutes() {
  log("\n── 预渲染路径核对 ──");
  let missing = 0;
  for (const { route, file } of REQUIRED_ROUTES) {
    const full = path.join(OUT_DIR, file);
    if (fs.existsSync(full)) {
      const size = fs.statSync(full).size;
      log(`  ✓ /classique${route}  →  out/${file}  (${(size / 1024).toFixed(1)} KB)`);
    } else {
      log(`  ✗ /classique${route}  →  out/${file}  【缺失】`);
      missing += 1;
    }
  }
  return missing;
}

/**
 * 核对 HTML 里的资源引用**都带上了 basePath**。
 *
 * ⛔ 这是最容易翻车的地方——``basePath`` 没生效的话，页面能打开
 *    但 JS/CSS 全 404，用户看到的是一片空白。
 */
function checkAssetPrefix() {
  log("\n── 资源前缀核对 ──");
  const indexPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    log("  ✗ 没有 out/index.html——无法核对。");
    return 1;
  }
  const html = fs.readFileSync(indexPath, "utf8");

  const matches = html.match(/(?:href|src)="([^"]*)"/g) || [];
  const withoutPrefix = matches.filter((raw) => {
    const value = raw.slice(raw.indexOf('"') + 1, -1);
    // 只看**站内**绝对路径——外部 CDN 链接不算。
    if (!value.startsWith("/")) return false;
    if (!value.startsWith("/_next/") && !value.startsWith("/brand/")) {
      return false;
    }
    return !value.startsWith(`${BASE_PATH}/`);
  });

  if (withoutPrefix.length === 0) {
    log(`  ✓ 所有 _next / brand 资源引用都带 ${BASE_PATH} 前缀`);
    return 0;
  }
  log(`  ✗ ${withoutPrefix.length} 处资源引用缺少 ${BASE_PATH} 前缀：`);
  for (const item of withoutPrefix.slice(0, 8)) log(`      ${item}`);
  return 1;
}

/**
 * 核对产物里**没有**对官网自身资源的越权引用。
 *
 * ⛔ 根目录的 ``index.html`` 是官网首页——如果产物里出现指向
 *    ``/index.html``（不带前缀）的引用，用户会跳到官网首页去，
 *    而不是本子栏目。
 */
function checkNoRootEscape() {
  log("\n── 越权引用核对 ──");
  let bad = 0;
  const indexPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(indexPath)) return 1;
  const html = fs.readFileSync(indexPath, "utf8");

  const refs = html.match(/(?:href|src)="[^"]*"/g) || [];
  const rootRefs = refs.filter((raw) => {
    const value = raw.slice(raw.indexOf('"') + 1, -1);
    // 只看**站内**绝对路径——外部 CDN 链接不算。
    if (!value.startsWith("/")) return false;
    // ⛔ 带 basePath 前缀的一律合法——那正是本子栏目的资源。
    if (value === BASE_PATH || value.startsWith(`${BASE_PATH}/`)) return false;
    // 纯锚点与查询参数不算。
    if (value.startsWith("#") || value.startsWith("?")) return false;
    // 其余任何指向站点根的绝对路径都是越权——它会跑到官网首页去。
    return true;
  });

  if (rootRefs.length === 0) {
    log(`  ✓ 没有指向站点根的越权引用（所有站内绝对路径都带 ${BASE_PATH} 前缀）`);
    return 0;
  }
  log(`  ✗ ${rootRefs.length} 处指向站点根的引用（会跑到官网首页）：`);
  for (const item of rootRefs.slice(0, 8)) log(`      ${item}`);
  return 1;
}

/**
 * 核对「返回官网」的链接用的是**绝对地址**。
 */
function checkOfficialLink() {
  log("\n── 官网返回链接核对 ──");
  const indexPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(indexPath)) return 1;
  const html = fs.readFileSync(indexPath, "utf8");
  if (html.includes("https://dreamclass.cn/")) {
    log("  ✓ 侧栏商标指向官网首页的绝对地址");
    return 0;
  }
  log("  ✗ 没有找到指向 https://dreamclass.cn/ 的绝对地址");
  return 1;
}

/**
 * 统计产物体积。
 */
function reportSize() {
  log("\n── 产物体积 ──");
  let total = 0;
  let files = 0;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else {
        total += fs.statSync(full).size;
        files += 1;
      }
    }
  };
  if (fs.existsSync(OUT_DIR)) walk(OUT_DIR);
  log(`  文件数 ${files} · 总体积 ${(total / 1024 / 1024).toFixed(2)} MB`);

  const videos = path.join(OUT_DIR, "videos");
  if (fs.existsSync(videos)) {
    let vsize = 0;
    let vcount = 0;
    const walkV = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walkV(full);
        else {
          vsize += fs.statSync(full).size;
          vcount += 1;
        }
      }
    };
    walkV(videos);
    log(`  其中 videos/ ${vcount} 个文件 · ${(vsize / 1024 / 1024).toFixed(2)} MB`);
  }
}

/**
 * ⛔ ``next build`` **没有** ``--config`` 参数。
 *
 * Next 只认项目根目录下的 ``next.config.js``。所以这里在构建期间
 * 把它**临时换成** CloudBase 版，构建完再换回来——用 try/finally
 * 保证中途失败也能还原，绝不会把仓库留在错误配置上。
 *
 * 换的时候先备份原文件内容（不是改名），这样即使进程被强杀，
 * 仓库里也只是缺了 ``next.config.js``——可以 ``git checkout`` 找回。
 */
function withCloudBaseConfig(callback) {
  const primary = path.join(WEB_DIR, "next.config.js");
  const cloudbase = path.join(WEB_DIR, "next.config.cloudbase.js");
  const backupPath = path.join(WEB_DIR, ".next.config.js.backup");

  if (!fs.existsSync(cloudbase)) {
    throw new Error(`找不到 CloudBase 配置：${cloudbase}`);
  }
  if (!fs.existsSync(primary)) {
    throw new Error(`找不到主配置：${primary}`);
  }

  const original = fs.readFileSync(primary, "utf8");
  fs.writeFileSync(backupPath, original, "utf8");

  try {
    fs.copyFileSync(cloudbase, primary);
    callback();
  } finally {
    fs.writeFileSync(primary, original, "utf8");
    fs.rmSync(backupPath, { force: true });
  }
}

function main() {
  log("\n══ CloudBase 静态导出构建 ══\n");
  log(`  basePath    ${BASE_PATH}`);
  log(`  AI 后端     ${AI_BACKEND_ORIGIN || "（未配置 —— 本版本不带 AI 助教）"}`);
  log(`  AI 代理     ${AI_PROXY_URL || "（未配置）"}`);

  // ── 1. 同步静态数据 ──
  log("\n── 同步静态数据 ──");
  run("npm", ["run", "sync:data"]);
  run("npm", ["run", "build:k12"]);
  run("npm", ["run", "build:content"]);
  run("npm", ["run", "build:authentic"]);
  run("npm", ["run", "build:hanzi"]);
  run("npm", ["run", "build:pinyin"]);

  // ── 2. 构建（临时换上 CloudBase 配置）──
  log("\n── 构建静态产物 ──");
  withCloudBaseConfig(() => {
    run("npx", ["next", "build"], {
      env: {
        NEXT_PUBLIC_STATIC_EXPORT: "true",
        NEXT_PUBLIC_BASE_PATH: BASE_PATH,
        OE_AI_BACKEND_ORIGIN: AI_BACKEND_ORIGIN,
        OE_AI_PROXY_URL: AI_PROXY_URL,
      },
    });
  });

  // ── 3. 核对 ──
  const missing = checkRoutes();
  const prefixBad = checkAssetPrefix();
  const escapeBad = checkNoRootEscape();
  const linkBad = checkOfficialLink();
  reportSize();

  const failures = missing + prefixBad + escapeBad + linkBad;
  if (failures > 0) {
    console.error(`\n✗ 导出自检未通过：${failures} 项问题\n`);
    process.exit(1);
  }

  log("\n✓ 导出自检通过");
  log(`\n  产物目录：${OUT_DIR}`);
  log("  上传到 CloudBase 静态托管的 classique/ 前缀下即可。");
  log("  ⛔ 不要把 out/404.html 设成整站错误文档。\n");
}

main();
