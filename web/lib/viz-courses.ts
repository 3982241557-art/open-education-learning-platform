/**
 * 30 秒数学可视化短片 · 数据类型与加载
 * =======================================
 *
 * 平台的内容基座。
 *
 * 一句话定义
 * ----------
 *
 * 每一集都是**一段 30 秒的、由代码实时渲染的数学可视化短片**——
 * 没有 MP4、没有外部引擎、没有 CDN。观众看到的每一根线、每一个
 * 数字、每一句金句，都是 ``Canvas 2D`` 在 60fps 下按当前时间
 * ``t`` **确定性**画出来的。
 *
 * 单语纯净
 * --------
 *
 * 每条文案只存 **简体中文** 与 **英文** 两列。繁体中文由
 * :mod:`lib/zh-tw` 在运行时做字符级转换。这样任何一屏都只可能出现
 * 一种语言——不存在「中英拼贴」。
 *
 * 零网络依赖
 * -----------
 *
 * 数据文件是**构建期**就进仓库的静态 JSON（``web/data/viz-courses.json``），
 * 由 ``next build`` 一起打包。运行时不需要后端，也不需要任何外部请求。
 */

import { staticUrl } from "@/lib/static-data";

/** 短片时长（秒）——全平台统一。 */
export const VIZ_DURATION = 30;

/** 完播阈值：播放进度达到 85%（25.5 秒）即记为完播。 */
export const VIZ_COMPLETE_RATIO = 0.85;

/** 统一色板——所有短片锁死同一套渲染规范。 */
export const VIZ_PALETTE = {
  /** 深邃暗蓝黑画布。 */
  bg: "#0B101A",
  /** 标志性主色·青蓝。 */
  primary: "#52A9C7",
  /** 标志性主色·暖金。 */
  gold: "#D9AA4C",
  /** 极净冷白文字与公式。 */
  text: "#F1F5F9",
  /** 极细微灰辅助线。 */
  guide: "rgba(255,255,255,0.12)",
} as const;

/** 双语文本。 */
export interface VizText {
  /** 简体中文。 */
  zhCN: string;
  /** 英文。 */
  en: string;
}

/** 双语列表。 */
export interface VizTextList {
  zhCN: string[];
  en: string[];
}

/** 一个标签。 */
export interface VizTag {
  zhCN: string;
  en: string;
}

/** 一幕——短片的四幕节奏骨架。 */
export interface VizAct {
  /** 起始秒。 */
  from: number;
  /** 结束秒。 */
  to: number;
  /** 幕标题。 */
  title: VizText;
}

/**
 * 画布文案字典——语义键 → 双语文本。
 *
 * ⛔ 画布里的每一个字都必须从这里取，**绝不允许**在渲染函数里
 *    硬编码中文或英文。这样切换语言时画布内部 100% 跟着切换，
 *    不会出现「中文标题 + 英文公式」这种拼贴。
 */
export type VizCanvasText = Record<string, VizText>;

/** 画面上浮现的一行字（极简留白处的亮字与公式）。 */
export interface VizCue {
  /** 浮现时刻（秒）。 */
  at: number;
  /** 停留结束时刻（秒）。 */
  until: number;
  /** 内容。 */
  text: VizText;
  /** 样式。 */
  style: "title" | "formula" | "caption";
  /** 纵向位置（0–1，相对画布高度）。 */
  y: number;
}

/** 概念卡的四个区块。 */
export interface VizConcept {
  /** 大纲锚点。 */
  anchor: VizText;
  /** 核心公式（LaTeX）。 */
  formula: string;
  /** 数学本质。 */
  essence: VizText;
  /** 小众心理学释义。 */
  psychology: VizText;
  /** 一句升华洞察。 */
  insight: VizText;
  /** 跨学科标签。 */
  tags: VizTag[];
}

/** 交互设计蓝图（本次不实现重型交互，只呈现结构化构思）。 */
export interface VizBlueprint {
  /** 核心可调变量。 */
  variable: VizText;
  /** 学生动作。 */
  action: VizText;
  /** 画面实时反差。 */
  contrast: VizText;
  /** 思维顿悟点。 */
  epiphany: VizText;
}

/** 一道测验题。 */
export interface VizQuestion {
  /** 题干。 */
  stem: VizText;
  /** 选项。 */
  options: VizTextList;
  /** 正确项下标。 */
  answer: number;
  /** 解析。 */
  explain: VizText;
}

/** 一集短片。 */
export interface VizCourse {
  /** 编号，如 ``001``。 */
  no: string;
  /** 稳定 id——证书与进度按它存档。 */
  id: string;
  /** 渲染器键。 */
  renderer: string;
  /** 时长（秒）。 */
  duration: number;
  /** 标题。 */
  title: VizText;
  /** 副标题。 */
  subtitle: VizText;
  /** 双标签（数学原理 × 心理学）。 */
  tags: VizTag[];
  /** 四幕结构。 */
  acts: VizAct[];
  /** 画布文案字典（语义键 → 双语文本）。 */
  canvasText: VizCanvasText;
  /** 关键概念卡。 */
  concept: VizConcept;
  /** 交互设计蓝图。 */
  blueprint: VizBlueprint;
  /** 三道随堂能力测验题。 */
  quiz: VizQuestion[];
}

/** 数据文件结构。 */
export interface VizCourseData {
  schemaVersion: number;
  palette: typeof VIZ_PALETTE;
  courses: VizCourse[];
}

/** 数据文件路径（相对站点根）。 */
export const VIZ_DATA_PATH = "/data/viz-courses.json";

let cache: VizCourseData | null = null;

/**
 * 加载全部短片数据。
 *
 * ⛔ 失败时返回**空集**而不是抛错——短片平台不该因为一份 JSON
 *    而整页白屏。加载失败时画廊会显示空态提示。
 */
export async function loadVizCourses(): Promise<VizCourse[]> {
  if (cache) return cache.courses;
  try {
    const response = await fetch(staticUrl(VIZ_DATA_PATH), { cache: "no-store" });
    if (!response.ok) return [];
    const data = (await response.json()) as VizCourseData;
    cache = data;
    return data.courses ?? [];
  } catch {
    return [];
  }
}

/** 按 id 找一集。 */
export function findVizCourse(
  courses: VizCourse[],
  id: string | null,
): VizCourse | null {
  if (!id) return null;
  return courses.find((c) => c.id === id) ?? null;
}

/**
 * 判断一集是否「已上架」。
 *
 * 只有上架的课程才计入结课总证书的完成条件。
 */
export function isPublished(course: VizCourse): boolean {
  return course.quiz.length > 0 && Object.keys(course.canvasText).length > 0;
}
