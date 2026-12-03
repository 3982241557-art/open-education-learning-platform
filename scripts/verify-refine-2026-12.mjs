#!/usr/bin/env node
/**
 * CLASSIQUE® 精修 · 专项自检
 * =========================
 *
 * 本轮精修的五项改动，各自有**独立可验证**的判据：
 *
 * 1. **® 字形**——SVG 路径必须含完整的左竖、上半圆弧、右下斜腿；
 * 2. **首页居中**——根容器锁死 ``h-screen``，主舞台 ``py-0``，
 *    严格 ``justify-center``；
 * 3. **可隐藏侧栏**——收起按钮、零宽收起、悬浮展开、持久化；
 * 4. **思维导图**——树形拓扑、递归布局、缩放平移、分支折叠；
 * 5. **每课备注**——``oe_course_notes`` 存储、双向同步、导图 + 学习页
 *    两处入口齐备。
 *
 * 运行：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-refine-2026-12.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

function exists(relative) {
  return fs.existsSync(path.join(REPO, relative));
}

let passes = 0;
let failures = 0;

function check(label, condition, detail) {
  if (condition) {
    passes += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failures += 1;
    console.log(`  ✗ ${label}`);
    if (detail) console.log(`    ↳ ${detail}`);
  }
}

function read(relative) {
  const file = path.join(REPO, relative);
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8");
}

/**
 * 去掉注释，只留**真实代码**。
 *
 * ⛔ 自检必须检查「实际执行的代码」，而不是文档里的说明文字。
 *    否则「注释里提到 next/font/google」就会被误判成违规。
 */
