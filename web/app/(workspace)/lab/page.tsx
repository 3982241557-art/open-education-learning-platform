"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Award, Lightbulb, Sparkles } from "lucide-react";
import CourseBlueprintPanel from "@/components/course/CourseBlueprintPanel";
import CourseQuizPanel from "@/components/course/CourseQuizPanel";
import CourseVideoPlayer from "@/components/course/CourseVideoPlayer";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import { findCourse, loadCourses, type Course } from "@/lib/course-manifest";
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
 *     竖屏（videoHeight > videoWidth）        横屏（videoWidth >= videoHeight）
 *     ┌────────────┬──────────────────────┐   ┌────────────────────┬──────────┐
 *     │ 左 350/380 │  右 flex-1 min-w-0   │   │ 左 flex-[1.3]      │ 右 380px │
 *     │ shrink-0   │                      │   │ min-w-[520px]      │ shrink-0 │
 *     │            │  [概念|蓝图|测验]     │   │                    │          │
 *     │ 播放器卡片  │                      │   │  播放器卡片         │ 概念卡   │
 *     │  ①画面     │  ← 切换展示           │   │                    │          │
 *     │  ②字幕带   │                      │   │  ①画面             │          │
 *     │  ③控制栏   │                      │   │  ②字幕带           │          │
 *     │ [构思][测验]│                      │   │  ③控制栏           │          │
 *     └────────────┴──────────────────────┘   └────────────────────┴──────────┘
 *
 * 竖屏三原则
 * ----------
 *
 * 1. **左栏锁死不压缩** —— ``w-[350px] xl:w-[380px] shrink-0``，
 *    播放器绝不被 flex 压扁；
 * 2. **零黑边** —— 画面区 ``w-full`` + 自然高度，视频边缘即卡片边缘；
 * 3. **控制栏不截断** —— 进度条通栏独占一行，按钮行左右分置，
 *    350px 宽度下所有按钮完整可见。
 *
 * 右侧主区
 * --------
 *
 * ``关键概念卡`` / ``交互设计构思`` / ``随堂能力测验`` 三者在右侧
 * 宽敞区域**原地切换**——测验题与设计稿不会被挤进狭窄左栏。
 *
 * 零滚动契约
 * ----------
 *
 * 严格 ``100vh`` 一屏无垂直滚动，超出内容在卡片内部自行滚动。
 */

/** 右侧主区当前展示的板块。 */
type PanelTab = "concept" | "blueprint" | "quiz";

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
  const [tab, setTab] = useState<PanelTab>("concept");
  const [tick, setTick] = useState(0);
  /** 视频方向——竖屏时左栏锁死 350/380px，右栏吃掉剩余空间。 */
  const [isPortrait, setIsPortrait] = useState(true);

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
    setTab("concept");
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
      concept: isEn
        ? "Key concept"
        : tw
          ? "關鍵概念卡"
          : "关键概念卡",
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

  const tabs: { key: PanelTab; label: string; Icon: typeof Lightbulb }[] = [
    { key: "concept", label: labels.concept, Icon: Lightbulb },
    { key: "blueprint", label: labels.blueprint, Icon: Lightbulb },
    { key: "quiz", label: labels.quiz, Icon: Sparkles },
  ];

  return (
    <div
      data-oe-lab-page
      data-oe-lab-orientation={isPortrait ? "portrait" : "landscape"}
      className="flex h-full min-h-0 flex-row gap-4 overflow-hidden bg-[#F8FAFC] p-4"
    >
      {/* ══ 左栏 · 播放器 + 功能按钮 ══ */}
      <section
        data-oe-lab-stage
        className={cn(
          "flex min-h-0 flex-col gap-3",
          isPortrait
            ? // 竖屏：锁死宽度，绝不被压缩变形。
              "w-[350px] shrink-0 xl:w-[380px]"
            : // 横屏：标准宽屏比例。
              "min-w-[520px] flex-[1.3]",
        )}
      >
        {/* 播放器卡片 */}
        <div data-oe-lab-player className="min-h-0">
          <CourseVideoPlayer
            course={course}
            onComplete={onComplete}
            onOrientationChange={handleOrientation}
            isEn={isEn}
            locale={locale}
          />
        </div>

        {/* 两个功能按钮 —— 与播放器同宽，单行完整显示 */}
        <div
          data-oe-lab-actions
          className="grid shrink-0 grid-cols-2 gap-2.5"
        >
          <button
            type="button"
            onClick={() => setTab(tab === "blueprint" ? "concept" : "blueprint")}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
              tab === "blueprint"
                ? "bg-[#0B162C] text-white"
                : "border border-[#0B162C] bg-white text-[#0B162C] hover:bg-[#F1F5F9]",
            )}
          >
            <Lightbulb size={14} strokeWidth={2.2} />
            {labels.blueprint}
          </button>
          <button
            type="button"
            onClick={() => setTab(tab === "quiz" ? "concept" : "quiz")}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
              tab === "quiz"
                ? "bg-[#0B162C] text-white"
                : "border border-[#0B162C] bg-white text-[#0B162C] hover:bg-[#F1F5F9]",
            )}
          >
            <Sparkles size={14} strokeWidth={2.2} />
            {labels.quiz}
          </button>
        </div>
      </section>

      {/* ══ 右栏 · 概念卡 / 蓝图 / 测验 原地切换 ══ */}
      <aside
        data-oe-lab-concept
        className={cn(
          "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white",
          isPortrait
            ? // 竖屏：右侧吃掉剩余空间，宽敞优雅。
              "flex-1"
            : // 横屏：标准右侧窄栏。
              "w-[380px] shrink-0",
        )}
      >
        {/* 板块切换条 */}
        <div
          data-oe-lab-tabs
          className="flex shrink-0 items-center gap-1 border-b border-[#E2E8F0] px-3 py-2"
        >
          {tabs.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors",
                  active
                    ? "bg-[#0B162C] text-white"
                    : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]",
                )}
              >
                <item.Icon size={12} strokeWidth={2.3} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 内容区 */}
        <div className="min-h-0 flex-1 overflow-hidden">
          {tab === "concept" ? (
            <div className="h-full overflow-y-auto p-5">
              {/* 编号 + 时长 */}
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-8 items-center justify-center rounded bg-[#0B162C] font-mono text-[10.5px] font-semibold text-white">
                  {course.no}
                </span>
                <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#64748B]">
                  {formatDuration(course.duration)}
                </span>
              </div>

              {/* 标题与导语 */}
              <h1 className="mt-2.5 font-serif text-[17px] leading-snug font-semibold text-[#0F172A]">
                {pick(course.title)}
              </h1>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#64748B]">
                {pick(course.summary)}
              </p>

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

              {/* 学习进度 */}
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
          ) : null}

          {tab === "blueprint" ? (
            <CourseBlueprintPanel course={course} />
          ) : null}

          {tab === "quiz" ? (
            <div className="flex h-full flex-col">
              <div className="shrink-0 border-b border-[#E2E8F0] px-5 py-3">
                <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                  {labels.quizTitle}
                </p>
                <p className="mt-0.5 text-[13px] font-semibold text-[#0F172A]">
                  {labels.quizSubtitle}
                </p>
              </div>
              <CourseQuizPanel
                course={course}
                onPassed={() => setTick((t) => t + 1)}
              />
            </div>
          ) : null}
        </div>

        {/* 底部：画廊 + 本课凭证 */}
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
  );
}

/** 秒数 → ``M:SS``。 */
function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(total / 60);
  const secs = total % 60;
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}
