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
const waterDrop = read("web", "components", "WaterDropHeroAnimation.tsx");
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

/* ── ⑤ 右侧视觉画框不得出现开发占位字 ─────────────────────── */

// ⛔ 只看**渲染出来的**占位字——注释里的历史说明不算。
const carouselCode = waterDrop
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\/\/.*$/gm, "");
if (/RESERVED/.test(carouselCode)) {
  fail("右侧视觉画框仍显示 RESERVED 开发占位字");
} else if (/web\/public\/images\/hero-/.test(carouselCode)) {
  fail("右侧视觉画框仍显示文件路径提示");
} else {
  ok("右侧视觉画框无开发占位字 · 纯几何光影留白");
}

/* ── ⑤b 右侧画框必须是「水滴穿云落水」动画 ────────────────── */

if (!/WaterDropHeroAnimation/.test(home)) {
  fail("首页未接入水滴穿云落水动画");
} else if (fs.existsSync(path.join(REPO, "web", "components", "layout", "HeroPhotoCarousel.tsx"))) {
  fail("旧图片轮播组件仍在——右侧画框应完全由代码动画接管");
} else {
  ok("右侧画框已替换为水滴穿云落水纯代码动画");
}

// 动画必须是三段式叙事，且明暗自适应。
if (!/T_CLOUD/.test(waterDrop) || !/T_CITY/.test(waterDrop) || !/T_IMPACT/.test(waterDrop)) {
  fail("水滴动画缺少云层 / 城市 / 落水三段式叙事");
} else if (!/LIGHT_PALETTE/.test(waterDrop) || !/DARK_PALETTE/.test(waterDrop)) {
  fail("水滴动画缺少浅色 / 深色两套色板");
} else {
  ok("水滴动画三段式叙事 + 明暗自适应齐备");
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

// 字号必须放大到 text-lg / sm:text-xl。
if (!/text-lg sm:text-xl/.test(home)) {
  fail("底部 DreamClass 标题字号未放大到 text-lg sm:text-xl");
}
// 两个按钮必须是饱满易点的 px-5 py-2.5 text-sm。
if (!/px-5 py-2\.5 text-sm/.test(home)) {
  fail("底部双按钮未放大到 px-5 py-2.5 text-sm");
}
// 副标三语齐备。
if (
  !home.includes("无边界创新教育发起团队") ||
  !home.includes("Founding Team of Borderless Education")
) {
  fail("底部 DreamClass 副标三语不齐备");
} else {
  ok("底部 DreamClass 品牌条已放大 · 字号与按钮均醒目");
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
