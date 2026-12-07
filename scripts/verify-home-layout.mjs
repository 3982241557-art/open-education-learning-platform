#!/usr/bin/env node
/**
 * 首页极简留白 · 结构自检
 * ==========================
 *
 * 核对首页（``/``）是否满足「极简留白重构」的结构要求：
 *
 * 1. 顶部**没有**被裁切的小字定位条；
 * 2. 「进入学习地图」下方**没有**课程预览小卡列表；
 * 3. **没有**数据统计栏（``9 门课程 / 27 道测验``）；
 * 4. 底部**没有**堆满长段文字的「梦想课堂」大块介绍区与双通道卡片；
 * 5. 右侧视觉画框**没有**开发占位字；
 * 6. 底部栏只有 ``DreamClass`` 标题与两个按钮；
 * 7. 双弹窗存在且支持 ESC / 遮罩关闭；
 * 8. 三语切换无中英混排。
 *
 * ⛔ 这些断言是**结构性**的——任何一条回退都会让脚本失败。
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const failures = [];
const passes = [];

function ok(message) {
  passes.push(message);
}

function fail(message) {
  failures.push(message);
}

function read(...parts) {
  return fs.readFileSync(path.join(REPO, ...parts), "utf8");
}

/* ── 首页组件 ──────────────────────────────────────────────── */

const home = read("web", "app", "(workspace)", "editorial-home.tsx");
const waterDrop = fs.existsSync(
  path.join(REPO, "web", "components", "WaterDropHeroAnimation.tsx"),
)
  ? read("web", "components", "WaterDropHeroAnimation.tsx")
  : "";
const modal = read("web", "components", "layout", "DreamClassModal.tsx");
const whoWeAre = read("web", "components", "layout", "WhoWeAreContent.tsx");
const contact = read("web", "components", "layout", "ContactUsContent.tsx");

/* ── ① 顶部定位条必须删除 ─────────────────────────────────── */

if (/RESERVED|梦想课堂（深圳湾后海总部）|DREAM_CLASSROOM\.hqLabel\}\)/.test(home)) {
  fail("首页顶部仍留着被裁切的小字定位条");
} else {
  ok("顶部截断定位条已删除");
}

/* ── ② 课程预览小卡列表必须删除 ───────────────────────────── */

if (/courses\.map\(/.test(home) || /course\.posterPath/.test(home)) {
  fail("首页仍渲染课程预览小卡片列表");
} else {
  ok("课程预览小卡列表已删除");
}

/* ── ③ 数据统计栏必须删除 ─────────────────────────────────── */

if (/StatCell|course lectures|门课程讲解|份英文字幕/.test(home)) {
  fail("首页仍渲染数据统计栏");
} else {
  ok("数据统计栏已删除");
}

/* ── ④ 底部大块介绍区与双通道卡片必须删除 ─────────────────── */

if (/JOIN\.channels|GLOBAL_VIEW\.paragraphs\.map|LEARNING_LOOP|DUAL_ENGINE/.test(home)) {
  fail("首页底部仍堆着长段文字的梦想课堂介绍区或双通道卡片");
} else {
  ok("底部大块介绍区与双通道卡片已删除");
}

/* ── ⑤ 首页必须无画布 / 无图片 / 无开发占位字 ─────────────── */

const homeCode = home
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\/\/.*$/gm, "");

if (/RESERVED/.test(homeCode)) {
  fail("首页仍显示 RESERVED 开发占位字");
} else if (/web\/public\/images\/hero-/.test(homeCode)) {
  fail("首页仍显示文件路径提示");
} else if (/<canvas/.test(homeCode)) {
  fail("首页仍渲染画布动画——方案 C 的右栏只放宣言");
} else if (/WaterDropHeroAnimation/.test(home)) {
  fail("首页仍接入水滴动画——方案 C 已彻底移除它");
} else if (fs.existsSync(path.join(REPO, "web", "components", "layout", "HeroPhotoCarousel.tsx"))) {
  fail("旧图片轮播组件仍在");
} else {
  ok("首页无画布 · 无图片 · 无开发占位字");
}

/* ── ⑤b 极简垂直居中结构要件 ─────────────────────────────── */

// 主舞台必须是 flex-1 + 居中。
if (!/flex-1[\s\S]{0,80}flex-col items-center justify-center/.test(home)) {
  fail("首页缺少 flex-1 垂直居中主舞台");
}
// ⛔ 已删除左右双栏与中缝。
if (/lg:grid-cols-\[minmax\(0,1fr\)_minmax\(0,1fr\)\]/.test(home)) {
  fail("首页仍保留左右双栏格局");
}
if (/bg-slate-200 lg:block dark:bg-slate-800/.test(home)) {
  fail("首页仍保留中缝垂直分割线");
}
// ⛔ 已删除宣言碑与其三组锚点。
if (/ANCHORS\.map/.test(home)) {
  fail("首页仍保留宣言碑三组品牌锚点");
}
if (/打破学科孤岛/.test(home)) {
  fail("首页仍保留「打破学科孤岛」文案");
}
if (/跨学科同构|互动直觉|满星认证/.test(home)) {
  fail("首页仍保留三栏指标项");
}
// 唯一主按钮。
if (!/开始学习/.test(home)) {
  fail("首页缺少唯一主按钮「开始学习」");
}
// 底部 DreamClass 展带 + 双按钮。
if (!/DreamClass/.test(home) || !/我们是谁/.test(home) || !/如何联系我们/.test(home)) {
  fail("首页底部 DreamClass 展带缺少品牌名或双按钮");
}

