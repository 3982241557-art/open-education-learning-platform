#!/usr/bin/env node
/**
 * 30 秒短片 · 静帧预览
 * =====================
 *
 * 把每一集在若干关键时刻的帧导出成 PNG，落到
 * ``.flagship-cache/viz-preview/``。用于人工目视检查几何、配色与
 * 文字排版——**不联网、不开浏览器**。
 *
 * 用法：``node scripts/render-viz-preview.mjs``
 */

import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_DIR = join(ROOT, ".flagship-cache", "viz-preview");

let createCanvas;
try {
  ({ createCanvas } = createRequire(join(ROOT, "web", "package.json"))(
    "canvas",
  ));
} catch {
  console.error("⚠️  未安装 node-canvas——跳过预览渲染。");
  process.exit(0);
}

/** 用 TypeScript 编译器转译。 */
function toPlainJs(source, fileName) {
  const ts = createRequire(join(ROOT, "web", "package.json"))("typescript");
  return ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
    },
  }).outputText;
}

function buildRenderers() {
  const stripImports = (src) =>
    src.replace(/^import[\s\S]*?;$/gm, "").replace(/^export\s+/gm, "");
  const render = stripImports(
    toPlainJs(
      readFileSync(join(ROOT, "web", "lib", "viz-render.ts"), "utf8"),
      "viz-render.ts",
    ),
  );
  const courses = stripImports(
    toPlainJs(
      readFileSync(
        join(ROOT, "web", "lib", "viz-courses-renderers.ts"),
        "utf8",
      ),
      "viz-courses-renderers.ts",
    ),
  );
  // eslint-disable-next-line no-new-func
  return new Function(
    `${render}\n${courses}\nreturn VIZ_RENDERERS;`,
  )();
}

const VW = 1600;
const VH = 900;

/** 关键时刻。 */
const MOMENTS = [2.5, 9, 13, 18, 22, 26.5];

mkdirSync(OUT_DIR, { recursive: true });

const renderers = buildRenderers();
const data = JSON.parse(
  readFileSync(
    join(ROOT, "web", "public", "data", "viz-courses.json"),
    "utf8",
  ),
);

for (const course of data.courses) {
  const fn = renderers[course.renderer];
  if (!fn) continue;

  const canvas = createCanvas(VW, VH);
  const ctx = canvas.getContext("2d");

  for (const t of MOMENTS) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#0B101A";
    ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = "#F1F5F9";
    ctx.font = '400 30px sans-serif';

    // 用真实的画布文案（英文），检验排版与混排风险。
    const dict = course.canvasText;
    fn({
      ctx,
      t,
      text: (key) => dict[key]?.en ?? "",
    });

    const name = `${course.no}-${course.id}-t${String(t).replace(".", "_")}.png`;
    writeFileSync(join(OUT_DIR, name), canvas.toBuffer("image/png"));
  }
  console.log(`  ✓ ${course.no} ${course.id} · ${MOMENTS.length} 张静帧`);
}

console.log(`\n📁 输出目录：${OUT_DIR}`);
