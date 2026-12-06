#!/usr/bin/env node
/**
 * 证书渲染预览 · 离线出图
 * ==========================
 *
 * 用 ``node-canvas`` 在本地跑一遍证书绘制逻辑，导成 PNG 目视检查版式。
 *
 * ⛔ **这不是产品功能**——只是开发期的目视检查工具。
 *    正式导出发生在浏览器里（``web/lib/certificateExporter.ts``）。
 *
 * ⛔ **参数直接从 ``certificateSpec.ts`` 读**——预览图与线上 PNG 同源。
 *
 * 用法：``node scripts/preview-certificate.mjs [输出路径]``
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const require = createRequire(path.join(REPO, "web", "package.json"));
const { createCanvas, loadImage } = require("canvas");

const OUT =
  process.argv[2] || path.join(REPO, "web", "out", "certificate-preview.png");

/* ── 把规格文件转成可 import 的纯 JS（保持同源） ─────────────── */

async function loadSpec() {
  const file = path.join(REPO, "web", "lib", "certificateSpec.ts");
  let src = fs.readFileSync(file, "utf8");
  src = src
    .replace(/export type [\s\S]*?;\n/g, "")
    .replace(/export interface [\s\S]*?\n}\n/g, "")
    .replace(/export function specLogoUrl[\s\S]*?\n}\n/g, "")
    .replace(/export const/g, "const")
    .replace(/\bas const\b/g, "")
    .replace(/\bas number\b/g, "")
    .replace(/:\s*string/g, "");
  const tmp = path.join(REPO, "web", ".cert-spec-preview.mjs");
  fs.writeFileSync(tmp, `${src}\nexport { SPEC, SPEC_FAMILIES };\n`, "utf8");
  return import(`file://${tmp}`).finally(() => fs.unlinkSync(tmp));
}

const { SPEC, SPEC_FAMILIES } = await loadSpec();
const W = SPEC.width;
const H = SPEC.height;
const C = SPEC.color;

/* ── 绘制工具 ───────────────────────────────────────────────── */

function font(family, weight, size, italic = false) {
  return `${italic ? "italic " : ""}${weight} ${size}px ${SPEC_FAMILIES[family]}`;
}

function drawText(ctx, text, x, y, o) {
  const align = o.align ?? "center";
  const spacing = o.letterSpacing ?? 0;
  ctx.fillStyle = o.color;
  ctx.font = font(o.family, o.weight, o.size, o.italic);
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  if (spacing === 0) {
    ctx.fillText(text, x, y, o.maxWidth ?? undefined);
    return;
  }
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total =
    widths.reduce((s, w) => s + w, 0) + spacing * (chars.length - 1);
  let cursor =
    align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i += 1) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + spacing;
  }
  ctx.textAlign = align;
}

/* ── 主绘制 ─────────────────────────────────────────────────── */

