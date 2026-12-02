"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocale, type Locale } from "@/context/LocaleContext";
import {
  pickList,
  pickText,
  type CourseBlueprint,
  type CourseConcept,
  type CourseQuizItem,
  type CourseTag,
  type CourseText,
  type CourseTextList,
} from "@/lib/course-manifest";

/**
 * 课程文案语言解析
 * ================
 *
 * 全站**唯一**正确的取值入口。
 *
 * 三种语言的处理
 * --------------
 *
 * - ``zh-CN`` —— 简体中文原文；
 * - ``zh-TW`` —— 繁体中文原文（**构建期**就已写好，不靠运行时转换，
 *   所以繁体模式下也不会出现「半繁半简」）；
 * - ``en``    —— 英文原文。
 *
 * ⛔ **绝不做「中英拼贴」**。任何一句要么完整中文，要么完整英文。
 */
export interface CourseLanguage {
  /** 当前语言。 */
  locale: Locale;
  /** 当前是不是英文。 */
  isEn: boolean;
  /** 取一条三语文本。 */
  pick: (text: CourseText) => string;
  /** 取一条三语列表。 */
  pickList: (list: CourseTextList) => string[];
  /** 取一个标签。 */
  pickTag: (tag: CourseTag) => string;
  /** 取概念卡字段。 */
  pickConcept: (
    concept: CourseConcept,
    field: keyof CourseConcept,
  ) => string;
  /** 取蓝图字段。 */
  pickBlueprint: (
    blueprint: CourseBlueprint,
    field: keyof CourseBlueprint,
  ) => string;
  /** 取一道题的题干。 */
  pickStem: (item: CourseQuizItem) => string;
  /** 取一道题的选项。 */
  pickOptions: (item: CourseQuizItem) => string[];
  /** 取一道题的解析。 */
  pickExplain: (item: CourseQuizItem) => string;
}

/** 语言解析钩子。 */
export function useCourseLanguage(): CourseLanguage {
  const { locale } = useLocale();

  const pick = useCallback(
    (text: CourseText) => pickText(text, locale),
    [locale],
  );
  const list = useCallback(
    (value: CourseTextList) => pickList(value, locale),
    [locale],
  );

  return useMemo<CourseLanguage>(
    () => ({
      locale,
      isEn: locale === "en",
      pick,
      pickList: list,
      pickTag: pick,
      pickConcept: (concept, field) => pickText(concept[field], locale),
      pickBlueprint: (blueprint, field) =>
        pickText(blueprint[field], locale),
      pickStem: (item) => pickText(item.stem, locale),
      pickOptions: (item) => pickList(item.options, locale),
      pickExplain: (item) => pickText(item.explain, locale),
    }),
    [locale, pick, list],
  );
}

/**
 * 订阅进度更新。
 *
 * 画廊、课程页、证书页共用同一个 ``localStorage`` 账本——任一处写入
 * 都会广播事件，其它页面收到后重渲染，进度**永不不同步**。
 */
export function useProgressTick(): number {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    window.addEventListener("classique:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("classique:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  return tick;
}
