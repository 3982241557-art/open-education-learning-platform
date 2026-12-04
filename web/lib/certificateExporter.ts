/**
 * 高清证书导出器 · 纯 Canvas 2D
 * ================================
 *
 * 用**浏览器原生 Canvas 2D API** 直接绘制一张
 * ``1654 × 2339 px``（A4 竖版 · 200 DPI 印刷级）的证书 PNG，
 * 并触发浏览器自动下载。
 *
 * 为什么不用「DOM 截图类」导出库
 * -----------------------------
 *
 * ⛔ **Tailwind v4 的 ``oklch()`` 颜色会让那类库直接抛错**
 *    ——它们解析不了 ``oklch(0.62 0.19 259.8)`` 这种现代色彩写法，
 *    表现为整张图导出成空白，或者裁切变形。
 *
 * ⛔ 那类库还要**重新实现一遍 CSS 盒模型**——``shadow``、
 *    ``filter: grayscale()``、``aspect-ratio``、绝对定位的装饰层，
 *    每一个都可能算错。证书这种「多层细框 + 四角角饰 + 大段文字
 *    换行」的版式，正是它最容易崩的场景。
 *
 * ⛔ 本项目还要求**首屏零 ``next/font/google``**——DOM 截图类方案
 *    需要把字体等效内联，而我们用的是系统字体栈，
 *    字体等效问题会把字重和字距全部搞乱。
 *
 * Canvas 2D 没有这些问题：它是**真实的光栅化输出**，
 * 我们手动画每一根线、每一个字，位置是算出来的，不是猜出来的。
 *
 * 与网页预览的视觉同源
 * --------------------
 *
 * ⛔ **消费同一串图元**——``buildCertificatePrimitives()`` 产出的
 *    图元既被网页 DOM 渲染，也被这里渲染。颜色、坐标、字距
 *    全部来自同一份常量，视觉 100% 同源。
 *
 * 资产
 * ----
 *
 * ⛔ ``classique-dark.png`` 的路径**必须拼 ``NEXT_PUBLIC_BASE_PATH``**
 *    ——GitHub Pages 部署在子路径下，不拼前缀会 404，导出的图上
 *    商标位置就是一片空白。
 *
 *    跨域方面：图片与页面**同源**（同一部署），``toBlob`` 不会
 *    触发画布污染。
 */

import {
  CERT_HEIGHT,
  CERT_WIDTH,
  CertPrimitive,
  GOLD,
  GOLD_FRAME,
  GOLD_FRAME_INNER,
  INK,
  PAPER,
  TextPrimitive,
  logoUrl,
} from "@/lib/certificate-layout";
import { FRAMES, canvasFont } from "@/lib/certificate-builder";

/* ══════════════════════════════════════════════════════════════
   绘制工具
   ══════════════════════════════════════════════════════════════ */

/**
 * 按给定字距绘制一行文本（锚点由 ``align`` 决定）。
 *
 * ⛔ **手动字距**——Canvas 2D 的 ``ctx.letterSpacing`` 属性
 *    兼容性参差不齐（Safari 旧版不支持）。手动逐字绘制最稳。
 */
function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  align: "left" | "center" | "right",
  letterSpacing: number,
): void {
  if (letterSpacing === 0) {
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    return;
  }

  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total =
    widths.reduce((sum, w) => sum + w, 0) + letterSpacing * (chars.length - 1);

  let cursor: number;
  if (align === "center") cursor = x - total / 2;
  else if (align === "right") cursor = x - total;
  else cursor = x;

  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i += 1) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + letterSpacing;
  }
}

/**
 * 绘制「✦ 中文 · English」这种混排。
 *
 * ⛔ 整行以 ``x`` 为**中心**——每个片段先量宽度，再累加偏移。
 */
function drawRichText(
  ctx: CanvasRenderingContext2D,
  primitive: {
    segments: { text: string; color: string }[];
    x: number;
    y: number;
  },
): void {
  const widths = primitive.segments.map((s) => ctx.measureText(s.text).width);
  const total = widths.reduce((sum, w) => sum + w, 0);

  let cursor = primitive.x - total / 2;
  ctx.textAlign = "left";
  primitive.segments.forEach((segment, index) => {
    ctx.fillStyle = segment.color;
    ctx.fillText(segment.text, cursor, primitive.y);
    cursor += widths[index];
  });
  ctx.textAlign = "center";
}

/**
 * 绘制居中分割线（两端留白 + 中心金色菱形）。
 */