/* ── ⑥ 底部栏只有 DreamClass 标题 + 两个按钮 ──────────────── */

if (!/data-oe-home-footer/.test(home)) {
  fail("首页缺少底部 DreamClass 栏标识");
} else if (!/DreamClass/.test(home)) {
  fail("底部栏缺少 DreamClass 标题");
} else {
  const buttons = (home.match(/setModal\("(about|contact)"\)/g) ?? []).length;
  if (buttons !== 2) {
    fail(`底部栏应恰好两个弹窗按钮，实测 ${buttons} 个`);
  } else {
    ok("底部栏仅保留 DreamClass 标题与双按钮");
  }
}

/* ── ⑥b 底部 DreamClass 条必须足够醒目 ────────────────────── */

// 字号必须放大到 text-[22px] / sm:text-[26px]。
if (!/text-\[22px\][\s\S]{0,80}sm:text-\[26px\]/.test(home)) {
  fail("底部 DreamClass 标题字号未放大");
}
// 两个按钮必须是饱满易点的 px-6 py-3 text-sm。
if (!/px-6 py-3 text-sm/.test(home)) {
  fail("底部双按钮未放大到 px-6 py-3 text-sm");
}
// 展带必须占满全宽并显著加高。
if (!/py-8/.test(home)) {
  fail("底部 DreamClass 展带未显著加高到 py-8");
}
// 副标三语齐备。
// ⛔ **不出现「发起团队」字样**——只留品牌与教育理念。
// ⛔ **中文写简体原文**——繁体由 ``tw()`` 运行时转换。
if (
  !home.includes('tw("无边界创新教育")') ||
  !home.includes("Borderless Innovation Education")
) {
  fail("底部 DreamClass 副标三语不齐备");
} else if (home.includes('tw("無邊界創新教育")')) {
  fail("底部 DreamClass 副标写的是繁体原文——简体模式下会显示繁体");
} else if (
  home.includes("发起团队") ||
  home.includes("發起團隊") ||
  home.includes("Founding Team")
) {
  fail("底部 DreamClass 副标仍带「发起团队」字样");
} else {
  ok("底部 DreamClass 品牌条已放大 · 字号与按钮均醒目 · 无「发起团队」字样");
}

/* ── ⑦ 双弹窗 ─────────────────────────────────────────────── */

if (!/data-oe-modal/.test(modal)) {
  fail("缺少居中弹窗组件");
} else {
  if (!/event\.key === "Escape"/.test(modal)) {
    fail("弹窗不支持 ESC 关闭");
  }
  if (!/onClick=\{onClose\}/.test(modal)) {
    fail("弹窗不支持点击遮罩关闭");
  }
  if (failures.length === 0) {
    ok("双弹窗就位 · 支持 ESC 与遮罩关闭");
  }
}

if (!/<WhoWeAreContent\s*\/>/.test(home) || !/<ContactUsContent\s*\/>/.test(home)) {
  fail("首页未挂载双弹窗内容");
}

// ⛔ 浅色模式下弹窗必须是纯净白纸感卡片，深色模式才切暗蓝。
if (!/bg-white text-slate-900/.test(modal)) {
  fail("浅色模式弹窗不是纯净白纸感卡片");
}
if (!/dark:bg-\[#0F172A\]/.test(modal)) {
  fail("深色模式弹窗未切换为深邃暗蓝卡片");
}

/* ── ⑧ 三语切换完整性 ─────────────────────────────────────── */

const aboutSource = whoWeAre + contact + home;
for (const marker of ["isEn", "tw(", 'locale === "en"']) {
  if (!aboutSource.includes(marker)) {
    fail(`弹窗内容缺少语言切换入口：${marker}`);
  }
}

// 三语文案必须各自完整——弹窗里不能只出现一种语言。
if (!/isEn \?/.test(whoWeAre) || !/isEn \?/.test(contact)) {
  fail("弹窗内容未做完整三语分支");
}

// 严禁「不是……而是……」「并非……而是……」句式。
const forbidden = /不是[^。！?？]{0,24}而是|并非[^。！?？]{0,24}而是/;
for (const [name, src] of [
  ["WhoWeAreContent", whoWeAre],
  ["ContactUsContent", contact],
  ["editorial-home", home],
]) {
  if (forbidden.test(src)) {
    fail(`${name} 出现「不是……而是……」句式`);
  }
}
if (failures.length === 0) {
  ok("双弹窗三语分支完整 · 无「不是……而是……」句式");
}

/* ── ⑨ PhET / GeoGebra 清零 ───────────────────────────────── */

for (const [name, src] of [
  ["editorial-home", home],
  ["WhoWeAreContent", whoWeAre],
  ["ContactUsContent", contact],
  ["WaterDropHeroAnimation", waterDrop],
]) {
  if (/PhET|GeoGebra/i.test(src)) {
    fail(`${name} 出现 PhET / GeoGebra 字样`);
  }
}
if (failures.length === 0) {
  ok("首页与弹窗零 PhET / GeoGebra 字样");
}

/* ── 输出 ──────────────────────────────────────────────────── */

console.log("\n══ 首页极简留白 · 结构自检 ══\n");
for (const message of passes) console.log(`  ✓ ${message}`);
for (const message of failures) console.log(`  ✗ ${message}`);

if (failures.length > 0) {
  console.log(`\n✗ 自检未通过：${failures.length} 项问题\n`);
  process.exit(1);
}
console.log("\n✓ 首页结构自检通过\n");
