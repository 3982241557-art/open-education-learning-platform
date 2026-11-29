"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, ChevronRight, Lightbulb, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useVizLanguage } from "@/lib/viz-i18n";
import {
  readVizRecord,
  recordVizQuiz,
} from "@/lib/viz-progress";
import type { VizCourse, VizQuestion } from "@/lib/viz-courses";

/**
 * 随堂能力测验
 * ============
 *
 * 三道紧扣本课数学与心理逻辑的情境题。提交即出分与解析；
 * 答对 **≥ 2** 题判定通过。已通过的课程可以**重测**——
 * 但成绩是单调的，重测不会把已得的分收回去。
 */
export interface VizQuizPanelProps {
  /** 课程。 */
  course: VizCourse;
  /** 通关回调。 */
  onPassed?: () => void;
}

export default function VizQuizPanel({ course, onPassed }: VizQuizPanelProps) {
  const { isEn, pick, pickList, tw } = useVizLanguage();
  const questions = course.quiz;

  const [picked, setPicked] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);

  const passed = correct >= 2;

  const submit = useCallback(() => {
    const right = questions.reduce(
      (acc, q, i) => acc + (picked[i] === q.answer ? 1 : 0),
      0,
    );
    setCorrect(right);
    setSubmitted(true);
    recordVizQuiz(course.id, right, right >= 2);
    if (right >= 2) onPassed?.();
  }, [course.id, onPassed, picked, questions]);

  const retake = useCallback(() => {
    setPicked({});
    setSubmitted(false);
    setCorrect(0);
  }, []);

  const answered = Object.keys(picked).length;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {questions.map((q: VizQuestion, qi: number) => {
          const options = pickList(q.options);
          return (
            <section key={qi}>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#D9AA4C]">
                {String(qi + 1).padStart(2, "0")}
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#0F172A]">
                {pick(q.stem)}
              </p>
              <div className="mt-2.5 space-y-1.5">
                {options.map((opt, oi) => {
                  const selected = picked[qi] === oi;
                  const isRight = oi === q.answer;
                  const show = submitted && (selected || isRight);
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={submitted}
                      onClick={() => setPicked((prev) => ({ ...prev, [qi]: oi }))}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[12.5px] leading-snug transition-colors",
                        show && isRight
                          ? "border-[#D9AA4C] bg-[#FDF8EC] text-[#0F172A]"
                          : show && selected
                            ? "border-[#C1553A] bg-[#FDF3F1] text-[#0F172A]"
                            : selected
                              ? "border-[#0B162C] bg-[#F8FAFC] text-[#0F172A]"
                              : "border-[#E2E8F0] text-[#334155]",
                        !submitted && "hover:border-[#0B162C]/40",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[9px]",
                          selected
                            ? "border-[#0B162C] bg-[#0B162C] text-white"
                            : "border-[#CBD5E1] text-transparent",
                        )}
                      >
                        ●
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted ? (
                <p className="mt-2.5 border-l-2 border-[#D9AA4C] pl-3 text-[12px] leading-relaxed text-[#334155]">
                  {pick(q.explain)}
                </p>
              ) : null}
            </section>
          );
        })}
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E2E8F0] px-5 py-3">
        <span className="text-[12px] text-[#64748B]">
          {submitted
            ? isEn
              ? `${correct} of ${questions.length} correct`
              : tw(`答对 ${correct} / ${questions.length} 题`)
            : isEn
              ? `${answered} of ${questions.length} answered`
              : tw(`已选 ${answered} / ${questions.length} 题`)}
        </span>
        {submitted ? (
          <div className="flex items-center gap-2">
            {passed ? (
              <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D9AA4C] bg-[#FDF8EC] px-3 text-[12px] font-medium text-[#8A6A20]">
                <Check size={13} strokeWidth={2.6} />
                {isEn ? "Passed" : tw("通过")}
              </span>
            ) : null}
            <button
              type="button"
              onClick={retake}
              className="inline-flex h-9 items-center rounded-lg border border-[#E2E8F0] px-4 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
            >
              {isEn ? "Retake" : tw("重测")}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={answered < questions.length}
            className="inline-flex h-9 items-center rounded-lg bg-[#0B162C] px-5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#152a4d] disabled:opacity-40"
          >
            {isEn ? "Submit" : tw("提交")}
          </button>
        )}
      </footer>
    </div>
  );
}

/**
 * 交互设计构思蓝图
 * =================
 *
 * 结构化呈现四件事：核心可调变量、学生动作、画面实时反差、思维顿悟点。
 *
 * 标注「设计蓝图 · 待开发」——本次**不写**重型交互。
 */
export function VizBlueprintPanel({ course }: { course: VizCourse }) {
  const { pick, tw } = useVizLanguage();
  const b = course.blueprint;

  const rows = [
    {
      key: isEnLabel(),
      label: pick({
        zhCN: "核心可调变量",
        en: "Core adjustable variable",
      }),
      body: pick(b.variable),
    },
    {
      key: "action",
      label: pick({ zhCN: "学生动作", en: "Student action" }),
      body: pick(b.action),
    },
    {
      key: "contrast",
      label: pick({ zhCN: "画面实时反差", en: "Live visual contrast" }),
      body: pick(b.contrast),
    },
    {
      key: "epiphany",
      label: pick({ zhCN: "思维顿悟点", en: "Epiphany" }),
      body: pick(b.epiphany),
    },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#D9AA4C] bg-[#FDF8EC] px-2.5 py-1 text-[10.5px] font-medium text-[#8A6A20]">
          <Lightbulb size={11} strokeWidth={2.4} />
          {tw("设计蓝图 · 待开发")}
        </div>
        <dl className="space-y-3">
          {rows.map((row) => (
            <div
              key={row.key}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
            >
              <dt className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                {row.label}
              </dt>
              <dd className="mt-1 text-[12.5px] leading-relaxed text-[#1E293B]">
                {row.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** 蓝图第一行的稳定 key。 */
function isEnLabel(): string {
  return "variable";
}

/** 通关状态徽标。 */
export function VizPassedBadge() {
  const { isEn, tw } = useVizLanguage();
  return (
    <span className="inline-flex h-6 items-center gap-1 rounded-full border border-[#D9AA4C] bg-[#FDF8EC] px-2.5 text-[10.5px] font-medium text-[#8A6A20]">
      <Sparkles size={10} strokeWidth={2.6} />
      {isEn ? "Quiz passed" : tw("测验通过")}
    </span>
  );
}

/** 关闭按钮。 */
export function VizCloseButton({ onClick }: { onClick: () => void }) {
  const { isEn, tw } = useVizLanguage();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isEn ? "close" : tw("关闭")}
      className="shrink-0 text-[#94A3B8] transition-colors hover:text-[#0F172A]"
    >
      <X size={17} strokeWidth={2.1} />
    </button>
  );
}

/** 下一课按钮。 */
export function VizNextHint() {
  const { isEn, tw } = useVizLanguage();
  return (
    <span className="inline-flex items-center gap-1 text-[11.5px] text-[#94A3B8]">
      {tw("完成测验后即可解锁本课凭证")}
      <ChevronRight size={12} strokeWidth={2.4} />
    </span>
  );
}

/** 读课程记录（供外部判断是否已通关）。 */
export function useVizRecord(courseId: string, tick: number) {
  return useMemo(() => readVizRecord(courseId), [courseId, tick]);
}

/** 监听账本变化。 */
export function useVizLedgerTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    window.addEventListener("oe:viz-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("oe:viz-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);
  return tick;
}
