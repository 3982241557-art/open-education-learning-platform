/**
 * 证书版式构建器
 * ================
 *
 * 把「证书要印什么」翻译成一串**图元**——
 * 网页端（DOM）与导出端（Canvas）各自消费同一串图元，
 * 从而保证屏幕上看到的与下载下来的 PNG **像素级同源**。
 *
 * ⛔ **不依赖 React**——纯函数，任何环境都能调用。
 */

import {
  BadgePrimitive,
  CERT_HEIGHT,
  CERT_WIDTH,
  CertPrimitive,
  DividerPrimitive,
  FAMILIES,
  FontFamily,
  GOLD,
  GOLD_FRAME,
  GOLD_FRAME_INNER,
  INK,
  INK_SOFT,
  LogoPrimitive,
  MUTED,
  OrnamentPrimitive,
  PAPER,
  RegisterPrimitive,
  RichPrimitive,
  TextPrimitive,
} from "@/lib/certificate-layout";

/** 商标 PNG 的宽高比——与 ``LOGO_META.aspectRatio`` 同源。 */
export const LOGO_ASPECT = 7.40217;

/** 证书上要印的一门课。 */
export interface CertCourse {
  /** 课程编号。 */
  no: string;
  /** 中文知识点名。 */
  topicZh: string;
  /** 英文知识点名。 */
  topicEn: string;
  /** 是否已满星精通。 */
  mastered: boolean;
}

/** 证书要印的全部文案（三语齐备）。 */
export interface CertText {
  /** 英文主标题。 */
  titleEn: string;
  /** 中文副标（简体）。 */
  subtitleZh: string;
  /** 中文副标（繁体）。 */
  subtitleTw: string;
  /** 英文引导句（受证人上方）。 */
  leadEn: string;
  /** 金色中文小字（课程清单上方）。 */
  coursesLeadZh: string;
  /** 项目总名（英文）。 */
  programmeEn: string;
  /** 项目总名（简体）。 */
  programmeZh: string;
  /** 项目总名（繁体）。 */
  programmeTw: string;
  /** 称谓（简体）。 */
  roleZh: string;
  /** 称谓（繁体）。 */
  roleTw: string;
  /** 落款品牌。 */
  brand: string;
  /** 证书编号标签。 */
  serialLabel: string;
  /** 日期标签。 */
  dateLabel: string;
  /** 清单底部样张标注（简体）。 */
  sampleNoteZh: string;
  /** 清单底部样张标注（繁体）。 */
  sampleNoteTw: string;
}

/** 构建证书的全部输入。 */
export interface BuildCertInput {
  /** 受证人姓名；未签发时传空串。 */
  recipient: string;
  /** 证书编号。 */
  serial: string;
  /** 签发日期（``YYYY-MM-DD``）。 */
  date: string;
  /** 已满星精通的课程（按证书顺序）。 */
  masteredCourses: CertCourse[];
  /** 是否为正式签发态。 */
  issued: boolean;
  /** 中文是否用繁体。 */
  traditional: boolean;
  /** 文案。 */
  text: CertText;
}

/* ══════════════════════════════════════════════════════════════
   证书文案 · 中英双语恒定
   ══════════════════════════════════════════════════════════════ */

/**
 * 证书上的全部固定文案。
 *
 * ⛔ **永远中英双语并置**——不管网页当前切到简 / 繁 / EN，
 *    证书本身的英文主标题、英文引导句、英文项目名始终在位。
 *    只有**汉字**随 ``简 / 繁`` 同步切换。
 *
 * ⛔ **集中在这里**——网页预览与 Canvas 导出消费同一份文案，
 *    不会一边写「万物皆数学认证」、另一边写另一套旧称谓。
 */