function drawDivider(
  ctx: CanvasRenderingContext2D,
  primitive: { x: number; y: number; half: number; color: string },
): void {
  ctx.strokeStyle = primitive.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(primitive.x - primitive.half, primitive.y);
  ctx.lineTo(primitive.x - 26, primitive.y);
  ctx.moveTo(primitive.x + 26, primitive.y);
  ctx.lineTo(primitive.x + primitive.half, primitive.y);
  ctx.stroke();

  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.moveTo(primitive.x, primitive.y - 9);
  ctx.lineTo(primitive.x + 9, primitive.y);
  ctx.lineTo(primitive.x, primitive.y + 9);
  ctx.lineTo(primitive.x - 9, primitive.y);
  ctx.closePath();
  ctx.fill();
}

/**
 * 绘制四角香槟金同心圆环角饰。
 *
 * ⛔ 用**真正的双圆环**画，不是打一个 ``◎`` 字符——字符在
 *    不同字体下形状完全不同，环的粗细无法控制。
 */
function drawOrnament(
  ctx: CanvasRenderingContext2D,
  primitive: { x: number; y: number; r: number },
): void {
  ctx.strokeStyle = GOLD_FRAME;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(primitive.x, primitive.y, primitive.r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = GOLD_FRAME_INNER;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(primitive.x, primitive.y, primitive.r - 7, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = GOLD_FRAME;
  ctx.beginPath();
  ctx.arc(primitive.x, primitive.y, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * 绘制金色双环虚线圆形徽章。
 */
function drawBadge(
  ctx: CanvasRenderingContext2D,
  primitive: { x: number; y: number; r: number; inner: string },
): void {
  ctx.strokeStyle = GOLD_FRAME;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(primitive.x, primitive.y, primitive.r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = GOLD_FRAME_INNER;
  ctx.lineWidth = 2;
  ctx.setLineDash([9, 8]);
  ctx.beginPath();
  ctx.arc(primitive.x, primitive.y, primitive.r - 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const size = Math.round(primitive.r * 0.44);
  ctx.font = canvasFont("serif", 600, size);
  ctx.fillText(primitive.inner, primitive.x, primitive.y + 2);
}

/**
 * 绘制矢量注册商标标 ``®``。
 */
function drawRegister(
  ctx: CanvasRenderingContext2D,
  primitive: { x: number; y: number; r: number },
): void {
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(2, primitive.r * 0.16);
  ctx.beginPath();
  ctx.arc(primitive.x, primitive.y, primitive.r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = canvasFont("serif", 600, Math.round(primitive.r * 1.3));
  ctx.fillText("R", primitive.x, primitive.y + 1);
}

/**
 * 绘制商标图。
 *
 * ⛔ 加载失败也要有东西——画一个文字占位，
 *    绝不让导出的图上商标位置是一片空白。
 */
function drawLogo(
  ctx: CanvasRenderingContext2D,
  primitive: { x: number; y: number; width: number },
  logoImage: HTMLImageElement | null,
): void {
  const height = primitive.width / 7.40217;
  if (logoImage && logoImage.complete && logoImage.naturalWidth > 0) {
    ctx.drawImage(
      logoImage,
      primitive.x - primitive.width / 2,
      primitive.y,
      primitive.width,
      height,
    );
    return;
  }

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = canvasFont("serif", 600, Math.round(height * 0.66));
  ctx.fillText("CLASSIQUE", primitive.x, primitive.y + height / 2);
}

/* ══════════════════════════════════════════════════════════════
   主绘制流程
   ══════════════════════════════════════════════════════════════ */

/**
 * 绘制整张证书。
 *
 * @returns 画布——调用方负责 ``toBlob``。
 */
export function renderCertificate(
  canvas: HTMLCanvasElement,
  primitives: CertPrimitive[],
  logoImage?: HTMLImageElement | null,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = CERT_WIDTH;
  canvas.height = CERT_HEIGHT;

  /* ── ① 纸底 ─────────────────────────────────────────────── */
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  /* ── ② 香槟金双框线 ─────────────────────────────────────── */
  ctx.strokeStyle = FRAMES.outer.color;
  ctx.lineWidth = FRAMES.outer.width;
  ctx.strokeRect(
    FRAMES.outer.inset,
    FRAMES.outer.inset,
    CERT_WIDTH - FRAMES.outer.inset * 2,
    CERT_HEIGHT - FRAMES.outer.inset * 2,
  );

  ctx.strokeStyle = FRAMES.inner.color;
  ctx.lineWidth = FRAMES.inner.width;
  ctx.strokeRect(
    FRAMES.inner.inset,
    FRAMES.inner.inset,
    CERT_WIDTH - FRAMES.inner.inset * 2,
    CERT_HEIGHT - FRAMES.inner.inset * 2,
  );

  /* ── ③ 四角角饰 ─────────────────────────────────────────── */
  const oi = FRAMES.ornamentInset;
  const or = FRAMES.ornamentRadius;
  for (const ornament of [
    { x: oi, y: oi, r: or },
    { x: CERT_WIDTH - oi, y: oi, r: or },
    { x: oi, y: CERT_HEIGHT - oi, r: or },
    { x: CERT_WIDTH - oi, y: CERT_HEIGHT - oi, r: or },
  ]) {
    drawOrnament(ctx, ornament);
  }

  /* ── ④ 图元序列 ─────────────────────────────────────────── */
  ctx.textBaseline = "middle";

  for (const primitive of primitives) {
    switch (primitive.kind) {
      case "text": {
        const p = primitive as TextPrimitive;
        ctx.fillStyle = p.color;
        ctx.font = canvasFont(p.family, p.weight, p.size, p.italic);
        if (p.maxWidth) {
          ctx.fillText(p.text, p.x, p.y, p.maxWidth);
        } else {
          drawSpacedText(
            ctx,
            p.text,
            p.x,
            p.y,
            p.align,
            p.letterSpacing ?? 0,
          );
        }
        break;
      }
      case "rich": {
        const p = primitive as Extract<CertPrimitive, { kind: "rich" }>;
        ctx.font = canvasFont(p.family, p.weight, p.size, p.italic);
        drawRichText(ctx, p);
        break;
      }
      case "divider":
        drawDivider(
          ctx,
          primitive as Extract<CertPrimitive, { kind: "divider" }>,
        );
        break;
      case "ornament":
        drawOrnament(
          ctx,
          primitive as Extract<CertPrimitive, { kind: "ornament" }>,
        );
        break;
      case "badge":
        drawBadge(ctx, primitive);
        break;
      case "logo":
        drawLogo(
          ctx,
          primitive as Extract<CertPrimitive, { kind: "logo" }>,
          logoImage ?? null,
        );
        break;
      case "register":
        drawRegister(
          ctx,
          primitive as Extract<CertPrimitive, { kind: "register" }>,
        );
        break;
      default:
        break;
    }
  }
}

/* ══════════════════════════════════════════════════════════════
   下载引擎
   ══════════════════════════════════════════════════════════════ */

/**
 * 加载商标图片（带 basePath 前缀）。
 *
 * ⛔ ``crossOrigin`` 不设——图片与页面同源，设了反而可能在某些
 *    静态托管上触发 CORS 预检失败。
 */
function loadLogo(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = logoUrl();
  });
}

/**
 * 生成并下载一张高清证书 PNG。
 *
 * ⛔ **无弹窗、无跳转**——直接触发浏览器下载。
 *
 * @param primitives 图元序列。
 * @param filename 下载文件名（不含扩展名）。
 */
export async function downloadCertificatePng(
  primitives: CertPrimitive[],
  filename: string,
): Promise<void> {
  const canvas = document.createElement("canvas");
  const logo = await loadLogo();

  renderCertificate(canvas, primitives, logo);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((b) => resolve(b), "image/png");
  });

  if (!blob) {
    throw new Error("canvas-export-failed");
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // ⛔ 立刻 revoke 会让部分浏览器来不及开始下载——延后释放。
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ══════════════════════════════════════════════════════════════
   单课迷你凭证
   ══════════════════════════════════════════════════════════════ */

/** 单课凭证的数据。 */
export interface CourseCredentialPayload {
  /** 课程编号。 */
  no: string;
  /** 课程中文名。 */
  titleZh: string;
  /** 课程英文名。 */
  titleEn: string;
  /** 知识点中文名。 */
  topicZh: string;
  /** 知识点英文名。 */
  topicEn: string;
  /** 精通星数。 */
  stars: number;
  /** 编号。 */
  serial: string;
  /** 日期。 */
  date: string;
  /** 文案。 */
  labels: {
    titleEn: string;
    titleZh: string;
    titleTw: string;
    leadEn: string;
    starsLabel: string;
    serialLabel: string;
    dateLabel: string;
    brand: string;
  };
  /** 中文是否用繁体。 */
  traditional: boolean;
}

/** 单课凭证的输出画幅（竖版）。 */
const MINI_WIDTH = 900;
const MINI_HEIGHT = 1200;

/**
 * 绘制单课迷你竖版凭证。
 */
export function renderCourseCredential(
  canvas: HTMLCanvasElement,
  payload: CourseCredentialPayload,
  logoImage?: HTMLImageElement | null,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = MINI_WIDTH;
  const H = MINI_HEIGHT;
  const cx = W / 2;

  canvas.width = W;
  canvas.height = H;

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // 香槟金双框线。
  ctx.strokeStyle = GOLD_FRAME;
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = GOLD_FRAME_INNER;
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, W - 88, H - 88);

  // 四角角饰。
  const o = 66;
  for (const ornament of [
    { x: o, y: o },
    { x: W - o, y: o },
    { x: o, y: H - o },
    { x: W - o, y: H - o },
  ]) {
    drawOrnament(ctx, { ...ornament, r: 14 });
  }

  ctx.textBaseline = "middle";

  // 徽章。
  drawBadge(ctx, { x: cx, y: 132, r: 34, inner: payload.no });

  // 商标。
  const logoWidth = 380;
  const logoHeight = logoWidth / 7.40217;
  const logoY = 190;
  if (logoImage && logoImage.complete && logoImage.naturalWidth > 0) {
    ctx.drawImage(logoImage, cx - logoWidth / 2, logoY, logoWidth, logoHeight);
  }
  ctx.fillStyle = "rgba(30,41,59,0.5)";
  ctx.font = canvasFont("sans", 500, 12);
  drawSpacedText(ctx, "OPEN EDUCATION", cx, logoY + logoHeight + 22, "center", 8);

  // 主标题。
  ctx.fillStyle = INK;
  ctx.font = canvasFont("serif", 600, 38);
  drawSpacedText(ctx, payload.labels.titleEn, cx, 340, "center", 4);

  const titleZh = payload.traditional
    ? payload.labels.titleTw
    : payload.labels.titleZh;
  ctx.fillStyle = GOLD;
  ctx.font = canvasFont("serifSc", 500, 26);
  ctx.textAlign = "center";
  ctx.fillText(titleZh, cx, 386);

  // 引导句。
  ctx.fillStyle = "rgba(30,41,59,0.55)";
  ctx.font = canvasFont("serif", 400, 19);
  ctx.font = `italic 400 19px Georgia, "Times New Roman", serif`;
  ctx.fillText(payload.labels.leadEn, cx, 442);

  // 课程名。
  ctx.fillStyle = INK;
  ctx.font = canvasFont("serifSc", 600, 30);
  ctx.fillText(`${payload.topicEn} · ${payload.topicZh}`, cx, 496);

  ctx.font = canvasFont("serifSc", 400, 21);
  ctx.fillText(payload.titleZh, cx, 542);

  ctx.font = `italic 400 17px Georgia, "Times New Roman", serif`;
  ctx.fillText(payload.titleEn, cx, 574);

  // 精通星数。
  ctx.fillStyle = GOLD;
  ctx.font = canvasFont("serif", 600, 34);
  ctx.fillText(`★ ${payload.stars} ★`, cx, 646);

  drawDivider(ctx, { x: cx, y: 700, half: 190, color: "rgba(30,41,59,0.2)" });

  // 落款。
  ctx.fillStyle = INK;
  ctx.font = canvasFont("serifSc", 600, 24);
  ctx.fillText(payload.labels.brand, cx, 758);
  ctx.fillStyle = "rgba(30,41,59,0.45)";
  ctx.font = canvasFont("sans", 500, 12);
  drawSpacedText(ctx, "OPEN EDUCATION", cx, 790, "center", 7);

  ctx.fillStyle = "rgba(30,41,59,0.72)";
  ctx.font = canvasFont("serif", 600, 16);
  ctx.textAlign = "right";
  ctx.fillText(`${payload.labels.dateLabel}  ${payload.date}`, cx + 200, 858);
  ctx.textAlign = "left";
  ctx.fillText(`${payload.labels.serialLabel}  ${payload.serial}`, cx - 200, 858);
  ctx.textAlign = "center";
}

/**
 * 生成并下载单课迷你凭证 PNG。
 */
export async function downloadCourseCredentialPng(
  payload: CourseCredentialPayload,
  filename: string,
): Promise<void> {
  const canvas = document.createElement("canvas");
  const logo = await loadLogo();

  renderCourseCredential(canvas, payload, logo);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((b) => resolve(b), "image/png");
  });
  if (!blob) throw new Error("canvas-export-failed");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
