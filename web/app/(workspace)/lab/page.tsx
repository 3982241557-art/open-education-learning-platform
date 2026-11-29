"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Award, Lightbulb, Sparkles, X } from "lucide-react";
import CourseBlueprintPanel from "@/components/course/CourseBlueprintPanel";
import CourseQuizPanel from "@/components/course/CourseQuizPanel";
import CourseVideoPlayer from "@/components/course/CourseVideoPlayer";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import {
  assetUrl,
  findCourse,
  loadCourses,
  type Course,
} from "@/lib/course-manifest";
import {
  isCoursePassed,
  markVideoCompleted,
  readCourseRecord,
} from "@/lib/course-progress";

/**
 * 课程学习页（/lab?course=<id>）
 * =============================
 *
 * .. code-block:: text
 *
 *     ┌──────────────────────────────────────────┬───────────────────┐
 *     │  左 68%                                  │  右 32%           │
 *     │  ┌────────────────────────────────────┐  │  关键概念卡        │
 *     │  │ 影院级视频播放器（16:9）           │  │  · 数学主题        │
 *     │  │ 真实录屏 · EN 字幕开关             │  │  · 核心规律        │
 *     │  └────────────────────────────────────┘  │  · 跨学科洞察      │
 *     │  [ ✦ 交互设计构思 ]  [ ✦ 随堂能力测验 ] │  · 学习进度        │
 *     └──────────────────────────────────────────┴───────────────────┘
 *
 * 零滚动契约
 * ----------
 *
 * 严格 ``100vh`` 一屏无垂直滚动。蓝图与测验都是**原地覆盖**在
 * 左侧主舞台上的弹出层——任何时候都不靠整页滚动容纳内容。
 */

function LabSkeleton() {
  return (
    <div className="flex h-full items-center justify-center bg-[#F8FAFC]">
      <span
        aria-busy="true"
        className="block h-6 w-6 animate-spin rounded-full border-2 border-[#E2E8F0] border-t-[#0B162C]"
      />
    </div>
  );
}

export default function LabPage() {
  return (
    <Suspense fallback={<LabSkeleton />}>
      <LabStage />
    </Suspense>
  );
}