export const CERT_TEXT = {
  /** 英文主标题。 */
  titleEn: "CERTIFICATE OF COMPLETION",
  /** 中文副标（简体）。 */
  subtitleZh: "万物皆数学认证",
  /** 中文副标（繁体）。 */
  subtitleTw: "萬物皆數學認證",
  /** 英文引导句（受证人上方）。 */
  leadEn: "This is to proudly certify that",
  /** 金色中文小字（课程清单上方）。 */
  coursesLeadZh: "成功掌握以下核心课程与跨学科思维",
  /** 项目总名（英文）。 */
  programmeEn: "Everything Is Mathematics",
  /** 项目总名（简体）。 */
  programmeZh: "万物皆数学",
  /** 项目总名（繁体）。 */
  programmeTw: "萬物皆數學",
  /** 称谓（简体）。 */
  roleZh: "数学思维探索者 · 14–18岁",
  /** 称谓（繁体）。 */
  roleTw: "數學思維探索者 · 14–18歲",
  /** 落款品牌（简体）。 */
  brandZh: "DreamClass 梦想课堂",
  /** 落款品牌（繁体）。 */
  brandTw: "DreamClass 夢想課堂",
  /** 证书编号标签（简体）。 */
  serialZh: "证书编号",
  /** 证书编号标签（繁体）。 */
  serialTw: "證書編號",
  /** 日期标签（简体）。 */
  dateZh: "颁发日期",
  /** 日期标签（繁体）。 */
  dateTw: "頒發日期",
  /** 清单底部样张标注（简体）。 */
  sampleNoteZh: "示例样张 · 随满星进度实时写入所学课程",
  /** 清单底部样张标注（繁体）。 */
  sampleNoteTw: "示例樣張 · 隨滿星進度實時寫入所學課程",
} as const;

/**
 * 按当前语言挑出证书要用的文案。
 *
 * ⛔ **英文恒定**——``titleEn`` / ``leadEn`` / ``programmeEn``
 *    在任何语言下都不变。
 */
export function certTextFor(
  traditional: boolean,
  isEn: boolean,
): CertText {
  return {
    titleEn: CERT_TEXT.titleEn,
    subtitleZh: CERT_TEXT.subtitleZh,
    subtitleTw: CERT_TEXT.subtitleTw,
    leadEn: CERT_TEXT.leadEn,
    coursesLeadZh: CERT_TEXT.coursesLeadZh,
    programmeEn: CERT_TEXT.programmeEn,
    programmeZh: CERT_TEXT.programmeZh,
    programmeTw: CERT_TEXT.programmeTw,
    roleZh: CERT_TEXT.roleZh,
    roleTw: CERT_TEXT.roleTw,
    brand: isEn ? "DreamClass" : traditional ? CERT_TEXT.brandTw : CERT_TEXT.brandZh,
    serialLabel: isEn
      ? "Certificate No."
      : traditional
        ? CERT_TEXT.serialTw
        : CERT_TEXT.serialZh,
    dateLabel: isEn ? "Date of Issue" : traditional ? CERT_TEXT.dateTw : CERT_TEXT.dateZh,
    sampleNoteZh: CERT_TEXT.sampleNoteZh,
    sampleNoteTw: CERT_TEXT.sampleNoteTw,
  };
}

/* ══════════════════════════════════════════════════════════════
   关键版式常量
   ══════════════════════════════════════════════════════════════ */

const CX = CERT_WIDTH / 2;

/** 外层金框的内缩。 */
const FRAME_OUTER_INSET = 54;
/** 内层金框的内缩。 */
const FRAME_INNER_INSET = 78;
/** 四角角饰的圆心内缩。 */
const ORNAMENT_INSET = 122;

/** 徽章圆心。 */
const BADGE_Y = 208;
/** 徽章半径。 */
const BADGE_R = 58;

/** 商标顶边。 */
const LOGO_Y = 292;
/** 商标宽度。 */
const LOGO_W = 700;

/** 主标题基线（垂直中心）。 */
const TITLE_Y = 512;
/** 中文副标。 */
const SUBTITLE_Y = 578;

/** 引导句。 */
const LEAD_Y = 664;
/** 受证人姓名。 */
const NAME_Y = 742;
/** 称谓。 */
const ROLE_Y = 802;
/** 姓名下分割线。 */
const NAME_DIVIDER_Y = 840;

