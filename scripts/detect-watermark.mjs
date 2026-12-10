/**
 * 阶段一 · 自动识别底部水印并给出安全裁剪高度
 * ==========================================
 *
 * 用法：
 *
 * .. code-block:: bash
 *
 *    node scripts/detect-watermark.mjs <视频> [更多视频…]
 *    node scripts/detect-watermark.mjs --preview <视频> …
 *
 * 思路
 * ----
 *
 * NotebookLM 的水印紧贴底边、位于右下角。直接从底边往上扫：
 *
 * 1. 用 ``ffmpeg`` 抽若干帧（避开首尾静帧），解码成裸 RGB24；
 * 2. 对每一行像素，统计「与底边背景色明显不同」的像素比例；
 * 3. 水印所在的行会出现一小撮稳定不变的亮 / 暗像素；
 *    连续若干行（≥ 8 行）都有这类像素，才认为碰到了水印；
 * 4. 再多留一点安全余量（下方字幕框与水印之间的间隙），
 *    向上取到偶数，得到 ``CROP_H``。
 *
 * ⛔ 只裁底部，宽度 ``iw`` 原样保留。
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const FFMPEG = process.env.FFMPEG || "ffmpeg";
const FFPROBE = process.env.FFPROBE || "ffprobe";

/** 解析参数。 */
const args = process.argv.slice(2);
const preview = args.includes("--preview");
const inputs = args.filter((a) => !a.startsWith("--"));
if (inputs.length === 0) {
  console.error("用法：node scripts/detect-watermark.mjs [--preview] <视频> [更多视频…]");
  process.exit(1);
}

/** 读视频宽高与时长。 */
function probe(file) {
  const out = execFileSync(FFPROBE, [
    "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=width,height:format=duration",
    "-of", "json",
    file,
  ]).toString();
  const j = JSON.parse(out);
  const s = j.streams?.[0] ?? {};
  return {
    width: Number(s.width),
    height: Number(s.height),
    duration: Number(j.format?.duration ?? 0),
  };
}

/** 抽一帧为 RGB24 缓冲。 */
function grabFrame(file, at, width, height) {
  const raw = execFileSync(
    FFMPEG,
    [
      "-v", "error",
      "-ss", at.toFixed(2),
      "-i", file,
      "-frames:v", "1",
      "-f", "rawvideo",
      "-pix_fmt", "rgb24",
      "pipe:1",
    ],
    { maxBuffer: width * height * 3 * 2 },
  );
  return raw;
}

/**
 * 多帧取交集：找出「每一帧都在同一位置出现」的底部固定元素。
 *
 * 水印是烧录进画面的固定图形；字幕与动画内容随时间变化。
 * 把每帧里「明显偏离本行中位数」的像素记为前景，逐帧求交集，
 * 只有交集里才可能是水印。
 */
function stableHeight(frames, width, height) {
  const stable = new Uint8Array(width * height);
  stable.fill(1);
  for (const frame of frames) {
    for (let y = 0; y < height; y += 1) {
      const base = y * width;
      // 本行亮度中位数。
      const vals = [];
      for (let x = 0; x < width; x += 4) vals.push(frame[base + x]);
      vals.sort((a, b) => a - b);
      const median = vals[vals.length >> 1];
      for (let x = 0; x < width; x += 1) {
        if (!stable[base + x]) continue;
        const v = frame[base + x];
        if (Math.abs(v - median) <= 40) stable[base + x] = 0;
      }
    }
  }
  /*
   * 从底边往上，找**连续**的稳定行。
   *
   * 水印紧贴底边，所以必须从最底一行开始就是稳定像素；
   * 中间一旦断开，说明遇到了会变化的内容（字幕 / 动画），
   * 更上面的稳定像素就不是水印了。
   */
  let top = 0;
  for (let y = height - 1; y >= 0; y -= 1) {
    let count = 0;
    for (let x = 0; x < width; x += 1) count += stable[y * width + x];
    if (count >= 3) top = height - y;
    else if (top > 0) break;
  }
  return top;
}

