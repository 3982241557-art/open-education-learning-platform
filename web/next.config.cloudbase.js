/**
 * CloudBase 静态托管 · 构建配置
 * =============================
 *
 * ⛔ **不要直接改这个文件**——它是给「本地预览 / GitHub Pages」
 *    用的通用配置。本项目现在有**两套**部署目标：
 *
 * 1. **GitHub Pages**（``web/next.config.js``）
 *    —— ``/open-education-learning-platform`` 子路径。
 * 2. **腾讯云 CloudBase 静态托管**（本文件，``web/next.config.cloudbase.js``）
 *    —— ``/classique`` 子路径，挂在 dreamclass.cn 官网底下。
 *
 * 两套配置唯一的差别就是 ``basePath`` / ``assetPrefix`` 与
 * 「AI 后端地址」这两组值。其余行为完全一致。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    cd web
 *    NEXT_PUBLIC_STATIC_EXPORT=true \
 *    NEXT_PUBLIC_BASE_PATH=/classique \
 *    NODE_OPTIONS=--max-old-space-size=4096 \
 *    npx next build \
 *      --config next.config.cloudbase.js
 *
 * 产物在 ``web/out/``，**内容对应云端前缀 ``classique/``**——
 * 也就是 ``out/index.html`` → ``classique/index.html``，
 * ``out/_next/...`` → ``classique/_next/...``。**不要**在 ``out/``
 * 里再套一层 ``classique`` 文件夹。
 *
 * 关键约定
 * --------
 *
 * 1. ``basePath`` 与 ``assetPrefix`` 都**不带结尾斜杠**。
 * 2. ``trailingSlash: true`` **必须开**——CloudBase 静态托管只把
 *    目录请求转到该目录的 ``index.html``，不会把 ``/classique/about``
 *    改写成 ``/classique/about.html``。开着它，Next 才会把每个可
 *    直接打开的地址都导出成 ``<route>/index.html``。
 * 3. ``out/404.html`` **只**放在 ``classique/`` 子目录里，**不要**
 *    把它设成整站错误文档——那会覆盖官网自己的错误页。
 * 4. 静态导出没有接口、没有 Server Action。AI 助教走后端**绝对
 *    地址**（见 ``AI_BACKEND_ORIGIN``），并允许
 *    ``https://dreamclass.cn`` 跨域。**绝不**请求 ``/api/...``——
 *    那个路径会打到静态托管上。
 */

/** @type {import('next').NextConfig} */
const path = require("path");

/** 读一个环境变量，**过滤掉字符串 ``"undefined"``。 */
function envString(name) {
  const raw = process.env[name];
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "undefined" || trimmed === "null") return "";
  return trimmed;
}

/**
 * 子路径前缀——**不带结尾斜杠**。
 *
 * 线上地址是 ``https://dreamclass.cn/classique/``。
 */
const BASE_PATH = "/classique";

/**
 * AI 后端的**绝对地址**。
 *
 * ⛔ 静态导出没有 ``/api/*``——那个路径会打到 CloudBase 静态托管
 *    上（返回 404 的 HTML）。所以前端必须直连后端**绝对地址**。
 *
 * ⛔ **绝不能**指向 ``https://ai.dreamclass.cn``——那是官网自己的
 *    顾问服务，不是本项目的后端。留空则本版本**不带 AI 助教**，
 *    前端自动退到「本课预装导读」，页面照常工作。
 */
const AI_BACKEND_ORIGIN = envString("OE_AI_BACKEND_ORIGIN");

const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,

  /** 静态导出——没有 Node 运行时，只有纯 HTML + 静态资源。 */
  output: "export",

  /** 路由前缀——影响**路由**。 */
  basePath: BASE_PATH,

  /** 资源前缀——影响 ``/_next/*`` 这些**资源**。 */
  assetPrefix: BASE_PATH,

  /**
   * 尾部斜杠——**必须开**。
   *
   * CloudBase 静态托管只会把「目录请求」转到该目录的 ``index.html``，
   * 不会做 ``/about`` → ``/about.html`` 的改写。开着它，Next 会把
   * 每个用户能直接打开的地址都导出成 ``<route>/index.html``。
   */
  trailingSlash: true,

  distDir: ".next",

  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
    NEXT_PUBLIC_STATIC_EXPORT: "true",
    /**
     * AI 后端绝对地址。
     *
     * ⛔ 为空字符串时前端**完全不发**任何后端请求——不会去打
     *    ``/api/...``，也不会去打官网的顾问服务。
     */
    NEXT_PUBLIC_API_BASE_URL: AI_BACKEND_ORIGIN,
    NEXT_PUBLIC_AI_PROXY_URL: envString("OE_AI_PROXY_URL"),
    NEXT_PUBLIC_BUILD_VERSION: envString("NEXT_PUBLIC_BUILD_VERSION") || "cloudbase",
  },

  /**
   * 跨域图片 / iframe 策略。
   *
   * 课程封面来自外部站点，走 ``next/image`` 优化会报
   * ``400 Invalid src prop``。静态导出**必须**关掉优化器。
   */
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },

  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.resolve(__dirname),
    };
    return config;
  },
};

module.exports = nextConfig;
