/**
 * 30 秒数学可视化 · 渲染引擎
 * =============================
 *
 * 每一集短片都是一段**纯代码实时绘制**的 60fps 几何动画。
 *
 * 硬约束
 * ------
 *
 * 1. **确定性**——画面状态 100% 由当前时间 ``t`` 计算出来。
 *    拖动进度条到第 17.4 秒，画面与第 17.4 秒播放时**一模一样**。
 * 2. **无外部资源**——没有图片、没有字体文件、没有视频、没有 CDN。
 *    所有图形都是 Canvas 2D 的路径与文本。
 * 3. **统一视觉**——锁死 ``#0B101A`` 画布 + ``#52A9C7`` 青蓝 +
 *    ``#D9AA4C`` 暖金 + ``#F1F5F9`` 冷白 + ``rgba(255,255,255,0.12)``
 *    辅助线。
 *
 * 坐标系统
 * --------
 *
 * 所有渲染函数都在一个 **1600 × 900 的虚拟坐标系**里作画。调用方
 * 先把画布的 DPR 缩放和实际尺寸换算到这个坐标系，于是每一条线宽、
 * 每一个字号在任何屏幕上都保持相同的**视觉比例**。
 *
 * 文案
 * ----
 *
 * 画布里的每一个字都通过 ``r.text(key)`` 取值——``key`` 是一个语义
 * 键（如 ``act1``、``formulaShift``），播放器负责按当前语言解析成
 * 唯一一份文本。繁体由上层做字符转换。因此画布内部也 100% 单语。
 */

/** 虚拟画布宽。 */
export const VW = 1600;
/** 虚拟画布高。 */
export const VH = 900;

/** 统一色板。 */
export const C = {
  bg: "#0B101A",
  primary: "#52A9C7",
  gold: "#D9AA4C",
  text: "#F1F5F9",
  guide: "rgba(255,255,255,0.12)",
  guideSoft: "rgba(255,255,255,0.06)",
} as const;

/** 渲染上下文。 */
export interface VizRenderContext {
  /** Canvas 2D 上下文（已变换到 1600×900 虚拟坐标系）。 */
  ctx: CanvasRenderingContext2D;
  /** 当前时间（秒）。 */
  t: number;
  /** 按语义键取一条画布文案（已按当前语言解析）。 */
  text: (key: string) => string;
}

/** 渲染函数签名。 */
export type VizRenderer = (r: VizRenderContext) => void;

/* ── 基础工具 ────────────────────────────────────────────────── */

/** 夹紧。 */
export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** 线性插值。 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** 平滑阶跃（0→1）。 */
export function smooth(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

/** 缓出。 */
export function easeOut(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/** 区间内的归一化进度。 */
export function span(t: number, from: number, to: number): number {
  if (to <= from) return t >= to ? 1 : 0;
  return clamp((t - from) / (to - from), 0, 1);
}

/** 十六进制颜色 + alpha。 */
export function withAlpha(hex: string, alpha: number): string {
  // 已经带 alpha 的颜色（rgba / rgb）——直接改写 alpha 通道。
  const rgbMatch = hex.match(/^rgba?\(([^)]+)\)$/i);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(",").map((p) => p.trim());
    const r = parts[0];
    const g = parts[1];
    const b = parts[2];
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** 两色混合。 */
export function mix(a: string, b: string, k: number): string {
  const pa = parseColor(a);
  const pb = parseColor(b);
  const r = Math.round(lerp(pa[0], pb[0], k));
  const g = Math.round(lerp(pa[1], pb[1], k));
  const bl = Math.round(lerp(pa[2], pb[2], k));
  return `rgb(${r},${g},${bl})`;
}

/** 解析颜色为 [r, g, b]。 */
function parseColor(color: string): [number, number, number] {
  const rgbMatch = color.match(/^rgba?\(([^)]+)\)$/i);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(",").map((p) => parseFloat(p.trim()));
    return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
  }
  const h = color.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

/** 画一条带辉光的圆。 */
export function glowDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  intensity = 1,
): void {
  if (intensity <= 0.001) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
  g.addColorStop(0, withAlpha(color, 0.55 * intensity));
  g.addColorStop(0.35, withAlpha(color, 0.16 * intensity));
  g.addColorStop(1, withAlpha(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.globalAlpha = clamp(intensity, 0, 1);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/** 画一条带辉光的直线。 */
export function glowLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width: number,
  intensity = 1,
): void {
  if (intensity <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = clamp(intensity, 0, 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18 * intensity;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

/** 画一条虚线。 */
export function dashedLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2,
  dash: number[] = [10, 12],
): void {
  ctx.save();
  ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

/** 居中绘制一行文字。 */
export function centerText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
  weight = "400",
  letterSpacing = 0,
): void {
  if (!text || alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Songti SC", "Noto Serif SC", Georgia, "Times New Roman", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (letterSpacing && "letterSpacing" in ctx) {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = `${letterSpacing}px`;
  }
  ctx.fillText(text, x, y);
  ctx.restore();
}

/** 左对齐绘制一行文字。 */
export function leftText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
  weight = "400",
): void {
  if (!text || alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Songti SC", "Noto Serif SC", Georgia, serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
  ctx.restore();
}

/**
 * 画一条顶部极简进度刻度——把四幕结构显式画出来。
 *
 * 这是「数学可视化」的一部分：观众能看见自己处在哪一幕。
 */
export function drawActRail(
  ctx: CanvasRenderingContext2D,
  t: number,
  acts: Array<{ from: number; to: number }>,
  total: number,
): void {
  const x0 = 120;
  const x1 = VW - 120;
  const y = 46;
  ctx.save();
  ctx.strokeStyle = C.guide;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(x1, y);
  ctx.stroke();

  for (const act of acts) {
    const ax = x0 + (act.from / total) * (x1 - x0);
    const bx = x0 + (act.to / total) * (x1 - x0);
    ctx.strokeStyle = C.guide;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ax, y - 7);
    ctx.lineTo(ax, y + 7);
    ctx.stroke();

    const active = t >= act.from && t <= act.to;
    const glow = active ? 0.85 : 0.25;
    ctx.fillStyle = withAlpha(C.primary, glow);
    ctx.fillRect(ax, y - 2.5, Math.max(bx - ax, 2), 5);
  }

  // 播放头。
  const px = x0 + (clamp(t / total, 0, 1)) * (x1 - x0);
  ctx.fillStyle = C.gold;
  ctx.beginPath();
  ctx.arc(px, y, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * 按时间窗绘制一条居中文字。
 *
 * @param text  已按当前语言解析好的文本
 * @param at    浮现时刻
 * @param until 停留结束时刻
 * @param t     当前时间
 * @param style 样式
 * @param y     纵向位置（0–1，相对画布高度）
 */
export function drawCue(
  ctx: CanvasRenderingContext2D,
  text: string,
  at: number,
  until: number,
  t: number,
  style: "title" | "formula" | "caption",
  y: number,
): void {
  const fadeIn = span(t, at, at + 0.55);
  const fadeOut = 1 - span(t, until - 0.55, until);
  const alpha = Math.min(fadeIn, fadeOut);
  if (alpha <= 0.001 || !text) return;
  const py = y * VH;
  if (style === "title") {
    centerText(ctx, text, VW / 2, py, 40, C.text, alpha, "500", 2);
  } else if (style === "formula") {
    centerText(ctx, text, VW / 2, py, 34, C.primary, alpha, "400", 1);
  } else {
    centerText(ctx, text, VW / 2, py, 23, "rgba(241,245,249,0.72)", alpha, "400", 1);
  }
}
