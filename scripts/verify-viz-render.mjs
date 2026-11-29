#!/usr/bin/env node
/**
 * 30 秒数学可视化 · 渲染器运行时自检
 * ===================================
 *
 * 用 **node-canvas**（无头）在 Node 里跑一遍三集渲染器，确认：
 *
 * 1. 每一集在 30 秒的每个采样点上都能**画得出来**（不抛异常）；
 * 2. 画出来的画面**不是空白**——像素统计必须超过阈值；
 * 3. 画面里**有青蓝与暖金两种主色**（统一视觉规范的机器验证）；
 * 4. 渲染是**确定性**的——同一时刻渲染两次，结果逐像素相同。
 *
 * ⛔ 不打开任何浏览器。⛔ 不联网。
 *
 * 用法：``node scripts/verify-viz-render.mjs``
 */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

/** 加载 node-canvas——它装在 web/ 的依赖树里。 */
let createCanvas;
try {
  ({ createCanvas } = createRequire(join(ROOT, "web", "package.json"))(
    "canvas",
  ));
} catch {
  console.error(
    "⚠️  未安装 node-canvas——跳过渲染自检（在 web/ 下执行 npm i -D canvas 后可启用）。",
  );
  process.exit(0);
}

/** 采样点——每 0.5 秒一帧，共 61 帧。 */
const SAMPLES = Array.from({ length: 61 }, (_, i) => i * 0.5);

const VW = 1600;
const VH = 900;

/**
 * 用 TypeScript 编译器把渲染器转成纯 JS。
 *
 * ⛔ 不用正则剥类型——正则在真实 TS 语法面前极其脆弱（泛型、可选
 *    参数、接口声明……）。``typescript`` 已经在 web/ 的依赖里，
 *    直接用它转译，零额外依赖、零猜测。
 */
function toPlainJs(source, fileName) {
  const ts = createRequire(join(ROOT, "web", "package.json"))("typescript");
  const out = ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
    },
  });
  return out.outputText;
}

/** 拼出可执行的渲染器注册表。 */
function buildRenderers() {
  const render = toPlainJs(
    readFileSync(join(ROOT, "web", "lib", "viz-render.ts"), "utf8"),
    "viz-render.ts",
  );
  const courses = toPlainJs(
    readFileSync(join(ROOT, "web", "lib", "viz-courses-renderers.ts"), "utf8"),
    "viz-courses-renderers.ts",
  );
  // 两个模块之间的 import 已经被转成 ESM——这里直接剥掉 import 行，
  // 因为所有依赖都在同一个作用域里。
  const stripImports = (src) =>
    src.replace(/^import[\s\S]*?;$/gm, "").replace(/^export\s+/gm, "");
  // eslint-disable-next-line no-new-func
  const factory = new Function(
    `${stripImports(render)}\n${stripImports(courses)}\nreturn VIZ_RENDERERS;`,
  );
  return factory();
}

/** 统计像素颜色。 */
function analyze(canvas) {
  const ctx = canvas.getContext("2d");
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let nonBg = 0;
  let primary = 0;
  let gold = 0;
  let hash = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    if (a === 0) continue;

    // 与背景色 #0B101A 的距离。
    const dist = Math.abs(r - 0x0b) + Math.abs(g - 0x10) + Math.abs(b - 0x1a);
    if (dist > 24) nonBg += 1;

    // 青蓝 #52A9C7
    if (
      Math.abs(r - 0x52) < 70 &&
      Math.abs(g - 0xa9) < 70 &&
      Math.abs(b - 0xc7) < 70
    ) {
      primary += 1;
    }
    // 暖金 #D9AA4C
    if (r > 140 && g > 100 && b < 150 && r - b > 55) {
      gold += 1;
    }

    hash = (hash * 31 + r * 7 + g * 13 + b * 17) >>> 0;
  }

  const total = canvas.width * canvas.height;
  return {
    nonBgRatio: nonBg / total,
    primaryRatio: primary / total,
    goldRatio: gold / total,
    hash,
  };
}

/** 画一帧。 */
function drawFrame(canvas, fn, t) {
  const ctx = canvas.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0B101A";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#F1F5F9";
  ctx.font = '400 30px sans-serif';
  fn({ ctx, t, text: () => "" });
}

console.log("┌─────────────────────────────────────────────┐");
console.log("│  OE · 30 秒短片渲染器运行时自检             │");
console.log("└─────────────────────────────────────────────┘\n");

const violations = [];

const renderers = buildRenderers();
const data = JSON.parse(
  readFileSync(
    join(ROOT, "web", "public", "data", "viz-courses.json"),
    "utf8",
  ),
);

for (const course of data.courses) {
  const fn = renderers[course.renderer];
  if (!fn) {
    violations.push(
      `短片 ${course.id} 的渲染器「${course.renderer}」没有注册`,
    );
    continue;
  }

  const canvas = createCanvas(VW, VH);

  let emptyFrames = 0;
  let noPrimary = 0;
  let noGold = 0;
  let nonDeterministic = 0;
  let totalNonBg = 0;
  let threw = false;

  for (const t of SAMPLES) {
    try {
      drawFrame(canvas, fn, t);
    } catch (error) {
      violations.push(
        `短片 ${course.id} 在 t=${t}s 渲染抛异常：${error.message}`,
      );
      threw = true;
      break;
    }

    const stats = analyze(canvas);
    totalNonBg += stats.nonBgRatio;

    // 前 1 秒是入场留白（幕一的第一个呼吸）——不计入空白帧。
    if (t > 1.0 && stats.nonBgRatio < 0.004) emptyFrames += 1;
    if (stats.primaryRatio < 0.0002) noPrimary += 1;
    if (stats.goldRatio < 0.0002) noGold += 1;

    // 确定性——同帧渲染两次必须完全一致。
    const canvas2 = createCanvas(VW, VH);
    drawFrame(canvas2, fn, t);
    if (analyze(canvas2).hash !== stats.hash) nonDeterministic += 1;
  }

  if (threw) continue;

  if (emptyFrames > 0) {
    violations.push(
      `短片 ${course.id} 有 ${emptyFrames}/${SAMPLES.length} 个采样帧几乎是空白`,
    );
  }
  if (noPrimary > SAMPLES.length * 0.5) {
    violations.push(`短片 ${course.id} 有一半以上的帧里找不到青蓝主色`);
  }
  if (noGold > SAMPLES.length * 0.5) {
    violations.push(`短片 ${course.id} 有一半以上的帧里找不到暖金主色`);
  }
  if (nonDeterministic > 0) {
    violations.push(
      `短片 ${course.id} 有 ${nonDeterministic} 个采样点渲染不确定（同帧两次结果不同）`,
    );
  }

  console.log(
    `  ✓ ${course.no} ${course.id.padEnd(20)} ${SAMPLES.length} 帧全部渲染通过` +
      ` · 平均着色率 ${((totalNonBg / SAMPLES.length) * 100).toFixed(1)}%`,
  );
}

console.log("");

if (violations.length === 0) {
  console.log("✅ 渲染器运行时自检通过 —— 0 违规。\n");
  process.exit(0);
}

console.log(`❌ 发现 ${violations.length} 条违规：\n`);
for (const item of violations) {
  console.log(`  · ${item}`);
}
console.log("");
process.exit(1);