/** 课程清单上方引导句。 */
const LIST_LEAD_Y = 906;
/** 金色小字。 */
const LIST_SUB_Y = 950;
/** 项目总名（英文）。 */
const PROGRAMME_EN_Y = 998;
/** 项目总名（中文）。 */
const PROGRAMME_ZH_Y = 1042;
/** 清单分割线。 */
const LIST_DIVIDER_Y = 1078;

/** 课程清单首行。 */
const LIST_TOP = 1132;
/** 单列时的行距。 */
const ROW_H_SINGLE = 62;
/** 双列时的行距。 */
const ROW_H_DOUBLE = 62;

/** 落款分割线。 */
const FOOTER_DIVIDER_Y = CERT_HEIGHT - 316;
/** 落款品牌。 */
const BRAND_Y = CERT_HEIGHT - 252;
/** OPEN EDUCATION 副标。 */
const BRAND_SUB_Y = CERT_HEIGHT - 208;
/** 日期与编号。 */
const FOOTER_META_Y = CERT_HEIGHT - 158;

/** 超过这个课数就切双列。 */
const SINGLE_COLUMN_LIMIT = 6;

/* ══════════════════════════════════════════════════════════════
   构建
   ══════════════════════════════════════════════════════════════ */

/**
 * 构建证书图元序列。
 *
 * ⛔ **清单动态规则**——
 *
 * - 已满星课程 > 0：只列**已实际完成**的课；
 * - 已满星课程 = 0：列 3 门核心代表课作样张；
 * - 课数 ≤ 6：单列居中（还原参考图的疏朗感）；
 * - 课数 > 6：自动切双列，19 课也能装进一张 A4。
 */
