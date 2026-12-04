/**
 * 证书版式模型 · 网页与导出共用
 * ==============================
 *
 * ⛔ **一份数据，两处渲染**——
 *
 * 网页预览（DOM）与高清导出（Canvas 2D）必须**画同一张图**。
 * 如果两边各写一份坐标，改一处就要改两处，迟早漂移。
 *
 * 所以这里把整张证书拆成一串**图元**（primitive）：
 *
 * .. code-block:: text
 *
 *   { kind: "text",  text: "CERTIFICATE OF COMPLETION", x, y, size, ... }
 *   { kind: "rich",  segments: [{ text: "✦ ", color }, { text: "Signed Numbers" }] }
 *   { kind: "divider", x, y, half }
 *   { kind: "ornament", x, y, r }
 *   { kind: "badge", x, y, r, inner }
 *   { kind: "logo", x, y, width }
 *   { kind: "register", x, y, r }
 *
 * 网页端把图元翻译成**绝对定位的 DOM**（``cqw`` 单位缩放），
 * 导出端把同一串图元翻译成**Canvas 指令**。
 * 两者共享同一份坐标常量——视觉 100% 同源。
 *
 * 坐标系
 * ------
 *
 * ⛔ **一律使用 1654 × 2339 的「设计画布」坐标**——
 *    A4 竖版 @ 200 DPI 印刷级锐度。
 *
 *    - DOM 端：``left: x/1654*100%``、``font-size: size/1654*100cqw``；
 *    - Canvas 端：直接就是像素。
 *
 *    所以网页上看到的比例，和下载下来的 PNG 的比例**完全一致**。
 */

/* ══════════════════════════════════════════════════════════════
   画布
   ══════════════════════════════════════════════════════════════ */

/** 设计画布宽（A4 竖版 @ 200 DPI）。 */
export const CERT_WIDTH = 1654;

/** 设计画布高（A4 竖版 @ 200 DPI）。 */
export const CERT_HEIGHT = 2339;

/** A4 竖版比例——``210 : 297``。 */
export const CERT_ASPECT = "210 / 297";

/* ══════════════════════════════════════════════════════════════
   配色 · 纯白 + 香槟金
   ══════════════════════════════════════════════════════════════ */

/** 高定纯白纸底。 */
export const PAPER = "#FDFCF9";

/** 外层香槟金实线框。 */
export const GOLD_FRAME = "#C5A059";

/** 内层纤细香槟金框。 */
export const GOLD_FRAME_INNER = "#D8BC7E";

/** 金色文字（副标 / 分割线 / 菱形星饰）。 */
export const GOLD = "#B89242";

/** 深炭墨色——主标题、课程名。 */
export const INK = "#1E293B";

/** 柔和中灰——斜体引导句。 */
export const INK_SOFT = "#64748B";

/** 正文灰。 */
export const INK_BODY = "#334155";

/** 未完成课程名的浅灰。 */
export const MUTED = "#AAB2BE";

/* ══════════════════════════════════════════════════════════════
   字体栈
   ══════════════════════════════════════════════════════════════ */

/**
 * 字体族。
 *
 * ⛔ **DOM 与 Canvas 用同一套字面量**——不用 CSS 变量，
 *    因为 Canvas 的 ``ctx.font`` 不认 CSS 变量。
 *    两边字面量一致，导出图与屏幕上的字重、字距才对得上。
 */
export const FAMILIES = {
  /** 英文衬线（中文回落到宋体）。 */
  serif: 'Georgia, "Times New Roman", "Songti SC", serif',
  /** 中文宋体骨架。 */
  serifSc: '"Songti SC", "STSong", "SimSun", Georgia, serif',
  /** 无衬线（细小副标）。 */
  sans: '"Helvetica Neue", Arial, "PingFang SC", sans-serif',
} as const;

/** 字体族键。 */
export type FontFamily = keyof typeof FAMILIES;

/* ══════════════════════════════════════════════════════════════
   图元
   ══════════════════════════════════════════════════════════════ */

/** 文本对齐方式。 */
export type Align = "left" | "center" | "right";

/** 一段纯文本。 */
export interface TextPrimitive {
  kind: "text";
  /** 文本内容。 */
  text: string;
  /** 锚点横坐标（按 ``align`` 解释）。 */
  x: number;
  /** 锚点纵坐标（永远是垂直中心）。 */
  y: number;
  /** 字号（设计画布像素）。 */
  size: number;
  /** 字重。 */
  weight: number;
  /** 字体族。 */
  family: FontFamily;
  /** 是否斜体。 */
  italic?: boolean;
  /** 颜色。 */
  color: string;
  /** 对齐方式。 */
  align: Align;
  /** 字距（设计画布像素）。 */
  letterSpacing?: number;
  /** 最大宽度——超出会被压缩。 */
  maxWidth?: number;
}

/** 文本里的一段（用于「金色 ✦ + 深墨课名」这种混排）。 */
export interface RichSegment {
  /** 片段文本。 */
  text: string;
  /** 片段颜色。 */
  color: string;
}

/** 混排文本。 */
export interface RichPrimitive {
  kind: "rich";
  /** 片段序列。 */
  segments: RichSegment[];
  /** 锚点横坐标（整体居中）。 */
  x: number;
  /** 锚点纵坐标（垂直中心）。 */
  y: number;
  /** 字号。 */
  size: number;
  /** 字重。 */
  weight: number;
  /** 字体族。 */
  family: FontFamily;
  /** 是否斜体。 */
  italic?: boolean;
}

/** 居中水平分割线（两端带金色菱形）。 */
export interface DividerPrimitive {
  kind: "divider";
  /** 中心横坐标。 */
  x: number;
  /** 纵坐标。 */
  y: number;
  /** 半宽。 */
  half: number;
  /** 线色。 */
  color: string;
}

/** 香槟金同心圆环角饰。 */
export interface OrnamentPrimitive {
  kind: "ornament";
  /** 圆心横坐标。 */
  x: number;
  /** 圆心纵坐标。 */
  y: number;
  /** 外环半径。 */
  r: number;
}

/** 金色双环虚线圆形徽章。 */
export interface BadgePrimitive {
  kind: "badge";
  /** 圆心横坐标。 */
  x: number;
  /** 圆心纵坐标。 */
  y: number;
  /** 外环半径。 */
  r: number;
  /** 徽章内刻的字。 */
  inner: string;
}

/** 商标图。 */
export interface LogoPrimitive {
  kind: "logo";
  /** 水平中心。 */
  x: number;
  /** 顶边纵坐标。 */
  y: number;
  /** 显示宽度。 */
  width: number;
}

/** 矢量注册商标标 ``®``。 */
export interface RegisterPrimitive {
  kind: "register";
  /** 圆心横坐标。 */
  x: number;
  /** 圆心纵坐标。 */
  y: number;
  /** 半径。 */
  r: number;
}

/** 任意图元。 */
export type CertPrimitive =
  | TextPrimitive
  | RichPrimitive
  | DividerPrimitive
  | OrnamentPrimitive
  | BadgePrimitive
  | LogoPrimitive
  | RegisterPrimitive;

/* ══════════════════════════════════════════════════════════════
   静态资源
   ══════════════════════════════════════════════════════════════ */

/** 静态资源基础路径——GitHub Pages 子路径必须拼上。 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** 深色版商标的完整 URL。 */
export function logoUrl(): string {
  return `${BASE_PATH}/brand/classique-dark.png`;
}