function LabStage() {
  const searchParams = useSearchParams();
  const courseParam = searchParams.get("course") ?? "";
  const { isEn, locale, pick, pickConcept } = useCourseLanguage();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [overlay, setOverlay] = useState<"quiz" | "blueprint" | null>(null);
  const [tick, setTick] = useState(0);
  /** 视频方向——竖屏时左栏收紧、右栏扩展。 */
  const [isPortrait, setIsPortrait] = useState(true);
  /** 播放器卡片尺寸——下方按钮要与播放器同宽。 */
  const [frameSize, setFrameSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    let alive = true;
    loadCourses().then((list) => {
      if (!alive) return;
      setCourses(list);
      setLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    window.addEventListener("oe:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("oe:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  const course = useMemo(
    () => findCourse(courses, courseParam),
    [courses, courseParam],
  );

  useEffect(() => {
    setOverlay(null);
  }, [courseParam]);

  const record = useMemo(
    () => (course ? readCourseRecord(course.id) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [course, tick],
  );

  const passed = course ? isCoursePassed(course.id) : false;

  const onComplete = useCallback(() => {
    if (course) markVideoCompleted(course.id);
  }, [course]);

  const handleOrientation = useCallback((portrait: boolean) => {
    setIsPortrait(portrait);
  }, []);

  const handleFrameSize = useCallback(
    (size: { width: number; height: number } | null) => {
      setFrameSize(size);
    },
    [],
  );

  const labels = useMemo(() => {
    const tw = locale === "zh-TW";
    return {
      pick: isEn
        ? "Pick a course"
        : tw
          ? "先從畫廊裡選一課"
          : "先从画廊里选一课",
      pickHint: isEn
        ? "Every course is a real recorded lecture with an English subtitle track and three in-class questions."
        : tw
          ? "每一課都是真實錄製的講解影片，附英文字幕與三道隨堂測驗題。"
          : "每一课都是真实录制的讲解视频，附英文字幕与三道随堂测验题。",
      back: isEn ? "Back to gallery" : tw ? "返回畫廊" : "返回画廊",
      blueprint: isEn
        ? "Interaction blueprint"
        : tw
          ? "互動設計構思"
          : "交互设计构思",
      quiz: isEn
        ? "In-class assessment"
        : tw
          ? "隨堂能力測驗"
          : "随堂能力测验",
      unlocked: isEn
        ? "Credential unlocked"
        : tw
          ? "本課憑證已解鎖"
          : "本课凭证已解锁",
      gallery: isEn ? "Gallery" : tw ? "畫廊" : "画廊",
      credential: isEn ? "Credential" : tw ? "本課憑證" : "本课凭证",
      topic: isEn ? "Math topic" : tw ? "數學主題" : "数学主题",
      rule: isEn ? "Core rule" : tw ? "核心規律" : "核心规律",
      insight: isEn
        ? "Cross-disciplinary insight"
        : tw
          ? "跨學科洞察"
          : "跨学科洞察",
      progress: isEn ? "Progress" : tw ? "學習進度" : "学习进度",
      filmDone: isEn ? "Video" : tw ? "影片" : "视频",
      quizDone: isEn ? "Quiz" : tw ? "測驗" : "测验",
      correct: isEn ? "correct" : tw ? "答對" : "答对",
      blueprintTitle: isEn
        ? "Interaction Blueprint"
        : tw
          ? "互動設計構思"
          : "交互设计构思",
      quizTitle: isEn
        ? "In-class assessment"
        : tw
          ? "隨堂能力測驗"
          : "随堂能力测验",
      quizSubtitle: isEn
        ? "Three questions from this lecture"
        : tw
          ? "三道緊扣本課講解的題目"
          : "三道紧扣本课讲解的题目",
    };
  }, [isEn, locale]);

  /* ── 无课程 → 引导 ─────────────────────────────────────────── */
  if (loaded && !course) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#F8FAFC] p-8 text-center">
        <div>
          <p className="text-[15px] font-semibold text-[#0F172A]">
            {labels.pick}
          </p>
          <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-[#334155]">
            {labels.pickHint}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {courses.map((item) => (
            <Link
              key={item.id}
              href={`/lab?course=${encodeURIComponent(item.id)}`}
              className="rounded-lg bg-[#0B162C] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#152a4d]"
            >
              {item.no} · {pick(item.title)}
            </Link>
          ))}
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          >
            <ArrowLeft size={14} strokeWidth={2.2} />
            {labels.back}
          </Link>
        </div>
      </div>
    );
  }

  if (!course) return <LabSkeleton />;

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-[#F8FAFC]">
      {/* ══ 主体：竖屏时左栏收紧、右栏扩展；横屏时左宽右窄 ══ */}
      <div
        data-oe-lab-grid
        data-oe-lab-orientation={isPortrait ? "portrait" : "landscape"}
        className={cn(
          "grid min-h-0 flex-1 gap-4 p-4",
          isPortrait
            ? // 竖屏：左栏 = 播放器实际宽度（紧凑），右栏吃掉剩余空间。
              "grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)]"
            : // 横屏：标准宽屏比例，左宽右窄。
              "grid-cols-1 lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)]",
        )}
      >
        {/* ── 左栏 · 影院舞台 + 行动条 ── */}
        <section
          data-oe-lab-stage
          className="flex min-h-0 flex-col gap-3"
          style={
            isPortrait && frameSize
              ? { width: `${frameSize.width + 2}px` }
              : undefined
          }
        >
          <div
            data-oe-lab-player
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden"
          >
            {/* 播放器 */}
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center transition-opacity duration-300",
                overlay ? "pointer-events-none opacity-0" : "opacity-100",
              )}
            >
              <CourseVideoPlayer
                course={course}
                onComplete={onComplete}
                onOrientationChange={handleOrientation}
                onFrameSizeChange={handleFrameSize}
                isEn={isEn}
                locale={locale}
              />
            </div>
          </div>

          {/* 行动条 */}
          <div
            data-oe-lab-actions
            className={cn(
              "flex min-h-0 flex-[1] items-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-3",
              // 竖屏窄列：两个按钮上下排；横屏宽栏：左右并排。
              isPortrait ? "flex-col gap-2" : "justify-center gap-3",
            )}
          >
            <button
              type="button"
              onClick={() =>
                setOverlay((v) => (v === "blueprint" ? null : "blueprint"))
              }
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-[13px] font-medium transition-colors",
                isPortrait ? "w-full" : "",
                overlay === "blueprint"
                  ? "bg-white text-[#0B162C] ring-1 ring-[#0B162C]"
                  : "bg-[#0B162C] text-white hover:bg-[#152a4d]",
              )}
            >
              <Lightbulb size={15} strokeWidth={2.2} />
              {labels.blueprint}
            </button>
            <button
              type="button"
              onClick={() => setOverlay((v) => (v === "quiz" ? null : "quiz"))}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-6 text-[13px] font-medium transition-colors",
                isPortrait ? "w-full" : "",
                overlay === "quiz"
                  ? "border-[#0B162C] bg-[#0B162C] text-white"
                  : "border-[#0B162C] text-[#0B162C] hover:bg-[#F8FAFC]",
              )}
            >
              <Sparkles size={15} strokeWidth={2.2} />
              {labels.quiz}
            </button>
            {passed ? (
              <span
                className={cn(
                  "inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#C59B38] bg-[#FDF8EC] px-3 text-[11px] font-medium text-[#8A6A20]",
                  isPortrait ? "w-full" : "",
                )}
              >
                <Award size={12} strokeWidth={2.6} />
                {labels.unlocked}
              </span>
            ) : null}
          </div>
        </section>

        {/* ── 右 32% · 关键概念卡 ── */}
        <aside
          data-oe-lab-concept
          className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
        >
          <div className="min-h-0 flex-1 overflow-y-auto p-5">
            {/* 编号 + 时长 */}
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-8 items-center justify-center rounded bg-[#0B162C] font-mono text-[10.5px] font-semibold text-white">
                {course.no}
              </span>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#64748B]">
                {formatDuration(course.duration)}
              </span>
            </div>

            {/* 标题 */}
            <h1 className="mt-2.5 font-serif text-[17px] leading-snug font-semibold text-[#0F172A]">
              {pick(course.title)}
            </h1>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#64748B]">
              {pick(course.summary)}
            </p>

            {/* 封面 —— 竖屏片给窄幅，横屏片给宽幅 */}
            <div
              className={cn(
                "mt-3 overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#0B162C]",
                isPortrait ? "aspect-[4/3]" : "aspect-video",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(course.posterPath)}
                alt=""
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* 标签 */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {course.tags.map((tag) => (
                <span
                  key={tag.en}
                  className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[10.5px] text-[#334155]"
                >
                  {pick(tag)}
                </span>
              ))}
            </div>

            <div className="my-4 h-px bg-[#E2E8F0]" />

            {/* 数学主题 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {labels.topic}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed font-semibold text-[#0F172A]">
              {pickConcept(course.concept, "topic")}
            </p>

            <div className="my-4 h-px bg-[#E2E8F0]" />

            {/* 核心规律 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {labels.rule}
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#334155]">
              {pickConcept(course.concept, "rule")}
            </p>

            <div className="my-4 h-px bg-[#E2E8F0]" />

            {/* 跨学科洞察 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {labels.insight}
            </p>
            <p className="mt-1.5 font-serif text-[14px] leading-relaxed text-[#0F172A]">
              {pickConcept(course.concept, "insight")}
            </p>

            {/* 进度 */}
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] tracking-[0.12em] text-[#94A3B8] uppercase">
                  {labels.progress}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#334155]">
                  {`${labels.filmDone} ${record?.videoCompleted ? "✓" : "—"} · ${labels.quizDone} ${record?.quizPassed ? "✓" : "—"} · ${labels.correct} ${record?.quizScore ?? 0}/3`}
                </p>
              </div>
            </div>
          </div>

          {/* 证书入口 */}
          <div className="flex shrink-0 gap-2 border-t border-[#E2E8F0] p-4">
            <Link
              href="/courses"
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] text-[12px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
            >
              <ArrowLeft size={14} strokeWidth={2.1} />
              {labels.gallery}
            </Link>
            <Link
              href="/report"
              className={cn(
                "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg text-[12px] font-medium transition-colors",
                passed
                  ? "bg-[#0B162C] text-white hover:bg-[#152a4d]"
                  : "pointer-events-none border border-[#E2E8F0] text-[#CBD5E1]",
              )}
            >
              <Award size={14} strokeWidth={2.1} />
              {labels.credential}
            </Link>
          </div>
        </aside>
      </div>

      {/* ══ 覆盖层：蓝图 / 测验（跨全宽，不被窄列困住） ══ */}
      {overlay ? (
        <div
          data-oe-lab-overlay
          className="absolute inset-0 z-30 flex flex-col overflow-hidden bg-white"
        >
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] px-6 py-3.5">
            <div className="min-w-0">
              <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                {overlay === "blueprint"
                  ? labels.blueprintTitle
                  : labels.quizTitle}
              </p>
              <h2 className="mt-0.5 truncate text-[16px] font-semibold text-[#0F172A]">
                {overlay === "blueprint"
                  ? pick(course.title)
                  : labels.quizSubtitle}
              </h2>
            </div>
            <CloseButton onClick={() => setOverlay(null)} />
          </header>
          {overlay === "blueprint" ? (
            <CourseBlueprintPanel course={course} />
          ) : (
            <CourseQuizPanel
              course={course}
              onPassed={() => setTick((t) => t + 1)}
            />
          )}
        </div>
      ) : null}
    </div>
  );
}

/** 关闭按钮。 */
function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="close"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] transition-colors hover:bg-[#F1F5F9]"
    >
      <X size={14} strokeWidth={2.2} />
    </button>
  );
}

/** 秒数 → ``M:SS``。 */
function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(total / 60);
  const secs = total % 60;
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}