export function buildCertificatePrimitives(
  input: BuildCertInput,
): CertPrimitive[] {
  const out: CertPrimitive[] = [];
  const { text, traditional, issued } = input;

  /* ── 顶部徽章 ─────────────────────────────────────────── */
  out.push({
    kind: "badge",
    x: CX,
    y: BADGE_Y,
    r: BADGE_R,
    inner: "14–18",
  } satisfies BadgePrimitive);

  /* ── 商标 + ® ─────────────────────────────────────────── */
  const logoH = LOGO_W / LOGO_ASPECT;
  out.push({
    kind: "logo",
    x: CX,
    y: LOGO_Y,
    width: LOGO_W,
  });

  // ⛔ **® 几何与网页版完全同源**——
  //    直径取商标高度的 ``beadPct``，锚点取 ``E`` 上沿。
  const regR = Math.round(logoH * 0.2663 * 0.5);
  out.push({
    kind: "register",
    x: CX + LOGO_W / 2 + regR * 1.3,
    y: LOGO_Y + logoH * 0.04891 + regR,
    r: regR,
  } satisfies RegisterPrimitive);

  out.push({
    kind: "text",
    text: "OPEN EDUCATION",
    x: CX,
    y: LOGO_Y + logoH + 34,
    size: 20,
    weight: 500,
    family: "sans",
    color: "rgba(30,41,59,0.55)",
    align: "center",
    letterSpacing: 11,
  } satisfies TextPrimitive);

  /* ── 主标题区 ─────────────────────────────────────────── */
  out.push({
    kind: "text",
    text: text.titleEn,
    x: CX,
    y: TITLE_Y,
    size: 60,
    weight: 600,
    family: "serif",
    color: INK,
    align: "center",
    letterSpacing: 6,
    maxWidth: CERT_WIDTH - 300,
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: traditional ? text.subtitleTw : text.subtitleZh,
    x: CX,
    y: SUBTITLE_Y,
    size: 40,
    weight: 500,
    family: "serifSc",
    color: GOLD,
    align: "center",
  } satisfies TextPrimitive);

  /* ── 受证人区 ─────────────────────────────────────────── */
  out.push({
    kind: "text",
    text: text.leadEn,
    x: CX,
    y: LEAD_Y,
    size: 30,
    weight: 400,
    family: "serif",
    italic: true,
    color: INK_SOFT,
    align: "center",
  } satisfies TextPrimitive);

  const recipient = input.recipient.trim();
  out.push({
    kind: "text",
    text: recipient || "Master Mind",
    x: CX,
    y: NAME_Y,
    size: recipient ? 74 : 62,
    weight: recipient ? 700 : 400,
    family: "serif",
    italic: !recipient,
    color: INK,
    align: "center",
    maxWidth: CERT_WIDTH - 340,
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: traditional ? text.roleTw : text.roleZh,
    x: CX,
    y: ROLE_Y,
    size: 29,
    weight: 400,
    family: "serifSc",
    color: "rgba(30,41,59,0.72)",
    align: "center",
  } satisfies TextPrimitive);

  out.push({
    kind: "divider",
    x: CX,
    y: NAME_DIVIDER_Y,
    half: 250,
    color: "rgba(184,146,66,0.4)",
  } satisfies DividerPrimitive);

  /* ── 课程清单引导 ─────────────────────────────────────── */
  out.push({
    kind: "text",
    text: "for successfully completing the rigorous requirements of",
    x: CX,
    y: LIST_LEAD_Y,
    size: 26,
    weight: 400,
    family: "serif",
    italic: true,
    color: INK_SOFT,
    align: "center",
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: text.coursesLeadZh,
    x: CX,
    y: LIST_SUB_Y,
    size: 26,
    weight: 400,
    family: "serifSc",
    color: GOLD,
    align: "center",
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: text.programmeEn,
    x: CX,
    y: PROGRAMME_EN_Y,
    size: 36,
    weight: 700,
    family: "serif",
    color: INK,
    align: "center",
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: traditional ? text.programmeTw : text.programmeZh,
    x: CX,
    y: PROGRAMME_ZH_Y,
    size: 32,
    weight: 600,
    family: "serifSc",
    color: INK,
    align: "center",
  } satisfies TextPrimitive);

  out.push({
    kind: "divider",
    x: CX,
    y: LIST_DIVIDER_Y,
    half: 210,
    color: "rgba(184,146,66,0.45)",
  } satisfies DividerPrimitive);

  /* ── 课程名清单 ───────────────────────────────────────── */
  const list = buildCourseList(input);
  /*
   * ⛔ **样张模式**——用户一课都没通关时，证书上印的是
   *    3 门核心代表课作样张。只有这种情况下才挂「示例样张」标注。
   */
  const isSample = input.masteredCourses.length === 0;
  const twoColumn = list.length > SINGLE_COLUMN_LIMIT;
  const perColumn = twoColumn ? Math.ceil(list.length / 2) : list.length;
  const rowHeight = twoColumn ? ROW_H_DOUBLE : ROW_H_SINGLE;

  list.forEach((course, index) => {
    const column = twoColumn ? Math.floor(index / perColumn) : 0;
    const row = twoColumn ? index % perColumn : index;

    // ⛔ **仿参考图节奏**——单列居中，双列左对齐分栏。
    //
    //    双列时两列**各自居中于半张纸**——左列中心在左半区，
    //    右列中心在右半区。这样长短不一的课名（中文 + 英文）
    //    也不会互相挤压重叠。
    const x = twoColumn
      ? column === 0
        ? CX - 380
        : CX + 380
      : CX;

    const y = LIST_TOP + row * rowHeight;

    // ⛔ **进度映射**——
    //    已满星 → 深墨 + 金色 ✦；未满星 → 浅灰 + 灰色 ✦；
    //    正式签发 → 全部统一深邃藏蓝 + 金色 ✦。
    const muted = !issued && !course.mastered;
    const topicColor = muted ? MUTED : INK;
    const bulletColor = muted ? MUTED : GOLD;

    out.push({
      kind: "rich",
      segments: [
        { text: "✦ ", color: bulletColor },
        { text: course.topicEn, color: topicColor },
        { text: " · ", color: muted ? MUTED : "rgba(30,41,59,0.5)" },
        { text: course.topicZh, color: topicColor },
      ],
      x,
      y,
      size: 25,
      weight: muted ? 400 : 600,
      family: "serifSc",
    } satisfies RichPrimitive);
  });

  /* ── 样张标注 ─────────────────────────────────────────── */
  if (isSample) {
    const note = traditional ? text.sampleNoteTw : text.sampleNoteZh;
    const noteY = LIST_TOP + list.length * rowHeight + 22;
    out.push({
      kind: "text",
      text: note,
      x: CX,
      y: Math.min(noteY, FOOTER_DIVIDER_Y - 30),
      size: 17,
      weight: 400,
      family: "serifSc",
      color: "rgba(30,41,59,0.42)",
      align: "center",
    } satisfies TextPrimitive);
  }

  /* ── 落款 ─────────────────────────────────────────────── */
  out.push({
    kind: "divider",
    x: CX,
    y: FOOTER_DIVIDER_Y,
    half: 300,
    color: "rgba(30,41,59,0.18)",
  } satisfies DividerPrimitive);

  out.push({
    kind: "text",
    text: text.brand,
    x: CX,
    y: BRAND_Y,
    size: 34,
    weight: 600,
    family: "serifSc",
    color: INK,
    align: "center",
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: "OPEN EDUCATION",
    x: CX,
    y: BRAND_SUB_Y,
    size: 17,
    weight: 500,
    family: "sans",
    color: "rgba(30,41,59,0.45)",
    align: "center",
    letterSpacing: 10,
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: `${text.dateLabel}  ${input.date}`,
    x: CX + 290,
    y: FOOTER_META_Y,
    size: 23,
    weight: 600,
    family: "serif",
    color: "rgba(30,41,59,0.72)",
    align: "right",
  } satisfies TextPrimitive);

  out.push({
    kind: "text",
    text: `${text.serialLabel}  ${input.serial}`,
    x: CX - 290,
    y: FOOTER_META_Y,
    size: 23,
    weight: 600,
    family: "serif",
    color: "rgba(30,41,59,0.72)",
    align: "left",
  } satisfies TextPrimitive);

  return out;
}

