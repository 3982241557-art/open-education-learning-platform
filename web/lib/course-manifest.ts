/**
 * 课程清单 · 类型与加载
 * =====================
 *
 * 平台的**唯一内容基座**。
 *
 * 一句话定义
 * ----------
 *
 * 每一门课都是**一段真实录制的教学视频**——讲���的正负数、绝对值、
 * 数轴、分数、根号、科学计数法、质因数分解、最小公倍数、纳什均衡。
 * 视频从桌面 ``~/Desktop/openeducation课程视频`` 同步而来，
 * 由 :mod:`scripts/sync-course-videos.mjs` 裁掉片尾水印、截封面、
 * 跑 Whisper 听写、生成英文字幕，最后汇总成本文件。
 *
 * 三语纯净
 * --------
 *
 * 每条文案都存 **简体中文 / 繁体中文 / 英文** 三列。任何一屏只可能
 * 出现其中一种语言——不存在中英拼贴。
 *
 * 零网络依赖
 * -----------
 *
 * 数据文件是**构建期**就进仓库的静态 JSON，运行时不需要后端。
 */

import { staticUrl } from "@/lib/static-data";

/** 支持的语言。 */
export type CourseLocale = "zh-CN" | "zh-TW" | "en";

/** 三语文本。 */
export interface CourseText {
  /** 简体中文。 */
  "zh-CN": string;
  /** 繁体中文。 */
  "zh-TW": string;
  /** 英文。 */
  en: string;
}

/** 三语列表。 */
export interface CourseTextList {
  "zh-CN": string[];
  "zh-TW": string[];
  en: string[];
}

/** 一个标签。 */
export type CourseTag = CourseText;

/** 关键概念卡。 */
export interface CourseConcept {
  /** 数学主题锚点。 */
  topic: CourseText;
  /** 核心规律。 */
  rule: CourseText;
  /** 一句跨学科洞察。 */
  insight: CourseText;
}

/** 交互设计构思蓝图。 */
export interface CourseBlueprint {
  /** ① 核心可调变量。 */
  variable: CourseText;
  /** ② 学生交互动作。 */
  action: CourseText;
  /** ③ 画面实时反馈与反差。 */
  feedback: CourseText;
  /** ④ 预期思维顿悟点。 */
  epiphany: CourseText;
  /** 蓝图状态标注。 */
  status: CourseText;
}

/** 一道随堂测验题。 */
export interface CourseQuizItem {
  /** 题干。 */
  stem: CourseText;
  /** 选项（顺序在三语间一致）。 */
  options: CourseTextList;
  /** 正确选项下标（0 起）。 */
  answer: number;
  /** 解析。 */
  explain: CourseText;
}

/** 一门课。 */
export interface Course {
  /** 稳定 id。 */
  id: string;
  /** 三位编号。 */
  no: string;
  /** 排序序号。 */
  order: number;
  /** 标题。 */
  title: CourseText;
  /** 一句话摘要。 */
  summary: CourseText;
  /** 主题标签。 */
  tags: CourseTag[];
  /** 关键概念卡。 */
  concept: CourseConcept;
  /** 交互设计构思。 */
  blueprint: CourseBlueprint;
  /** 三道随堂测验题。 */
  quiz: CourseQuizItem[];
  /** 裁剪后时长（秒）。 */
  duration: number;
  /** 原始时长（秒）。 */
  sourceDuration: number;
  /** 视频路径（相对站点根）。 */
  videoPath: string;
  /** 封面路径。 */
  posterPath: string;
  /** 英文字幕路径。 */
  enSubtitlePath: string;
  /** 是否有英文字幕。 */
  hasEnglishSubtitle: boolean;
  /** 听写节选（中文）。 */
  transcriptExcerpt: string[];
  /**
   * ⛔ **学段归属**——目录页据此分栏。
   *
   * 初中是 ``"middle"``（``10–14岁``），高中是 ``"high"``（``14–18岁``）。
   *
   * ⛔ **旧课程没有这个字段**——它们一律属于初中，
   *    所以读的时候按「缺省即初中」处理。
   */
  band?: "primary" | "middle" | "high" | "university";
  /**
   * ⛔ **学科归属**——目录、进度、证书都按它隔离。
   *
   * ``"math"`` 对应《万物皆数学》，``"language"`` 对应《语言即世界》。
   *
   * ⛔ **旧课程没有这个字段**——它们全部是数学，
   *    所以读的时候按「缺省即数学」处理。
   */
  subject?: "math" | "language";
  /** 学段年龄标签——``10–14`` / ``14–18``。 */
  bandAge?: string;
  /** 桌面源文件编号——供后续增量去重比对。 */
  sourceNo?: string;
  /** 桌面源文件课题名。 */
  rawTitle?: string;
}

/** 课程清单文件。 */
export interface CoursesManifest {
  /** 生成时间。 */
  generatedAt: string;
  /** 裁掉的片尾秒数。 */
  trimTailSeconds: number;
  /** 课程总数。 */
  totalCourses: number;
  /** 课程列表。 */
  courses: Course[];
}

/**
 * 视频 / 封面 / 字幕的完整 URL。
 *
 * ``NEXT_PUBLIC_VIDEO_BASE_URL`` 非空时走它（未来切对象存储），
 * 否则回落到 ``staticUrl()``——自动带上 ``basePath``。
 */
export function assetUrl(relativePath: string): string {
  const base = (process.env.NEXT_PUBLIC_VIDEO_BASE_URL || "").replace(
    /\/+$/,
    "",
  );
  const normalized = relativePath.startsWith("/")
    ? relativePath
    : `/${relativePath}`;
  if (base) return `${base}${normalized}`;
  return staticUrl(normalized);
}

/** 加载课程清单。 */
export async function loadCourses(): Promise<Course[]> {
  try {
    const res = await fetch(staticUrl("/data/courses-manifest.json"), {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json()) as CoursesManifest;
    return Array.isArray(data.courses) ? data.courses : [];
  } catch {
    return [];
  }
}

/** 按 id 找一节课。 */
export function findCourse(courses: Course[], id: string): Course | null {
  if (!id) return null;
  const direct = courses.find((course) => course.id === id);
  if (direct) return direct;
  // 兼容只传编号的旧链接。
  const byNo = courses.find((course) => course.no === id);
  if (byNo) return byNo;
  const normalized = id.replace(/^course-/, "");
  return (
    courses.find((course) => course.no === normalized) ??
    courses.find((course) => course.id === `course-${normalized}`) ??
    null
  );
}

/** 按语言取一条三语文本。 */
export function pickText(text: CourseText, locale: CourseLocale): string {
  return text[locale] ?? text["zh-CN"] ?? "";
}

/** 按语言取三语列表。 */
export function pickList(
  list: CourseTextList,
  locale: CourseLocale,
): string[] {
  return list[locale] ?? list["zh-CN"] ?? [];
}
