"use client";

import { useCallback } from "react";
import { useLocale } from "@/context/LocaleContext";
import { toTraditional, currentS2TTable } from "@/lib/zh-tw";
import { useTraditional } from "@/lib/use-bilingual";
import type { VizCourse, VizText, VizTextList } from "@/lib/viz-courses";

/**
 * 短片内容的语言解析
 * ====================
 *
 * 全站**唯一**正确的取值入口。
 *
 * 三种语言的处理
 * --------------
 *
 * - ``zh-CN`` —— 简体中文原文；
 * - ``en``    —— 英文原文；
 * - ``zh-TW`` —— 简体原文经字符级转换。
 *
 * ⛔ **绝不做「中英拼贴」**。任何一句要么完整中文，要么完整英文。
 *    这一点对**画布内部**同样成立——短片里的每一行字也走这里。
 */
export interface VizLanguage {
  /** 当前是不是英文。 */
  isEn: boolean;
  /** 取一条双语文本。 */
  pick: (text: VizText) => string;
  /** 取一条双语列表。 */
  pickList: (list: VizTextList) => string[];
  /** 画布文案解析器——按语义键取值。 */
  canvasText: (course: VizCourse) => (key: string) => string;
  /** 简体 → 繁体。 */
  tw: (zh: string) => string;
}

/** 语言解析钩子。 */
export function useVizLanguage(): VizLanguage {
  const { locale } = useLocale();
  const tw = useTraditional();
  const isEn = locale === "en";

  const pick = useCallback(
    (text: VizText): string => {
      if (isEn) return text.en;
      const raw = text.zhCN;
      if (locale !== "zh-TW") return raw;
      return toTraditional(raw, currentS2TTable()) || tw(raw);
    },
    [isEn, locale, tw],
  );

  const pickList = useCallback(
    (list: VizTextList): string[] =>
      isEn ? list.en : list.zhCN.map((s) => tw(s)),
    [isEn, tw],
  );

  const canvasText = useCallback(
    (course: VizCourse) =>
      (key: string): string => {
        const entry = course.canvasText[key];
        if (!entry) return "";
        return isEn
          ? entry.en
          : toTraditional(entry.zhCN, currentS2TTable()) || tw(entry.zhCN);
      },
    [isEn, tw],
  );

  return { isEn, pick, pickList, canvasText, tw };
}