/**
 * 决定证书上列哪些课。
 *
 * ⛔ **0 课时展示核心样张**——初访者第一眼就要看到饱满高级的成品。
 */
function buildCourseList(input: BuildCertInput): CertCourse[] {
  if (input.masteredCourses.length > 0) {
    return input.masteredCourses;
  }
  return SAMPLE_COURSES.map((course) => ({ ...course, mastered: false }));
}

/** 3 门核心代表课——0 课时时的样张。 */
export const SAMPLE_COURSES: CertCourse[] = [
  { no: "001", topicZh: "正负数", topicEn: "Signed Numbers", mastered: false },
  { no: "011", topicZh: "等式", topicEn: "Equations", mastered: false },
  {
    no: "017",
    topicZh: "平面直角坐标系",
    topicEn: "Cartesian Coordinates",
    mastered: false,
  },
];

/* ══════════════════════════════════════════════════════════════
   静态构件（框线 / 角饰）
   ══════════════════════════════════════════════════════════════ */

/** 外框与内框的几何——DOM 与 Canvas 共用。 */
export const FRAMES = {
  /** 外层香槟金实线框。 */
  outer: {
    inset: FRAME_OUTER_INSET,
    width: 3,
    color: GOLD_FRAME,
  },
  /** 内层纤细香槟金框。 */
  inner: {
    inset: FRAME_INNER_INSET,
    width: 1.5,
    color: GOLD_FRAME_INNER,
  },
  /** 四角角饰圆心内缩。 */
  ornamentInset: ORNAMENT_INSET,
  /** 角饰外环半径。 */
  ornamentRadius: 22,
} as const;

/** 导出用：把字体规格拼成 Canvas 的 ``font`` 字符串。 */
export function canvasFont(
  family: FontFamily,
  weight: number,
  size: number,
  italic?: boolean,
): string {
  return `${italic ? "italic " : ""}${weight} ${size}px ${FAMILIES[family]}`;
}
