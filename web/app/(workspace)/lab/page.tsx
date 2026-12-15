"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Beaker,
  Lightbulb,
  Sparkles,
  StickyNote,
} from "lucide-react";
import { getInteractiveLab } from "@/components/interactives/registry";
import CourseQuizPanel from "@/components/course/CourseQuizPanel";
import CourseVideoPlayer from "@/components/course/CourseVideoPlayer";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import { useLocale } from "@/context/LocaleContext";
import { findCourse, loadCourses, type Course } from "@/lib/course-manifest";
import {
  isCoursePassed,
  markVideoCompleted,
  readCourseRecord,
} from "@/lib/course-progress";
import {
  clearCourseNote,
  readAllNotes,
  subscribeNotes,
  writeCourseNote,
  type CourseNotes,
} from "@/lib/course-notes";
import BackButton, { BACK_LABELS } from "@/components/layout/BackButton";
import {
  readLastWatched,
  recordLastWatched,
  subscribeLastWatched,
  type LastWatchedCourse,
} from "@/lib/last-watched";
import { touchCourseEntry } from "@/lib/learner-activity";
import {
  findAgeBand,
  findSubject,
  pickAgeBandAge,
  pickSubjectName,
} from "@/lib/curriculum";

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
 * ``关键概念卡`` / ``互动实验`` / ``随堂能力测验`` 三者在右侧
 * 宽敞区域**原地切换**——测验题与实验控件不会被挤进狭窄左栏。
 *
 * ⛔ **右栏吃掉全部剩余宽度**——
 *    左栏是 400px 的竖屏视频舞台，右栏 ``flex: 1``，
 *    所以 Tab 永远放得下，正文永远换得开。
 *
 * 零滚动契约
 * ----------
 *
 * 严格 ``100vh`` 一屏无垂直滚动，超出内容在卡片内部自行滚动。
 */

/** 右侧主区当前展示的板块。 */
type PanelTab = "concept" | "interact" | "quiz";

function LabSkeleton() {
  return (
    <div className="flex h-full items-center justify-center bg-[var(--background)]">
      <span
        aria-busy="true"
        className="block h-6 w-6 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--ink-inverse)]"
      />
    </div>
  );
}

/**
 * 课程学习页
 * =========
 *
 * .. code-block:: text
 *
 *     ┌──────────────────────────────────────────────┐
 *     │ [← 返回课程目录]                              │  ← 顶部操作栏
 *     ├──────────────────────────────────────────────┤
 *     │  视频主舞台            │  辅助栏              │
 *     └──────────────────────────────────────────────┘
 *
 * ⛔ **返回键放在 ``Suspense`` 边界之外**。
 *
 *    页面主体需要 ``useSearchParams`` 读课程 id，而那会让整棵子树
 *    变成客户端渲染。静态导出时，边界内的内容在首屏 HTML 里是空的
 *    —— 返回键若放在里面，首屏就看不到「返回」这一条退路。
 *
 *    所以返回键在**边界之外**：它只依赖 URL query，且用「点击时才
 *    求值」的方式读 query（见 ``BackButton`` 的 ``href`` 函数形式），
 *    于是首屏 HTML 里就带着它，交互也完全一致。
 */
export default function LabPage() {
  return (
    <div
      data-oe-lab-page-shell
      className="flex h-full min-h-0 flex-col overflow-hidden bg-[var(--background)]"
    >
      {/* ── 顶部操作栏 · 返回课程目录（首屏即在）────────────── */}
      <div className="shrink-0 px-5 pt-3">
        <LabBackButton />
      </div>

      {/* ── 页面主体（需要 query，故在 Suspense 内）──────────── */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <Suspense fallback={<LabSkeleton />}>
          <LabStage />
        </Suspense>
      </div>
    </div>
  );
}

/**
 * 顶部操作栏里的返回键。
 *
 * ⛔ 独立成一个组件，是为了让它待在 ``Suspense`` **外面**——
 *    这样静态导出时首屏 HTML 里就有它，用户永远看得到退路。
 */
function LabBackButton() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const isTw = locale === "zh-TW";

  /**
   * ⛔ **点击时才读 query**——不在渲染期调 ``useSearchParams``，
   *    否则这个组件也会被推进动态渲染边界，白折腾。
   */
  const resolveHref = (): string => {
    if (typeof window === "undefined") return "/map";
    const params = new URLSearchParams(window.location.search);
    const subject = params.get("subject");
    const band = params.get("band");
    const next = new URLSearchParams();
    next.set("subject", subject === "language" ? "language" : "math");
    /*
     * ⛔ **默认学段是「10–14岁 初中」**——
     *
     *    19 门数学课现在都在初中段，所以直接打开某课
     *    （URL 里没有 band）时，返回按钮要回到初中段，
     *    而不是已经空置的「14–18岁 高中」。
     */
    next.set(
      "band",
      band === "primary" || band === "high" || band === "university"
        ? band
        : "middle",
    );
    return `/map?${next.toString()}`;
  };

  return (
    <div className="flex items-center gap-3">
      <BackButton
        href={resolveHref}
        labelZh={BACK_LABELS.curriculum.zh}
        labelTw={BACK_LABELS.curriculum.tw}
        labelEn={BACK_LABELS.curriculum.en}
      />
    </div>
  );
}

