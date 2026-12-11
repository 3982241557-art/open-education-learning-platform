"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Award, Check, Lightbulb, RefreshCw, Star, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import { useTraditional } from "@/lib/use-bilingual";
import type { Course } from "@/lib/course-manifest";
import {
  isCourseMastered,
  markQuestionsSeen,
  readSeenQuestionIds,
  recordQuiz,
} from "@/lib/course-progress";
import {
  getQuizBank,
  isQuestionCorrect,
  multipleAnswerSet,
  questionType,
  singleAnswerIndex,
  type BankQuestion,
} from "@/lib/quiz-bank";

/**
 * 随堂能力测验
 * ============
 *
 * **动态不重复题库** + **3 星掌握度引擎**。
 *
 * 抽题机制
 * --------
 *
 * 每课题库有 **10 道**独立题目。每次进入测验或点击「重新抽题」
 * 时随机抽 **3 道**，并把抽过的题目 id 记进 ``seenQuestionIds``。
 * 下次重测**优先抽取尚未做过的新题**，直到 10 题全部轮完才重置池子。
 * 这样每次重测都真正出新题。
 *
 * 星级机制
 * --------
 *
 * 答对题数实时点亮 ``0 / 1 / 2 / 3`` 颗蓝星。``bestStars`` 持久化
 * 记录**历史最高星数**（单调，不回收），同时保留最近一次得分。
 *
 * ⛔ **满星精通 = 3/3 满星 + 视频完播（≥ 85%）**，两者缺一不可。
 */

/** 每轮抽取的题目数。 */
export const QUIZ_ROUND_SIZE = 3;

/** 答对几道算通过。 */
export const QUIZ_PASS_THRESHOLD = 2;

export interface CourseQuizPanelProps {
  /** 当前课。 */
  course: Course;
  /** 通过 / 提交后回调。 */
  onPassed?: () => void;
}

/**
 * 抽题。
 *
 * ⛔ **优先抽没做过的**——池子里还有新题时，新题优先；全部轮完
 *    才允许重复，并在此刻重置 ``seenQuestionIds``。
 */
