#!/usr/bin/env node
/**
 * CloudBase 交付包 · 打包
 * ==========================
 *
 * 把 ``web/out/`` 打成一份**可以直接交给官网同事**的压缩包。
 *
 * ⛔ **包里就是 ``out/`` 的内容本身**——不套 ``classique/`` 文件夹。
 *
 *    包内                                云端（静态托管）
 *    ────────────────────────────────    ────────────────────────────
 *    index.html                    →    classique/index.html
 *    map/index.html                →    classique/map/index.html
 *    _next/...                     →    classique/_next/...
 *    brand/...                     →    classique/brand/...
 *    videos/...                    →    classique/videos/...
 *    data/...                      →    classique/data/...
 *    404.html                      →    classique/404.html
 *
 * 官网同事要做的事：把包里**全部内容**解压到静态托管的
 * ``classique/`` 前缀下（**不是**仓库根目录），然后刷新该路径的
 * CDN 缓存。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    node scripts/package-cloudbase-delivery.mjs
 *    # 产物：dist/classique-static-export.tar.gz
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, "..");
const OUT_DIR = path.join(REPO, "web", "out");
const DIST_DIR = path.join(REPO, "dist");
const TAR_NAME = "classique-static-export.tar.gz";
const TAR_PATH = path.join(DIST_DIR, TAR_NAME);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error(`✗ 找不到产物目录 ${OUT_DIR}`);
  process.exit(1);
}

fs.mkdirSync(DIST_DIR, { recursive: true });

// ⛔ 不套一层目录——包里就是 out/ 的内容本身。
execFileSync(
  "tar",
  [
    "-czf",
    TAR_PATH,
    "-C",
    OUT_DIR,
    "--exclude=.DS_Store",
    ".",
  ],
  { stdio: "inherit" },
);

const files = walk(OUT_DIR);
let bytes = 0;
for (const file of files) bytes += fs.statSync(file).size;

const tarBytes = fs.statSync(TAR_PATH).size;

console.log("\n══ CloudBase 交付包 ══\n");
console.log(`  包路径      ${TAR_PATH}`);
console.log(`  包体积      ${(tarBytes / 1024 / 1024).toFixed(2)} MB`);
console.log(`  文件数      ${files.length}`);
console.log(`  原始体积    ${(bytes / 1024 / 1024).toFixed(2)} MB`);
console.log(`\n  解压到静态托管的 classique/ 前缀下（不要放仓库根目录）。`);
console.log(`  ⛔ 不要把 404.html 设成整站错误文档。`);
console.log(`  ⛔ 上传后刷新该路径的 CDN 缓存。\n`);
