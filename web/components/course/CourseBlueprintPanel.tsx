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
      className="min-h-0 flex-1 overflow-y-auto bg-white px-6 py-5"
    >
      <p className="text-[11.5px] leading-relaxed text-[#64748B]">
        {labels.intro}
      </p>

      <div className="mt-4 space-y-3">
        {sections.map((section) => (
          <section
            key={section.key}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0B162C] text-[11px] text-white">
                <section.Icon size={12} strokeWidth={2.3} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[12.5px] font-semibold text-[#0F172A]">
                  <span className="mr-1.5 font-mono text-[#94A3B8]">
                    {section.index}
                  </span>
                  {section.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#334155]">
                  {section.body}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 状态标注 */}
      <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] font-medium text-[#64748B]">
        <Sparkles size={11} strokeWidth={2.4} />
        {labels.status}
      </p>
    </div>
  );
}
