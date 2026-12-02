#!/usr/bin/env node
/**
 * 官网首页入口 · 封面图
 * ========================
 *
 * 官网首页要加一块「数学」入口。本脚本生成那张封面图——
 * 用项目自己的品牌资产（CLASSIQUE® 字标 + 一张课程封面）合成，
 * 保证风格与子栏目内部完全一致。
 *
 * 产物
 * ----
 *
 * .. code-block:: text
 *
 *    web/public/brand/classique-cover.jpg     —— 1200×630（官网常用横幅比例）
 *
 * ⛔ 这张图放在**子栏目自己的** ``/classique/brand/`` 下。官网首页
 *    如果要用它做封面，**另存一份**到官网的图片桶——本项目不碰
 *    官网的资源。
 *
 * 用法
 * ----
 *
 * .. code-block:: bash
 *
 *    node scripts/build-official-cover.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, "..");
const WEB = path.join(REPO, "web");
const PUBLIC = path.join(WEB, "public");

/** 从 web/ 的依赖树里解析 sharp。 */
const require = createRequire(path.join(WEB, "package.json"));
const sharp = require("sharp");

/** 输出尺寸——官网横幅常用比例。 */
const WIDTH = 1200;
const HEIGHT = 630;

/** 品牌色（与站点主题一致）。 */
const NAVY = "#0B162C";
const BLUE = "#1D4ED8";
const GOLD = "#C59B38";

async function main() {
  const logoPath = path.join(PUBLIC, "brand", "classique-light.png");
  const posterPath = path.join(PUBLIC, "videos", "posters", "011.jpg");
  const outPath = path.join(PUBLIC, "brand", "classique-cover.jpg");

  if (!fs.existsSync(logoPath)) {
    console.error(`✗ 找不到字标 ${logoPath}`);
    process.exit(1);
  }

  // 底：深牛津蓝渐变。
  const background = Buffer.from(
    `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B162C"/>
          <stop offset="55%" stop-color="#132449"/>
          <stop offset="100%" stop-color="#0B162C"/>
        </linearGradient>
        <radialGradient id="glow" cx="72%" cy="42%" r="52%">
          <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
      <g stroke="#C59B38" stroke-opacity="0.20" stroke-width="1">
        <line x1="0" y1="470" x2="${WIDTH}" y2="470"/>
        <line x1="0" y1="560" x2="${WIDTH}" y2="560"/>
      </g>
      <circle cx="880" cy="250" r="118" fill="none" stroke="#FFFFFF" stroke-opacity="0.13" stroke-width="1.4"/>
      <circle cx="880" cy="250" r="168" fill="none" stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="1.2"/>
      <path d="M 700 250 q 40 -46 90 -16 q 34 20 66 -8" fill="none"
            stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="856" cy="234" r="8" fill="#FFFFFF" fill-opacity="0.55"/>
    </svg>`,
  );

  const composites = [{ input: background, top: 0, left: 0 }];

  // 课程封面：右侧竖版，裁成方形圆角。
  if (fs.existsSync(posterPath)) {
    const thumb = await sharp(posterPath)
      .resize(300, 300, { fit: "cover", position: "centre" })
      .composite([
        {
          input: Buffer.from(
            `<svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
               <rect x="1" y="1" width="298" height="298" rx="18" ry="18"
                     fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2"/>
             </svg>`,
          ),
          top: 0,
          left: 0,
        },
      ])
      .jpeg({ quality: 88 })
      .toBuffer();
    composites.push({ input: thumb, top: 165, left: 730 });
  }

  // 字标：左下，**浅色**版（深牛津蓝底上，深色字标看不见）。
  //
  // ⛔ 必须先 ``flatten`` 再合成——PNG 带 alpha，JPEG 不支持 alpha。
  //    直接 composite 会把透明区域变成黑色方块。
  const logo = await sharp(logoPath)
    .resize({ width: 520 })
    .flatten({ background: "#0B162C" })
    .jpeg({ quality: 94 })
    .toBuffer();
  const logoMeta = await sharp(logo).metadata();
  composites.push({
    input: logo,
    top: 186,
    left: 104,
  });

  // 副标：字标下方。
  //
  // ⛔ SVG 里的中文用**系统字体**渲染（Songti SC / STSong）——
  //    librsvg 在构建机上可能没有这些字体，字会掉成空白方块。
  //    交付前**必须**目视核对一次。
  const caption = Buffer.from(
    `<svg width="600" height="130" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="36" fill="#FFFFFF" font-size="32" font-weight="600"
            font-family="Songti SC, STSong, serif" letter-spacing="3">
        一切皆数学
      </text>
      <text x="0" y="80" fill="#C59B38" font-size="14" letter-spacing="6"
            font-family="Helvetica, Arial, sans-serif">
        OPEN EDUCATION
      </text>
      <text x="0" y="110" fill="#FFFFFF" fill-opacity="0.60" font-size="15"
            font-family="Songti SC, STSong, serif" letter-spacing="1">
        随时随地，让思考自然发生。
      </text>
    </svg>`,
  );
  composites.push({ input: caption, top: 300, left: 106 });

  await sharp({
    create: {
      width: WIDTH,
      height: HEIGHT,
      channels: 3,
      background: NAVY,
    },
  })
    .composite(composites)
    .jpeg({ quality: 90, progressive: true })
    .toFile(outPath);

  const meta = await sharp(outPath).metadata();
  console.log("\n══ 官网入口封面 ══\n");
  console.log(`  输出      ${outPath}`);
  console.log(`  尺寸      ${meta.width}×${meta.height}`);
  console.log(`  体积      ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`);
  console.log(`  字标高度  ${logoMeta.height}px\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