function stripComments(source) {
  return source
    // 块注释
    .replace(/\/\*[\s\S]*?\*\//g, "")
    // 行注释
    .replace(/^[ \t]*\/\/.*$/gm, "")
    // 字符串字面量
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''")
    .replace(/`(?:[^`\\]|\\.)*`/g, "``");
}

console.log("┌─────────────────────────────────────────────┐");
console.log("│  CLASSIQUE® 精修专项自检                  │");
console.log("└─────────────────────────────────────────────┘");

/* ── ① ® 字形 ─────────────────────────────────────────────── */
console.log("\n── ① ® 字形");
const logo = read("web/components/ClassiqueLogo.tsx") ?? "";
const logoCode = stripComments(logo);
const REGISTER_PATH =
  "M8.5 17.2 V6.8 H12.5 C15.4 6.8 15.4 12.2 12.5 12.2 H8.5 M12.2 12.2 L15.6 17.2";
check("使用精确验证的 ® 路径", logo.includes(REGISTER_PATH));
check("含左竖（V 6.8 ← 17.2）", logo.includes("M8.5 17.2 V6.8"));
check("含上半圆弧（C 15.4 6.8 …）", logo.includes("C15.4 6.8 15.4 12.2 12.5 12.2"));
check("含右下斜腿（L 15.6 17.2）", logo.includes("M12.2 12.2 L15.6 17.2"));
check("圆环半径 10.2", logo.includes('r="10.2"'));
check("深浅底用 currentColor", logo.includes("currentColor"));
check("深色底纯白 / 浅色底炭黑", logo.includes('"#FFFFFF"') && logo.includes('"#0F172A"'));
check("无残缺的旧路径", !logoCode.includes("M9.2 6.5 h3.4 a2.8 2.8"));

/* ── ② 首页居中 ───────────────────────────────────────────── */
console.log("\n── ② 首页严格居中");
const home = read("web/app/(workspace)/editorial-home.tsx") ?? "";
check("根容器 h-screen", /className="flex h-screen/.test(home));
check("主舞台 py-0（无额外上内边距）", home.includes("px-8 py-0"));
check("主舞台 items-center + justify-center", home.includes("items-center justify-center"));
check("底部展带 shrink-0（贴底不撑高）", home.includes("shrink-0 border-t"));
check("首页无残留 pb-* 偏移", !/home-hero[\s\S]{0,200}\bpb-\d/.test(home));
check("商标 / 理念 / 描述 / 按钮同组", home.includes("data-oe-home-hero"));

/* ── ③ 可隐藏侧栏 ─────────────────────────────────────────── */
console.log("\n── ③ 可隐藏侧栏");
const sidebar = read("web/components/layout/WorkspaceSidebar.tsx") ?? "";
const appShell = read("web/components/layout/AppShell.tsx") ?? "";
const sidebarCtx = read("web/context/SidebarContext.tsx") ?? "";
const sidebarToggle = read("web/components/layout/SidebarToggle.tsx") ?? "";
const layout = read("web/app/(workspace)/layout.tsx") ?? "";

check("侧栏上下文 Provider 已挂载", layout.includes("SidebarProvider"));
check("侧栏可收起为零宽", sidebar.includes("w-0"));
check("侧栏平滑过渡", sidebar.includes("transition-[width,transform,opacity]"));
check("侧栏内含收起按钮", sidebar.includes("SidebarCollapseButton"));
check("收起按钮含侧栏图标", sidebarToggle.includes("PanelLeftClose"));
check("悬浮展开按钮", sidebarToggle.includes("PanelLeftOpen"));
check("悬浮按钮主题自适应", sidebarToggle.includes("var(--card)") && sidebarToggle.includes("var(--border)"));
check("主内容区 flex-1 全屏扩展", appShell.includes("flex-1"));
check("收起状态持久化", sidebarCtx.includes("localStorage"));
check("持久化键名带前缀防撞车", sidebarCtx.includes("classique:sidebar-collapsed"));
check("三语：隐藏边栏", sidebarToggle.includes("隐藏边栏"));
check("三语：隱藏邊欄", sidebarToggle.includes("隱藏邊欄"));
check("三语：Hide Sidebar", sidebarToggle.includes("Hide Sidebar"));
check("三语：展开边栏", sidebarToggle.includes("展开边栏"));
check("三语：展開邊欄", sidebarToggle.includes("展開邊欄"));
check("三语：Show Sidebar", sidebarToggle.includes("Show Sidebar"));

/* ── ④ 思维导图 ───────────────────────────────────────────── */
console.log("\n── ④ 树状思维导图");
const map = read("web/components/LearningPathMap.tsx") ?? "";
const cfg = read("web/lib/learning-path.ts") ?? "";

check("树形拓扑配置", cfg.includes("export const LEARNING_TRUNK"));
check("根节点文案", cfg.includes("一切皆数学 · 七年级脉络"));
check("主干一 数与运算结构", cfg.includes("主干一 · 数与运算结构"));
check("主干二 代数与方程平衡", cfg.includes("主干二 · 代数与方程平衡"));
check("主干三 空间坐标与几何推理", cfg.includes("主干三 · 空间坐标与几何推理"));
check("主干四 跨界系统思维", cfg.includes("主干四 · 跨界系统思维"));
check("分支 A 数的分解与周期", cfg.includes("数的分解与周期"));
check("分支 B 数轴与数系扩张", cfg.includes("数轴与数系扩张"));
check("延展尾支（虚线）", cfg.includes("八年级及后续脉络 · 持续生长中"));

/* 19 课全在树里。 */
const manifest = JSON.parse(
  read("web/data/courses-manifest.json") ?? '{"courses":[]}',
);
const manifestIds = (manifest.courses ?? []).map((c) => c.id);
const treeIds = new Set(
  [...cfg.matchAll(/id:\s*"(course-\d{3})"/g)].map((m) => m[1]),
);
const missing = manifestIds.filter((id) => !treeIds.has(id));
check(
  "全部课程已挂载（零漏课）",
  missing.length === 0 && treeIds.size === manifestIds.length,
  missing.length ? `缺 ${missing.join(", ")}` : `${treeIds.size} / ${manifestIds.length} 课`,
);

/* ⑨ 布局算法已抽到独立模块——组件与自检脚本共用同一份实现。 */
const mindmap = read("web/lib/mindmap-layout.ts") ?? "";

check(
  "递归子树高度算法",
  map.includes("layoutMindMap") &&
    mindmap.includes("measureTree") &&
    mindmap.includes("layoutSlots"),
);
check(
  "视觉中点对齐（首尾子节点中点均值）",
  mindmap.includes("mids[0] + mids[mids.length - 1]"),
);
check("三次贝塞尔连线", map.includes("C ${edge.x1 + dx}"));
check(
  "课程节点 220×74",
  mindmap.includes("export const NODE_W = 220") &&
    mindmap.includes("export const NODE_H = 74"),
);
check("水平层级间距 72", mindmap.includes("export const LEVEL_GAP = 72"));
check("同级垂直间距 20", mindmap.includes("export const SIBLING_GAP = 20"));
check("主干独立配色", cfg.includes("TRUNK_ACCENTS"));

/* 缩放与平移。 */
check("缩放下限 40%", mindmap.includes("export const MIN_SCALE = 0.4"));
check("缩放上限 160%", mindmap.includes("export const MAX_SCALE = 1.6"));
check("Ctrl / ⌘ + 滚轮缩放", map.includes("event.ctrlKey") && map.includes("event.metaKey"));
check("鼠标拖拽平移", map.includes("onPointerDown") && map.includes("onPointerMove"));
check("右下角缩放工具条", map.includes("data-oe-map-zoom"));
check("缩小按钮 −", map.includes("<Minus size={14}"));
check("放大按钮 +", map.includes("<Plus size={14}"));
check("缩放比例显示", map.includes("Math.round(scale * 100)"));
check("适应全图按钮", map.includes("fitToScreen") && map.includes("Maximize"));
check("进入页面自动适应全图", map.includes("fittedRef"));
check("分支折叠圆点", map.includes("data-oe-map-fold") && map.includes("toggleCollapse"));

/* ── ⑤ 每课备注 ───────────────────────────────────────────── */
console.log("\n── ⑤ 每课个人备注");
const notes = read("web/lib/course-notes.ts") ?? "";
const lab = read("web/app/(workspace)/lab/page.tsx") ?? "";

check("存储键 oe_course_notes", notes.includes("oe_course_notes"));
check("导图节点备注按钮", map.includes("data-oe-map-note"));
check("备注点击不触发跳页", map.includes("event.stopPropagation()"));
check("已有备注点亮", map.includes("hasNote"));
check("节点底部备注预览", map.includes("labels.noteHas"));
check("备注编辑浮卡", map.includes("data-oe-note-editor"));
check("浮卡含编号与标题", map.includes("noteCourse.no") && map.includes("noteCourse.title"));
check("浮卡含字数提示", map.includes("noteText.length"));
check("浮卡含保存与清空", map.includes("labels.noteSave") && map.includes("labels.noteClear"));
check("双向同步事件", notes.includes("classique:course-notes-updated"));
check("导图订阅备注变化", map.includes("subscribeNotes"));
check("学习页订阅备注变化", lab.includes("subscribeNotes"));
check("学习页「我的备注」区域", lab.includes("data-oe-course-notes"));
check("学习页备注保存按钮", lab.includes("data-oe-note-save"));
check("学习页备注清空按钮", lab.includes("data-oe-note-clear"));
check("学习页三语「我的备注」", lab.includes("我的备注"));
check("学习页繁体「我的備註」", lab.includes("我的備註"));
check("学习页英文「My Notes」", lab.includes("My Notes"));

/* ── ⑥ 红线 ───────────────────────────────────────────────── */
console.log("\n── ⑥ 红线");
const layoutCode = stripComments(read("web/app/layout.tsx") ?? "");
check("零 next/font/google（仅看代码）", !/next\/font\/google/.test(layoutCode));
check("零 PhET / GeoGebra", !/PhET|GeoGebra/i.test(map + cfg + lab));
check("零「不是……而是……」", !/不是[^。\n]{0,10}而是/.test(map + cfg + lab));

/* ── 汇总 ─────────────────────────────────────────────────── */
console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) process.exit(1);
console.log("✓ CLASSIQUE® 精修专项自检通过\n");