function LabStage() {
  const searchParams = useSearchParams();
  const courseParam = searchParams.get("course") ?? "";
  /**
   * ⛔ **来源上下文**——课程目录点进来时会把当前的学科 / 学段
   *    带在 URL 上。返回按钮据此**精确还原**刚才的目录视图。
   */
  const originSubject = searchParams.get("subject");
  const originBand = searchParams.get("band");
  const { isEn, locale, pick, pickConcept } = useCourseLanguage();

  /**
   * 返回课程目录的目标地址。
   *
   * ⛔ **带上来源上下文**——从「语言即世界」点进一课，返回时
   *    应该落回「语言即世界」那一栏，而不是默认的数学。
   *    非法值一律回落默认（数学 / 10–14岁 初中）。
   */
  const curriculumHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set(
      "subject",
      originSubject === "language" ? "language" : "math",
    );
    /*
     * ⛔ **保留来源学段**——初中 / 高中 / 大学都已开设，
     *    只要 URL 带的是合法学段就原样还原；缺省才回落初中。
     */
    params.set(
      "band",
      originBand === "primary" ||
        originBand === "middle" ||
        originBand === "high" ||
        originBand === "university"
        ? originBand
        : "middle",
    );
    return `/map?${params.toString()}`;
  }, [originSubject, originBand]);

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState<PanelTab>("concept");
  const [tick, setTick] = useState(0);
  /** 视频方向——竖屏时左栏锁死 350/380px，右栏吃掉剩余空间。 */
  const [isPortrait, setIsPortrait] = useState(true);
  /** 全部课程备注——与思维导图共用同一份数据。 */
  const [notes, setNotes] = useState<CourseNotes>({});
  /** 本课备注的编辑草稿。 */
  const [noteDraft, setNoteDraft] = useState("");
  /** 上一次学习的课程——默认引导页展示「继续学习」。 */
  const [lastWatched, setLastWatched] = useState<LastWatchedCourse | null>(
    null,
  );

  /* ── 上一次学习的课程：读取 + 订阅 ───────────────────────── */
  useEffect(() => {
    setLastWatched(readLastWatched());
    return subscribeLastWatched(() => setLastWatched(readLastWatched()));
  }, []);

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
    window.addEventListener("classique:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("classique:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  /* ── 订阅备注变化 —— 与思维导图实时同步 ────────────────── */
  useEffect(() => {
    setNotes(readAllNotes());
    return subscribeNotes(() => setNotes(readAllNotes()));
  }, []);

  const course = useMemo(
    () => findCourse(courses, courseParam),
    [courses, courseParam],
  );

  /* 切课时把草稿重置为该课已有的备注。 */
  useEffect(() => {
    if (!course) return;
    setNoteDraft(notes[course.id] ?? "");
    // 只在课程切换时重置——notes 变化时不覆盖用户正在输入的内容。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.id]);

  useEffect(() => {
    setTab("concept");
  }, [courseParam]);

  const record = useMemo(
    () => (course ? readCourseRecord(course.id) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [course, tick],
  );

  /*
   * ── 打开任意课程：记下「上一次学习」+ 活跃时间 ─────────────
   *
   * ⛔ 只在课程真正存在时写入，且每次切换课程记一次。
   */
  useEffect(() => {
    if (!course) return;
    recordLastWatched(course);
    touchCourseEntry(course);
  }, [course?.id]); // eslint-disable-line react-hooks/exhaustive-deps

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
        ? "Pick a course to begin"
        : tw
          ? "選一課開始學習"
          : "选一课开始学习",
      pickHint: isEn
        ? "Every course is a real recorded lecture with an English subtitle track and three in-class questions."
        : tw
          ? "每一課都是真實錄製的講解影片，附英文字幕與三道隨堂測驗題。"
          : "每一课都是真实录制的讲解视频，附英文字幕与三道随堂测验题。",
      goCurriculum: isEn
        ? "Go to Curriculum"
        : tw
          ? "前往課程目錄"
          : "前往课程目录",
      lastWatched: isEn
        ? "Last watched"
        : tw
          ? "上一次學習"
          : "上一次学习",
      continueLearning: isEn
        ? "Continue learning"
        : tw
          ? "繼續學習"
          : "继续学习",
      noHistory: isEn
        ? "No recent learning yet. Head to the curriculum to start your first course."
        : tw
          ? "暫無最近學習記錄，前往課程目錄開啟第一節課。"
          : "暂无最近学习记录，前往课程目录开启第一节课。",
      back: isEn ? "← Curriculum" : tw ? "← 課程目錄" : "← 课程目录",
      interact: isEn ? "Interactive Lab" : tw ? "互動實驗" : "互动实验",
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
      gallery: isEn ? "Curriculum" : tw ? "課程目錄" : "课程目录",
      /** 学科 + 学段标注。 */
      subjectBadge: isEn
        ? "Everything Is Mathematics · Ages 10–14"
        : tw
          ? "萬物皆數學 · 10–14歲"
          : "万物皆数学 · 10–14岁",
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
      notesTitle: isEn ? "My Notes" : tw ? "我的備註" : "我的备注",
      notesPlaceholder: isEn
        ? "Write a thought, a question, a spark…"
        : tw
          ? "写下你的思考、疑问或灵感…"
          : "写下你的思考、疑问或灵感…",
      notesSave: isEn ? "Save" : tw ? "儲存" : "保存",
      notesClear: isEn ? "Clear" : tw ? "清空" : "清空",
      notesEmpty: isEn
        ? "No note yet — write one here and it appears in the curriculum directory too."
        : tw
          ? "還沒有備註——在這裡寫一條，它也會出現在課程目錄裡。"
          : "还没有备注——在这里写一条，它也会出现在课程目录里。",
      notesChars: isEn ? "characters" : tw ? "字" : "字",
    };
  }, [isEn, locale]);

  /* ── 无课程 → 极简引导卡（去目录选课 + 上一次学习）───────── */
  if (loaded && !course) {
    const last = lastWatched;
    const lastSubject = last
      ? pickSubjectName(
          findSubject(last.subject),
          isEn ? "en" : locale === "zh-TW" ? "zh-TW" : "zh-CN",
        )
      : "";
    const lastBand = last
      ? pickAgeBandAge(
          findAgeBand(last.band),
          isEn ? "en" : locale === "zh-TW" ? "zh-TW" : "zh-CN",
        )
      : "";
    const lastTitle = last
      ? isEn
        ? last.title.en
        : locale === "zh-TW"
          ? last.title["zh-TW"]
          : last.title["zh-CN"]
      : "";
    const continueHref = last
      ? courses.some((c) => c.id === last.courseId)
        ? `/lab?course=${encodeURIComponent(last.courseId)}&subject=${last.subject}&band=${last.band}`
        : curriculumHref
      : curriculumHref;

    return (
      <div className="flex h-full items-center justify-center bg-[var(--background)] p-8">
        <div
          data-oe-lab-guide
          className="w-full max-w-[30rem] rounded-2xl border border-[var(--border)] bg-[var(--card)] px-8 py-10 text-center shadow-sm"
        >
          <div className="mx-auto mb-6 h-px w-14 bg-[var(--primary)]/35" />
          <p className="font-[family-name:var(--font-serif-sc)] text-[17px] leading-relaxed font-semibold text-[var(--foreground)]">
            {labels.pick}
          </p>
          <p className="mx-auto mt-2 max-w-[24rem] text-[12px] leading-relaxed text-[var(--muted-foreground)]">
            {labels.pickHint}
          </p>

          <Link
            href={curriculumHref}
            data-oe-lab-guide-curriculum
            className="mt-7 inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-5 py-2.5 text-[12.5px] font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
          >
            {labels.goCurriculum}
            <ArrowRight size={14} strokeWidth={2.2} />
          </Link>

          <div className="mx-auto my-7 h-px w-14 bg-[var(--border)]" />

          {last ? (
            <div data-oe-lab-guide-last className="text-left">
              <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                {labels.lastWatched}
              </p>
              <p className="mt-2 text-[13.5px] leading-snug font-semibold text-[var(--foreground)]">
                <span className="mr-1.5 font-mono text-[12px] text-[var(--muted-foreground)]">
                  {last.no}
                </span>
                {lastTitle}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">
                {`${lastSubject} · ${lastBand}`}
              </p>
              <Link
                href={continueHref}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--primary)]/40 bg-[var(--primary)]/10 px-4 py-2 text-[12px] font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/15"
              >
                {labels.continueLearning}
                <ArrowRight size={13} strokeWidth={2.2} />
              </Link>
            </div>
          ) : (
            <p
              data-oe-lab-guide-empty
              className="text-[11.5px] leading-relaxed text-[var(--muted-foreground)]"
            >
              {labels.noHistory}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (!course) return <LabSkeleton />;

  // ⛔ 只有真正存在互动实验的课程才显示「互动实验室」标签。
  const InteractiveLab = getInteractiveLab(course.id);

  /*
   * ⛔ **三个 Tab，其余全砍**——
   *
   *    「关键概念卡」/「互动实验」/「随堂测验」。
   *
   *    ⛔ **「交互设计构思」整块删除**——
   *    它是给开发看的内部设计稿，学员看不到也用不上，
   *    却把 Tab 栏挤到放不下「随堂测验」（半截字），
   *    把正文挤成窄条。删掉它，右栏才真正有空间。
   */
  const tabs: { key: PanelTab; label: string; Icon: typeof Lightbulb }[] = [
    { key: "concept", label: labels.concept, Icon: Lightbulb },
    ...(InteractiveLab
      ? ([
          { key: "interact", label: labels.interact, Icon: Beaker },
        ] as { key: PanelTab; label: string; Icon: typeof Lightbulb }[])
      : []),
    { key: "quiz", label: labels.quiz, Icon: Sparkles },
  ];

  return (
    <div
      data-oe-lab-page
      data-oe-lab-orientation={isPortrait ? "portrait" : "landscape"}
      className="flex h-full min-h-0 flex-col overflow-hidden bg-[var(--background)] pb-3"
    >
      {/*
       * ══ 双栏容器 ══
       *
       * ⛔ **铺满，不居中收窄**——
       *    之前这里是 ``mx-auto max-w-[960px]``（竖屏）/
       *    ``mx-auto max-w-[1320px]``（横屏）+ ``justify-center``，
       *    于是在宽屏上左右各留一大片死白，右侧伴学栏被挤成
       *    340px 的窄条，Tab 文字被截断、正文被挤变形。
       *
       * ⛔ 现在：**自然平铺**，左右内边距 28px，**不限最大宽度**——
       *    右侧学习卡片 ``flex: 1`` 吃掉全部剩余宽度，
       *    左���视频舞台保持舒适的竖屏比例（约 38%）。
       */}
      <div
        data-oe-lab-grid
        className="flex min-h-0 flex-1 flex-row items-stretch gap-7 px-7"
      >
      {/* ══ 左栏 · 视频主舞台 ══ */}
      <section
        data-oe-lab-stage
        className="flex min-h-0 w-[400px] shrink-0 flex-col max-[1180px]:w-[340px]"
      >
        {/* 播放器卡片 */}
        <div data-oe-lab-player className="flex min-h-0 flex-1 flex-col">
          <CourseVideoPlayer
            course={course}
            onComplete={onComplete}
            onOrientationChange={handleOrientation}
            isEn={isEn}
            locale={locale}
          />
        </div>
      </section>

      {/* ══ 右栏 · 学习卡片（概念卡 / 互动实验 / 随堂测验）══ */}
      <aside
        data-oe-lab-concept
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm"
      >
        {/* 板块切换条 */}
        {/*
         * ⛔ **Tab 栏永不截断**——
         *
         *    之前右栏只有 340px，三个 Tab 加起来放不下，
         *    「随堂测验」被容器裁成半截字。
         *
         *    现在右栏是 ``flex: 1``，宽度充裕；这里再加两道保险：
         *    - ``flex-wrap`` —— 极端窄屏时换行，**绝不裁切**；
         *    - ``min-w-0`` + 不设 ``overflow-hidden`` —— 不裁字。
         */}
        <div
          data-oe-lab-tabs
          className="flex shrink-0 flex-wrap items-center gap-1 border-b border-[var(--border)] px-3 py-2"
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
                  "inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                  active
                    ? "bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]",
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
            <div
              data-oe-concept-body
              className="h-full overflow-y-auto overflow-x-hidden p-5"
            >
              {/* 编号 + 学科学段 + 时长 */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex h-6 w-8 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[10.5px] font-semibold text-[var(--ink-inverse-foreground)]">
                  {course.no}
                </span>
                {/* ⛔ 学科 + 学段标注 —— 让学习者始终知道自己在学哪门课的哪个年龄段。 */}
                <span
                  data-oe-lab-subject-badge
                  className="rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--primary)]"
                >
                  {labels.subjectBadge}
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  {formatDuration(course.duration)}
                </span>
              </div>

              {/* 标题与导语 */}
              <h1 className="mt-2.5 font-serif text-[17px] leading-snug font-semibold break-words text-[var(--foreground)]">
                {pick(course.title)}
              </h1>
              <p className="mt-1.5 text-[12px] leading-relaxed break-words text-[var(--muted-foreground)]">
                {pick(course.summary)}
              </p>

              {/* 标签 */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {course.tags.map((tag) => (
                  <span
                    key={tag.en}
                    className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]"
                  >
                    {pick(tag)}
                  </span>
                ))}
              </div>

              <div className="my-4 h-px bg-[var(--border)]" />

              {/* 数学主题 */}
              <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                {labels.topic}
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed font-semibold break-words text-[var(--foreground)]">
                {pickConcept(course.concept, "topic")}
              </p>

              <div className="my-4 h-px bg-[var(--border)]" />

              {/* 核心规律 */}
              <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                {labels.rule}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed break-words text-[var(--muted-foreground)]">
                {pickConcept(course.concept, "rule")}
              </p>

              <div className="my-4 h-px bg-[var(--border)]" />

              {/* 跨学科洞察 */}
              <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                {labels.insight}
              </p>
              <p className="mt-1.5 font-serif text-[14.5px] leading-relaxed break-words text-[var(--foreground)]">
                {pickConcept(course.concept, "insight")}
              </p>

              {/* 学习进度 */}
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
                    {labels.progress}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--muted-foreground)]">
                    {`${labels.filmDone} ${record?.videoCompleted ? "✓" : "—"} · ${labels.quizDone} ${record?.quizPassed ? "✓" : "—"} · ${labels.correct} ${record?.quizScore ?? 0}/3`}
                  </p>
                </div>
              </div>

              {/*
               * ══ 我的备注 ══
               *
               * ⛔ 与思维导图的节点备注**共用同一份数据**
               *    （``oe_course_notes``）——在这里写的内容会立刻出现在
               *    思维导图的对应节点上，反之亦然。刷新不丢。
               */}
              <div
                data-oe-course-notes
                className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3"
              >
                <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                  <StickyNote size={12} strokeWidth={2.1} />
                  {labels.notesTitle}
                </p>

                <textarea
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  placeholder={labels.notesPlaceholder}
                  rows={4}
                  className="mt-2 w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 text-[12.5px] leading-relaxed break-words text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--muted-foreground)]/55 focus:border-[var(--primary)]"
                />

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    {noteDraft.length} {labels.notesChars}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      data-oe-note-clear
                      onClick={() => {
                        setNoteDraft("");
                        clearCourseNote(course.id);
                      }}
                      className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
                    >
                      {labels.notesClear}
                    </button>
                    <button
                      type="button"
                      data-oe-note-save
                      onClick={() => writeCourseNote(course.id, noteDraft)}
                      className="rounded-md bg-[var(--primary)] px-3 py-1 text-[11px] font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                    >
                      {labels.notesSave}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "interact" && InteractiveLab ? (
            <InteractiveLab />
          ) : null}

          {tab === "quiz" ? (
            <div className="flex h-full flex-col">
              <div className="shrink-0 border-b border-[var(--border)] px-5 py-3">
                <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                  {labels.quizTitle}
                </p>
                <p className="mt-0.5 text-[13.5px] leading-snug font-semibold break-words text-[var(--foreground)]">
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

        {/* 底部：画廊 + 本课凭证 —— 贴底稳固对齐 */}
        <div className="flex shrink-0 gap-2 border-t border-[var(--border)] p-3">
          <Link
            href={curriculumHref}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] text-[11.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--background)]"
          >
            <ArrowLeft size={13} strokeWidth={2.1} />
            {labels.gallery}
          </Link>
          <Link
            href="/report"
            className={cn(
              "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-[11.5px] font-medium transition-colors",
              passed
                ? "bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)] hover:bg-[var(--ink-inverse-hover)]"
                : "pointer-events-none border border-[var(--border)] text-[var(--border)]",
            )}
          >
            <Award size={14} strokeWidth={2.1} />
            {labels.credential}
          </Link>
        </div>
      </aside>
      </div>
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
