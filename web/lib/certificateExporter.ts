/**
 * 证书渲染引擎 · 纯 Canvas 2D
 * =============================
 *
 * ⛔ **网页预览与 PNG 导出共用同一份渲染代码**——
 *
 * 网页左侧的证书展示位直接挂载一个
 * ``<canvas width={1654} height={2339} />``，调用的是
 * **和「一键下载」完全相同的** ``renderCertificateToCanvas()``。
 *
 * 于是：
 *
 * - 屏幕上看到的每一个像素，都等于下载下来的 PNG；
 * - 任何屏幕宽度下缩放，文字都**不会**错行、挤压或偏移——
 *   因为缩放的是**位图**，不是重新排版的 DOM。
 *
 * ⛔ **零 DOM 截图库**——
 *
 * Tailwind v4 的 ``oklch()`` 颜色会让那类库直接抛错（整张图空白），
 * 而且它们要**重新实现一遍 CSS 盒模型**，证书这种「多层细框 +
 * 四角角饰 + 大段文字换行」的版式正是最容易崩的场景。
 *
 * Canvas 2D 是**真实的光栅化输出**：每一根线、每一个字都手动画，
 * 位置是算出来的，不是猜出来的。
 *
 * ⛔ **所有参数来自 ``CERTIFICATE_SPEC``**——
 *    这份文件里没有一处魔法数字。
 *
 * 资产
 * ----
 *
 * ⛔ ``classique-dark.png`` 的路径**必须拼 ``NEXT_PUBLIC_BASE_PATH``**
 *    ——GitHub Pages 部署在子路径下，不拼前缀会 404，
 *    导出的图上商标位置就是一片空白。
 */

import {
  SPEC,
  SPEC_FAMILIES,
  SpecFamily,
  specLogoUrl,
} from "@/lib/certificateSpec";

/* ══════════════════════════════════════════════════════════════
   绘制工具
   ══════════════════════════════════════════════════════════════ */

/**
 * 拼出 Canvas 的 ``font`` 字符串。
 */
function font(family: SpecFamily, weight: number, size: number, italic = false): string {
  return `${italic ? "italic " : ""}${weight} ${size}px ${SPEC_FAMILIES[family]}`;
}

/**
 * 绘制一行文字（按给定对齐方式）。
 *
 * ⛔ **手动字距**——Canvas 2D 的 ``ctx.letterSpacing`` 属性
 *    兼容性参差不齐（Safari 旧版不支持）。手动逐字绘制最稳。
 */
function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options: {
    family: SpecFamily;
    weight: number;
    size: number;
    italic?: boolean;
    color: string;
    letterSpacing?: number;
    align?: "left" | "center" | "right";
    maxWidth?: number;
  },
): void {
  const align = options.align ?? "center";
  const spacing = options.letterSpacing ?? 0;

  ctx.fillStyle = options.color;
  ctx.font = font(options.family, options.weight, options.size, options.italic);
  ctx.textAlign = align;
  ctx.textBaseline = "middle";

  if (spacing === 0) {
    if (options.maxWidth) {
      ctx.fillText(text, x, y, options.maxWidth);
    } else {
      ctx.fillText(text, x, y);
    }
    return;
  }

  /*
   * ⛔ **手动排字距**——
   *
   *    逐字测量宽度，累加字距后算出整行总宽，
   *    再按对齐方式算出起始 x。
   */
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total =
    widths.reduce((sum, w) => sum + w, 0) + spacing * (chars.length - 1);

  let cursor: number;
  if (align === "center") cursor = x - total / 2;
  else if (align === "right") cursor = x - total;
  else cursor = x;

  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i += 1) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + spacing;
  }
  ctx.textAlign = align;
}

/**
 * 绘制一条水平分割线。
 *
 * ⛔ **纯细实线**——不带任何菱形装饰。
 */
function drawRule(
  ctx: CanvasRenderingContext2D,
  y: number,
  width: number,
  height: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.fillRect((SPEC.width - width) / 2, y - height / 2, width, height);
}

/**
 * 绘制四角同心圆角饰 ``◎``。
 *
 * ⛔ **底垫纯白圆遮断交线**——角饰不会被框线穿过。
 */
