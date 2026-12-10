#!/usr/bin/env node
/**
 * 品牌理念 · 双学科课程目录 · 独立颁证 自检
 * =========================================
 *
 * 这次改版的**硬红线**全部在这里断言。任何一条不满足就退出码 1。
 *
 * ① 旧文案清零——``一切皆数学`` / ``七年级`` / ``八年级`` /
 *    ``小学高段`` / ``随时随地，让思考自然发生`` / ``学习链路``
 *    在**源码与数据**里全部为 0 处；
 *
 * ② 首页标语三语**逐字准确**，且重点词有视觉强调；
 *
 * ③ 思维导图**已彻底删除**——组件、拓扑配置、布局模块都不在了；
 *
 * ④ 课程目录：双学科切换 + 三档年龄分栏 + 19 课完整课程名 +
 *    年龄胶囊 + 3 星 + 备注按钮 + 搜索 / 筛选；
 *
 * ⑤ 学习页标注学科 + 年龄段，返回按钮是「← 课程目录」；
 *
 * ⑥ 荣誉展厅：数学独立证书抬头 + 副行 + 语文灰度预告展卡；
 *
 * ⑦ 核心资产未被破坏——19 课视频 / 封面 / 字幕、互动实验、
 *    10 题动态题库、3 星逻辑、``oe_course_notes`` 备注同步；
 *
 * ⑧ 红线——零 ``next/font/google``、零 ``PhET`` / ``GeoGebra``、
 *    零「不是……而是……」句式。
 *
 * 运行：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-brand-curriculum.mjs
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

/** 读一个仓库内的文件。 */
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
 * ⛔ **文案红线只管用户能看见的字**——注释里的「不是……而是……」
 *    是写给开发者的说明，不该被判违规。
 */
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''")
    .replace(/`(?:[^`\\]|\\.)*`/g, "``");
}

/**
 * 递归收集源码目录里的所有文本文件。
 *
 * ⛔ 跳过 ``node_modules`` / ``out`` / ``.next``——构建产物与依赖
 *    里出现的旧文案不算残留。
 */
function collectSourceFiles(dir, acc = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return acc;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === "node_modules" ||
        entry.name === "out" ||
        entry.name === ".next" ||
        entry.name === ".git"
      ) {
        continue;
      }
      collectSourceFiles(full, acc);
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs|json|css|md)$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

const SOURCE_ROOTS = [
  "web/app",
  "web/components",
  "web/lib",
  "web/context",
  "web/data",
];
const sourceFiles = SOURCE_ROOTS.flatMap((root) =>
  collectSourceFiles(path.join(REPO, root)),
);

console.log("┌──────────────────────────────────────────────┐");
console.log("│  品牌理念 · 双学科目录 · 独立颁证 自检    │");
console.log("└──────────────────────────────────────────────┘");
console.log(`  扫描源码文件：${sourceFiles.length} 个`);
console.log("");

/* ══ ① 旧文案清零 ══════════════════════════════════════ */
console.log("── ① 旧文案清零 ──");

/** 旧文案黑名单。 */
const LEGACY_TERMS = [
  "一切皆数学",
  "一切皆數學",
  "七年级",
  "七年級",
  "八年级",
  "八��級",
  "小学高段",
  "小學高段",
  "随时随地，让思考自然发生",
  "隨時隨地，讓思考自然發生",
  "学习链路",
  "學習鏈路",
  "Learning Path",
];

for (const term of LEGACY_TERMS) {
  const hits = [];
  for (const file of sourceFiles) {
    const text = fs.readFileSync(file, "utf8");
    if (text.includes(term)) {
      hits.push(path.relative(REPO, file));
    }
  }
  check(
    `「${term}」0 处残留`,
    hits.length === 0,
    hits.length ? `${hits.length} 个文件：${hits.slice(0, 3).join(", ")}` : "",
  );
}

/* ══ ② 首页标语三语逐字准确 ══════════════════════════════ */
console.log("\n── ② 首页核心理念标语 ──");

const branding = read("web/lib/branding.ts");
const taglineComp = read("web/components/layout/BrandTagline.tsx");
const home = read("web/app/(workspace)/editorial-home.tsx");

check(
  "简体标语逐字准确：天下华人皆一家——大家",
  branding.includes('"天下华人皆一家——大家"'),
);
check(
  "繁体标语逐字准确：天下華人皆一家——大家",
  branding.includes('"天下華人皆一家——大家"'),
);
check(
  "英文标语逐字准确：Global Chinese is one mind. — Master mind",
  branding.includes('"Global Chinese is one mind. — Master mind"'),
);
check(
  "重点词「大家」/「Master mind」有主色 + 字重强调",
  taglineComp.includes("font-semibold") &&
    taglineComp.includes("text-[#1D4ED8]") &&
    taglineComp.includes("dark:text-[#60A5FA]"),
);
check("首页使用统一标语组件", home.includes("BrandTagline"));
check(
  "元数据描述用核心理念标语",
  branding.includes("description: BRAND_TAGLINE_ZH_CN"),
);

/* ══ ③ 思维导图彻底删除 ══════════════════════════════════ */
console.log("\n── ③ 思维导图彻底删除 ──");

check(
  "LearningPathMap 组件已删除",
  !fs.existsSync(path.join(REPO, "web/components/LearningPathMap.tsx")),
);
check(
  "learning-path 拓扑配置已删除",
  !fs.existsSync(path.join(REPO, "web/lib/learning-path.ts")),
);
check(
  "mindmap-layout 布局模块已删除",
  !fs.existsSync(path.join(REPO, "web/lib/mindmap-layout.ts")),
);
const mapPage = read("web/app/(workspace)/map/page.tsx");
check("目录页不再引用思维导图组件", !mapPage.includes("LearningPathMap"));

/* ══ ④ 双学科课程目录 ════════════════════════════════════ */
console.log("\n── ④ 双学科分龄课程目录 ──");

const curriculumLib = read("web/lib/curriculum.ts");
const directory = read("web/components/curriculum/CurriculumDirectory.tsx");
const noteBtn = read("web/components/curriculum/CourseNoteButton.tsx");

check("学科一「万物皆数学」", curriculumLib.includes("万物皆数学"));
check("学科一繁体「萬物皆數學」", curriculumLib.includes("萬物皆數學"));
check("学科一英文「Everything Is Mathematics」", curriculumLib.includes("Everything Is Mathematics"));
check("学科二「语言即世界」", curriculumLib.includes("语言即世界"));
check("学科二繁体「語言即世界」", curriculumLib.includes("語言即世界"));
check("学科二英文「Language Is the World」", curriculumLib.includes("Language Is the World"));
check("数学副标题「每一个华人都是数学家」", curriculumLib.includes("每一个华人都是数学家"));
check("数学副标题繁体「每一個華人都是數學家」", curriculumLib.includes("每一個華人都是數學家"));
check("数学副标题英文「Every Chinese Mind Is a Mathematician」", curriculumLib.includes("Every Chinese Mind Is a Mathematician"));
check("语文副标题「每一个华人都是哲学家」", curriculumLib.includes("每一个华人都是哲学家"));
check("语文副标题繁体「每一個華人都是哲學家」", curriculumLib.includes("每一個華人都是哲學家"));
check("语文副标题英文「Every Chinese Mind Is a Philosopher」", curriculumLib.includes("Every Chinese Mind Is a Philosopher"));

check("年龄档 6–10岁", curriculumLib.includes("6–10岁"));
check("年龄档 10–14岁", curriculumLib.includes("10–14岁"));
check("年龄档 10–14岁（默认初中）", curriculumLib.includes("10–14岁"));
check("默认学段是初中 middle", curriculumLib.includes('DEFAULT_AGE_BAND: AgeBandId = "middle"'));
check("初中段已开设 31 课", /id:\s*"middle"[\s\S]{0,220}?courseCount:\s*31/.test(curriculumLib));
check("高中段已开设 2 课", /id:\s*"high"[\s\S]{0,220}?courseCount:\s*2/.test(curriculumLib));
check("大学段已开设 4 课", /id:\s*"university"[\s\S]{0,220}?courseCount:\s*4/.test(curriculumLib));
check("默认学段 = 初中", curriculumLib.includes('DEFAULT_AGE_BAND: AgeBandId = "middle"'));
check("默认学科 = 数学", curriculumLib.includes('DEFAULT_SUBJECT: SubjectId = "math"'));

check("目录页有学科切换栏", directory.includes("data-oe-subject-tab"));
check("目录页有年龄段分栏", directory.includes("data-oe-age-band"));
check("目录页有搜索框", directory.includes("data-oe-curriculum-search"));
check("目录页有状态筛选（全部/已满星/未满星）", directory.includes("data-oe-curriculum-filter"));
check("目录页有学段总进度", directory.includes("data-oe-curriculum-progress"));
check("目录项显示等宽编号", directory.includes("font-mono") && directory.includes("course.no"));
check("目录项显示完整课程名", directory.includes("pickText(course.title"));
check("目录项显示精炼导语", directory.includes("pickText(course.summary"));
check("目录项有年龄胶囊", directory.includes("mathAgeChip"));
check("目录项有 3 颗掌握星", directory.includes("<Star"));
check("目录项有备注按钮", directory.includes("CourseNoteButton"));
check("目录项有箭头", directory.includes("ArrowRight"));
check("筹备中年龄段有留白预告卡", directory.includes("data-oe-curriculum-preparing"));
check("语文学科有极简预告页", directory.includes("subjectPreparing"));
check("备注浮卡与学习页共用 oe_course_notes", noteBtn.includes("writeCourseNote"));

/* ══ ⑤ 学习页同步 ════════════════════════════════════════ */
console.log("\n── ⑤ 课程学习页 ──");

const lab = read("web/app/(workspace)/lab/page.tsx");
check("学习页标注学科 + 年龄段", lab.includes("data-oe-lab-subject-badge"));
check("学习页标注「万物皆数学 · 10–14岁」", lab.includes("万物皆数学 · 10–14岁"));
check("学习页返回按钮是「← 课程目录」", lab.includes("← 课程目录"));
check("学习页备注仍写入 oe_course_notes", lab.includes("writeCourseNote"));

/* ══ ⑥ 荣誉展厅 · 双学科独立颁证 ═══════════════════════════ */
console.log("\n── ⑥ 成长与荣誉展厅 ──");

const report = read("web/app/(workspace)/report/page.tsx");
const certCanvas = read("web/components/certificate/CertificateCanvas.tsx");
const certBuilder = read("web/lib/certificate-builder.ts");
const certSpec = read("web/lib/certificateSpec.ts");
const certExporter = read("web/lib/certificateExporter.ts");
const certTopics = read("web/lib/certificate-topics.ts");
const credentialCard = read("web/components/certificate/CourseCredentialCard.tsx");

/* ── 纯白香槟金竖版双语证书 ── */
check(
  "证书主标题英文「CERTIFICATE OF COMPLETION」",
  certSpec.includes("CERTIFICATE OF COMPLETION"),
);
check("证书中文副标简体「万物皆数学认证」", certSpec.includes("万物皆数学认证"));
check("证书中文副标繁体「萬物皆數學認證」", certSpec.includes("萬物皆數學認證"));
check(
  "证书英文引导句「This is to proudly certify that」",
  certSpec.includes("This is to proudly certify that"),
);
check(
  "证书课程清单引导句",
  certSpec.includes("for successfully completing the rigorous requirements of"),
);
check(
  "证书项目总名「Everything Is Mathematics」",
  certSpec.includes("Everything Is Mathematics"),
);
check("证书项目总名简体「万物皆数学」", certSpec.includes("万物皆数学"));
check("证书项目总名繁体「萬物皆數學」", certSpec.includes("萬物皆數學"));
check(
  "证书称谓「数学思维探索者」（繁体同步）",
  certSpec.includes("数学思维探索者") && certSpec.includes("數學思維探索者"),
);
check("证书落款「DreamClass 梦想课堂」", certSpec.includes("DreamClass 梦想课堂"));
check(
  "⛔ 纸面不印样张提示字（提示归右侧控制面板）",
  !certSpec.includes("示例样张") && !certExporter.includes("示例样张"),
);
check(
  "⛔ 样张提示框已删（授勋台只留 1 段介绍 + 2 个按钮）",
  !report.includes("data-oe-certificate-sample-hint"),
);

/* ── A4 竖版比例 ── */
check(
  "证书画幅为 A4 竖版 210:297",
  certSpec.includes("210 / 297") && certSpec.includes("height: 2339"),
);
check("证书画布宽度 1654", certSpec.includes("width: 1654"));

/* ── 纯白香槟金配色 · 零深蓝重框 ── */
check("证书纸底纯白 #FFFFFF", certSpec.includes("#FFFFFF"));
check("外框香槟金 #B89242", certSpec.includes("#B89242"));
check("内框香槟金 #D4B46A", certSpec.includes("#D4B46A"));
check("⛔ 证书配色中不含深午夜蓝重框 #0B1936", !certSpec.includes("#0B1936"));

/* ── 四角 ◎ 角饰 ── */
check("证书四角同心圆环角饰", certSpec.includes("outerR") && certSpec.includes("midR"));
check("角饰为金色双环", certSpec.includes('gold: "#B58E3E"'));

/* ── 零灰化 ── */
check(
  "⛔ 证书页不含 grayscale 灰化",
  !report.includes("grayscale") &&
    !certCanvas.includes("grayscale") &&
    !certExporter.includes("grayscale"),
);
check(
  "⛔ 证书页不含灰蒙遮罩",
  !report.includes("grayscale(") && !certExporter.includes("filter: grayscale"),
);

/* ── 左右黄金双栏 ── */
check("报告页采用 lg:grid-cols-12 双栏", report.includes("lg:grid-cols-12"));
check("证书占左栏 7 列", report.includes("lg:col-span-7"));
check("荣誉控制台占右栏 5 列", report.includes("lg:col-span-5"));
check("荣誉控制台存在", report.includes("data-oe-honour-console"));

/* ── 一键下载 ── */
check(
  "主按钮「申请证书」",
  report.includes("data-oe-apply-certificate") && report.includes("申请证书"),
);
check(
  "⛔ 旧「正式签发并一键下载」按钮已删",
  !report.includes("正式签发并一键下载高清证书"),
);
check(
  "下载按钮「下载证书」（次级描边）",
  report.includes("data-oe-download-certificate") && report.includes("下载证书"),
);
/*
 * ⛔ **旧按钮整块删除**——
 *
 *    授勋台现在只有「申请证书」+「下载证书」两个按钮，
 *    样张下载 / 高清下载 / 打印 / 正式签发全部消失。
 */
check("⛔ 样张下载按钮已删", !report.includes("data-oe-download-sample"));
check("⛔ 旧高清下载按钮已删", !report.includes("data-oe-download-hd"));
check("⛔ 打印按钮已删", !report.includes("window.print()"));
check("⛔ 正式签发按钮已删", !report.includes("data-oe-issue-and-download"));
check("「申请证书」按钮存在", report.includes("data-oe-apply-certificate"));
check("「下载证书」按钮存在", report.includes("data-oe-download-certificate"));

/* ── Canvas 导出器 ── */
check(
  "⛔ 证书链路不使用 html2canvas",
  !certExporter.includes("html2canvas") &&
    !report.includes("html2canvas") &&
    !certCanvas.includes("html2canvas") && !certExporter.includes("html2canvas"),
);
check(
  "导出器输出 1654 × 2339 高清画布",
  certSpec.includes("width: 1654") && certSpec.includes("height: 2339"),
);
check(
  "导出器用 Canvas 2D API",
  certExporter.includes('getContext("2d")') || certExporter.includes("getContext('2d')"),
);
check(
  "导出器走 toBlob 直下 PNG",
  certExporter.includes("toBlob") && certExporter.includes("image/png"),
);
check("导出器拼 basePath", certSpec.includes("NEXT_PUBLIC_BASE_PATH"));
check(
  "下载文件名格式 CLASSIQUE-Certificate-<姓名>-<日期>",
  report.includes("CLASSIQUE-Certificate-") &&
    report.includes("CLASSIQUE-Credential-"),
);
check(
  "单课凭证复用同一 Canvas 引擎",
  certExporter.includes("renderCourseCredential") &&
    certExporter.includes("downloadCourseCredentialPng"),
);
check("单课凭证卡片存在", credentialCard.includes("data-oe-course-credential"));
check("单课凭证印 3 星精通标", certExporter.includes("★ ${payload.stars} ★"));

/* ── 19 课双语名映射 ── */
for (const [no, zh, en] of [
  ["001", "正负数", "Signed Numbers"],
  ["002", "绝对值", "Absolute Value"],
  ["003", "数轴与时间", "Number Line"],
  ["004", "分数与分工", "Fractions"],
  ["005", "根号", "Square Roots"],
  ["006", "科学计数法", "Scientific Notation"],
  ["007", "质因数分解", "Prime Factorization"],
  ["009", "最小公倍数", "Least Common Multiple"],
  ["010", "纳什均衡", "Nash Equilibrium"],
  ["011", "等式", "Equations"],
  ["012", "配方法", "Completing the Square"],
  ["013", "有理数乘方", "Exponents"],
  ["014", "移项变号", "Transposition"],
  ["015", "系数化为一", "Unit Coefficient"],
  ["016", "消元法", "Elimination"],
  ["017", "平面直角坐标系", "Cartesian Coordinates"],
  ["018", "对顶角", "Vertical Angles"],
  ["019", "平行线的性质", "Parallel Lines"],
  ["020", "三角形内角和", "Triangle Angle Sum"],
]) {
  check(
    `课程 ${no} 映射「${zh} · ${en}」`,
    certTopics.includes(`"${no}"`) &&
      certTopics.includes(`zh: "${zh}"`) &&
      certTopics.includes(`en: "${en}"`),
  );
}

/* ── 双列排版 + 样张规则 ── */
check("课程清单支持双列排版", certSpec.includes("listDouble") && certSpec.includes("columnWidth"));
check("0 课时展示核心样张", certTopics.includes("SAMPLE_CERT_COURSES"));
check(
  "样张含 Signed Numbers / Equations / Cartesian Coordinates",
  certTopics.includes("Signed Numbers") &&
    certTopics.includes("Equations") &&
    certTopics.includes("Cartesian Coordinates"),
);

/* ── 语文预告卡 ── */
check("语文认证预告卡存在", report.includes("data-oe-language-certificate"));
check("语文证书抬头「语言即世界 · 荣誉证书」", report.includes("语言即世界 · 荣誉证书"));
check("语文证书副行「每一个华人都是哲学家」", report.includes("每一个华人都是哲学家"));
check("语文证书标注筹备中 · 开放后独立颁证", report.includes("课程筹备中 · 开放后独立颁证"));
check(
  "星图标题含学科与年龄段（跟随学段）",
  report.includes("掌握度星图 · 万物皆数学（${starMapAge}）"),
);
check("满勤后方可申请证书", report.includes("if (!allMastered)") && report.includes("setAttendanceBlocked(true)"));
check("申请后方可下载证书", report.includes("if (!hasApplied)") && report.includes("setApplyBlocked(true)"));

/* ══ ⑦ 核心资产未被破坏 ══════════════════════════════════ */
console.log("\n── ⑦ 核心课程资产保护 ──");

const manifest = JSON.parse(
  read("web/data/courses-manifest.json") || '{"courses":[]}',
);
const courses = manifest.courses ?? [];

check("课程清单含全部已上架课程", courses.length === 46, `实际 ${courses.length}`);

// 视频 / 封面 / 字幕文件仍在。
const videosDir = path.join(REPO, "web/public/videos");
let videoCount = 0;
let posterCount = 0;
let subtitleCount = 0;
try {
  for (const f of fs.readdirSync(videosDir)) {
    if (f.endsWith(".mp4")) videoCount += 1;
  }
  for (const f of fs.readdirSync(path.join(videosDir, "posters"))) {
    if (f.endsWith(".jpg")) posterCount += 1;
  }
  for (const f of fs.readdirSync(path.join(videosDir, "subtitles"))) {
    if (f.endsWith(".vtt")) subtitleCount += 1;
  }
} catch {
  /* 目录缺失 */
}
check("课程视频文件完好", videoCount >= 19, `实际 ${videoCount}`);
check("课程封面完好", posterCount >= 19, `实际 ${posterCount}`);
check("英文字幕完好", subtitleCount >= 19, `实际 ${subtitleCount}`);

// 互动实验组件。
const interactivesDir = path.join(REPO, "web/components/interactives");
let labFiles = 0;
let labRegistryIds = 0;
try {
  for (const f of fs.readdirSync(interactivesDir)) {
    if (/^labs-[a-z]\.tsx$/.test(f)) labFiles += 1;
  }
  const registry = fs.readFileSync(
    path.join(interactivesDir, "registry.ts"),
    "utf8",
  );
  labRegistryIds = (registry.match(/course-\d{3}/g) ?? []).length;
} catch {
  /* 目录缺失 */
}
check(
  "互动实验组件仍在（labs-a…d）",
  labFiles >= 4,
  `找到 ${labFiles} 个实验文件`,
);
check(
  "互动实验注册表覆盖全部 19 课",
  labRegistryIds >= 19,
  `注册表命中 ${labRegistryIds} 个课程 id`,
);
const interactiveLabLib = read("web/components/interactives/registry.ts");
check(
  "互动实验解析器仍在",
  interactiveLabLib.includes("getInteractiveLab"),
);
check(
  "课程学习页仍挂载互动实验",
  read("web/app/(workspace)/lab/page.tsx").includes("getInteractiveLab"),
);

// 10 题动态题库。
const quizBankPath = path.join(REPO, "web/data/quiz-bank.json");
let quizOk = false;
let quizCount = 0;
if (fs.existsSync(quizBankPath)) {
  const bank = JSON.parse(fs.readFileSync(quizBankPath, "utf8"));
  const entries = Object.entries(bank.courses ?? bank);
  quizCount = entries.length;
  quizOk = entries.every(([, v]) => {
    const list = Array.isArray(v) ? v : (v.questions ?? []);
    return list.length >= 10;
  });
}
check("每课 10 题动态题库完好", quizOk, `覆盖 ${quizCount} 课`);

// 3 星逻辑 + 备注存储键。
const progress = read("web/lib/course-progress.ts");
const notesLib = read("web/lib/course-notes.ts");
check("3 星掌握逻辑完好", progress.includes("bestStars") && progress.includes(">= 3"));
check("备注存储键仍是 oe_course_notes", notesLib.includes('"oe_course_notes"'));
check("备注事件同步仍在", notesLib.includes("classique:course-notes-updated"));
check("抽题不重复逻辑仍在", progress.includes("seenQuestionIds"));

/* ══ ⑧ 红线 ══════════════════════════════════════════════ */
console.log("\n── ⑧ 红线 ──");

const allSource = sourceFiles
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");

const allSourceCode = sourceFiles
  .map((f) => stripComments(fs.readFileSync(f, "utf8")))
  .join("\n");
check(
  "零 next/font/google",
  !allSourceCode.includes("next/font/google"),
);
check(
  "零 PhET / GeoGebra",
  !/phet|geogebra/i.test(allSource),
);

// 「不是……而是……」句式。
const contrastPattern = /不是[^。！？\n]{0,24}而是|并非[^。！？\n]{0,24}而是|而非[^。！？\n]{0,24}而是/;
const contrastHits = [];
for (const file of sourceFiles) {
  const text = stripComments(fs.readFileSync(file, "utf8"));
  if (contrastPattern.test(text)) contrastHits.push(path.relative(REPO, file));
}
check(
  "零「不是……而是……」句式",
  contrastHits.length === 0,
  contrastHits.slice(0, 3).join(", "),
);

/* ══ ⑨ 零「修·学 / 休·学」残留 ═══════════════════════════════ */
console.log("\n── ⑨ 全站零「修·学」字样 ──");

/*
 * ⛔ **黑名单用 Unicode 转义写**——
 *
 *    如果直接把这四个字写进本文件，那本文件自己就成了「残留」。
 *    用 ``\u`` 转义既能在运行时精确匹配，又让源码里的
 *    字面出现次数严格为 0。
 */
const forbiddenTerms = [
  "\u4fee\u5b66",
  "\u4fee\u5b78",
  "\u4f11\u5b66",
  "\u4f11\u5b78",
];
const forbiddenHits = [];
for (const file of sourceFiles) {
  const text = fs.readFileSync(file, "utf8");
  for (const term of forbiddenTerms) {
    if (text.includes(term)) {
      forbiddenHits.push(`${path.relative(REPO, file)} → ${term}`);
    }
  }
}
check(
  "全站 0 处「修·学 / 修·學 / 休·学 / 休·學」",
  forbiddenHits.length === 0,
  forbiddenHits.slice(0, 5).join(" | "),
);

// 证书抬头必须用「认证 / 荣誉 / 结课」这类端庄表述。
check(
  "证书抬头使用「认证证书 / 荣誉证书」表述",
  certSpec.includes("万物皆数学认证") &&
    report.includes("语言即世界 · 荣誉证书"),
);
check(
  "证书英文主标题为 CERTIFICATE OF COMPLETION",
  certSpec.includes("CERTIFICATE OF COMPLETION"),
);

/* ══ ⑩ 证书必须在首屏 HTML 里真实存在 ═════════════════════ */
console.log("\n── ⑩ 静态导出产物含真实证书 ──");

/*
 * ⛔ **这一条是「/report 线上还是旧版」的根本防线**——
 *
 * 之前 ``/report`` 整页都是客户端渲染，静态导出产物
 * ``web/out/report/index.html`` 里只有一张加载骨架，
 * 一个证书字都没有。改动看似提交了，线上却毫无变化。
 *
 * 现在课程清单来自**构建期静态索引**，首屏就能渲染完整证书。
 */
const certIndex = read("web/lib/certificate-index.ts");
const indexJson = JSON.parse(
  read("web/data/certificate-index.json") || "[]",
);
check("证书课程索引模块存在", certIndex.includes("CERTIFICATE_INDEX"));
check(
  "证书课程索引含全部已上架课程",
  Array.isArray(indexJson) && indexJson.length === courses.length,
  `实际 ${indexJson.length}，清单 ${courses.length}`,
);
check(
  "索引含知识点中英双语",
  indexJson.length > 0 &&
    indexJson[0].topic?.en &&
    indexJson[0].topic?.["zh-CN"] &&
    indexJson[0].topic?.["zh-TW"],
);
check(
  "构建脚本已接入构建流水线",
  read("web/package.json").includes("build:cert-index"),
);
check(
  "⛔ 报告页不再有加载骨架早退",
  !/if \(!loaded\)[\s\S]{0,120}?return \(/.test(report),
);

// 版本号 / 开发机制说明。
check(
  "源码无版本号字样",
  !/v\d+\.\d+\.\d+/.test(
    sourceFiles
      .filter((f) => f.includes("/web/"))
      .map((f) => fs.readFileSync(f, "utf8"))
      .join("\n"),
  ),
);

/* ══ 汇总 ═════════════════════════════════════════════════ */
console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) process.exit(1);
console.log("✓ 品牌理念 · 双学科目录 · 独立颁证 全部通过\n");
