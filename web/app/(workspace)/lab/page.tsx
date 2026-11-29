"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Award, Lightbulb, Sparkles } from "lucide-react";
import MathVizPlayer from "@/components/viz/MathVizPlayer";
import VizThumbnail from "@/components/viz/VizThumbnail";
import VizQuizPanel, {
  VizBlueprintPanel,
  VizCloseButton,
} from "@/components/viz/VizQuizPanel";
import { cn } from "@/lib/cn";
import { useVizLanguage } from "@/lib/viz-i18n";
import {
  findVizCourse,
  loadVizCourses,
  type VizCourse,
} from "@/lib/viz-courses";
import {
  isVizCoursePassed,
  markVideoCompleted,
  readVizRecord,
} from "@/lib/viz-progress";

/**
 * 30 秒数学可视化 · 课程学习页（/lab?course=<id>）
 * =================================================
 *
 * .. code-block:: text
 *
 *     ┌──────────────────────────────────────────┬───────────────────┐
 *     │  左 68%                                  │  右 32%           │
 *     │  ┌────────────────────────────────────┐  │  关键概念卡        │
 *     │  │ 30 秒数学可视化播放器（16:9）      │  │  · 大纲锚点        │
 *     │  │ #0B101A · 导出视频 · 拖拽进度     │  │  · 核心公式        │
 *     │  └────────────────────────────────────┘  │  · 数学本质        │
 *     │  [ ✦ 交互设计构思 ]  [ ✦ 随堂能力测验 ] │  · 心理学释义      │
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
  const { isEn, pick, tw } = useVizLanguage();

  const [courses, setCourses] = useState<VizCourse[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [overlay, setOverlay] = useState<"quiz" | "blueprint" | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    loadVizCourses().then((list) => {
      if (!alive) return;
      setCourses(list);
      setLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  // 账本变化时刷新。
  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    window.addEventListener("oe:viz-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("oe:viz-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  const course = useMemo(
    () => findVizCourse(courses, courseParam),
    [courses, courseParam],
  );

  useEffect(() => {
    setOverlay(null);
  }, [courseParam]);

  const record = useMemo(
    () => (course ? readVizRecord(course.id) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [course, tick],
  );

  const passed = course ? isVizCoursePassed(course.id) : false;

  const onComplete = useCallback(() => {
    if (course) markVideoCompleted(course.id);
  }, [course]);

  const canvasText = useVizLanguage().canvasText;

  /* ── 无课程 → 引导 ─────────────────────────────────────────── */
  if (loaded && !course) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#F8FAFC] p-8 text-center">
        <div>
          <p className="text-[15px] font-semibold text-[#0F172A]">
            {isEn ? "Pick a course" : tw("先从画廊里选一集短片")}
          </p>
          <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-[#334155]">
            {isEn
              ? "Every course is a 30-second code-rendered mathematical visualisation with a live soundtrack and three situational questions."
              : tw(
                  "每一集都是一段 30 秒、由代码实时渲染的数学可视化短片，配实时合成的音乐与三道情境思考题。",
                )}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {courses.map((c) => (
            <Link
              key={c.id}
              href={`/lab?course=${encodeURIComponent(c.id)}`}
              className="rounded-lg bg-[#0B162C] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#152a4d]"
            >
              {c.no} · {pick(c.title)}
            </Link>
          ))}
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          >
            <ArrowLeft size={14} strokeWidth={2.2} />
            {isEn ? "Back to gallery" : tw("返回画廊")}
          </Link>
        </div>
      </div>
    );
  }

  if (!course) return <LabSkeleton />;

  const resolveText = canvasText(course);

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F8FAFC]">
      {/* ══ 主体：68 / 32 ══ */}
      <div
        data-oe-lab-grid
        className="grid min-h-0 flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)]"
      >
        {/* ── 左 68% · 播放器 + 行动条 ── */}
        <section
          data-oe-lab-stage
          className="flex min-h-0 flex-col gap-3"
        >
          <div
            data-oe-lab-player
            className="relative min-h-0 flex-[5.4] overflow-hidden rounded-2xl"
          >
            {/* 短片播放器 */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-300",
                overlay ? "pointer-events-none opacity-0" : "opacity-100",
              )}
            >
              <MathVizPlayer
                course={course}
                text={resolveText}
                onComplete={onComplete}
              />
            </div>

            {/* 蓝图层 */}
            {overlay === "blueprint" ? (
              <div className="absolute inset-0 z-20 flex flex-col overflow-hidden rounded-2xl border border-[#0B162C] bg-white">
                <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-3">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                      {isEn ? "Interaction Blueprint" : tw("交互设计构思")}
                    </p>
                    <h2 className="mt-0.5 text-[15px] font-semibold text-[#0F172A]">
                      {pick(course.title)}
                    </h2>
                  </div>
                  <VizCloseButton onClick={() => setOverlay(null)} />
                </header>
                <VizBlueprintPanel course={course} />
              </div>
            ) : null}

            {/* 测验层 */}
            {overlay === "quiz" ? (
              <div className="absolute inset-0 z-20 flex flex-col overflow-hidden rounded-2xl border border-[#0B162C] bg-white">
                <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-3">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                      {isEn ? "In-class assessment" : tw("随堂能力测验")}
                    </p>
                    <h2 className="mt-0.5 text-[15px] font-semibold text-[#0F172A]">
                      {isEn ? "Three situational questions" : tw("三道情境思考题")}
                    </h2>
                  </div>
                  <VizCloseButton onClick={() => setOverlay(null)} />
                </header>
                <VizQuizPanel
                  course={course}
                  onPassed={() => setTick((t) => t + 1)}
                />
              </div>
            ) : null}
          </div>

          {/* 行动条 */}
          <div
            data-oe-lab-actions
            className="flex min-h-0 flex-[1] items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3"
          >
            <button
              type="button"
              onClick={() =>
                setOverlay((v) => (v === "blueprint" ? null : "blueprint"))
              }
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-lg px-6 text-[13px] font-medium transition-colors",
                overlay === "blueprint"
                  ? "bg-white text-[#0B162C] ring-1 ring-[#0B162C]"
                  : "bg-[#0B162C] text-white hover:bg-[#152a4d]",
              )}
            >
              <Lightbulb size={15} strokeWidth={2.2} />
              {isEn ? "Interaction blueprint" : tw("交互设计构思")}
            </button>
            <button
              type="button"
              onClick={() => setOverlay((v) => (v === "quiz" ? null : "quiz"))}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-lg border px-6 text-[13px] font-medium transition-colors",
                overlay === "quiz"
                  ? "border-[#0B162C] bg-[#0B162C] text-white"
                  : "border-[#0B162C] text-[#0B162C] hover:bg-[#F8FAFC]",
              )}
            >
              <Sparkles size={15} strokeWidth={2.2} />
              {isEn ? "In-class assessment" : tw("随堂能力测验")}
            </button>
            {passed ? (
              <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D9AA4C] bg-[#FDF8EC] px-3 text-[11px] font-medium text-[#8A6A20]">
                <Award size={12} strokeWidth={2.6} />
                {isEn ? "Credential unlocked" : tw("本课凭证已解锁")}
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
            {/* 课程编号 */}
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-8 items-center justify-center rounded bg-[#0B162C] font-mono text-[10.5px] font-semibold text-white">
                {course.no}
              </span>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#64748B]">
                30s
              </span>
            </div>

            {/* 标题 */}
            <h1 className="mt-2.5 font-serif text-[17px] leading-snug font-semibold text-[#0F172A]">
              {pick(course.title)}
            </h1>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#64748B]">
              {pick(course.subtitle)}
            </p>

            {/* 缩略图 */}
            <div className="mt-3 aspect-video overflow-hidden rounded-lg border border-[#0B101A]">
              <VizThumbnail renderer={course.renderer} />
            </div>

            {/* 大纲锚点 */}
            <p className="mt-4 text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {isEn ? "Curriculum anchor" : tw("大纲知识点锚点")}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed font-semibold text-[#0F172A]">
              {pick(course.concept.anchor)}
            </p>

            {/* 双标签 */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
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

            {/* 核心公式 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {isEn ? "Core formula" : tw("核心公式")}
            </p>
            <div className="mt-2 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-[#0F172A] [&_.katex]:text-[15px]">
              <Formula latex={course.concept.formula} />
            </div>

            <div className="my-4 h-px bg-[#E2E8F0]" />

            {/* 数学本质 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {isEn ? "Mathematical essence" : tw("数学本质")}
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#334155]">
              {pick(course.concept.essence)}
            </p>

            <div className="my-4 h-px bg-[#E2E8F0]" />

            {/* 心理学释义 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {isEn ? "Psychological reading" : tw("小众心理学释义")}
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#334155]">
              {pick(course.concept.psychology)}
            </p>

            <div className="my-4 h-px bg-[#E2E8F0]" />

            {/* 升华洞察 */}
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {isEn ? "Insight" : tw("升华洞察")}
            </p>
            <p className="mt-1.5 font-serif text-[14px] leading-relaxed text-[#0F172A]">
              {pick(course.concept.insight)}
            </p>

            {/* 完播状态 */}
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] tracking-[0.12em] text-[#94A3B8] uppercase">
                  {isEn ? "Progress" : tw("学习进度")}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#334155]">
                  {isEn
                    ? `film ${record?.videoCompleted ? "✓" : "—"} · quiz ${record?.quizPassed ? "✓" : "—"} · ${record?.quizScore ?? 0}/3`
                    : tw(
                        `短片 ${record?.videoCompleted ? "✓" : "—"} · 测验 ${record?.quizPassed ? "✓" : "—"} · 答对 ${record?.quizScore ?? 0}/3`,
                      )}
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
              {isEn ? "Gallery" : tw("返回画廊")}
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
              {isEn ? "Credential" : tw("本课凭证")}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ── 公式渲染（KaTeX · 本地打包 · 零网络） ─────────────────────── */

function Formula({ latex }: { latex: string }) {
  const html = useMemo(() => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const katex = require("katex");
      return katex.renderToString(latex, {
        throwOnError: false,
        displayMode: true,
        output: "html",
      }) as string;
    } catch {
      return null;
    }
  }, [latex]);

  if (!html) {
    return <p className="font-mono text-[12.5px] text-[#0F172A]">{latex}</p>;
  }
  return (
    <div
      className="overflow-x-auto text-[#0F172A] [&_.katex]:text-[15px]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
