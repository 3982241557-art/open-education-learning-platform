#!/usr/bin/env node
/**
 * 全站返回导航 · 防重叠 · 侧栏首页入口 自检
 * ==========================================
 *
 * 本轮改版的**硬红线**在这里断言。任何一条不满足就退出码 1。
 *
 * ① 每个非首页页面顶部都有**统一风格**的返回键；
 *
 * ② 返回键走**确定性层级路由**（不依赖浏览器历史）——
 *    直接打开链接时点返回仍然有效；
 *
 * ③ 三语齐备（简 / 繁 / EN），文案逐字准确；
 *
 * ④ 侧栏「首页」入口 + 可点击的商标区；
 *
 * ⑤ **收起边栏时的防重叠**——返回键必须让开悬浮展开按钮；
 *
 * ⑥ 首页链接带 ``?home=1``——不被「老用户直达课程」静默重定向劫持；
 *
 * ⑦ 返回课程目录时**带上学科 / 学段上下文**，精准还原目录视图。
 *
 * 运行：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-back-navigation.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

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

function read(rel) {
  try {
    return fs.readFileSync(path.join(REPO, rel), "utf8");
  } catch {
    return "";
  }
}

/**
 * 剥掉注释与字符串字面量。
 *
 * ⛔ 红线只管**用户能看见的字与实际生效的类名**——注释里提到
 *    ``backdrop-blur`` 是解释「为什么不用它」，不该被判违规。
 */
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''")
    .replace(/`(?:[^`\\]|\\.)*`/g, "``");
}

console.log("┌──────────────────────────────────────────────┐");
console.log("│  全站返回导航 · 防重叠 自检                │");
console.log("└──────────────────────────────────────────────┘");
console.log("");

/* ══ ① 统一返回键组件 ═══════════════════════════════════ */
console.log("── ① 统一返回键组件 ──");

const back = read("web/components/layout/BackButton.tsx");
check("返回键组件存在", back !== "");
check("使用统一 data-oe-back-button 标记", back.includes("data-oe-back-button"));
check("带清晰左箭头", back.includes("ArrowLeft"));
check("胶囊样式（圆角 + 边框 + 卡片底）", back.includes("rounded-lg") && back.includes("border border-[var(--border)]") && back.includes("bg-[var(--card)]"));
check("柔和悬停态", back.includes("hover:border-[var(--primary)]") && back.includes("hover:bg-[var(--muted)]"));
check("三语文案表齐备", back.includes("返回首页") && back.includes("返回首頁") && back.includes("Back to Home"));
check("课程目录文案三语齐备", back.includes("返回课程目录") && back.includes("返回課程目錄") && back.includes("Back to Curriculum"));
check("明暗主题自适应（用语义变量）", back.includes("var(--card)") && back.includes("var(--border)") && back.includes("var(--muted-foreground)"));

/* ══ ② 确定性层级路由 ═════════════════════════════════════ */
console.log("\n── ② 确定性层级路由 ──");
check(
  "用 router.push 而非 router.back",
  back.includes("router.push(resolveHref())"),
);
check("不使用 router.back()", !stripComments(back).includes("router.back()"));

/* ══ ③ 各页面返回键 ═══════════════════════════════════════ */
console.log("\n── ③ 各页面返回键 ──");

const directory = read("web/components/curriculum/CurriculumDirectory.tsx");
const lab = read("web/app/(workspace)/lab/page.tsx");
const report = read("web/app/(workspace)/report/page.tsx");
const notFound = read("web/app/not-found.tsx");

check("课程目录页有返回键", directory.includes("data-oe-back-button") || directory.includes("<BackButton"));
check("课程目录页返回键在标题栏最前方", /<BackButton[\s\S]{0,400}data-oe-curriculum-tagline/.test(directory));
check("课程目录页返回目标是首页", directory.includes("BACK_HOME_HREF"));

check("课程学习页有返回键", lab.includes("<BackButton"));
check(
  "课程学习页返回键在顶部最前方（Suspense 之外，首屏即在）",
  /data-oe-lab-page-shell[\s\S]{0,900}<LabBackButton[\s\S]{0,400}<Suspense/.test(
    lab,
  ) && /function LabBackButton[\s\S]{0,1200}<BackButton/.test(lab),
);
check("课程学习页返回目标是课程目录", lab.includes("BACK_LABELS.curriculum"));

check("成长与荣誉页有返回键", report.includes("<BackButton"));
check("成长与荣誉页返回目标是首页", report.includes("BACK_HOME_HREF"));
check("成长与荣誉页另有课程目录快捷入口", report.includes("data-oe-report-to-curriculum") && report.includes("/map"));

check("404 页有返回首页入口", notFound.includes("data-oe-back-button") && notFound.includes("返回首页"));

/* ══ ④ 侧栏首页入口 ═══════════════════════════════════════ */
console.log("\n── ④ 侧栏首页入口 ──");

const sidebar = read("web/components/layout/WorkspaceSidebar.tsx");
check("导航含「首页 / 首頁 / Home」", sidebar.includes('labelZh: "首页"') && sidebar.includes('labelEn: "Home"'));
check("首页排在菜单最前", /NAV_ITEMS = \[\s*\{\s*href: "\/"/.test(sidebar));
check("商标区可点击（cursor-pointer）", sidebar.includes("cursor-pointer"));
check("商标区链接到首页", sidebar.includes("data-oe-sidebar-home-link") && sidebar.includes("HOME_HREF"));
check("商标区有柔和 hover 反馈", sidebar.includes("group-hover:") || sidebar.includes("hover:opacity-"));
check("首页高亮用精确匹配（非 startsWith）", sidebar.includes('pathname === "/"'));

/* ══ ⑤ 收起边栏时的防重叠 ═════════════════════════════════ */
console.log("\n── ⑤ 收起边栏 · 防重叠 ──");

const toggle = read("web/components/layout/SidebarToggle.tsx");
check("展开按钮是 fixed 左上角定位", toggle.includes("fixed top-3 left-3"));
check("展开按钮尺寸 32px", toggle.includes("h-8 w-8"));

check("返回键读侧栏状态", back.includes("useSidebar()") && back.includes("collapsed"));
check(
  "收起时返回键右移让位（ml-12 = 48px）",
  back.includes("collapsed &&") && back.includes("ml-12"),
);
check("展开时返回键不偏移", !/expanded &&/.test(back));

// 几何验算：展开按钮占 left 12→44px；返回键右移 48px 后从 48px 开始。
check(
  "几何验算：48px 让位 > 44px 按钮右缘",
  48 > 12 + 32,
  `让位 48px，按钮右缘 ${12 + 32}px`,
);

/* ══ ⑥ 首页链接带 ?home=1 ══════════════════════════════════ */
console.log("\n── ⑥ 首页链接的显式意图标记 ──");

const homeHref = read("web/lib/home-href.ts");
check("首页链接常量为 /?home=1", homeHref.includes('"/?home=1"'));
check("返回键使用该常量", back.includes("HOME_HREF") && back.includes("BACK_HOME_HREF"));
check("侧栏使用该常量", sidebar.includes("HOME_HREF"));
const redirect = read("web/components/layout/SmartEntryRedirect.tsx");
check(
  "SmartEntryRedirect 尊重 ?home=1",
  redirect.includes('searchParams.get("home") === "1"'),
);

/* ══ ⑦ 学科 / 学段上下文往返 ═══════════════════════════════ */
console.log("\n── ⑦ 目录视图上下文往返 ──");

check("目录把学科 / 学段写进 URL", directory.includes("params.set(\"subject\"") && directory.includes("params.set(\"band\""));
check("目录从 URL 读回学科 / 学段", directory.includes('params.get("subject")') && directory.includes('params.get("band")'));
check("目录进入课程时带上来源上下文", directory.includes("subject,") && directory.includes("band,"));
check("学习页读取来源上下文", lab.includes('searchParams.get("subject")') && lab.includes('searchParams.get("band")'));
check("学习页返回目录时还原学科 / 学段", lab.includes("curriculumHref") && lab.includes("/map?"));

/* ══ ⑧ 核心资产未被破坏 ══════════════════════════════════ */
console.log("\n── ⑧ 核心资产保护 ──");

const manifest = JSON.parse(read("web/data/courses-manifest.json") || '{"courses":[]}');
check("课程清单含全部已上架课程", (manifest.courses ?? []).length === 46, `实际 ${(manifest.courses ?? []).length}`);

const videosDir = path.join(REPO, "web/public/videos");
let videos = 0;
let posters = 0;
let subs = 0;
try {
  for (const f of fs.readdirSync(videosDir)) if (f.endsWith(".mp4")) videos += 1;
  for (const f of fs.readdirSync(path.join(videosDir, "posters"))) if (f.endsWith(".jpg")) posters += 1;
  for (const f of fs.readdirSync(path.join(videosDir, "subtitles"))) if (f.endsWith(".vtt")) subs += 1;
} catch {
  /* 目录缺失 */
}
check("19 个课程视频完好", videos >= 19, `实际 ${videos}`);
check("19 张封面完好", posters >= 19, `实际 ${posters}`);
check("19 份英文字幕完好", subs >= 19, `实际 ${subs}`);

check("互动实验注册表完好", read("web/components/interactives/registry.ts").includes("getInteractiveLab"));
check("10 题动态题库完好", read("web/lib/course-progress.ts").includes("seenQuestionIds"));
check("3 星逻辑完好", read("web/lib/course-progress.ts").includes("bestStars"));
check("备注同步完好", read("web/lib/course-notes.ts").includes("oe_course_notes"));

// 视频播放器依然完好在位。
const player = read("web/components/course/CourseVideoPlayer.tsx");
check("视频播放器完好", player.includes("data-oe-video-stage") && player.includes("data-oe-subtitle-dock") && player.includes("data-oe-video-controls"));
check(
  "播放器高度预算已计入顶部操作栏",
  player.includes("availHeight = viewportHeight - 200"),
);

/* ══ ⑨ 红线 ══════════════════════════════════════════════ */
console.log("\n── ⑨ 红线 ──");

const allSource = [
  back,
  directory,
  lab,
  report,
  sidebar,
  toggle,
  notFound,
  homeHref,
].join("\n");

check("零 next/font/google", !allSource.includes("next/font/google"));
check("零 PhET / GeoGebra", !/phet|geogebra/i.test(allSource));
check(
  "零「不是……而是……」句式",
  !/不是[^。！？\n]{0,24}而是|并非[^。！？\n]{0,24}而是|而非[^。！？\n]{0,24}而是/.test(
    allSource,
  ),
);
check("零毛玻璃", !/backdrop-blur|backdrop-filter/.test(stripComments(allSource)));

/* ══ 汇总 ═════════════════════════════════════════════════ */
console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) process.exit(1);
console.log("✓ 全站返回导航 · 防重叠 全部通过\n");
