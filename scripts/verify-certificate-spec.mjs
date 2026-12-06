#!/usr/bin/env node
/**
 * 证书排版规格自检
 * =================
 *
 * ⛔ **参数表是唯一真相源**——
 *    这条脚本断言「规格文件里锁死了该锁的东西」，
 *    并且断言「渲染链路没有绕过规格私改坐标」。
 *
 * 检查项：
 *
 * 1. ``web/lib/certificateSpec.ts`` 存在，锁死全部字号 / 行距 / 坐标 / 色值；
 * 2. 网页预览与 PNG 导出**共用同一个渲染入口**；
 * 3. ⛔ 零 ``®®`` 重影、零 ``◆`` 装饰线、零纸面样张灰字、零 ``修学``；
 * 4. ⛔ 19 门课在 A4 竖版内排得下（不撞底栏）；
 * 5. 框线 / 角饰 / 徽章坐标符合附图比例。
 *
 * 用法：``node scripts/verify-certificate-spec.mjs``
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

/* ══════════════════════════════════════════════════════════════
   ① 规格文件存在且锁死全部参数
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ① 唯一锁死参数表");

const spec = read("web/lib/certificateSpec.ts");
check("web/lib/certificateSpec.ts 存在", spec !== null);

if (spec) {
  // 画布与色值。
  check("画布宽 1654", /width:\s*1654/.test(spec));
  check("画布高 2339", /height:\s*2339/.test(spec));
  check("A4 竖版比例 210 / 297", spec.includes('"210 / 297"'));
  check("纸底纯白 #FFFFFF", spec.includes('bg: "#FFFFFF"'));

  // 三层香槟金框线。
  check("外框距边 52px / 线宽 16px", /outer:\s*\{\s*inset:\s*52,\s*width:\s*16/.test(spec));
  check("中框距边 86px / 线宽 4px", /middle:\s*\{\s*inset:\s*86,\s*width:\s*4/.test(spec));
  check("内框距边 108px / 线宽 2px", /inner:\s*\{\s*inset:\s*108,\s*width:\s*2/.test(spec));
  check("框线色 #B89242 / #C5A059 / #D4B46A",
    spec.includes('"#B89242"') && spec.includes('"#C5A059"') && spec.includes('"#D4B46A"'));

  // 四角角饰。
  check("角饰外环 r=28 / 中环 r=15 / 中心点 r=5",
    spec.includes("outerR: 28") && spec.includes("midR: 15") && spec.includes("dotR: 5"));
  check("角饰底垫纯白圆", spec.includes("padR: 34"));

  // 徽章。
  check("徽章圆心 y=215", /badge:\s*\{[\s\S]{0,120}?cy:\s*215/.test(spec));
  check("徽章外环 r=74 / 内环 r=62", spec.includes("outerR: 74") && spec.includes("innerR: 62"));
  check("徽章文字 10–14 为 36px / 700", spec.includes('bandText: "10–14"') && spec.includes("fontSize: 36") && spec.includes("weight: 700"));
  check("⛔ 徽章不再是 14–18", !spec.includes('bandText: "14–18"'));

  // 商标。
  check("商标 y=328 / 高 52px", /logo:\s*\{[\s\S]{0,200}?y:\s*328/.test(spec) && spec.includes("height: 52"));

  // 主标题与副标。
  check("主标题 y=435 / 74px / 700 / 字距 4",
    /title:\s*\{[\s\S]{0,220}?y:\s*435[\s\S]{0,220}?fontSize:\s*74/.test(spec));
  check("主标题英文 CERTIFICATE OF COMPLETION", spec.includes("CERTIFICATE OF COMPLETION"));
  check("副标 y=518 / 42px / 700",
    /subtitle:\s*\{[\s\S]{0,200}?y:\s*518[\s\S]{0,200}?fontSize:\s*42/.test(spec));
  check("副标简体 / 繁体", spec.includes("万物皆数学认证") && spec.includes("萬物皆數學認證"));

  // 受证人区。
  check("引导句 1 y=635 / 36px italic", /lead1:\s*\{[\s\S]{0,200}?y:\s*635/.test(spec) && spec.includes("italic: true"));
  check("姓名 y=758 / 110px / 700（正体，非斜体）",
    /name:\s*\{[\s\S]{0,200}?y:\s*758[\s\S]{0,200}?fontSize:\s*110/.test(spec));
  check("姓名超宽阈值 1260px", spec.includes("maxWidth: 1260"));
  check("称谓 y=858 / 48px / 700", /role:\s*\{[\s\S]{0,200}?y:\s*858[\s\S]{0,200}?fontSize:\s*48/.test(spec));

  // 分割线。
  check("唯一分割线 y=930 / 宽 900 / 高 2 / #D1D5DB",
    /rule:\s*\{[\s\S]{0,200}?y:\s*930[\s\S]{0,200}?width:\s*900[\s\S]{0,200}?height:\s*2/.test(spec));

  // 引导句 2 与项目名。
  check("引导句 2 y=1020", /lead2:\s*\{[\s\S]{0,200}?y:\s*1020/.test(spec));
  check("中文成就引导 y=1076 / 30px / 500", /achievement:\s*\{[\s\S]{0,200}?y:\s*1076[\s\S]{0,200}?fontSize:\s*30/.test(spec));
  check("项目英文名 y=1170 / 54px / 700", /programme:\s*\{[\s\S]{0,200}?y:\s*1170[\s\S]{0,200}?fontSize:\s*54/.test(spec));
  check("项目中文名 y=1238 / 44px / 700", /programmeZh:\s*\{[\s\S]{0,220}?y:\s*1238[\s\S]{0,220}?fontSize:\s*44/.test(spec));

  // 课程列表。
  check("单列模式 top=1340 / step=108",
    /listSingle:\s*\{[\s\S]{0,120}?top:\s*1340[\s\S]{0,120}?step:\s*108/.test(spec));
  check("单列英文 34px italic / 中文 26px",
    spec.includes("enSize: 34") && spec.includes("zhSize: 26") && spec.includes("zhOffset: 40"));
  check("双列模式 top=1320 / step=66",
    /listDouble:\s*\{[\s\S]{0,120}?top:\s*1320[\s\S]{0,120}?step:\s*66/.test(spec));
  check("双列列宽 600 / 列距 72", spec.includes("columnWidth: 600") && spec.includes("columnGap: 72"));
  check("双列英文 23px / 中文 19px", spec.includes("enSize: 23") && spec.includes("zhSize: 19"));
  check("双列 19 课上限 y ≤ 1945", spec.includes("maxY: 1945"));
  check("课程名带 ✦ 菱形星", spec.includes('diamond: "✦"'));
  check("单双列切换阈值 6 门", spec.includes("doubleColumnThreshold: 6"));

  // 底部。
  check("落款 y=2050 / 44px / 700", /brand:\s*\{[\s\S]{0,200}?y:\s*2050[\s\S]{0,200}?fontSize:\s*44/.test(spec));
  check("OPEN EDUCATION y=2092 / 17px / 字距 6",
    /brandSub:\s*\{[\s\S]{0,220}?y:\s*2092[\s\S]{0,220}?fontSize:\s*17/.test(spec) && spec.includes("letterSpacing: 6"));
  check("日期 y=2168 / 42px / 700", /date:\s*\{[\s\S]{0,200}?y:\s*2168[\s\S]{0,200}?fontSize:\s*42/.test(spec));
  check("编号 y=2206 / 16px", /serial:\s*\{[\s\S]{0,200}?y:\s*2206[\s\S]{0,200}?fontSize:\s*16/.test(spec));
}

/* ══════════════════════════════════════════════════════════════
   ② 网页预览与 PNG 导出共用同一渲染入口
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ② 预览与导出同源");

const exporter = read("web/lib/certificateExporter.ts");
const canvasComp = read("web/components/certificate/CertificateCanvas.tsx");
const report = read("web/app/(workspace)/report/page.tsx");

check("导出器存在", exporter !== null);
check("预览组件存在", canvasComp !== null);

if (exporter) {
  check("⛔ 唯一渲染入口 renderCertificateToCanvas", exporter.includes("renderCertificateToCanvas"));
  check("⛔ 零 html2canvas / DOM 截图库", !exporter.includes("html2canvas"));
  check("原生 Canvas 2D + toBlob", exporter.includes('getContext("2d")') && exporter.includes("toBlob"));
  check("等待字体就绪", exporter.includes("document.fonts.ready"));
  check("商标拼 basePath", exporter.includes("specLogoUrl"));
  check("⛔ 零 PrivateFontFace", !exporter.includes("PrivateFontFace"));
}

if (canvasComp) {
  check("预览调用 renderCertificateToCanvas", canvasComp.includes("renderCertificateToCanvas"));
  check(
    "⛔ 预览不用 <ClassiqueLogo />（避免 ®®）",
    !stripComments(canvasComp).includes("ClassiqueLogo"),
  );
}

if (report) {
  check("报告页挂载 <CertificateCanvas>", report.includes("CertificateCanvas"));
  check("报告页不再挂载 <CertificateSheet />", !report.includes("CertificateSheet"));
  check("导出与预览共用同一 payload", report.includes("certPayload"));
}

/* ══════════════════════════════════════════════════════════════
   ③ 硬红线扫描
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ③ 硬红线扫描");

const scope = [
  "web/lib/certificateSpec.ts",
  "web/lib/certificateExporter.ts",
  "web/lib/certificate-builder.ts",
  "web/lib/certificate-topics.ts",
  "web/components/certificate/CertificateCanvas.tsx",
  "web/components/certificate/CourseCredentialCard.tsx",
  "web/app/(workspace)/report/page.tsx",
];

/**
 * 剥掉注释再扫。
 *
 * ⛔ 文档说明里提到「删掉了什么」**不算违规**——
 *    违规的是**实际渲染出来的字**。
 */
function stripComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
}

const blob = scope.map((f) => stripComments(read(f) ?? "")).join("\n");

// ⛔ `®®` 重影。
const doubledReg = blob.match(/®\s*®/g);
check("⛔ 零 `®®` 重影", (doubledReg ?? []).length === 0);

// ⛔ `◆` 装饰线。
check("⛔ 零 `◆` 菱形装饰线", !blob.includes("◆"));

/*
 * ⛔ 纸面样张灰字——
 *
 *    只扫**真正画在纸上的**文件（规格 + 导出器）。
 *    右侧控制面板里的样张提示是**允许的**（那是 UI，不是纸面）。
 */
const paperBlob = ["web/lib/certificateSpec.ts", "web/lib/certificateExporter.ts"]
  .map((f) => stripComments(read(f) ?? ""))
  .join("\n");
const sampleWords = ["示例样张", "样张预览", "隨滿星進度", "随满星进度"];
check(
  "⛔ 纸面不印样张说明字",
  !sampleWords.some((w) => paperBlob.includes(w)),
);
check(
  "⛔ 样张提示框已删（授勋台只留 1 段介绍 + 2 个按钮）",
  !(read("web/app/(workspace)/report/page.tsx") ?? "").includes(
    "data-oe-certificate-sample-hint",
  ),
);