/** 对一条视频抽样多帧，取稳健的水印高度。 */
function detect(file) {
  const { width, height, duration } = probe(file);
  const samples = [0.25, 0.4, 0.55, 0.7, 0.85].map((p) => Math.max(0, duration * p));
  const frames = [];
  for (const at of samples) {
    try {
      const frame = grabFrame(file, at, width, height);
      if (frame.length >= width * height * 3) frames.push(frame);
    } catch {
      /* 跳过抽不到的帧 */
    }
  }
  const stableTop = frames.length ? stableHeight(frames, width, height) : 0;
  // 安全余量 + 偶数对齐（H.264 兼容）。
  const margin = 4;
  const cropH = stableTop > 0 ? Math.ceil((stableTop + margin) / 2) * 2 : 0;
  return { file, width, height, duration, frames: frames.length, stableTop, cropH };
}

/** 生成裁前 / 裁后同帧对比图与样片。 */
function makePreview(file, width, height, cropH, outDir) {
  const at = 1.5;
  const base = path.basename(file, path.extname(file));
  const before = path.join(outDir, `${base}-before.png`);
  const after = path.join(outDir, `${base}-after.png`);
  const compare = path.join(outDir, `${base}-compare.png`);
  const sample = path.join(outDir, `${base}-cropped.mp4`);
  const newH = height - cropH;

  execFileSync(FFMPEG, ["-v", "error", "-y", "-ss", String(at), "-i", file, "-frames:v", "1", before]);
  execFileSync(FFMPEG, [
    "-v", "error", "-y", "-ss", String(at), "-i", file, "-vf",
    `crop=iw:ih-${cropH}:0:0,` +
      `drawtext=text='crop ${width}x${height} to ${width}x${newH}  CROP_H=${cropH} (${((cropH / height) * 100).toFixed(1)} pct)':x=8:y=8:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.6`,
    "-frames:v", "1", after,
  ]);
  execFileSync(FFMPEG, [
    "-v", "error", "-y",
    "-ss", String(at), "-i", file,
    "-ss", String(at), "-i", file,
    "-filter_complex",
    `[0:v]drawbox=x=0:y=${height - cropH}:w=iw:h=2:color=red@0.9:t=fill[left];` +
      `[1:v]crop=iw:ih-${cropH}:0:0,pad=iw:ih+${cropH}:0:0:color=black[right];` +
      `[left][right]hstack=inputs=2[v]`,
    "-map", "[v]", "-frames:v", "1", compare,
  ]);
  execFileSync(FFMPEG, [
    "-v", "error", "-y", "-i", file,
    "-vf", `crop=iw:ih-${cropH}:0:0`,
    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "128k",
    "-movflags", "+faststart",
    sample,
  ], { stdio: "inherit" });

  return { before, after, compare, sample };
}

const outDir = preview ? path.join(os.homedir(), "Desktop", "classique-crop-preview") : null;
if (outDir) fs.mkdirSync(outDir, { recursive: true });

for (const file of inputs) {
  const result = detect(file);
  console.log(
    `${path.basename(file)}\n  分辨率 ${result.width}×${result.height}  时长 ${result.duration.toFixed(1)}s\n` +
      `  多帧交集水印上边界 ${result.stableTop}px（${result.frames} 帧）\n` +
      `  推荐 CROP_H = ${result.cropH}px（${((result.cropH / result.height) * 100).toFixed(1)}%）  ` +
      `输出 ${result.width}×${result.height - result.cropH}\n` +
      `  ffmpeg: -vf "crop=iw:ih-${result.cropH}:0:0"`,
  );
  if (outDir && result.cropH > 0) {
    const files = makePreview(file, result.width, result.height, result.cropH, outDir);
    console.log(`  对比图 ${files.compare}\n  样片   ${files.sample}\n`);
  }
}
