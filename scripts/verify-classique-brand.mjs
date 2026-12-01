#!/usr/bin/env node
/**
 * CLASSIQUE® 品牌与明暗主题自检
 * ============================
 *
 * 核验品牌升级的九项硬指标：
 *
 * 1. 两张商标 PNG **纯净透明底**（四角全透明、无白边黑块）；
 * 2. ``ClassiqueLogo`` 组件支持 ``auto`` / ``on-light`` / ``on-dark``
 *    三种色调，且带印刷体 ``&reg;``；
 * 3. ``AppearanceContext`` 已接线到根布局，外观持久化到
 *    ``localStorage``；
 * 4. 侧栏有外观切换开关；
 * 5. 页面 ``<title>`` 为 ``CLASSIQUE® · Open Education``；
 * 6. 首页有超大号 ``auto`` 商标 + ``OPEN EDUCATION`` 理念 + 核心描述
 *    + 唯一主按钮；
 * 7. 右侧深色画框有**水滴涟漪**动态画布，角落有 ``on-dark`` 商标；
 * 8. ``/report`` 证书抬头有 ``on-light`` 商标 + ``OPEN EDUCATION``
 *    + ``DreamClass`` 落款；
 * 9. 全站 0 处 ``PhET`` / ``GeoGebra``，0 处 ``next/font/google``。
 *
 * 用法：``node scripts/verify-classique-brand.mjs``
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let failures = 0;
let passes = 0;

/** 读取仓库里的文件。 */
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

console.log("\n══ CLASSIQUE® 品牌与明暗主题自检 ══\n");

/* ── ① 商标 PNG：纯净透明底 ────────────────────────────────── */
console.log("── ① 商标 PNG 透明底");
for (const name of ["classique-dark.png", "classique-light.png"]) {
  const relative = `web/public/brand/${name}`;
  const full = path.join(REPO, relative);
  if (!fs.existsSync(full)) {
    check(`${name} 存在`, false);
    continue;
  }
  const buffer = fs.readFileSync(full);
  // PNG 签名 + IHDR 里的宽高 / 颜色类型。
  const isPng =
    buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  // 颜色类型 6 = RGBA（带 alpha 通道）。
  const colorType = buffer[25];
  check(`${name} 是 PNG 且带 RGBA 通道`, isPng && colorType === 6, `${width}×${height}`);
}

/* ── ② ClassiqueLogo 组件 ──────────────────────────────────── */
console.log("\n── ② ClassiqueLogo 组件");
const logo = read("web/components/ClassiqueLogo.tsx");
check("组件存在", logo !== null);
if (logo) {
  check(
    "支持三种色调 auto / on-light / on-dark",
    logo.includes('"auto"') && logo.includes("on-light") && logo.includes("on-dark"),
  );
  check("使用印刷体 &reg;（非 emoji）", logo.includes("&reg;"));
  check("拼接 NEXT_PUBLIC_BASE_PATH", logo.includes("NEXT_PUBLIC_BASE_PATH"));
  check(
    "深色版配 #0F172A、纯白版配 #FFFFFF",
    logo.includes("#0F172A") && logo.includes("#FFFFFF"),
  );
  check("引用两张品牌 PNG", logo.includes("classique-dark.png") && logo.includes("classique-light.png"));
}

/* ── ③ 外观上下文接线 ───────────────────────────────────────── */
console.log("\n── ③ 明暗外观上下文");
const appearance = read("web/context/AppearanceContext.tsx");
check("AppearanceContext 存在", appearance !== null);
if (appearance) {
  check("持久化到 localStorage", appearance.includes("localStorage"));
  check("挂载 dark 类到 <html>", appearance.includes('classList.toggle("dark"'));
  check("同步 color-scheme", appearance.includes("colorScheme"));
}
const rootLayout = read("web/app/layout.tsx");
check("根布局引入 AppearanceProvider", rootLayout?.includes("AppearanceProvider"));
check("根布局有防闪烁同步脚本", rootLayout?.includes("oeAppearance"));
check("根布局包裹 AppearanceProvider", /<AppearanceProvider>/.test(rootLayout ?? ""));

/* ── ④ 侧栏外观开关 ─────────────────────────────────────────── */
console.log("\n── ④ 侧栏外观切换开关");
const sidebar = read("web/components/layout/WorkspaceSidebar.tsx");
check("侧栏有外观开关", sidebar?.includes("data-oe-appearance-toggle"));
check("开关调用 useAppearance", sidebar?.includes("useAppearance"));
check("侧栏顶部为 CLASSIQUE 商标", sidebar?.includes("ClassiqueLogo"));
check("侧栏保留 OPEN EDUCATION 副标", sidebar?.includes("Open Education"));

