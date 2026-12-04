#!/usr/bin/env node
/**
 * 证书渲染预览 · 离线出图
 * ==========================
 *
 * 用 ``node-canvas`` 在**本地**跑一遍 ``certificateExporter`` 的
 * 绘制逻辑，把证书导成 PNG，肉眼确认版式。
 *
 * ⛔ **这不是产品功能**——它只是开发期的目视检查工具。
 *    正式导出发生在浏览器里（``web/lib/certificateExporter.ts``）。
 *
 * 用法：
 *
 * .. code-block:: bash
 *
 *    node scripts/preview-certificate.mjs [输出路径]
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const require = createRequire(path.join(REPO, "web", "package.json"));
const { createCanvas, loadImage } = require("canvas");

const OUT = process.argv[2] || path.join(REPO, "web", "out", "certificate-preview.png");

/* ── 复用产品的绘图逻辑 ─────────────────────────────────────── */

const W = 1654;
const H = 2339;

const NAVY_INK = "#1E293B";
const GOLD_FRAME = "#C5A059";
const GOLD_FRAME_INNER = "#D8BC7E";
const GOLD = "#B89242";
const INK_SOFT = "#64748B";
const MUTED = "#AAB2BE";
const PAPER = "#FDFCF9";

const FAMILIES = {
  serif: 'Georgia, "Times New Roman", "Songti SC", serif',
  serifSc: '"Songti SC", "STSong", "SimSun", Georgia, serif',
  sans: '"Helvetica Neue", Arial, "PingFang SC", sans-serif',
};

/**
 * 手工镜像 ``certificate-builder`` + ``certificateExporter`` 的
 * 关键坐标——目的是**目视检查版式**，不是精确复制实现。
 */
const CX = W / 2;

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