// ⛔ `修学` / `休学`。
const banned = ["修学", "修學", "休学", "休學"];
const bannedHits = banned.filter((w) => blob.includes(w));
check("⛔ 零 `修学` / `休学` 字样", bannedHits.length === 0);

// ⛔ 修学全仓扫描。
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "out" || entry.name === ".next") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs|json|md|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const repoHits = [];
const SELF = path.resolve(fileURLToPath(import.meta.url));
for (const file of walk(REPO)) {
  // ⛔ 排除本脚本自身——它的源码里必然出现被禁词（否则没法检查它们）。
  if (path.resolve(file) === SELF) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const w of banned) {
    if (text.includes(w)) {
      repoHits.push(`${path.relative(REPO, file)} → ${w}`);
    }
  }
}
check(
  "⛔ 全仓零 `修学` / `修學` / `休学` / `休學`",
  repoHits.length === 0,
);
if (repoHits.length) {
  for (const h of repoHits) console.log(`      ${h}`);
}

/* ══════════════════════════════════════════════════════════════
   ④ 19 门课在 A4 竖版内排得下
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ④ 版面容量");

if (spec) {
  const top = Number(spec.match(/listDouble:\s*\{[\s\S]{0,120}?top:\s*(\d+)/)?.[1] ?? 0);
  const step = Number(spec.match(/listDouble:\s*\{[\s\S]{0,120}?step:\s*(\d+)/)?.[1] ?? 0);
  const zhOffset = Number(spec.match(/listDouble:\s*\{[\s\S]{0,200}?zhOffset:\s*(\d+)/)?.[1] ?? 0);
  const brandY = Number(spec.match(/brand:\s*\{[\s\S]{0,120}?y:\s*(\d+)/)?.[1] ?? 0);

  // 19 门 → 双列 → 每列 10 行。
  const rows = Math.ceil(19 / 2);
  const lastEn = top + (rows - 1) * step;
  const lastZh = lastEn + zhOffset;

  check(
    `19 门课（双列 10 行）最后一行英文在 y=${lastEn} ≤ 1945`,
    lastEn <= 1945,
  );
  check(
    `最后一行中文在 y=${lastZh} < 落款 y=${brandY}`,
    lastZh < brandY,
  );
  check(
    "课程区与底栏之间留有呼吸留白（≥ 60px）",
    brandY - lastZh >= 60,
  );
}

/* ══════════════════════════════════════════════════════════════
   ⑤ 唯一 ® 的来源核验
   ══════════════════════════════════════════════════════════════ */

console.log("\n── ⑤ 唯一 ®");

if (exporter) {
  const regCalls = (exporter.match(/drawRegister\(/g) ?? []).length;
  // 1 次定义 + 1 次调用 = 2。
  check("注册标只被绘制一次（drawRegister 调用 1 次）", regCalls === 2);
  check(
    "⛔ 导出器代码里不出现字面 `®` 字形（注册标是矢量绘制的）",
    !stripComments(exporter).includes("®"),
  );
}

if (canvasComp) {
  check(
    "⛔ 预览组件不引入 ClassiqueLogo",
    !stripComments(canvasComp).includes("ClassiqueLogo"),
  );
}

const logoMeta = read("web/public/brand/classique-logo-meta.json");
check("商标元数据存在（® 锚点来源）", logoMeta !== null);

/* ══════════════════════════════════════════════════════════════ */

console.log(`\n═══ 结果：${passed} 通过 / ${failed} 失败 ═══\n`);
if (failed > 0) process.exit(1);
