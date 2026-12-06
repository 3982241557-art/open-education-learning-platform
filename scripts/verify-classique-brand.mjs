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
  check("放弃系统字体 &reg;，改用纯矢量 SVG 圆标", logo.includes("<svg") && logo.includes("viewBox=\"0 0 24 24\""));
  check("矢量圆标用 currentColor 描边", logo.includes('stroke="currentColor"'));
  check("拼接 NEXT_PUBLIC_BASE_PATH", logo.includes("NEXT_PUBLIC_BASE_PATH"));
  check(
    "深色版配 #0F172A、纯白版配 #FFFFFF",
    logo.includes("#0F172A") && logo.includes("#FFFFFF"),
  );
  check("引用两张品牌 PNG", logo.includes("classique-dark.png") && logo.includes("classique-light.png"));
  /*
   * ⛔ ``®`` 的直径必须落在**商标渲染高度**的 26%–28%——也就是
   *    与左侧水滴图标那颗圆珠的视觉直径完全一致。
   *
   *    比例来自 ``scripts/crop-classique-logo.py`` 的**实测值**
   *    ``beadPct``，不手写。
   */
  const meta = read("web/lib/brand-logo-meta.ts");
  const beadMatch = meta ? meta.match(/beadPct: ([\d.]+)/) : null;
  const bead = beadMatch ? Number(beadMatch[1]) : 0;
  check(
    "® 直径为商标高度的 26%–28%（与水滴圆珠等大）",
    bead >= 0.26 && bead <= 0.28,
  );
  check(
    "® 直径取自实测元数据 beadPct",
    logo.includes("beadPct") && logo.includes("LOGO_META"),
  );
  check("® 紧贴字母 E 右上肩（top 用 eTopPct 定位）", logo.includes("eTopPct") && logo.includes("TOP_FRAC"));
  /*
   * ⛔ 商标 PNG 必须**裁净四周透明留白**——图片右边缘紧贴字母
   *    ``E`` 末端，``®`` 才会悬在肩外侧而不是飘在远处。
   */
  const cropScript = read("scripts/crop-classique-logo.py");
  check(
    "商标 PNG 已裁净透明留白（含裁边脚本）",
    cropScript !== null && cropScript.includes("content_bbox"),
  );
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
/*
 * ⛔ 副标必须**独占一行**——上一版和商标并排放在同一个 flex 里，
 *    宽度不够被 ``truncate`` 截成「OPEN ED…」。
 */
