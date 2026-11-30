#!/usr/bin/env node
/**
 * 构建包装器 —— 注入版本号
 * ==========================
 *
 * 在 ``next build`` 之前读出**当前 commit 的短哈希**，注入
 * ``NEXT_PUBLIC_BUILD_VERSION`` 环境变量。侧栏左下角会把它显示成
 * ``v·a1b2c3``，用来一眼确认线上部署刷没刷到最新代码。
 *
 * 为什么要这个
 * ------------
 *
 * 静态站点部署有个恼人的特性：GitHub Pages 的 CDN 对 HTML 有
 * ``cache-control: max-max=600``（10 分钟）的缓存。部署明明成功
 * 了，用户却可能看到旧版 —— 排查起来纯属浪费生命。
 *
 * 把版本号印在页面上，验证就变成**看一眼**的事：
 *
 * - 看到 ``v·a2e24a0`` → 就是这一版；
 * - 看到别的哈希 → 缓存没刷，刷新或等 10 分钟；
 * - 看到 ``v·dev`` → 本地构建，没走这个脚本。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *     node scripts/next-build-with-version.mjs            # 构建
 *     node scripts/next-build-with-version.mjs --print    # 只打印版本号
 *
 * 环境变量
 * --------
 *
 * ``NEXT_DIST_DIR`` / ``NEXT_PUBLIC_STATIC_EXPORT`` 等**原样透传**
 * 给 ``next build``——这个脚本只负责加版本号，不改别的。
 */

import { spawnSync } from "node:child_process";
import { execSync } from "node:child_process";

/**
 * 读当前 commit 的短哈希。
 *
 * 拿不到（不是 git 仓库 / 没装 git / CI 里 shallow clone）就退回
 * 环境变量里的值，再退回 ``dev``。
 *
 * @returns {string} 7 位短哈希，或 ``dev``。
 */
function readCommitHash() {
  // CI 里 GitHub 会自动注入 GITHUB_SHA —— 比本地 git 更可靠。
  const fromEnv = process.env.GITHUB_SHA;
  if (fromEnv && fromEnv.length >= 7) {
    return fromEnv.slice(0, 7);
  }

  try {
    const out = execSync("git rev-parse --short HEAD", {
      cwd: new URL("..", import.meta.url).pathname,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    const hash = out.trim();
    if (hash) return hash.slice(0, 7);
  } catch {
    // 忽略——下面走 fallback。
  }

  return process.env.NEXT_PUBLIC_BUILD_VERSION || "dev";
}

const version = readCommitHash();

/* ── 只打印版本号（供 CI 步骤使用） ───────────────────────────── */
if (process.argv.includes("--print")) {
  console.log(version);
  process.exit(0);
}

/* ── 包装构建 ─────────────────────────────────────────────────── */

console.log(`[build] NEXT_PUBLIC_BUILD_VERSION = ${version}`);

const result = spawnSync(
  "npx",
  ["next", "build", ...process.argv.slice(2).filter((a) => a !== "--print")],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BUILD_VERSION: version,
    },
  },
);

process.exit(result.status ?? 1);
