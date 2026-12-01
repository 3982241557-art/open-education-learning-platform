"use client";

import { useMemo } from "react";
import { Boxes, Move3d, Radar, Sparkles } from "lucide-react";
import { useCourseLanguage } from "@/lib/course-i18n";
import type { Course } from "@/lib/course-manifest";

/**
 * 交互设计构思蓝图
 * ================
 *
 * 为本课**量身构思**的交互方案，按四��结构化呈现：
 *
 * 1. **① 核心可调变量** —— 学生能拖动的旋钮有哪些；
 * 2. **② 学生交互动作** —— 拖动之外还能做什么；
 * 3. **③ 画面实时反馈与反差** —— 画面怎么跟着变，哪里会出乎意料；
 * 4. **④ 预期思维顿悟点** —— 看完应该想通什么。
 *
 * 本期只出蓝图，不实现重型交互代码——所以面板底部明确标注
 * ``交互蓝图 · 待开发`` 状态。
 */

export interface CourseBlueprintPanelProps {
  /** 当前课。 */
  course: Course;
}

export default function CourseBlueprintPanel({
  course,
}: CourseBlueprintPanelProps) {
  const { isEn, locale, pickBlueprint } = useCourseLanguage();

  const labels = useMemo(() => {
    const tw = locale === "zh-TW";
    return {
      variable: isEn
        ? "Core adjustable variables"
        : tw
          ? "核心可調變數"
          : "核心可调变量",
      action: isEn
        ? "Student interaction"
        : tw
          ? "學生互動作為"
          : "学生交互动作",
      feedback: isEn
        ? "Live feedback & contrast"
        : tw
          ? "畫面即時回饋與反差"
          : "画面实时反馈与反差",
      epiphany: isEn
        ? "Expected insight"
        : tw
          ? "預期思維頓悟點"
          : "预期思维顿悟点",
      status: isEn
        ? "Interaction blueprint · to be developed"
        : tw
          ? "互動藍圖 · 待開發"
          : "交互蓝图 · 待开发",
      intro: isEn
        ? "A structured interaction plan designed for this specific lecture."
        : tw
          ? "為本課量身構思的結構化互動方案。"
          : "为本课量身构思的结构化交互方案。",
    };
  }, [isEn, locale]);

  const sections = [
    {
      key: "variable" as const,
      index: "①",
      title: labels.variable,
      body: pickBlueprint(course.blueprint, "variable"),
      Icon: Move3d,
    },
    {
      key: "action" as const,
      index: "②",
      title: labels.action,
      body: pickBlueprint(course.blueprint, "action"),
      Icon: Boxes,
    },
    {
      key: "feedback" as const,
      index: "③",
      title: labels.feedback,
      body: pickBlueprint(course.blueprint, "feedback"),
      Icon: Radar,
    },
    {
      key: "epiphany" as const,
      index: "④",
      title: labels.epiphany,
      body: pickBlueprint(course.blueprint, "epiphany"),
      Icon: Sparkles,
    },
  ];

  return (
    <div
      data-oe-blueprint-panel
      className="h-full overflow-y-auto bg-[var(--card)] px-6 py-5"
    >
      <p className="text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
        {labels.intro}
      </p>

      <div className="mt-4 space-y-3">
        {sections.map((section) => (
          <section
            key={section.key}
            className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--ink-inverse)] text-[11px] text-[var(--ink-inverse-foreground)]">
                <section.Icon size={12} strokeWidth={2.3} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[12.5px] font-semibold text-[var(--foreground)]">
                  <span className="mr-1.5 font-mono text-[var(--muted-foreground)]">
                    {section.index}
                  </span>
                  {section.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--muted-foreground)]">
                  {section.body}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 状态标注 */}
      <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[11px] font-medium text-[var(--muted-foreground)]">
        <Sparkles size={11} strokeWidth={2.4} />
        {labels.status}
      </p>
    </div>
  );
}