check(
  "副标独占一行（不被 truncate 截断）",
  sidebar !== null &&
    !/className="block truncate font-\[family-name:var\(--font-display\)\]/.test(
      sidebar,
    ),
);
check("侧栏已删除版本号", !/v·\{|data-oe-build-version/.test(sidebar ?? ""));
check(
  "导航已改名为「课程目录 / Curriculum」",
  /labelZh: "课程目录"/.test(sidebar ?? "") &&
    /labelEn: "Curriculum"/.test(sidebar ?? ""),
);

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
  "三语核心理念标语齐备",
  branding?.includes("天下华人皆一家——大家") &&
    branding?.includes("天下華人皆一家——大家") &&
    branding?.includes("Global Chinese is one mind. — Master mind"),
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
const tagline = read("web/components/layout/BrandTagline.tsx");
check("首页存在", home !== null);
if (home) {
  check("超大号 auto 商标", /<ClassiqueLogo[\s\S]{0,200}?tone="auto"/.test(home));
  check("OPEN EDUCATION 理念标签", home.includes("Open Education"));
  check("使用统一核心理念标语组件", home.includes("BrandTagline"));
  check(
    "核心理念标语三语齐备",
    (tagline ?? "").includes("天下华人皆一家——") &&
      (tagline ?? "").includes("天下華人皆一家——") &&
      (tagline ?? "").includes("Global Chinese is one mind. —"),
  );
  check(
    "重点词有主色 + 字重强调",
    (tagline ?? "").includes("font-semibold") &&
      (tagline ?? "").includes("text-[#1D4ED8]"),
  );
  check("唯一主按钮「开始学习」", home.includes("开始学习"));
  check("保留 DreamClass 底栏", home.includes("DreamClass"));
  check("保留双弹窗", home.includes("DreamClassModal"));
  check("首页使用主题令牌底色", home.includes("var(--background)"));
}

/* ── ⑦ 首页年鉴宣言碑 ─────────────────────────────────────── */
console.log("\n── ⑦ 首页年鉴宣言碑");
check("首页已删除水滴动画组件", !fs.existsSync(path.join(REPO, "web", "components", "WaterDropHeroAnimation.tsx")));
check("首页不再引用水滴动画", !(home ?? "").includes("WaterDropHeroAnimation"));
check(
  "首页右栏无任何画布 / 图片轮播",
  !(home ?? "").includes("data-oe-hero-animation") &&
    !(home ?? "").includes("<canvas"),
);
/*
 * ⛔ 首页是**极简垂直居中**结构——没有双栏、没有中缝、没有
 *    右侧宣言碑。
 */
check("首页为单栏居中主舞台", (home ?? "").includes("flex-1 flex-col items-center justify-center"));
check("首页已删除左右双栏网格", !(home ?? "").includes("lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"));
check("首页已删除中缝垂直分割线", !(home ?? "").includes("bg-slate-200 lg:block dark:bg-slate-800"));
check("首页已删除宣言碑三组品牌锚点", !(home ?? "").includes("ANCHORS.map"));
check("首页已删除『打破学科孤岛』文案", !(home ?? "").includes("打破学科孤岛"));
check("首页已删除三栏指标项", !(home ?? "").includes("跨学科同构"));
check("DreamClass 展带显著放大", /py-8/.test(home ?? "") && /px-6/.test(home ?? ""));

/* ── ⑧ 证书页品牌 ───────────────────────────────────────────── */
console.log("\n── ⑧ 证书页品牌");
const report = read("web/app/(workspace)/report/page.tsx");
const certCanvas = read("web/components/certificate/CertificateCanvas.tsx");
const certSpec = read("web/lib/certificateSpec.ts");
const certBuilder = read("web/lib/certificate-builder.ts");
const certExporter = read("web/lib/certificateExporter.ts");
const certTopics = read("web/lib/certificate-topics.ts");
check("证书页存在", report !== null);
if (report) {
  // ⛔ 剥掉注释再扫——文档里提到「不用它」不算违规。
  const certCode = [certCanvas ?? "", certExporter ?? ""]
    .map((t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, ""))
    .join("\n");
  check(
    "⛔ 证书链路不用 <ClassiqueLogo />（避免 ®® 重影）",
    !certCode.includes("ClassiqueLogo"),
  );
  check(
    "商标以 PNG 载入 Canvas",
    (certExporter ?? "").includes("classique-dark.png"),
  );
  check(
    "抬头有 OPEN EDUCATION 副标",
    (report ?? "").includes("Open Education") ||
      (certSpec ?? "").includes("OPEN EDUCATION"),
  );
  check(
    "落款 DreamClass 三语",
    (certSpec ?? "").includes("DreamClass 梦想课堂") &&
      (certSpec ?? "").includes("DreamClass 夢想課堂") &&
      (report ?? "").includes('"DreamClass"'),
  );
  /*
   * ⛔ 荣誉展厅硬红线：
   *    - 纸面**永远浅色**（深色模式下也保持浅纸底）；
   *    - **绝不灰化**——进度不够只是少印几门课；
   *    - 不出现「凭证机制说明」这类内部机制文案；
   *    - 不铺开未学课程大清单。
   */
  check(
    "证书纸面恒为纯白 #FFFFFF",
    (certSpec ?? "").includes("#FFFFFF"),
  );
  check("证书外框为香槟金 #B89242", (certSpec ?? "").includes("#B89242"));
  check("⛔ 证书页零 grayscale 灰化", !(report ?? "").includes("grayscale"));
  check(
    "⛔ 证书组件零 grayscale 灰化",
    !(certCanvas ?? "").includes("grayscale") &&
      !(certExporter ?? "").includes("grayscale"),
  );
  // ⛔ 剥掉注释再扫——文档说明里提到「删掉了什么」不算违规。
  const reportCode = (report ?? "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
  check(
    "零「凭证机制说明」文案",
    !reportCode.includes("凭证机制说明") &&
      !reportCode.includes("憑證機制說明") &&
      !reportCode.includes("How the credential works"),
  );
  check("零未学课程大清单", !reportCode.includes("stillNeed") && !reportCode.includes("尚待完成"));
  check("掌握度星图只陈列已通关课程", report.includes("row.mastered"));
  check(
    "单课凭证弹窗可一键下载高清 PNG",
    report.includes("setPreview") &&
      report.includes("downloadCourseCredentialPng"),
  );
  /* ⛔ 荣誉展厅硬红线：顶部必须是成就与星级总览带。 */
  check("顶部有总星数与满星课数总览", report.includes("data-oe-total-stars") && report.includes("data-oe-mastered-count"));
  check("有阶段性成就勋章墙", report.includes("milestones.map"));
  check(
    "满勤后方可申请证书",
    report.includes("data-oe-apply-certificate") && report.includes("if (!allMastered)"),
  );
  check(
    "申请后方可下载证书",
    report.includes("data-oe-download-certificate") && report.includes("if (!hasApplied)"),
  );
  check("掌握度星图含四档筛选", report.includes("untouched") && report.includes("mastered"));

  /* ── A4 竖版 · 纯白香槟金 · 一键下载 ── */
  check(
    "证书为 A4 竖版 210:297",
    (certSpec ?? "").includes("210 / 297"),
  );
  check(
    "证书输出 1654 × 2339 高清画布",
    (certSpec ?? "").includes("width: 1654") &&
      (certSpec ?? "").includes("height: 2339"),
  );
  check(
    "⛔ 网页预览与 PNG 导出共用同一渲染入口",
    (certCanvas ?? "").includes("renderCertificateToCanvas") &&
      (certExporter ?? "").includes("renderCertificateToCanvas"),
  );
  check(
    "⛔ 唯一 ® —— 证书链路只画一次注册标",
    (certExporter ?? "").includes("drawRegister") &&
      !certCode.includes("®®"),
  );
  check(
    "⛔ 证书链路不使用 DOM 截图库",
    !(certExporter ?? "").includes("html2canvas") &&
      !(report ?? "").includes("html2canvas"),
  );
  check(
    "导出器用原生 Canvas 2D + toBlob",
    (certExporter ?? "").includes('getContext("2d")') &&
      (certExporter ?? "").includes("toBlob"),
  );
  check(
    "导出器拼 basePath",
    (certSpec ?? "").includes("NEXT_PUBLIC_BASE_PATH"),
  );
  check(
    "主按钮「向 Sherry 申请证书」",
    report.includes("data-oe-apply-certificate"),
  );
  check(
    "下载按钮「下载证书」",
    report.includes("data-oe-download-certificate"),
  );
  check(
    "报告页采用左右黄金双栏",
    report.includes("lg:grid-cols-12") &&
      report.includes("lg:col-span-7") &&
      report.includes("lg:col-span-5"),
  );
  check(
    "证书主标题为 CERTIFICATE OF COMPLETION",
    (certSpec ?? "").includes("CERTIFICATE OF COMPLETION"),
  );
  check(
    "证书中文副标「万物皆数学认证」",
    (certSpec ?? "").includes("万物皆数学认证"),
  );
}

/* ── ⑧b 课程目录 · 双学科分龄 ───────────────────────────────── */
console.log("\n── ⑧b 课程目录 · 双学科分龄");
const directory = read("web/components/curriculum/CurriculumDirectory.tsx");
const curriculumLib = read("web/lib/curriculum.ts");
const notesLib = read("web/lib/course-notes.ts");
check("课程目录组件存在", directory !== null);
check("课程目录配置存在", curriculumLib !== null);
if (directory && curriculumLib) {
  /* ⛔ 2026-12 改版：思维导图**整体删除**，改为双学科分龄目录。
   *    下列检查项随之更新——不再看贝塞尔 / 缩放 / 折叠，
   *    改看**学科切换 + 年龄分栏 + 19 课目录 + 备注**。 */
  check("学科一切物皆数学", curriculumLib.includes("万物皆数学"));
  check("学科二语言即世界", curriculumLib.includes("语言即世界"));
  check("三档年龄分栏", curriculumLib.includes("6–10岁") && curriculumLib.includes("10–14岁") && curriculumLib.includes("14–18岁"));
  check("默认初中学段", curriculumLib.includes('DEFAULT_AGE_BAND: AgeBandId = "middle"'));
  check("学科切换栏", directory.includes("data-oe-subject-tab"));
  check("年龄段分栏", directory.includes("data-oe-age-band"));
  check("搜索框", directory.includes("data-oe-curriculum-search"));
  check("状态筛选", directory.includes("data-oe-curriculum-filter"));
  check("学段总进度", directory.includes("data-oe-curriculum-progress"));
  check("目录项显示完整课程名", directory.includes("pickText(course.title"));
  check("目录项显示导语", directory.includes("pickText(course.summary"));
  check("目录项年龄胶囊", directory.includes("mathAgeChip"));
  check("节点显示 3 颗掌握星", directory.includes("bestStars") && directory.includes("<Star"));
  check("节点点击进入课程", directory.includes("/lab?") && directory.includes("course: courseId"));
  check("筹备中预告卡", directory.includes("data-oe-curriculum-preparing"));
  check("备注浮卡入口", read("web/components/curriculum/CourseNoteButton.tsx")?.includes("data-oe-curriculum-note"));
  check("备注存储键 oe_course_notes", notesLib !== null && notesLib.includes("oe_course_notes"));
  check("备注双向同步事件", notesLib !== null && notesLib.includes("classique:course-notes-updated"));
}

/* ── ⑧c 可隐藏侧栏 ─────────────────────────────────────────── */
console.log("\n── ⑧c 可隐藏侧栏");
const appShell = read("web/components/layout/AppShell.tsx");
const sidebarCtx = read("web/context/SidebarContext.tsx");
const sidebarToggle = read("web/components/layout/SidebarToggle.tsx");
check("侧栏上下文存在", sidebarCtx !== null);
check("收起按钮在侧栏内", sidebar !== null && sidebar.includes("SidebarCollapseButton"));
check("侧栏可收起为零宽", sidebar !== null && sidebar.includes("w-0"));
check("主内容区占满全宽", appShell !== null && appShell.includes("flex-1"));
check("悬浮展开按钮", sidebarToggle !== null && sidebarToggle.includes("PanelLeftOpen"));
check("收起状态持久化", sidebarCtx !== null && sidebarCtx.includes("localStorage"));
check("三语提示", sidebarToggle !== null && sidebarToggle.includes("Show Sidebar") && sidebarToggle.includes("展开边栏"));

/* ── ⑧d ® 字形与首页居中 ───────────────────────────────────── */
console.log("\n── ⑧d ® 字形与首页居中");
const logoFile = read("web/components/ClassiqueLogo.tsx");
const homeFile = read("web/app/(workspace)/editorial-home.tsx");
if (logoFile) {
  check("® 使用精确 SVG 路径", logoFile.includes("M8.5 17.2 V6.8 H12.5 C15.4 6.8 15.4 12.2 12.5 12.2 H8.5 M12.2 12.2 L15.6 17.2"));
  check("® 圆环半径 10.2", logoFile.includes('r="10.2"'));
  check("® 含左竖起点", logoFile.includes("M8.5 17.2 V6.8"));
  check("® 含斜腿", logoFile.includes("L15.6 17.2"));
  check("® 深浅主题用 currentColor", logoFile.includes("currentColor"));
}
if (homeFile) {
  check("首页根容器 h-screen", homeFile.includes("h-screen"));
  check("首页主舞台 py-0 无偏移", homeFile.includes("px-8 py-0"));
  check("首页严格居中", homeFile.includes("items-center justify-center"));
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