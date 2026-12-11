/**
 * 题库读取
 * =========
 *
 * ``web/data/quiz-bank.json`` 是**每课 10 道**独立题目的题库，
 * 每题三语齐全。
 *
 * ⛔ 这个文件是**纯数据**，不含任何开发说明或机制描述——
 *    它只会在构建时被读取。
 */

import quizBankData from "@/data/quiz-bank.json";

/**
 * 题型。
 *
 * ⛔ 缺省即 ``single``——历史题库没有这个字段，必须向下兼容。
 */
export type QuestionType = "single" | "multiple" | "fill";

/** 一道题。 */
export interface BankQuestion {
  /** 题目稳定 id。 */
  id: string;
  /**
   * 题型。
   *
   * - ``single``   单选（缺省）；
   * - ``multiple`` 多选，全选对才得分；
   * - ``fill``     填空，答案按字符串比对（去首尾空格）。
   */
  type?: QuestionType;
  /** 题干（三语）。 */
  stem: { "zh-CN": string; "zh-TW": string; en: string };
  /** 选项（三语）。填空题可以省略。 */
  options?: {
    "zh-CN": string[];
    "zh-TW": string[];
    en: string[];
  };
  /** 每个选项各自的解析（三语），与 options 一一对应。 */
  optionExplains?: {
    "zh-CN": string[];
    "zh-TW": string[];
    en: string[];
  };
  /** 单选题：正确选项下标；多选题：正确下标数组。 */
  answer: number | number[];
  /** 填空题的标准答案（三语同一数值时只写一份即可）。 */
  fillAnswer?: string;
  /** 解析（三语）。 */
  explain: { "zh-CN": string; "zh-TW": string; en: string };
}

/** 整个题库。 */
export interface QuizBank {
  version: number;
  courses: Record<string, BankQuestion[]>;
}

const BANK = quizBankData as unknown as QuizBank;

/**
 * 拿到某一课的题库。
 *
 * ⛔ 题目**按 id 排序**——保证每次运行顺序一致，便于核对。
 */
export function getQuizBank(courseId: string): BankQuestion[] {
  const list = BANK.courses?.[courseId];
  if (!Array.isArray(list)) return [];
  return [...list].sort((a, b) => a.id.localeCompare(b.id));
}

/** 某题的题型（缺省单选）。 */
export function questionType(q: BankQuestion): QuestionType {
  return q.type ?? "single";
}

/** 单选题的正确下标（兼容数组写法）。 */
export function singleAnswerIndex(q: BankQuestion): number {
  return Array.isArray(q.answer) ? (q.answer[0] ?? 0) : q.answer;
}

/** 多选题的正确下标集合。 */
export function multipleAnswerSet(q: BankQuestion): number[] {
  return Array.isArray(q.answer) ? [...q.answer].sort((a, b) => a - b) : [q.answer];
}

/** 填空答案归一化：去首尾空格，全角空格按空格处理。 */
export function normalizeFill(value: string): string {
  return value.replace(/\u3000/g, " ").trim();
}

/** 判分：一道题是否答对。 */
export function isQuestionCorrect(
  q: BankQuestion,
  response: number | number[] | string | undefined,
): boolean {
  const type = questionType(q);
  if (type === "fill") {
    if (typeof response !== "string") return false;
    return normalizeFill(response) === normalizeFill(q.fillAnswer ?? "");
  }
  if (type === "multiple") {
    const picked = Array.isArray(response) ? [...response].sort((a, b) => a - b) : [];
    const right = multipleAnswerSet(q);
    return picked.length === right.length && picked.every((v, i) => v === right[i]);
  }
  return response === singleAnswerIndex(q);
}

/** 题库里一共有多少课。 */
export function quizBankCourseCount(): number {
  return Object.keys(BANK.courses ?? {}).length;
}