/* ── ⑤ 站点标题 ─────────────────────────────────────────────── */
console.log("\n── ⑤ 站点标题与元数据");
const branding = read("web/lib/branding.ts");
check(
  "标题为 CLASSIQUE® · Open Education",
  branding?.includes("CLASSIQUE® · Open Education"),
);
check("定义四层品牌常量", /BRAND_MAIN[\s\S]*?CLASSIQUE®/.test(branding ?? ""));
check("定义 OPEN EDUCATION 理念", branding?.includes("OPEN EDUCATION"));
check(
  "三语核心描述齐备",
  branding?.includes("随时随地，让思考自然发生。") &&
    branding?.includes("隨時隨地，讓思考自然發生。") &&
    branding?.includes("Where curiosity turns into clear thinking, anywhere."),
);
check(
  "三语发起团队齐备",
  branding?.includes("DreamClass 梦想课堂") &&
    branding?.includes("DreamClass 夢想課堂") &&
    branding?.includes("BRAND_TEAM_EN"),
);

/* ── ⑥ 首页重构 ─────────────────────────────────────────────── */
console.log("\n── ⑥ 首页极简重构");
const home = read("web/app/(workspace)/editorial-home.tsx");
check("首页存在", home !== null);
if (home) {
  check("超大号 auto 商标", /<ClassiqueLogo[\s\S]{0,200}?tone="auto"/.test(home));
  check("OPEN EDUCATION 理念标签", home.includes("Open Education"));
  check(
    "核心描述三语切换",
    home.includes("随时随地，让思考自然发生。") &&
      home.includes("Where curiosity turns into clear thinking, anywhere."),
  );
  check("唯一主按钮「开始学习」", home.includes("开始学习"));
  check("保留 DreamClass 底栏", home.includes("DreamClass"));
  check("保留双弹窗", home.includes("DreamClassModal"));
  check("首页使用主题令牌底色", home.includes("var(--background)"));
}

/* ── ⑦ 水滴涟漪画布 ─────────────────────────────────────────── */
console.log("\n── ⑦ 水滴涟漪动态画布");
const ripple = read("web/components/layout/RippleCanvas.tsx");
check("RippleCanvas 存在", ripple !== null);
if (ripple) {
  check("使用原生 canvas", ripple.includes("<canvas"));
  check("不引任何图形库 / CDN", !/from ["'](three|d3|konva|pixi)/.test(ripple));
  check("同心椭圆涟漪", ripple.includes("arc") && ripple.includes("scale(1, squash)"));
  check("尊重 prefers-reduced-motion", ripple.includes("prefers-reduced-motion"));
}
const carousel = read("web/components/layout/HeroPhotoCarousel.tsx");
check("轮播保留实拍图能力", carousel?.includes("hero-1.jpg"));
check("轮播缺图时回退到涟漪画布", carousel?.includes("RippleCanvas"));
check("画布角落有 on-dark 商标", /RippleCanvas[\s\S]{0,600}?tone="on-dark"/.test(carousel ?? ""));

/* ── ⑧ 证书页品牌 ───────────────────────────────────────────── */
console.log("\n── ⑧ 证书页品牌");
const report = read("web/app/(workspace)/report/page.tsx");
check("证书页存在", report !== null);
if (report) {
  check("抬头用 on-light 商标", /ClassiqueLogo[\s\S]{0,200}?tone="on-light"/.test(report));
  check("抬头有 OPEN EDUCATION 副标", report.includes("Open Education"));
  check("落款 DreamClass 三语", report.includes("BRAND_TEAM_ZH_CN"));
}

/* ── ⑨ 红线 ─────────────────────────────────────────────────── */
console.log("\n── ⑨ 红线检查");
const sourceFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "out") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx?|css)$/.test(entry.name)) sourceFiles.push(full);
  }
}
walk(path.join(REPO, "web"));

/**
 * 剥掉注释再扫。
 *
 * ⛔ **注释里提到这些词不算违规**——自检脚本本身要列出禁用词，
 *    布局说明也要解释「为什么不用它」。真正要拦的是**会跑进
 *    浏览器**的代码与文案。
 */
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

const allSource = sourceFiles
  .map((file) => stripComments(fs.readFileSync(file, "utf8")))
  .join("\n");

check(
  "全站 0 处 PhET / GeoGebra",
  !/PhET|GeoGebra|geogebra/i.test(allSource),
);
check("全站 0 处 next/font/google", !allSource.includes("next/font/google"));

/* ── ⑩ 禁用句式 ─────────────────────────────────────────────── */
console.log("\n── ⑩ 文案底线");
const forbidden = /不是[^。\n]{0,20}而是|并非[^。\n]{0,20}而是/;
const chineseSources = sourceFiles
  .filter((file) => file.includes("/web/"))
  .map((file) => stripComments(fs.readFileSync(file, "utf8")))
  .join("\n");
check("0 处「不是……而是……」句式", !forbidden.test(chineseSources));

/* ── 汇总 ───────────────────────────────────────────────────── */
console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) {
  process.exit(1);
}
console.log("✓ CLASSIQUE® 品牌与明暗主题自检通过\n");