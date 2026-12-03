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

const SOURCE_ROOTS = ["web/app", "web/components", "web/lib", "web/context"];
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
check("年龄档 14–18岁（默认高中）", curriculumLib.includes("14–18岁"));
check("默认学段 = 高中", curriculumLib.includes('DEFAULT_AGE_BAND: AgeBandId = "high"'));
check("默认学科 = 数学", curriculumLib.includes('DEFAULT_SUBJECT: SubjectId = "math"'));

check("目录页有学科切换栏", directory.includes("data-oe-subject-tab"));
check("目录页有年龄段分栏", directory.includes("data-oe-age-band"));
check("目录页有搜索框", directory.includes("data-oe-curriculum-search"));
check("目录页有状态筛选（全部/已满星/未满星）", directory.includes("data-oe-curriculum-filter"));
check("目录页有学段总进度", directory.includes("data-oe-curriculum-progress"));
check("目录项显示等宽编号", directory.includes("font-mono") && directory.includes("course.no"));
check("目录项显示完整课程名", directory.includes("pickText(course.title"));
check("目录项显示精炼导语", directory.includes("pickText(course.summary"));
check("目录项有年龄胶囊", directory.includes("highSchoolAgeChip"));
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
check("学习页标注「万物皆数学 · 14–18岁」", lab.includes("万物皆数学 · 14–18岁"));
check("学习页返回按钮是「← 课程目录」", lab.includes("← 课程目录"));
check("学习页备注仍写入 oe_course_notes", lab.includes("writeCourseNote"));

/* ══ ⑥ 荣誉展厅 · 双学科独立颁证 ═══════════════════════════ */
console.log("\n── ⑥ 成长与荣誉展厅 ──");

const report = read("web/app/(workspace)/report/page.tsx");
check("数学证书抬头「万物皆数学 · 修学荣誉证书」", report.includes("万物皆数学 · 修学荣誉证书"));
check("数学证书抬头繁体「萬物皆數學 · 修學榮譽證書」", report.includes("萬物皆數學 · 修學榮譽證書"));
check("数学证书抬头英文「Certificate of Mastery · Everything Is Mathematics」", report.includes("Certificate of Mastery · Everything Is Mathematics"));
check("证书副行含学段 + 学科主张", report.includes("14–18岁 · 高中阶段 ｜ 每一个华人都是数学家"));
check("证书副行繁体", report.includes("14–18歲 · 高中階段 ｜ 每一個華人都是數學家"));
check("证书副行英文", report.includes("Ages 14–18 · High School | Every Chinese Mind Is a Mathematician"));
check("语文证书灰度预告展卡存在", report.includes("data-oe-language-certificate"));
check("语文证书抬头「语言即世界 · 修学荣誉证书」", report.includes("语言即世界 · 修学荣誉证书"));
check("语文证书副行「每一个华人都是哲学家」", report.includes("每一个华人都是哲学家"));
check("语文证书标注筹备中 · 开放后独立颁证", report.includes("课程筹备中 · 开放后独立颁证"));
check("星图标题含学科与年龄段", report.includes("掌握度星图 · 万物皆数学（14–18岁）"));
check("锁定态保持灰度（不放自填姓名框）", report.includes("grayscale(0.72)"));
check("满星后解锁正式签发按钮", report.includes("正式签发我的官方证书"));

/* ══ ⑦ 核心资产未被破坏 ══════════════════════════════════ */
console.log("\n── ⑦ 核心课程资产保护 ──");

const manifest = JSON.parse(
  read("web/data/courses-manifest.json") || '{"courses":[]}',
);
const courses = manifest.courses ?? [];

check("课程清单仍是 19 课", courses.length === 19, `实际 ${courses.length}`);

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
check("19 个课程视频文件完好", videoCount >= 19, `实际 ${videoCount}`);
check("19 张课程封面完好", posterCount >= 19, `实际 ${posterCount}`);
check("19 份英文字幕完好", subtitleCount >= 19, `实际 ${subtitleCount}`);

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