function draw(canvas, { recipient, courses, issued }) {
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // 香槟金双框线。
  ctx.strokeStyle = GOLD_FRAME;
  ctx.lineWidth = 3;
  ctx.strokeRect(54, 54, W - 108, H - 108);
  ctx.strokeStyle = GOLD_FRAME_INNER;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(78, 78, W - 156, H - 156);

  // 四角角饰。
  const ornament = (x, y) => {
    ctx.strokeStyle = GOLD_FRAME;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = GOLD_FRAME_INNER;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = GOLD_FRAME;
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  };
  ornament(122, 122);
  ornament(W - 122, 122);
  ornament(122, H - 122);
  ornament(W - 122, H - 122);

  const centered = (text, x, y, spacing = 0) => {
    if (spacing === 0) {
      ctx.textAlign = "center";
      ctx.fillText(text, x, y);
      return;
    }
    const chars = Array.from(text);
    const widths = chars.map((c) => ctx.measureText(c).width);
    const total = widths.reduce((s, w) => s + w, 0) + spacing * (chars.length - 1);
    let cursor = x - total / 2;
    ctx.textAlign = "left";
    for (let i = 0; i < chars.length; i += 1) {
      ctx.fillText(chars[i], cursor, y);
      cursor += widths[i] + spacing;
    }
    ctx.textAlign = "center";
  };

  const divider = (y, half, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CX - half, y);
    ctx.lineTo(CX - 26, y);
    ctx.moveTo(CX + 26, y);
    ctx.lineTo(CX + half, y);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(CX, y - 9);
    ctx.lineTo(CX + 9, y);
    ctx.lineTo(CX, y + 9);
    ctx.lineTo(CX - 9, y);
    ctx.closePath();
    ctx.fill();
  };

  // 徽章。
  ctx.strokeStyle = GOLD_FRAME;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(CX, 208, 58, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = GOLD_FRAME_INNER;
  ctx.lineWidth = 2;
  ctx.setLineDash([9, 8]);
  ctx.beginPath();
  ctx.arc(CX, 208, 43, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = NAVY_INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 26px ${FAMILIES.serif}`;
  ctx.fillText("14–18", CX, 210);

  // 商标。
  const logoWidth = 700;
  const logoHeight = logoWidth / 7.40217;
  ctx.fillStyle = NAVY_INK;
  ctx.font = `600 ${Math.round(logoHeight * 0.62)}px ${FAMILIES.serif}`;
  ctx.fillText("CLASSIQUE®", CX, 292 + logoHeight / 2);

  ctx.fillStyle = "rgba(30,41,59,0.55)";
  ctx.font = `500 20px ${FAMILIES.sans}`;
  centered("OPEN EDUCATION", CX, 292 + logoHeight + 34, 11);

  // 主标题。
  ctx.fillStyle = NAVY_INK;
  ctx.font = `600 60px ${FAMILIES.serif}`;
  centered("CERTIFICATE OF COMPLETION", CX, 512, 6);

  ctx.fillStyle = GOLD;
  ctx.font = `500 40px ${FAMILIES.serifSc}`;
  centered("万物皆数学认证", CX, 578);

  // 受证人区。
  ctx.fillStyle = INK_SOFT;
  ctx.font = `italic 400 30px ${FAMILIES.serif}`;
  centered("This is to proudly certify that", CX, 664);

  ctx.fillStyle = NAVY_INK;
  ctx.font = recipient
    ? `700 74px ${FAMILIES.serif}`
    : `italic 400 62px ${FAMILIES.serif}`;
  centered(recipient || "Master Mind", CX, 742);

  ctx.fillStyle = "rgba(30,41,59,0.72)";
  ctx.font = `400 29px ${FAMILIES.serifSc}`;
  centered("数学思维探索者 · 14–18岁", CX, 802);
  divider(840, 250, "rgba(184,146,66,0.4)");

  // 课程清单引导。
  ctx.fillStyle = INK_SOFT;
  ctx.font = `italic 400 26px ${FAMILIES.serif}`;
  centered(
    "for successfully completing the rigorous requirements of",
    CX,
    906,
  );

  ctx.fillStyle = GOLD;
  ctx.font = `400 26px ${FAMILIES.serifSc}`;
  centered("成功掌握以下核心课程与跨学科思维", CX, 950);

  ctx.fillStyle = NAVY_INK;
  ctx.font = `700 36px ${FAMILIES.serif}`;
  centered("Everything Is Mathematics", CX, 998);
  ctx.font = `600 32px ${FAMILIES.serifSc}`;
  centered("万物皆数学", CX, 1042);
  divider(1078, 210, "rgba(184,146,66,0.45)");

  // 课程名清单。
  const twoColumn = courses.length > 6;
  const perColumn = twoColumn ? Math.ceil(courses.length / 2) : courses.length;
  const rowHeight = 62;
  courses.forEach(([en, zh], index) => {
    const column = twoColumn ? Math.floor(index / perColumn) : 0;
    const row = twoColumn ? index % perColumn : index;
    const x = twoColumn ? (column === 0 ? CX - 380 : CX + 380) : CX;
    const y = 1132 + row * rowHeight;

    ctx.font = `600 25px ${FAMILIES.serifSc}`;
    ctx.textAlign = "center";
    const label = `✦ ${en} · ${zh}`;
    const width = ctx.measureText(label).width;
    let cursor = x - width / 2;
    ctx.textAlign = "left";
    ctx.fillStyle = issued ? NAVY_INK : GOLD;
    ctx.fillText("✦ ", cursor, y);
    cursor += ctx.measureText("✦ ").width;
    ctx.fillStyle = issued ? NAVY_INK : NAVY_INK;
    ctx.fillText(en, cursor, y);
    cursor += ctx.measureText(en).width;
    ctx.fillStyle = "rgba(30,41,59,0.5)";
    ctx.fillText(" · ", cursor, y);
    cursor += ctx.measureText(" · ").width;
    ctx.fillStyle = issued ? NAVY_INK : NAVY_INK;
    ctx.fillText(zh, cursor, y);
  });

  if (courses.length <= 3) {
    ctx.fillStyle = "rgba(30,41,59,0.42)";
    ctx.font = `400 17px ${FAMILIES.serifSc}`;
    centered(
      "示例样张 · 随满星进度实时写入所学课程",
      CX,
      1132 + courses.length * rowHeight + 22,
    );
  }

  // 落款。
  divider(H - 316, 300, "rgba(30,41,59,0.18)");
  ctx.fillStyle = NAVY_INK;
  ctx.font = `600 34px ${FAMILIES.serifSc}`;
  centered("DreamClass 梦想课堂", CX, H - 252);
  ctx.fillStyle = "rgba(30,41,59,0.45)";
  ctx.font = `500 17px ${FAMILIES.sans}`;
  centered("OPEN EDUCATION", CX, H - 208, 10);

  ctx.fillStyle = "rgba(30,41,59,0.72)";
  ctx.font = `600 23px ${FAMILIES.serif}`;
  ctx.textAlign = "right";
  ctx.fillText("颁发日期  2026-12-04", CX + 290, H - 158);
  ctx.textAlign = "left";
  ctx.fillText("证书编号  OE-46334-F570DD8B", CX - 290, H - 158);
  ctx.textAlign = "center";
}

const canvas = createCanvas(W, H);
draw(canvas, { recipient: "", courses: SAMPLE, issued: false });
fs.writeFileSync(OUT, canvas.toBuffer("image/png"));
console.log(`✓ 样张预览已输出：${OUT}`);

const canvas2 = createCanvas(W, H);
draw(canvas2, { recipient: "林知微", courses: FULL, issued: true });
const OUT2 = OUT.replace(/\.png$/, "-issued.png");
fs.writeFileSync(OUT2, canvas2.toBuffer("image/png"));
console.log(`✓ 正式版预览已输出：${OUT2}`);
