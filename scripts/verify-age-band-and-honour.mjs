#!/usr/bin/env node
/**
 * 学段迁移 · 荣誉授勋台 · 学习页布局 · 自检
 * ============================================
 *
 * 三条链路的硬红线自检：
 *
 * 1. **任务一 · 学段迁移**——19 门数学课全部归入「10–14岁 初中」，
 *    高中段转为「筹备中」，默认选中初中；
 * 2. **任务二 · 荣誉授勋台**——右侧只剩 **1 段介绍 + 2 个按钮**，
 *    申请前置全勤校验、下载前置已申请，两道拦截都在；
 * 3. **任务三 · 学习页布局**——不再居中收窄、右栏吃掉剩余宽度、
 *    「交互设计构思」整块删除、Tab 与正文零裁切。
 *
 * 用法：``node scripts/verify-age-band-and-honour.mjs``
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

let failed = 0;
let passed = 0;

function check(label, ok) {
  if (ok) {
    passed += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failed += 1;
    console.log(`  ✗ ${label}`);
  }
}

function read(rel) {
  const file = path.join(REPO, rel);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

/** 剥掉注释——文档里提到「删掉了什么」不算违规。 */
function code(rel) {
  return (read(rel) ?? "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
}

/* ══════════════════════════════════════════════════════════════
   ① 任务一 · 学段迁移
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ① 学段架构（初中 / 高中 / 大学 三学段已开设）");

const curriculum = read("web/lib/curriculum.ts");
const directory = code("web/components/curriculum/CurriculumDirectory.tsx");
const lab = code("web/app/(workspace)/lab/page.tsx");
const report = code("web/app/(workspace)/report/page.tsx");
const spec = read("web/lib/certificateSpec.ts");

check("curriculum.ts 存在", curriculum !== null);

if (curriculum) {
  // 初中段：31 课、已开设。
  check(
    "「10–14岁 初中」已开设 31 课",
    /id:\s*"middle"[\s\S]{0,220}?ageZh:\s*"10–14岁"[\s\S]{0,220}?courseCount:\s*31/.test(
      curriculum,
    ),
  );
  // 高中段：2 课、已开设。
  check(
    "「14–18岁 高中」已开设 2 课",
    /id:\s*"high"[\s\S]{0,220}?ageZh:\s*"14–18岁"[\s\S]{0,220}?courseCount:\s*2/.test(
      curriculum,
    ),
  );
  // 大学段：4 课、已开设。
  check(
    "「18岁+ 大学」已开设 4 课",
    /id:\s*"university"[\s\S]{0,220}?ageZh:\s*"18岁\+"[\s\S]{0,220}?courseCount:\s*4/.test(
      curriculum,
    ),
  );
  // 小学段不变。
  check(
    "「6–10岁 小学」仍是 0 课（筹备中）",
    /id:\s*"primary"[\s\S]{0,220}?ageZh:\s*"6–10岁"[\s\S]{0,220}?courseCount:\s*0/.test(
      curriculum,
    ),
  );
  check("默认学段是 middle（初中）", curriculum.includes('DEFAULT_AGE_BAND: AgeBandId = "middle"'));
  check("已开设学段常量是 middle", curriculum.includes('OPEN_MATH_BAND: AgeBandId = "middle"'));
  check("年龄胶囊返回 10–14 岁", curriculum.includes('return "10–14岁"') && curriculum.includes('return "Ages 10–14"'));
  check("⛔ 旧的 highSchoolAgeChip 已移除", !curriculum.includes("highSchoolAgeChip"));
}

if (directory) {
  check("目录页用新的 mathAgeChip", directory.includes("mathAgeChip"));
  check("⛔ 目录页不再引用 highSchoolAgeChip", !directory.includes("highSchoolAgeChip"));
  check("学段 Tab 仍按 AGE_BANDS 渲染", directory.includes("AGE_BANDS.map"));
  check("筹备中学段走空状态", directory.includes("bandPrepared"));
  check("已开设学段显示课程数徽标", directory.includes("item.courseCount"));
}

if (lab) {
  check("学习页学段徽章是 10–14 岁", lab.includes("Ages 10–14") && lab.includes("万物皆数学 · 10–14岁"));
  check("⛔ 学习页不再出现 14–18 岁徽章", !lab.includes("Ages 14–18") && !lab.includes("万物皆数学 · 14–18岁"));
  check(
    "返回目录保留已开设学段（含大学）",
    /originBand === "primary"[\s\S]{0,120}?originBand === "university"/.test(lab),
  );
}

if (report) {
  check(
    "星图标题跟随学段动态生成",
    report.includes("掌握度星图 · 万物皆数学（${starMapAge}）") && report.includes("starMapAge"),
  );
  check("⛔ 星图标题不再写死 14–18 岁", !report.includes("万物皆数学（14–18岁）"));
  check("⛔ 星图标题不再写死 10–14 岁", !report.includes("万物皆数学（10–14岁）"));
}

if (spec) {
  check("证书圆形学段徽章刻 10–14", spec.includes('bandText: "10–14"'));
  check("⛔ 证书徽章不再是 14–18", !spec.includes('bandText: "14–18"'));
}

const exporter = code("web/lib/certificateExporter.ts");
if (exporter) {
  check("导出器从规格读徽章文字", exporter.includes("SPEC.badge.bandText"));
  check("⛔ 导出器里没有写死 14–18", !exporter.includes("14–18"));
}

/* ══════════════════════════════════════════════════════════════
   ② 任务二 · 荣誉授勋台
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ② 荣誉授勋台（1 段介绍 + 2 个按钮）");

if (report) {
  // 卡片结构。
  check("有一张「荣誉授勋台」卡片", report.includes("data-oe-honour-console-card"));
  check("卡片里有介绍文案", report.includes("L.consoleSubtitle"));
  check("卡片里有「申请证书」主按钮", report.includes("data-oe-apply-certificate"));
  check("卡片里有「下载证书」次级按钮", report.includes("data-oe-download-certificate"));

  // ⛔ 旧按钮全部清掉。
  check("⛔ 旧「一键下载高清证书」按钮已删", !report.includes("data-oe-download-hd"));
  check("⛔ 旧「下载样张预览」按钮已删", !report.includes("data-oe-download-sample"));
  check("⛔ 旧「正式签发并一键下载」按钮已删", !report.includes("data-oe-issue-and-download"));
  check("⛔ 样张提示框已删", !report.includes("data-oe-certificate-sample-hint"));
  check("⛔ 打印按钮已删", !report.includes("window.print()"));

  // 全勤校验。
  check("申请前校验全勤", report.includes("if (!allMastered)"));
  check("全勤不足时拦截", report.includes("setAttendanceBlocked(true)"));
  check(
    "全勤提示含进度 X / N",
    report.includes("attendanceBlockedHint") && report.includes('${X}') && report.includes('${N}'),
  );
  check("全勤提示文案提到申请证书", report.includes("需滿足全部課程全勤要求後方可申請證書"));

  // 申请流程。
  check("已申请状态存在", report.includes("hasApplied"));
  check("申请弹窗存在", report.includes("data-oe-copy-application") && report.includes("data-oe-submit-application"));
  check("申请信息正文可见", report.includes("data-oe-application-text"));
  check("提交后写本地状态", report.includes("markCertificateApplied()"));
  check("提交后置位 hasApplied", report.includes("setHasApplied(true)"));

  // 下载拦截。
  check("下载前校验 hasApplied", report.includes("if (!hasApplied)"));
  check("未申请时拦截下载", report.includes("setApplyBlocked(true)"));
  check(
    "下载拦截提示文案正确",
    report.includes("請先申請證書，申請完成後才能下載。") &&
      report.includes("请先申请证书，申请完成后才能下载。"),
  );
  check("申请后姓名写入证书", report.includes("setLearnerName(trimmed)") && report.includes("setName(trimmed)"));

  // 三语覆盖。
  check("三语文案齐全（申请/下载/拦截）",
    report.includes("applyNow") && report.includes("downloadOfficial") &&
    report.includes("attendanceBlockedHint") && report.includes("applyBlockedHint") &&
    report.includes("applyDialogTitle"));
  check("英文文案存在", report.includes("Apply for Certificate") && report.includes("Download Certificate"));
  check("繁体文案存在", report.includes("申請證書") && report.includes("下載證書"));
  check("⛔ 授勋台不出现任何人名", !report.includes("Sherry") && !report.includes("主講人"));
}

const applyLib = read("web/lib/certificate-application.ts");
const applyText = read("web/lib/certificate-application-text.ts");
check("申请状态模块存在", applyLib !== null);
check("申请文案生成器存在", applyText !== null);
if (applyText) {
  check("申请信息含学员姓名", applyText.includes("学员姓名") && applyText.includes("學員姓名") && applyText.includes("Student name"));
  check("申请信息含学段", applyText.includes("学段") && applyText.includes("學段"));
  check("申请信息含全勤完成证明", applyText.includes("全勤完成证明") && applyText.includes("全勤完成證明"));
  check("申请信息三语齐全", applyText.includes("zh-CN") && applyText.includes("zh-TW") && applyText.includes("en"));
}
if (applyLib) {
  check("申请状态持久化到 localStorage", applyLib.includes("localStorage"));
  check("hasApplied 可读可写", applyLib.includes("readCertificateApplication") && applyLib.includes("markCertificateApplied"));
}

/* ══════════════════════════════════════════════════════════════
   ③ 任务三 · 学习页布局
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ③ 学习页布局（铺满 + 三 Tab）");

if (lab) {
  // 容器不再居中收窄。
  check("⛔ 双栏容器不再 mx-auto 居中", !/data-oe-lab-grid[\s\S]{0,200}?mx-auto/.test(lab));
  check("⛔ 不再有 max-w-[960px] / max-w-[1320px] 限宽", !lab.includes("max-w-[960px]") && !lab.includes("max-w-[1320px]"));
  check("⛔ 不再有 justify-center 收窄", !/data-oe-lab-grid[\s\S]{0,200}?justify-center/.test(lab));
  check("容器左右内边距 28px（px-7）", /data-oe-lab-grid[\s\S]{0,200}?px-7/.test(lab));
  check("两栏间距 28px（gap-7）", /data-oe-lab-grid[\s\S]{0,200}?gap-7/.test(lab));

  // 左栏竖屏比例。
  check("左栏宽 400px（竖屏舒适比例）", /data-oe-lab-stage[\s\S]{0,200}?w-\[400px\]/.test(lab));
  check("左栏固定不伸缩（shrink-0）", /data-oe-lab-stage[\s\S]{0,200}?shrink-0/.test(lab));

  // 右栏吃掉剩余宽度。
  check("右栏 flex-1 撑满剩余宽度", /data-oe-lab-concept[\s\S]{0,200}?flex-1/.test(lab));
  check(
    "右栏不再有固定窄宽 340px/370px",
    !/data-oe-lab-concept[\s\S]{0,240}?w-\[3\d\dpx\]/.test(lab),
  );
  check("右栏 min-w-0 允许收缩", /data-oe-lab-concept[\s\S]{0,200}?min-w-0/.test(lab));

  // Tab 裁切修复。
  check("Tab 栏可换行（绝不裁切）", /data-oe-lab-tabs[\s\S]{0,200}?flex-wrap/.test(lab));
  check("Tab 文字 whitespace-nowrap", lab.includes("whitespace-nowrap"));

  // 三 Tab，无「交互设计构思」。
  check("⛔ 「交互设计构思」文案已删", !lab.includes("交互设计构思") && !lab.includes("Interaction blueprint") && !lab.includes("互動設計構思"));
  check("⛔ blueprint 不再是 PanelTab", !lab.includes('"blueprint"'));
  check("⛔ CourseBlueprintPanel 已不再引用", !lab.includes("CourseBlueprintPanel"));
  check("保留「关键概念卡」Tab", lab.includes('key: "concept"'));
  check("保留「互动实验」Tab", lab.includes('key: "interact"'));
  check("保留「随堂测验」Tab", lab.includes('key: "quiz"'));

  // 其余模块保留。
  check("保留「学习进度」", lab.includes("labels.progress"));
  check("保留「我的备注」", lab.includes("data-oe-course-notes"));
  check("保留备注清空 / 保存", lab.includes("data-oe-note-clear") && lab.includes("data-oe-note-save"));
  check("保留底部「← 课程目录」导航", lab.includes("curriculumHref"));

  // 正文换行。
  check("概念卡正文可换行（break-words）", lab.includes("break-words"));
}

check("⛔ CourseBlueprintPanel 组件已删除", read("web/components/course/CourseBlueprintPanel.tsx") === null);

const player = code("web/components/course/CourseVideoPlayer.tsx");
if (player) {
  check("竖屏视频宽度不越过左栏", player.includes("shellWidth") && player.includes("shell.clientWidth"));
}

const quiz = code("web/components/course/CourseQuizPanel.tsx");
if (quiz) {
  check("测验选项可换行不溢出", quiz.includes("break-words"));
  check("测验选项 min-w-0 flex-1", quiz.includes("min-w-0 flex-1"));
}

/* ══════════════════════════════════════════════════════════════ */

console.log(`\n═══ 结果：${passed} 通过 / ${failed} 失败 ═══\n`);
if (failed > 0) process.exit(1);