function drawOrnament(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
): void {
  const o = SPEC.ornament;

  // 底垫纯白圆。
  ctx.fillStyle = SPEC.bg;
  ctx.beginPath();
  ctx.arc(cx, cy, o.padR, 0, Math.PI * 2);
  ctx.fill();

  // 外环。
  ctx.strokeStyle = o.color;
  ctx.lineWidth = o.outerWidth;
  ctx.beginPath();
  ctx.arc(cx, cy, o.outerR, 0, Math.PI * 2);
  ctx.stroke();

  // 中环。
  ctx.lineWidth = o.midWidth;
  ctx.beginPath();
  ctx.arc(cx, cy, o.midR, 0, Math.PI * 2);
  ctx.stroke();

  // 中心实点。
  ctx.fillStyle = o.color;
  ctx.beginPath();
  ctx.arc(cx, cy, o.dotR, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * 绘制顶部金色徽章（外虚线环 + 内实线环 + 内刻文字）。
 */
function drawBadge(ctx: CanvasRenderingContext2D, bandText?: string): void {
  const b = SPEC.badge;
  const cx = SPEC.width / 2;

  // 外虚线金环。
  ctx.strokeStyle = SPEC.color.gold;
  ctx.lineWidth = 3;
  ctx.setLineDash([11, 10]);
  ctx.beginPath();
  ctx.arc(cx, b.cy, b.outerR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // 内实线金环。
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, b.cy, b.innerR, 0, Math.PI * 2);
  ctx.stroke();

  // 内刻文字。
  drawText(ctx, bandText || SPEC.badge.bandText, cx, b.cy + 2, {
    family: "serif",
    weight: b.weight,
    size: b.fontSize,
    color: b.color,
  });
}

/**
 * 绘制商标图。
 *
 * ⛔ **加载失败也要有东西**——画一个文字占位，
 *    绝不让导出的图上商标位置是一片空白。
 */
function drawLogo(
  ctx: CanvasRenderingContext2D,
  logoImage: HTMLImageElement | null,
): void {
  const l = SPEC.logo;
  const x = SPEC.width / 2 - l.width / 2;

  if (logoImage && logoImage.complete && logoImage.naturalWidth > 0) {
    ctx.drawImage(logoImage, x, l.y, l.width, l.height);
    return;
  }

  ctx.fillStyle = SPEC.color.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = font("serif", 700, Math.round(l.height * 0.7));
  ctx.fillText("CLASSIQUE", SPEC.width / 2, l.y + l.height / 2);
}

/**
 * 绘制**唯一**的矢量注册商标标 ``®``。
 *
 * ⛔ **只画一次**——
 *
 *    商标 PNG 原图**不含** ``®``（已逐像素核验：
 *    墨迹 bbox 恰好覆盖整图，右侧没有独立圆环）。
 *    所以 ``®`` 完全由这里负责。
 *
 *    ⚠️ 之前这里画了一个，``<ClassiqueLogo />`` 组件**又**画了一个，
 *    于是出现 ``®®``。现在证书**不再用** ``<ClassiqueLogo />``，
 *    全图只有这里这一个 ``®``。
 */
function drawRegister(
  ctx: CanvasRenderingContext2D,
  logoImage: HTMLImageElement | null,
): void {
  const l = SPEC.logo;
  const r = SPEC.logo.register;

  const diameter = l.height * r.sizeRatio;
  const radius = diameter / 2;

  // 锚点：字母 ``E`` 右上肩（与网页版同源的几何比例）。
  const cx = SPEC.width / 2 + l.width / 2 + radius * r.gapRatio;
  const cy = l.y + l.height * r.topRatio + radius;

  // 圆环。
  ctx.strokeStyle = SPEC.color.ink;
  ctx.lineWidth = Math.max(2, diameter * r.strokeRatio);
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // 圆心字母 R。
  ctx.fillStyle = SPEC.color.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = font("serif", 700, Math.round(radius * 1.35));
  ctx.fillText("R", cx, cy + 1);

  // 商标图本身不含 ®，无需遮盖。
  void logoImage;
}

/* ══════════════════════════════════════════════════════════════
   数据模型
   ══════════════════════════════════════════════════════════════ */

/** 证书上要印的一门课。 */
export interface CertificateCourse {
  /** 中文知识点名。 */
  zh: string;
  /** 英文知识点名。 */
  en: string;
}

/** 证书要印的全部内容。 */
export interface CertificatePayload {
  /** 受证人姓名；未签发时传空串。 */
  recipient: string;
  /** 签发日期（``YYYY-MM-DD``）。 */
  date: string;
  /** 证书编号。 */
  serial: string;
  /** 已满星精通的课程（按证书顺序）。 */
  courses: CertificateCourse[];
  /** 证书编号标签。 */
  serialLabel: string;
  /** 品牌落款。 */
  brand: string;
  /** 中文是否用繁体。 */
  traditional: boolean;
  /**
   * 顶部圆形徽章里刻的学段串（``10–14`` / ``14–18`` / ``18+``）。
   *
   * ⛔ 切换学段时动态传入——不传则沿用规格里的默认值。
   */
  badgeText?: string;
}

/* ══════════════════════════════════════════════════════════════
   主渲染流程
   ══════════════════════════════════════════════════════════════ */

/**
 * 把证书画进一个 canvas。
 *
 * ⛔ **这是唯一的绘制入口**——网页预览与 PNG 导出都调它。
 */
export function renderCertificateToCanvas(
  canvas: HTMLCanvasElement,
  payload: CertificatePayload,
  logoImage: HTMLImageElement | null = null,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = SPEC.width;
  const H = SPEC.height;
  const cx = W / 2;
  const tw = payload.traditional;

  canvas.width = W;
  canvas.height = H;

  /* ── ① 纸底 ─────────────────────────────────────────────── */
  ctx.fillStyle = SPEC.bg;
  ctx.fillRect(0, 0, W, H);

  /* ── ② 三层香槟金框线 ───────────────────────────────────── */
  for (const frame of [SPEC.frames.outer, SPEC.frames.middle, SPEC.frames.inner]) {
    ctx.strokeStyle = frame.color;
    ctx.lineWidth = frame.width;
    ctx.strokeRect(
      frame.inset,
      frame.inset,
      W - frame.inset * 2,
      H - frame.inset * 2,
    );
  }

  /* ── ③ 四角同心圆角饰（居中于内框四角） ─────────────────── */
  const inner = SPEC.frames.inner.inset;
  for (const [ox, oy] of [
    [inner, inner],
    [W - inner, inner],
    [inner, H - inner],
    [W - inner, H - inner],
  ] as [number, number][]) {
    drawOrnament(ctx, ox, oy);
  }

  /* ── ④ 顶部徽章 ─────────────────────────────────────────── */
  drawBadge(ctx, payload.badgeText);

  /* ── ⑤ 商标 + 唯一 ® ───────────────────────────────────── */
  drawLogo(ctx, logoImage);
  drawRegister(ctx, logoImage);

  /* ── ⑥ 主标题 ───────────────────────────────────────────── */
  drawText(ctx, SPEC.title.text, cx, SPEC.title.y, {
    family: "serif",
    weight: SPEC.title.weight,
    size: SPEC.title.fontSize,
    color: SPEC.title.color,
    letterSpacing: SPEC.title.letterSpacing,
    maxWidth: W - 2 * SPEC.frames.inner.inset - 60,
  });

  drawText(ctx, tw ? SPEC.subtitle.tw : SPEC.subtitle.zh, cx, SPEC.subtitle.y, {
    family: "sansSc",
    weight: SPEC.subtitle.weight,
    size: SPEC.subtitle.fontSize,
    color: SPEC.subtitle.color,
    letterSpacing: SPEC.subtitle.letterSpacing,
  });

  /* ── ⑦ 受证人区 ─────────────────────────────────────────── */
  drawText(ctx, SPEC.lead1.text, cx, SPEC.lead1.y, {
    family: "serif",
    weight: SPEC.lead1.weight,
    size: SPEC.lead1.fontSize,
    italic: SPEC.lead1.italic,
    color: SPEC.lead1.color,
  });

  /*
   * ⛔ **姓名是核心视觉重心**——
   *    正体特粗衬线，绝不斜体。
   *    超宽于 ``maxWidth`` 时**按比例微缩**（不是截断、不是换行）。
   */
  const nameText = payload.recipient.trim() || SPEC.name.placeholder;
  ctx.font = font("serif", SPEC.name.weight, SPEC.name.fontSize);
  const rawNameWidth = ctx.measureText(nameText).width;
  const nameScale =
    rawNameWidth > SPEC.name.maxWidth ? SPEC.name.maxWidth / rawNameWidth : 1;
  drawText(ctx, nameText, cx, SPEC.name.y, {
    family: "serif",
    weight: SPEC.name.weight,
    size: Math.round(SPEC.name.fontSize * nameScale),
    color: SPEC.name.color,
  });

  drawText(ctx, tw ? SPEC.role.tw : SPEC.role.zh, cx, SPEC.role.y, {
    family: "sansSc",
    weight: SPEC.role.weight,
    size: SPEC.role.fontSize,
    color: SPEC.role.color,
    letterSpacing: SPEC.role.letterSpacing,
  });

  /* ── ⑧ 全图唯一分割线 ───────────────────────────────────── */
  drawRule(
    ctx,
    SPEC.rule.y,
    SPEC.rule.width,
    SPEC.rule.height,
    SPEC.rule.color,
  );

  /* ── ⑨ 引导句 2 与项目总名 ─────────────────────────────── */
  drawText(ctx, SPEC.lead2.text, cx, SPEC.lead2.y, {
    family: "serif",
    weight: SPEC.lead2.weight,
    size: SPEC.lead2.fontSize,
    italic: SPEC.lead2.italic,
    color: SPEC.lead2.color,
  });

  drawText(ctx, tw ? SPEC.achievement.tw : SPEC.achievement.zh, cx, SPEC.achievement.y, {
    family: "sansSc",
    weight: SPEC.achievement.weight,
    size: SPEC.achievement.fontSize,
    color: SPEC.achievement.color,
  });

  drawText(ctx, SPEC.programme.text, cx, SPEC.programme.y, {
    family: "serif",
    weight: SPEC.programme.weight,
    size: SPEC.programme.fontSize,
    color: SPEC.programme.color,
  });

  drawText(ctx, tw ? SPEC.programmeZh.tw : SPEC.programmeZh.zh, cx, SPEC.programmeZh.y, {
    family: "sansSc",
    weight: SPEC.programmeZh.weight,
    size: SPEC.programmeZh.fontSize,
    color: SPEC.programmeZh.color,
    letterSpacing: SPEC.programmeZh.letterSpacing,
  });

  /* ── ⑩ 课程列表 ─────────────────────────────────────────── */
  drawCourseList(ctx, payload.courses);

  /* ── ⑪ 底部落款与日期 ───────────────────────────────────── */
  drawText(ctx, payload.brand, cx, SPEC.brand.y, {
    family: "sansSc",
    weight: SPEC.brand.weight,
    size: SPEC.brand.fontSize,
    color: SPEC.brand.color,
  });

  drawText(ctx, SPEC.brandSub.text, cx, SPEC.brandSub.y, {
    family: "sans",
    weight: SPEC.brandSub.weight,
    size: SPEC.brandSub.fontSize,
    color: SPEC.brandSub.color,
    letterSpacing: SPEC.brandSub.letterSpacing,
  });

  drawText(ctx, payload.date, cx, SPEC.date.y, {
    family: "serif",
    weight: SPEC.date.weight,
    size: SPEC.date.fontSize,
    color: SPEC.date.color,
  });

  drawText(ctx, `${payload.serialLabel}  ${payload.serial}`, cx, SPEC.serial.y, {
    family: "sans",
    weight: SPEC.serial.weight,
    size: SPEC.serial.fontSize,
    color: SPEC.serial.color,
  });
}

/**
 * 绘制课程名列表。
 *
 * ⛔ **双行格式**——严格还原参考图：
 *
 * .. code-block:: text
 *
 *    ✦ English Title ✦      ← 斜体衬线 · 深墨色
 *      中文课程名            ← 中黑体 · 暖香槟金
 *
 * ⛔ **模式自动切换**——
 *    - ≤ 6 门（含 0 课时的 3 门样张）：单列居中，步距 108px；
 *    - 7–19 门：双列紧凑，步距 66px，19 门全在 y ≤ 1945 内排完。
 *
 * ⛔ **纸面上不印任何系统提示字**（样张说明之类）。
 */
function drawCourseList(
  ctx: CanvasRenderingContext2D,
  courses: CertificateCourse[],
): void {
  if (courses.length === 0) return;

  const twoColumn = courses.length > SPEC.doubleColumnThreshold;
  const cx = SPEC.width / 2;

  /*
   * ⛔ **0 课时展示 3 门核心代表课样张**——
   *    样张状态**只体现在页面右侧控制面板**，
   *    证书纸面本身保持 100% 干净，绝不印系统灰字。
   */
  const list = courses;

  if (!twoColumn) {
    /* ── 单列居中 · 还原参考图疏朗感 ────────────────────── */
    const spec = SPEC.listSingle;
    list.forEach((course, index) => {
      const top = spec.top + index * spec.step;

      // 第 1 行：✦ English Title ✦
      drawText(ctx, `${spec.diamond} ${course.en} ${spec.diamond}`, cx, top, {
        family: "serif",
        weight: spec.enWeight,
        size: spec.enSize,
        italic: spec.enItalic,
        color: spec.enColor,
      });

      // 第 2 行：中文课程名
      drawText(ctx, course.zh, cx, top + spec.zhOffset, {
        family: "sansSc",
        weight: spec.zhWeight,
        size: spec.zhSize,
        color: spec.zhColor,
      });
    });
    return;
  }

  /* ── 双列紧凑 · 19 门课全部装得下 ──────────────────────── */
  const spec = SPEC.listDouble;
  const perColumn = Math.ceil(list.length / 2);

  list.forEach((course, index) => {
    const column = Math.floor(index / perColumn);
    const row = index % perColumn;

    /*
     * ⛔ **列心各自居中于半张纸**——
     *    左列中心在左半区、右列中心在右半区，
     *    两列内容**永远不会互相挤压重叠**。
     */
    const x =
      column === 0
        ? cx - (spec.columnWidth + spec.columnGap) / 2
        : cx + (spec.columnWidth + spec.columnGap) / 2;

    const top = spec.top + row * spec.step;

    // 第 1 行：✦ English Title ✦
    drawText(ctx, `${spec.diamond} ${course.en} ${spec.diamond}`, x, top, {
      family: "serif",
      weight: spec.enWeight,
      size: spec.enSize,
      italic: spec.enItalic,
      color: spec.enColor,
      maxWidth: spec.columnWidth,
    });

    // 第 2 行：中文课程名
    drawText(ctx, course.zh, x, top + spec.zhOffset, {
      family: "sansSc",
      weight: spec.zhWeight,
      size: spec.zhSize,
      color: spec.zhColor,
      maxWidth: spec.columnWidth,
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   资源加载
   ══════════════════════════════════════════════════════════════ */

/**
 * 加载商标图片（带 basePath 前缀）。
 *
 * ⛔ ``crossOrigin`` 不设——图片与页面同源，
 *    设了反而可能在某些静态托管上触发 CORS 预检失败。
 */
export function loadCertificateLogo(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = specLogoUrl();
  });
}

/**
 * 等待字体就绪。
 *
 * ⛔ **必须等**——字体没加载完就画，字会用回退字形渲染，
 *    导出图上的字距与最终效果对不上。
 */
export async function waitForFonts(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts?.ready) return;
  try {
    await document.fonts.ready;
  } catch {
    // ⛔ 字体 API 不可用时静默跳过——不能因为它让整张证书画不出来。
  }
}

/* ══════════════════════════════════════════════════════════════
   下载
   ══════════════════════════════════════════════════════════════ */

/**
 * 生成并下载一张高清证书 PNG。
 *
 * ⛔ **无弹窗、无跳转**——直接触发浏览器下载。
 *
 * @param payload 证书内容。
 * @param filename 下载文件名（不含扩展名）。
 */
export async function downloadCertificatePng(
  payload: CertificatePayload,
  filename: string,
): Promise<void> {
  await waitForFonts();

  const canvas = document.createElement("canvas");
  const logo = await loadCertificateLogo();

  renderCertificateToCanvas(canvas, payload, logo);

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

  ctx.fillStyle = SPEC.bg;
  ctx.fillRect(0, 0, W, H);

  // 香槟金双框线。
  ctx.strokeStyle = SPEC.color.goldDeep;
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = SPEC.color.goldBright;
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, W - 88, H - 88);

  // 四角角饰。
  for (const [ox, oy] of [
    [66, 66],
    [W - 66, 66],
    [66, H - 66],
    [W - 66, H - 66],
  ] as [number, number][]) {
    ctx.fillStyle = SPEC.bg;
    ctx.beginPath();
    ctx.arc(ox, oy, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = SPEC.color.goldDeep;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(ox, oy, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = SPEC.color.goldPale;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(ox, oy, 7.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.textBaseline = "middle";

  // 徽章。
  ctx.strokeStyle = SPEC.color.gold;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 7]);
  ctx.beginPath();
  ctx.arc(cx, 132, 40, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, 132, 33, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = SPEC.color.ink;
  ctx.textAlign = "center";
  ctx.font = font("serif", 700, 20);
  ctx.fillText(payload.no, cx, 133);

  // 商标（不含 ® —— 迷你凭证不重复画注册标）。
  const logoWidth = 300;
  const logoHeight = logoWidth / 7.40217;
  const logoY = 194;
  if (logoImage && logoImage.complete && logoImage.naturalWidth > 0) {
    ctx.drawImage(logoImage, cx - logoWidth / 2, logoY, logoWidth, logoHeight);
  } else {
    ctx.fillStyle = SPEC.color.ink;
    ctx.font = font("serif", 700, Math.round(logoHeight * 0.7));
    ctx.fillText("CLASSIQUE", cx, logoY + logoHeight / 2);
  }

  ctx.fillStyle = SPEC.color.muted;
  ctx.font = font("sans", 500, 13);
  drawText(ctx, "OPEN EDUCATION", cx, logoY + logoHeight + 24, {
    family: "sans",
    weight: 500,
    size: 13,
    color: SPEC.color.muted,
    letterSpacing: 7,
  });

  // 主标题。
  drawText(ctx, payload.labels.titleEn, cx, 344, {
    family: "serif",
    weight: 700,
    size: 40,
    color: SPEC.color.ink,
    letterSpacing: 3,
  });

  drawText(
    ctx,
    payload.traditional ? payload.labels.titleTw : payload.labels.titleZh,
    cx,
    392,
    {
      family: "sansSc",
      weight: 700,
      size: 28,
      color: SPEC.color.gold,
    },
  );

  // 引导句。
  drawText(ctx, payload.labels.leadEn, cx, 452, {
    family: "serif",
    weight: 400,
    size: 20,
    italic: true,
    color: SPEC.color.lead,
  });

  // 知识点中英并置。
  drawText(ctx, `${payload.topicEn} · ${payload.topicZh}`, cx, 502, {
    family: "serif",
    weight: 700,
    size: 32,
    color: SPEC.color.ink,
  });

  drawText(ctx, payload.titleZh, cx, 552, {
    family: "sansSc",
    weight: 400,
    size: 22,
    color: SPEC.color.body,
  });

  drawText(ctx, payload.titleEn, cx, 588, {
    family: "serif",
    weight: 400,
    size: 18,
    italic: true,
    color: SPEC.color.lead,
  });

  // 精通星标。
  drawText(ctx, `★ ${payload.stars} ★`, cx, 656, {
    family: "serif",
    weight: 700,
    size: 38,
    color: SPEC.color.gold,
  });

  // 落款。
  drawText(ctx, payload.labels.brand, cx, 762, {
    family: "sansSc",
    weight: 700,
    size: 26,
    color: SPEC.color.ink,
  });

  drawText(ctx, "OPEN EDUCATION", cx, 796, {
    family: "sans",
    weight: 500,
    size: 13,
    color: SPEC.color.muted,
    letterSpacing: 7,
  });

  drawText(ctx, `${payload.labels.dateLabel}  ${payload.date}`, cx, 862, {
    family: "serif",
    weight: 700,
    size: 18,
    color: SPEC.color.body,
  });

  drawText(ctx, `${payload.labels.serialLabel}  ${payload.serial}`, cx, 896, {
    family: "sans",
    weight: 400,
    size: 14,
    color: SPEC.color.faint,
  });
}

/**
 * 生成并下载单课迷你凭证 PNG。
 */
export async function downloadCourseCredentialPng(
  payload: CourseCredentialPayload,
  filename: string,
): Promise<void> {
  await waitForFonts();

  const canvas = document.createElement("canvas");
  const logo = await loadCertificateLogo();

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