function drawQuestions(
  bank: BankQuestion[],
  seen: string[],
  count: number,
): BankQuestion[] {
  if (bank.length === 0) return [];
  const fresh = bank.filter((q) => !seen.includes(q.id));
  // 全部轮完——重置池子，从头再来。
  const pool = fresh.length >= count ? fresh : bank;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export default function CourseQuizPanel({
  course,
  onPassed,
}: CourseQuizPanelProps) {
  const { isEn, locale } = useCourseLanguage();
  const tw = useTraditional();

  /** 本轮抽到的题目。 */
  const [questions, setQuestions] = useState<BankQuestion[]>([]);

  /**
   * 作答。
   *
   * - 单选：选项下标；
   * - 多选：选项下标数组；
   * - 填空：输入字符串。
   */
  const [answers, setAnswers] = useState<
    Record<number, number | number[] | string>
  >({});

  /** 是否已提交。 */
  const [submitted, setSubmitted] = useState(false);

  /** 本课题库。 */
  const bank = useMemo(() => getQuizBank(course.id), [course.id]);

  /**
   * 首次进入时抽题。
   *
   * ⛔ 抽题**不写账本**——只有真正作答后才记录「已做过」，
   *    否则用户只是看了一眼就被算作做过。
   */
  useEffect(() => {
    if (bank.length === 0) return;
    const seen = readSeenQuestionIds(course.id);
    setQuestions(drawQuestions(bank, seen, QUIZ_ROUND_SIZE));
    setAnswers({});
    setSubmitted(false);
  }, [bank, course.id]);

  const labels = useMemo(() => {
    return {
      submit: isEn ? "Submit answers" : tw("提交作答"),
      retake: isEn
        ? "Draw 3 new questions"
        : tw("重新抽题冲击满星"),
      reset: isEn ? "Reset" : tw("重置"),
      passed: isEn ? "Passed" : tw("已通过"),
      failed: isEn ? "Not passed yet" : tw("尚未通过"),
      score: isEn ? "Score" : tw("得分"),
      threshold: isEn
        ? "Answer 2 of 3 correctly to pass. Each round draws 3 new questions from a bank of 10."
        : tw(
            "答对 2 题即通过。每一轮从 10 题题库中抽取 3 道新题。",
          ),
      explanation: isEn ? "Explanation" : tw("解析"),
      correct: isEn ? "Correct" : tw("正确"),
      incorrect: isEn ? "Incorrect" : tw("错误"),
      answered: isEn ? "answered" : tw("已作答"),
      needMore: isEn
        ? "Choose an option for every question first."
        : tw("请先为每题选择一个选项。"),
      mastered: isEn ? "Mastered" : tw("满星精通"),
      progress: isEn
        ? "You have lit 2 of 3 stars. One more correct answer unlocks full mastery."
        : tw("已点亮 2/3 颗星 · 还差 1 颗即可达成满星精通"),
      progressOne: isEn
        ? "You have lit 1 of 3 stars. Two more correct answers unlock full mastery."
        : tw("已点亮 1/3 颗星 · 还差 2 颗即可达成满星精通"),
      needVideo: isEn
        ? "Watch the video to 85% to seal full mastery."
        : tw("视频完播至 85% 后即可锁定满星精通"),
      newRound: isEn ? "3 fresh questions drawn" : tw("已换 3 道全新题目"),
      poolLeft: isEn ? "questions left" : tw("道新题可抽"),
      multiple: isEn ? "Multiple" : tw("多选"),
      fill: isEn ? "Fill" : tw("填空"),
      confirm: isEn ? "Confirm submit" : tw("确认提交"),
      fillPlaceholder: isEn ? "Type your answer" : tw("在此填写答案"),
      needConfirm: isEn
        ? "Pick every correct option, then confirm."
        : tw("勾选全部正确选项后点击「确认提交」。"),
    };
  }, [isEn, tw]);

  /** 是否已作答（单选选了一项、多选至少一项、填空非空）。 */
  const hasAnswered = useCallback(
    (index: number, item: BankQuestion): boolean => {
      const value = answers[index];
      const type = questionType(item);
      if (type === "fill") return typeof value === "string" && value.trim().length > 0;
      if (type === "multiple") return Array.isArray(value) && value.length > 0;
      return typeof value === "number";
    },
    [answers],
  );

  const answeredCount = useMemo(
    () => questions.reduce((n, item, i) => n + (hasAnswered(i, item) ? 1 : 0), 0),
    [hasAnswered, questions],
  );

  const correctCount = useMemo(
    () =>
      questions.reduce(
        (sum, item, index) =>
          sum + (isQuestionCorrect(item, answers[index]) ? 1 : 0),
        0,
      ),
    [answers, questions],
  );

  const passed = correctCount >= QUIZ_PASS_THRESHOLD;

  /** 本次作答点亮几颗星。 */
  const earnedStars = correctCount;

  /** 是否已满星精通（3 星 + 视频完播）。 */
  const mastered = isCourseMastered(course.id);

  const submit = useCallback(() => {
    if (answeredCount < questions.length || questions.length === 0) return;
    const correct = questions.reduce(
      (sum, item, index) => sum + (isQuestionCorrect(item, answers[index]) ? 1 : 0),
      0,
    );
    // ⛔ 记下本轮抽过的题 + 成绩 + 星数。
    recordQuiz(
      course.id,
      correct,
      correct >= QUIZ_PASS_THRESHOLD,
      correct,
      questions.map((q) => q.id),
    );
    setSubmitted(true);
    onPassed?.();
  }, [answeredCount, answers, course.id, onPassed, questions]);

  /**
   * 重新抽题——立刻换 3 道全新题。
   */
  const redraw = useCallback(() => {
    if (bank.length === 0) return;
    const seen = readSeenQuestionIds(course.id);
    const next = drawQuestions(bank, seen, QUIZ_ROUND_SIZE);
    if (next.length === 0) return;
    // ⛔ 抽题即入账——保证下次重测一定避开这 3 道。
    markQuestionsSeen(course.id, next.map((q) => q.id));
    setQuestions(next);
    setAnswers({});
    setSubmitted(false);
  }, [bank, course.id]);

  const reset = useCallback(() => {
    setAnswers({});
    setSubmitted(false);
  }, []);

  /** 池子里还剩多少道新题。 */
  const freshCount = useMemo(() => {
    const seen = readSeenQuestionIds(course.id);
    return bank.filter((q) => !seen.includes(q.id)).length;
  }, [bank, course.id]);

  if (bank.length === 0) {
    return (
      <div className="h-full overflow-y-auto bg-[var(--card)] px-6 py-5">
        <p className="text-[12.5px] text-[var(--muted-foreground)]">
          {isEn
            ? "The question bank for this lesson is being prepared."
            : tw("本课题库正在筹备中。")}
        </p>
      </div>
    );
  }

  return (
    <div
      data-oe-quiz-panel
      className="h-full overflow-y-auto bg-[var(--card)] px-6 py-5"
    >
      {/* 顶部说明 + 星级 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11.5px] text-[var(--muted-foreground)]">
          {labels.threshold}
        </p>
        <div className="flex items-center gap-2.5">
          {/* 3 颗星 */}
          <span
            className="flex items-center gap-0.5"
            title={labels.mastered}
            aria-label={labels.mastered}
          >
            {[0, 1, 2].map((index) => (
              <Star
                key={index}
                size={14}
                strokeWidth={2}
                className={
                  index < (submitted ? earnedStars : 0)
                    ? "fill-[#1D4ED8] text-[#1D4ED8]"
                    : "fill-transparent text-[var(--muted-foreground)] opacity-40"
                }
              />
            ))}
          </span>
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
              {labels.score} {correctCount}/{questions.length}
            </span>
          ) : null}
        </div>
      </div>

      {/* 题目 */}
      <ol className="mt-4 space-y-4">
        {questions.map((item, index) => {
          const type = questionType(item);
          const optionList = item.options?.[locale] ?? item.options?.["zh-CN"] ?? [];
          const optionExplains =
            item.optionExplains?.[locale] ?? item.optionExplains?.["zh-CN"] ?? [];
          const stem = item.stem[locale] ?? item.stem["zh-CN"];
          const explain = item.explain[locale] ?? item.explain["zh-CN"];
          const chosen = answers[index];
          const isCorrect = isQuestionCorrect(item, chosen);
          const rightSet = type === "multiple" ? multipleAnswerSet(item) : [];
          const rightIndex = type === "single" ? singleAnswerIndex(item) : -1;
          const pickedSet =
            type === "multiple" && Array.isArray(chosen) ? chosen : [];
          return (
            <li key={item.id}>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[10.5px] font-semibold text-[var(--ink-inverse-foreground)]">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] leading-relaxed font-medium text-[var(--foreground)]">
                      {stem}
                    </p>
                    {type !== "single" ? (
                      <span className="shrink-0 rounded-full border border-[var(--border)] px-1.5 py-0.5 text-[9.5px] font-medium text-[var(--muted-foreground)]">
                        {type === "multiple" ? labels.multiple : labels.fill}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {type === "fill" ? (
                <div className="mt-2 space-y-2 pl-[30px]">
                  <input
                    type="text"
                    inputMode="text"
                    value={typeof chosen === "string" ? chosen : ""}
                    disabled={submitted}
                    onChange={(event) =>
                      setAnswers((prev) => ({ ...prev, [index]: event.target.value }))
                    }
                    placeholder={labels.fillPlaceholder}
                    className="w-full max-w-[240px] rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[12.5px] text-[var(--foreground)] outline-none focus:border-[var(--ink-inverse)]"
                  />
                  {submitted ? (
                    <p className="text-[11.5px] text-[var(--muted-foreground)]">
                      {isEn ? "Answer" : tw("正确答案")}:{" "}
                      <span className="font-mono text-[var(--foreground)]">
                        {item.fillAnswer}
                      </span>
                    </p>
                  ) : null}
                </div>
              ) : (
                <div className="mt-2 space-y-1.5 pl-[30px]">
                  {optionList.map((option, optionIndex) => {
                    const selected =
                      type === "multiple"
                        ? pickedSet.includes(optionIndex)
                        : chosen === optionIndex;
                    const reveal = submitted;
                    const right =
                      reveal &&
                      (type === "multiple"
                        ? rightSet.includes(optionIndex)
                        : optionIndex === rightIndex);
                    const wrong = reveal && selected && !right;
                    const optionExplain = optionExplains[optionIndex];
                    return (
                      <div key={optionIndex}>
                        <button
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => {
                              if (type === "multiple") {
                                const current = Array.isArray(prev[index])
                                  ? (prev[index] as number[])
                                  : [];
                                const next = current.includes(optionIndex)
                                  ? current.filter((v) => v !== optionIndex)
                                  : [...current, optionIndex];
                                return { ...prev, [index]: next };
                              }
                              return { ...prev, [index]: optionIndex };
                            })
                          }
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[12px] break-words transition-colors",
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
                              "flex h-4 w-4 shrink-0 items-center justify-center border text-[9px]",
                              type === "multiple" ? "rounded-[3px]" : "rounded-full",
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
                          <span className="min-w-0 flex-1 break-words">{option}</span>
                        </button>
                        {submitted && optionExplain ? (
                          <p className="mt-0.5 mb-1 pl-6 text-[10.5px] leading-relaxed break-words text-[var(--muted-foreground)]">
                            {optionExplain}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}

              {submitted ? (
                <div className="mt-2 ml-[30px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
                    <Lightbulb size={10} strokeWidth={2.4} />
                    {labels.explanation}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed break-words text-[var(--muted-foreground)]">
                    {explain}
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

      {/* 提交后的正向提示 */}
      {submitted && earnedStars > 0 && earnedStars < 3 ? (
        <div className="mt-5 rounded-xl border border-[#1D4ED8]/30 bg-[#1D4ED8]/6 px-4 py-3.5">
          <div className="flex items-start gap-2.5">
            <span className="flex shrink-0 items-center gap-0.5 pt-0.5">
              {[0, 1, 2].map((index) => (
                <Star
                  key={index}
                  size={13}
                  strokeWidth={2}
                  className={
                    index < earnedStars
                      ? "fill-[#1D4ED8] text-[#1D4ED8]"
                      : "fill-transparent text-[#1D4ED8]/35"
                  }
                />
              ))}
            </span>
            <p className="text-[12px] leading-relaxed text-[var(--foreground)]">
              {earnedStars === 2 ? labels.progress : labels.progressOne}
            </p>
          </div>
          <button
            type="button"
            onClick={redraw}
            className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 text-[12px] font-medium text-white transition-opacity hover:opacity-90"
          >
            <RefreshCw size={13} strokeWidth={2.4} />
            {labels.retake}
          </button>
          {freshCount > 0 ? (
            <p className="mt-2 text-[10.5px] text-[var(--muted-foreground)]">
              {freshCount} {labels.poolLeft}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* 满星精通 */}
      {submitted && earnedStars === 3 ? (
        <div className="mt-5 rounded-xl border border-[#1D4ED8]/40 bg-[#1D4ED8]/8 px-4 py-3.5">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-[var(--primary)]">
            <Star size={14} strokeWidth={2.4} className="fill-[#1D4ED8]" />
            {labels.mastered}
          </p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--muted-foreground)]">
            {labels.progress}
          </p>
          <button
            type="button"
            onClick={redraw}
            className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 text-[12px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            <RefreshCw size={13} strokeWidth={2.4} />
            {labels.retake}
          </button>
        </div>
      ) : null}

      {/* 底部操作 */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
        {!submitted ? (
          <button
            type="button"
            onClick={submit}
            disabled={answeredCount < questions.length}
            className={cn(
              "inline-flex h-9 items-center rounded-lg px-5 text-[12.5px] font-medium transition-colors",
              answeredCount < questions.length
                ? "cursor-not-allowed bg-[var(--border)] text-[var(--muted-foreground)]"
                : "bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)] hover:bg-[var(--ink-inverse-hover)]",
            )}
          >
            {labels.submit}
          </button>
        ) : (
          <button
            type="button"
            onClick={redraw}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--ink-inverse)] px-5 text-[12.5px] font-medium text-[var(--ink-inverse-foreground)] transition-colors hover:bg-[var(--ink-inverse-hover)]"
          >
            <RefreshCw size={13} strokeWidth={2.4} />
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
            {answeredCount}/{questions.length} {labels.answered}
          </span>
        )}
      </div>
    </div>
  );
}
