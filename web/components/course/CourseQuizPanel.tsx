"use client";

import { useCallback, useMemo, useState } from "react";
import { Award, Check, Lightbulb, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import type { Course } from "@/lib/course-manifest";
import { recordQuiz } from "@/lib/course-progress";

/**
 * 随堂能力测验
 * ============
 *
 * 三道**紧扣本视频真实讲解内容**的选择题。
 *
 * 交互
 * ----
 *
 * - 逐题作答，提交后**立即批改**并逐题展示解析；
 * - 支持**随时重测**——重测不会把已得的凭证收回去（单调）；
 * - 答对 ``>= 2`` 题即标记本课「测验通过」。
 */

/** 答对几道算通过。 */
export const QUIZ_PASS_THRESHOLD = 2;

export interface CourseQuizPanelProps {
  /** 当前课。 */
  course: Course;
  /** 通过 / 提交后回调。 */
  onPassed?: () => void;
}

export default function CourseQuizPanel({
  course,
  onPassed,
}: CourseQuizPanelProps) {
  const { isEn, locale, pickStem, pickOptions, pickExplain } =
    useCourseLanguage();

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const labels = useMemo(() => {
    const tw = locale === "zh-TW";
    return {
      submit: isEn ? "Submit answers" : tw ? "提交作答" : "提交作答",
      retake: isEn ? "Retake" : tw ? "重新測驗" : "重新测验",
      reset: isEn ? "Reset" : tw ? "重置" : "重置",
      passed: isEn ? "Passed" : tw ? "已通過" : "已通过",
      failed: isEn ? "Not passed yet" : tw ? "尚未通過" : "尚未通过",
      score: isEn ? "Score" : tw ? "得分" : "得分",
      threshold: isEn
        ? "Pass with 2 of 3 correct."
        : tw
          ? "答對 2 題即通過。"
          : "答对 2 题即通过。",
      explanation: isEn ? "Explanation" : tw ? "解析" : "解析",
      correct: isEn ? "Correct" : tw ? "正確" : "正确",
      incorrect: isEn ? "Incorrect" : tw ? "錯誤" : "错误",
      answered: isEn ? "answered" : tw ? "已作答" : "已作答",
      needMore: isEn
        ? "Choose an option for every question first."
        : tw
          ? "請先為每題選擇一個選項。"
          : "请先为每题选择一个选项。",
      credential: isEn
        ? "Course credential unlocked"
        : tw
          ? "本課憑證已解鎖"
          : "本课凭证已解锁",
    };
  }, [isEn, locale]);

  const answeredCount = Object.keys(answers).length;

  const correctCount = useMemo(
    () =>
      course.quiz.reduce(
        (sum, item, index) =>
          sum + (answers[index] === item.answer ? 1 : 0),
        0,
      ),
    [answers, course.quiz],
  );

  const passed = correctCount >= QUIZ_PASS_THRESHOLD;

  const submit = useCallback(() => {
    if (answeredCount < course.quiz.length) return;
    const correct = course.quiz.reduce(
      (sum, item, index) => sum + (answers[index] === item.answer ? 1 : 0),
      0,
    );
    recordQuiz(course.id, correct, correct >= QUIZ_PASS_THRESHOLD);
    setSubmitted(true);
    onPassed?.();
  }, [answeredCount, answers, course.id, course.quiz, onPassed]);

  const reset = useCallback(() => {
    setAnswers({});
    setSubmitted(false);
  }, []);

  return (
    <div
      data-oe-quiz-panel
      className="h-full overflow-y-auto bg-[var(--card)] px-6 py-5"
    >
      {/* 顶部说明 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11.5px] text-[var(--muted-foreground)]">{labels.threshold}</p>
        {submitted ? (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium",
              passed
                ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                : "bg-[var(--muted)] text-[var(--muted-foreground)]",
            )}
          >
            <Award size={11} strokeWidth={2.6} />
            {labels.score} {correctCount}/{course.quiz.length}
          </span>
        ) : null}
      </div>

      {/* 题目 */}
      <ol className="mt-4 space-y-4">
        {course.quiz.map((item, index) => {
          const options = pickOptions(item);
          const chosen = answers[index];
          const isCorrect = chosen === item.answer;
          return (
            <li key={index}>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[10.5px] font-semibold text-[var(--ink-inverse-foreground)]">
                  {index + 1}
                </span>
                <p className="text-[13px] leading-relaxed font-medium text-[var(--foreground)]">
                  {pickStem(item)}
                </p>
              </div>

              <div className="mt-2 space-y-1.5 pl-[30px]">
                {options.map((option, optionIndex) => {
                  const selected = chosen === optionIndex;
                  const reveal = submitted;
                  const right = reveal && optionIndex === item.answer;
                  const wrong = reveal && selected && optionIndex !== item.answer;
                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [index]: optionIndex,
                        }))
                      }
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[12px] transition-colors",
                        right
                          ? "border-[var(--primary)] bg-[var(--primary)]/8 text-[var(--foreground)]"
                          : wrong
                            ? "border-[var(--gold-deep)] bg-[var(--gold)]/12 text-[var(--foreground)]"
                            : selected
                              ? "border-[var(--ink-inverse)] bg-[var(--background)] text-[var(--foreground)]"
                              : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--muted-foreground)]",
                        !submitted && "cursor-pointer",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[9px]",
                          right
                            ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                            : wrong
                              ? "border-[var(--gold-deep)] bg-[var(--gold)] text-[#1a1305]"
                              : selected
                                ? "border-[#0B162C] bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)]"
                                : "border-[var(--border)]",
                        )}
                      >
                        {right ? (
                          <Check size={9} strokeWidth={3.5} />
                        ) : wrong ? (
                          <X size={9} strokeWidth={3.5} />
                        ) : selected ? (
                          <Check size={9} strokeWidth={3.5} />
                        ) : null}
                      </span>
                      <span className="min-w-0 flex-1">{option}</span>
                    </button>
                  );
                })}
              </div>

              {submitted ? (
                <div className="mt-2 ml-[30px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
                    <Lightbulb size={10} strokeWidth={2.4} />
                    {labels.explanation}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
                    {pickExplain(item)}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[11px] font-medium",
                      isCorrect ? "text-[var(--primary)]" : "text-[var(--gold-deep)]",
                    )}
                  >
                    {isCorrect ? labels.correct : labels.incorrect}
                  </p>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {/* 底部操作 */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
        {!submitted ? (
          <button
            type="button"
            onClick={submit}
            disabled={answeredCount < course.quiz.length}
            className={cn(
              "inline-flex h-9 items-center rounded-lg px-5 text-[12.5px] font-medium transition-colors",
              answeredCount < course.quiz.length
                ? "cursor-not-allowed bg-[var(--border)] text-[var(--muted-foreground)]"
                : "bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)] hover:bg-[var(--ink-inverse-hover)]",
            )}
          >
            {labels.submit}
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-9 items-center rounded-lg bg-[var(--ink-inverse)] px-5 text-[12.5px] font-medium text-[var(--ink-inverse-foreground)] transition-colors hover:bg-[var(--ink-inverse-hover)]"
          >
            {labels.retake}
          </button>
        )}

        {submitted ? (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-medium",
              passed
                ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                : "bg-[var(--muted)] text-[var(--muted-foreground)]",
            )}
          >
            <Award size={12} strokeWidth={2.6} />
            {passed ? labels.passed : labels.failed}
          </span>
        ) : (
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
            {answeredCount}/{course.quiz.length} {labels.answered}
          </span>
        )}
      </div>
    </div>
  );
}