async function render({ recipient, courses, traditional = false }) {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const cx = W / 2;

  ctx.fillStyle = SPEC.bg;
  ctx.fillRect(0, 0, W, H);

  for (const f of [SPEC.frames.outer, SPEC.frames.middle, SPEC.frames.inner]) {
    ctx.strokeStyle = f.color;
    ctx.lineWidth = f.width;
    ctx.strokeRect(f.inset, f.inset, W - f.inset * 2, H - f.inset * 2);
  }

  const o = SPEC.ornament;
  const ii = SPEC.frames.inner.inset;
  for (const [ox, oy] of [
    [ii, ii],
    [W - ii, ii],
    [ii, H - ii],
    [W - ii, H - ii],
  ]) {
    ctx.fillStyle = SPEC.bg;
    ctx.beginPath();
    ctx.arc(ox, oy, o.padR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = o.color;
    ctx.lineWidth = o.outerWidth;
    ctx.beginPath();
    ctx.arc(ox, oy, o.outerR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = o.midWidth;
    ctx.beginPath();
    ctx.arc(ox, oy, o.midR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.arc(ox, oy, o.dotR, 0, Math.PI * 2);
    ctx.fill();
  }

  const b = SPEC.badge;
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 3;
  ctx.setLineDash([11, 10]);
  ctx.beginPath();
  ctx.arc(cx, b.cy, b.outerR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(cx, b.cy, b.innerR, 0, Math.PI * 2);
  ctx.stroke();
  drawText(ctx, SPEC.badge.bandText, cx, b.cy + 2, {
    family: "serif",
    weight: b.weight,
    size: b.fontSize,
    color: b.color,
  });

  const l = SPEC.logo;
  const logoImage = await loadImage(
    path.join(REPO, "web", "public", "brand", "classique-dark.png"),
  );
  ctx.drawImage(logoImage, cx - l.width / 2, l.y, l.width, l.height);

  const r = l.register;
  const diameter = l.height * r.sizeRatio;
  const radius = diameter / 2;
  const rcx = cx + l.width / 2 + radius * r.gapRatio;
  const rcy = l.y + l.height * r.topRatio + radius;
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = Math.max(2, diameter * r.strokeRatio);
  ctx.beginPath();
  ctx.arc(rcx, rcy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = C.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = font("serif", 700, Math.round(radius * 1.35));
  ctx.fillText("R", rcx, rcy + 1);

  const t = SPEC.title;
  drawText(ctx, t.text, cx, t.y, {
    family: "serif",
    weight: t.weight,
    size: t.fontSize,
    color: t.color,
    letterSpacing: t.letterSpacing,
    maxWidth: W - 2 * ii - 60,
  });

  const sub = SPEC.subtitle;
  drawText(ctx, traditional ? sub.tw : sub.zh, cx, sub.y, {
    family: "sansSc",
    weight: sub.weight,
    size: sub.fontSize,
    color: sub.color,
    letterSpacing: sub.letterSpacing,
  });

  const l1 = SPEC.lead1;
  drawText(ctx, l1.text, cx, l1.y, {
    family: "serif",
    weight: l1.weight,
    size: l1.fontSize,
    italic: l1.italic,
    color: l1.color,
  });

  const n = SPEC.name;
  const nameText = recipient || n.placeholder;
  ctx.font = font("serif", n.weight, n.fontSize);
  const rawW = ctx.measureText(nameText).width;
  const scale = rawW > n.maxWidth ? n.maxWidth / rawW : 1;
  drawText(ctx, nameText, cx, n.y, {
    family: "serif",
    weight: n.weight,
    size: Math.round(n.fontSize * scale),
    color: n.color,
  });

  const role = SPEC.role;
  drawText(ctx, traditional ? role.tw : role.zh, cx, role.y, {
    family: "sansSc",
    weight: role.weight,
    size: role.fontSize,
    color: role.color,
    letterSpacing: role.letterSpacing,
  });

  const rl = SPEC.rule;
  ctx.fillStyle = rl.color;
  ctx.fillRect((W - rl.width) / 2, rl.y - rl.height / 2, rl.width, rl.height);

  const l2 = SPEC.lead2;
  drawText(ctx, l2.text, cx, l2.y, {
    family: "serif",
    weight: l2.weight,
    size: l2.fontSize,
    italic: l2.italic,
    color: l2.color,
  });

  const ach = SPEC.achievement;
  drawText(ctx, traditional ? ach.tw : ach.zh, cx, ach.y, {
    family: "sansSc",
    weight: ach.weight,
    size: ach.fontSize,
    color: ach.color,
  });

  const pg = SPEC.programme;
  drawText(ctx, pg.text, cx, pg.y, {
    family: "serif",
    weight: pg.weight,
    size: pg.fontSize,
    color: pg.color,
  });

  const pz = SPEC.programmeZh;
  drawText(ctx, traditional ? pz.tw : pz.zh, cx, pz.y, {
    family: "sansSc",
    weight: pz.weight,
    size: pz.fontSize,
    color: pz.color,
    letterSpacing: pz.letterSpacing,
  });

  const twoColumn = courses.length > SPEC.doubleColumnThreshold;
  if (!twoColumn) {
    const s = SPEC.listSingle;
    courses.forEach(([en, zh], i) => {
      const top = s.top + i * s.step;
      drawText(ctx, `${s.diamond} ${en} ${s.diamond}`, cx, top, {
        family: "serif",
        weight: s.enWeight,
        size: s.enSize,
        italic: s.enItalic,
        color: s.enColor,
      });
      drawText(ctx, zh, cx, top + s.zhOffset, {
        family: "sansSc",
        weight: s.zhWeight,
        size: s.zhSize,
        color: s.zhColor,
      });
    });
  } else {
    const s = SPEC.listDouble;
    const perColumn = Math.ceil(courses.length / 2);
    courses.forEach(([en, zh], i) => {
      const column = Math.floor(i / perColumn);
      const row = i % perColumn;
      const x =
        column === 0
          ? cx - (s.columnWidth + s.columnGap) / 2
          : cx + (s.columnWidth + s.columnGap) / 2;
      const top = s.top + row * s.step;
      drawText(ctx, `${s.diamond} ${en} ${s.diamond}`, x, top, {
        family: "serif",
        weight: s.enWeight,
        size: s.enSize,
        italic: s.enItalic,
        color: s.enColor,
        maxWidth: s.columnWidth,
      });
      drawText(ctx, zh, x, top + s.zhOffset, {
        family: "sansSc",
        weight: s.zhWeight,
        size: s.zhSize,
        color: s.zhColor,
        maxWidth: s.columnWidth,
      });
    });
  }

  const br = SPEC.brand;
  drawText(ctx, traditional ? br.tw : br.zh, cx, br.y, {
    family: "sansSc",
    weight: br.weight,
    size: br.fontSize,
    color: br.color,
  });

  const bs = SPEC.brandSub;
  drawText(ctx, bs.text, cx, bs.y, {
    family: "sans",
    weight: bs.weight,
    size: bs.fontSize,
    color: bs.color,
    letterSpacing: bs.letterSpacing,
  });

  const dt = SPEC.date;
  drawText(ctx, "2026-12-04", cx, dt.y, {
    family: "serif",
    weight: dt.weight,
    size: dt.fontSize,
    color: dt.color,
  });

  const sn = SPEC.serial;
  drawText(ctx, "证书编号  OE-46334-F570DD8B", cx, sn.y, {
    family: "sans",
    weight: sn.weight,
    size: sn.fontSize,
    color: sn.color,
  });

  return canvas;
}

/* ── 输出 ───────────────────────────────────────────────────── */

const SAMPLE = [
  ["Signed Numbers", "正负数"],
  ["Equations", "等式"],
  ["Cartesian Coordinates", "平面直角坐标系"],
];

const FULL = [
  ["Signed Numbers", "正负数"],
  ["Absolute Value", "绝对值"],
  ["Number Line", "数轴与时间"],
  ["Fractions", "分数与分工"],
  ["Square Roots", "根号"],
  ["Scientific Notation", "科学计数法"],
  ["Prime Factorization", "质因数分解"],
  ["Least Common Multiple", "最小公倍数"],
  ["Nash Equilibrium", "纳什均衡"],
  ["Equations", "等式"],
  ["Completing the Square", "配方法"],
  ["Exponents", "有理数乘方"],
  ["Transposition", "移项变号"],
  ["Unit Coefficient", "系数化为一"],
  ["Elimination", "消元法"],
  ["Cartesian Coordinates", "平面直角坐标系"],
  ["Vertical Angles", "对顶角"],
  ["Parallel Lines", "平行线的性质"],
  ["Triangle Angle Sum", "三角形内角和"],
];

const a = await render({ recipient: "", courses: SAMPLE });
fs.writeFileSync(OUT, a.toBuffer("image/png"));
console.log(`✓ 样张预览：${OUT}`);

const b = await render({ recipient: "林知微", courses: FULL });
const OUT2 = OUT.replace(/\.png$/, "-issued.png");
fs.writeFileSync(OUT2, b.toBuffer("image/png"));
console.log(`✓ 正式版预览：${OUT2}`);