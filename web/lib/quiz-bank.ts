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

/** 一道题。 */
export interface BankQuestion {
  /** 题目稳定 id。 */
  id: string;
  /** 题干（三语）。 */
  stem: { "zh-CN": string; "zh-TW": string; en: string };
  /** 四个选项（三语）。 */
  options: {
    "zh-CN": string[];
    "zh-TW": string[];
    en: string[];
  };
  /** 正确选项的下标（0–3）。 */
  answer: number;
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

/** 题库里一共有多少课。 */
export function quizBankCourseCount(): number {
  return Object.keys(BANK.courses ?? {}).length;
}
