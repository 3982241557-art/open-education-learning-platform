"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Star } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { loadCourses, pickText, type Course } from "@/lib/course-manifest";
import { readCourseRecord } from "@/lib/course-progress";
import { courseBand, courseSubject } from "@/lib/course-band";
import { useSubject } from "@/context/SubjectContext";
import {
  AGE_BANDS,
  DEFAULT_AGE_BAND,
  DEFAULT_SUBJECT,
  findAgeBand,
  findSubject,
  mathAgeChip,
  pickAgeBandAge,
  pickAgeBandName,
  pickSubjectName,
  pickSubjectTagline,
  type AgeBandId,
  type PageLocale,
  type SubjectId,
} from "@/lib/curriculum";
import CourseNoteButton, {
  useCourseNotes,
} from "@/components/curriculum/CourseNoteButton";
import BackButton, {
  BACK_HOME_HREF,
  BACK_LABELS,
} from "@/components/layout/BackButton";
import { cn } from "@/lib/cn";

/**
 * 课程目录
 * ========
 *
 * 全站的课程入口——**双学科 × 分龄**。
 *
 * .. code-block:: text
 *
 *   ┌──────────────────────────────────────────────────────┐
 *   │  [万物皆数学]  [语言即世界]      ← 学科切换栏        │
 *   ├──────────────────────────────────────────────────────┤
 *   │  每一个华人都是数学家                                │
 *   │  万物皆数学                        已满星 0 / 19 课 │
 *   │  [6–10岁] [10–14岁] [14–18岁 · 高中] ← 年龄段分栏   │
 *   ├──────────────────────────────────────────────────────┤
 *   │  [搜索框]              [全部][已满星][未满星]        │
 *   ├──────────────────────────────────────────────────────┤
 *   │  001  正负数：努力为何常常感觉在退步      10–14岁 ★★★│
 *   │       一行精炼导语                          [便签] → │
 *   │  002  绝对值：距离为什么不能是负的        ...        │
 *   └──────────────────────────────────────────────────────┘
 *
 * ⛔ **两门学科各自独立**——语文仍在筹备，但**数学的目录、
 *    进度、证书**完全不受影响。
 *
 * ⛔ **19 课一课不漏**——目录直接读 ``courses-manifest.json``，
 *    按编号升序排列。
 */

/** 状态筛选。 */
type StatusFilter = "all" | "mastered" | "pending";

export default function CurriculumDirectory() {
  const router = useRouter();
  const { locale } = useLocale();

  /**
   * ⛔ **页面语言只有一个来源**——``locale`` 本身。
   *
   * 之前这里用了 ``tw ? a : b`` 判断繁体，但 ``tw`` 是**函数**，
   * 永远为真——繁体分支永远走不到。现在直接看 ``locale``。
   */
  const pageLocale: PageLocale =
    locale === "en" ? "en" : locale === "zh-TW" ? "zh-TW" : "zh-CN";
  const isEn = pageLocale === "en";

  const { subject, setSubject } = useSubject();
  const [band, setBand] = useState<AgeBandId>(DEFAULT_AGE_BAND);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [notes, refreshNotes] = useCourseNotes();

  /* ── 学科 / 学段：写进 URL query ────────────────────────────
   *
   * ⛔ **为什么写进 URL 而不是 localStorage**
   *
   * 「课程学习」页的返回按钮要「回到课程目录并**尽量保持之前
   * 的学科与年龄段选中态**」。localStorage 做不到「按来源页面
   * 精确还原」——它只有一个全局槽位，多标签页会互相覆盖。
   *
   * URL query 天然带着**来源上下文**：从「语言即世界」点进一课，
   * 返回时链接就是 ``/map?subject=language``——精准还原，
   * 还能直接分享、刷新不丢。
   *
   * ⛔ 用 ``replace`` 而不是 ``push``——切换学科不应该在
   *    浏览器历史里堆一串记录，否则用户按「后退」要按很多次
   *    才能离开目录页。
   */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("subject");
    const b = params.get("band");
    if (s === "math" || s === "language") setSubject(s);
    if (
      b === "primary" ||
      b === "middle" ||
      b === "high" ||
      b === "university"
    ) {
      setBand(b);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistView = useCallback(
    (nextSubject: SubjectId, nextBand: AgeBandId) => {
      const params = new URLSearchParams(window.location.search);
      params.set("subject", nextSubject);
      params.set("band", nextBand);
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?${params.toString()}`,
      );
    },
    [],
  );

  /* ── 载入课程清单 ─────────────────────────────────────────── */
  useEffect(() => {
    let alive = true;
    void loadCourses().then((list) => {
      if (!alive) return;
      // ⛔ 按编号升序——目录必须一课不漏、顺序清晰。
      const sorted = [...list].sort((a, b) => a.no.localeCompare(b.no));
      setCourses(sorted);
      setLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  /* ── 进度刷新（视频 / 测验状态变化时重算星数）────────────── */
  const [progressTick, setProgressTick] = useState(0);
  useEffect(() => {
    const onUpdate = () => {
      setProgressTick((n) => n + 1);
      refreshNotes();
    };
    window.addEventListener("classique:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("classique:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, [refreshNotes]);

  /* ── 三语文案 ─────────────────────────────────────────────── */
  const L = useMemo(() => {
    const math = findSubject("math");
    const language = findSubject("language");
    return {
      mathName: pickSubjectName(math, pageLocale),
      languageName: pickSubjectName(language, pageLocale),
      mathTagline: pickSubjectTagline(math, pageLocale),
      languageTagline: pickSubjectTagline(language, pageLocale),
      starsLabel: isEn
        ? "courses fully mastered"
        : pageLocale === "zh-TW"
          ? "課滿星"
          : "课满星",
      searchPlaceholder: isEn
        ? "Search courses…"
        : pageLocale === "zh-TW"
          ? "搜尋課程……"
          : "搜索课程……",
      filters: {
        all: isEn ? "All" : pageLocale === "zh-TW" ? "全部" : "全部",
        mastered: isEn
          ? "Fully mastered"
          : pageLocale === "zh-TW"
            ? "已滿星"
            : "已满星",
        pending: isEn ? "Not yet" : pageLocale === "zh-TW" ? "未滿星" : "未满星",
      },
      preparing: isEn
        ? "Courses for this age group are in preparation. Coming soon."
        : pageLocale === "zh-TW"
          ? "該年齡段課程籌備中，敬請期待。"
          : "该年龄段课程筹备中，敬请期待。",
      subjectPreparing: isEn
        ? "Curriculum in preparation. Coming soon."
        : pageLocale === "zh-TW"
          ? "課程內容籌備中，敬請期待。"
          : "课程内容筹备中，敬请期待。",
      preparingBadge: isEn
        ? "In preparation"
        : pageLocale === "zh-TW"
          ? "籌備中"
          : "筹备中",
      coursesLabel: isEn ? "courses" : pageLocale === "zh-TW" ? "課" : "课",
      emptySearch: isEn
        ? "No course matches your search."
        : pageLocale === "zh-TW"
          ? "沒有符合搜尋的課程。"
          : "没有符合搜索的课程。",
    };
  }, [isEn, pageLocale]);

  /* ── 星数（随进度刷新重算）────────────────────────────────── */
  const starsByCourse = useMemo(() => {
    const map = new Map<string, number>();
    for (const course of courses) {
      const record = readCourseRecord(course.id);
      map.set(
        course.id,
        record.videoCompleted
          ? Math.max(0, Math.min(3, record.bestStars))
          : 0,
      );
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courses, progressTick]);

  /*
   * ⛔ **「学科 + 学段」双重过滤**——
   *    切到「语言即世界」后这里恒为空，Tab 全部显示「筹备中」，
   *    绝不会串用数学的课数。
   */
  const bandCourses = useMemo(
    () =>
      courses.filter(
        (course) =>
          courseSubject(course) === subject && courseBand(course) === band,
      ),
    [band, courses, subject],
  );
  const masteredCount = useMemo(
    () => bandCourses.filter((c) => (starsByCourse.get(c.id) ?? 0) >= 3).length,
    [bandCourses, starsByCourse],
  );

  /* ── 筛选 ─────────────────────────────────────────────────── */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (courseSubject(course) !== subject) return false;
      if (courseBand(course) !== band) return false;
      const stars = starsByCourse.get(course.id) ?? 0;
      if (filter === "mastered" && stars < 3) return false;
      if (filter === "pending" && stars >= 3) return false;
      if (!q) return true;
      const title = pickText(course.title, pageLocale);
      const summary = pickText(course.summary, pageLocale);
      return (
        title.toLowerCase().includes(q) ||
        summary.toLowerCase().includes(q) ||
        course.no.includes(q)
      );
    });
  }, [band, courses, filter, query, starsByCourse, pageLocale, subject]);

  const openCourse = useCallback(
    (courseId: string) => {
      // ⛔ 带上当前的学科 / 学段——学习页的返回按钮要能**精确还原**
      //    刚才的目录视图，而不是笼统地回到「默认数学 + 高中」。
      const params = new URLSearchParams({
        course: courseId,
        subject,
        band,
      });
      router.push(`/lab?${params.toString()}`);
    },
    [router, subject, band],
  );

  const currentBand = findAgeBand(band);
  const bandName = pickAgeBandName(currentBand, pageLocale);
  const bandAge = pickAgeBandAge(currentBand, pageLocale);
  /**
   * ⛔ **「是否筹备中」以真实清单为准**——
   *
   *    ``AGE_BANDS`` 里的 ``courseCount`` 只是文案基准值，
   *    新增大学板块后它会过时。这里直接数已上架的课程，
   *    清单没加载完时再退回基准值。
   */
  const bandLiveCount = useMemo(
    () =>
      courses.filter(
        (course) =>
          courseSubject(course) === subject &&
          courseBand(course) === (band === "primary" ? "middle" : band),
      ).length,
    [courses, band, subject],
  );
  const bandPrepared =
    loaded && courses.length > 0
      ? band !== "primary" && bandLiveCount === 0
      : currentBand.courseCount === 0;
  const ageChip = bandAge;

  /* ── 学科切换栏 ───────────────────────────────────────────── */
  const subjectTabs: { id: SubjectId; label: string; tagline: string }[] = [
    { id: "math", label: L.mathName, tagline: L.mathTagline },
    { id: "language", label: L.languageName, tagline: L.languageTagline },
  ];

  return (
    <div
      data-oe-curriculum
      data-oe-curriculum-subject={subject}
      data-oe-curriculum-band={band}
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[var(--background)]"
    >
      {/* ══════════════ 学科切换栏 ══════════════ */}
      {/*
       * ⛔ **实心底色**——项目有一条硬红线：不用毛玻璃
       *    （``backdrop-blur`` / ``backdrop-filter``）。
       *    所以这里用 100% 不透明的 ``--background``，
       *    滚动时切换栏是干净的实色块，不透出下面的目录。
       */}
      <div className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-[1080px] gap-2 px-6 py-3.5">
          {subjectTabs.map((tab) => {
            const active = subject === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-oe-subject-tab={tab.id}
                onClick={() => {
                  setSubject(tab.id);
                  /*
                   * ⛔ 切学科时回到默认学段（初中）——
                   *    语文板块当前 0 课，避免停在一个空学段。
                   */
                  const nextBand = tab.id === "math" ? band : DEFAULT_AGE_BAND;
                  setBand(nextBand);
                  persistView(tab.id, nextBand);
                }}
                className={cn(
                  "flex-1 rounded-xl border px-4 py-2.5 text-left transition-all",
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_10px_26px_-16px_rgba(29,78,216,0.7)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--primary)]/45",
                )}
              >
                <p className="text-[13.5px] leading-tight font-semibold">
                  {tab.label}
                </p>
                <p
                  className={cn(
                    "mt-0.5 text-[10.5px] leading-tight",
                    active ? "opacity-75" : "text-[var(--muted-foreground)]",
                  )}
                >
                  {tab.tagline}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ══════════════ 学科抬头 ══════════════ */}
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-6">
        {/*
         * ⛔ **返回键在标题栏最前方**——统一的全站返回控件。
         *    侧栏收起时它会自动右移，给悬浮展开按钮让位。
         */}
        <div className="mb-5 flex items-center gap-3">
          <BackButton
            href={BACK_HOME_HREF}
            labelZh={BACK_LABELS.home.zh}
            labelTw={BACK_LABELS.home.tw}
            labelEn={BACK_LABELS.home.en}
          />
        </div>

        <p
          data-oe-curriculum-tagline
          className="text-[12.5px] font-medium tracking-[0.02em] text-[var(--primary)]"
        >
          {subject === "math" ? L.mathTagline : L.languageTagline}
        </p>
        <div className="mt-1.5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h1 className="font-[family-name:var(--font-serif-sc)] text-[30px] leading-tight font-semibold tracking-tight text-[var(--foreground)] sm:text-[38px]">
            {subject === "math" ? L.mathName : L.languageName}
          </h1>
          {/* 学段总进度 —— 有课程时显示，按「学科 + 学段」过滤 */}
          {loaded && bandCourses.length > 0 ? (
            <p
              data-oe-curriculum-progress
              className="pb-1 text-[12.5px] text-[var(--muted-foreground)]"
            >
              <span className="font-mono text-[15px] font-semibold text-[var(--foreground)]">
                {masteredCount}
              </span>
              <span className="mx-1 text-[var(--muted-foreground)]/60">/</span>
              <span className="font-mono text-[15px] font-semibold text-[var(--foreground)]">
                {bandCourses.length}
              </span>
              <span className="ml-1.5">{L.starsLabel}</span>
            </p>
          ) : null}
        </div>
      </div>

      {/* ══════════════ 年龄段分栏 ══════════════ */}
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-6">
        <div className="flex flex-wrap gap-2">
          {AGE_BANDS.map((item) => {
            const active = band === item.id;
            const name = pickAgeBandName(item, pageLocale);
            const age = pickAgeBandAge(item, pageLocale);
            /*
             * ⛔ 小学段沿用旧口径：没有「小学」课程时按初中课程数展示。
             */
            const liveCount = courses.filter(
              (course) =>
                courseSubject(course) === subject &&
                courseBand(course) ===
                  (item.id === "primary" ? "middle" : item.id),
            ).length;
            /*
             * ⛔ 语文板块 0 课：4 个学段统一显示「筹备中」；
             *    数学沿用旧规则（小学段显示基准值）。
             */
            const prepared =
              loaded && courses.length > 0
                ? liveCount === 0 &&
                  (subject === "language" || item.id !== "primary")
                : item.courseCount === 0;
            const count =
              loaded && courses.length > 0 ? liveCount : item.courseCount;
            return (
              <button
                key={item.id}
                type="button"
                data-oe-age-band={item.id}
                onClick={() => {
                  setBand(item.id);
                  persistView(subject, item.id);
                }}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-3.5 py-2 transition-all",
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--foreground)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--primary)]/45 hover:text-[var(--foreground)]",
                )}
              >
                <span className="text-[12.5px] font-medium">{age}</span>
                <span className="text-[11px] opacity-70">{name}</span>
                {prepared ? (
                  <span className="rounded-full border border-[var(--border)] px-1.5 py-px text-[9.5px] opacity-80">
                    {L.preparingBadge}
                  </span>
                ) : (
                  <span className="rounded-full bg-[var(--primary)]/15 px-1.5 py-px font-mono text-[9.5px] text-[var(--primary)]">
                    {count} {L.coursesLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ══════════════ 正文 ══════════════ */}
      {subject === "language" ? (
        /* ── 学科二 · 语言即世界 · 极简预告 ── */
        <div
          data-oe-curriculum-preparing
          className="mx-auto flex w-full max-w-[1080px] flex-1 items-center justify-center px-6 py-24"
        >
          <div className="max-w-[30rem] text-center">
            <div className="mx-auto mb-7 h-px w-16 bg-[var(--primary)]/35" />
            <p className="font-[family-name:var(--font-serif-sc)] text-[17px] leading-relaxed text-[var(--foreground)]/85">
              {L.subjectPreparing}
            </p>
            <div className="mx-auto mt-7 h-px w-16 bg-[var(--primary)]/35" />
          </div>
        </div>
      ) : bandPrepared ? (
        /* ── 筹备中的年龄段 · 干净留白预告 ── */
        <div
          data-oe-curriculum-preparing
          className="mx-auto flex w-full max-w-[1080px] flex-1 items-center justify-center px-6 py-24"
        >
          <div className="max-w-[30rem] text-center">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--muted-foreground)]/60 uppercase">
              {bandAge}
            </p>
            <div className="mx-auto my-7 h-px w-16 bg-[var(--primary)]/35" />
            <p className="font-[family-name:var(--font-serif-sc)] text-[17px] leading-relaxed text-[var(--foreground)]/85">
              {L.preparing}
            </p>
            <div className="mx-auto mt-7 h-px w-16 bg-[var(--primary)]/35" />
          </div>
        </div>
      ) : (
        <>
          {/* 搜索 + 筛选 */}
          <div className="mx-auto w-full max-w-[1080px] px-6 pt-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative min-w-[220px] flex-1 sm:max-w-[320px]">
                <Search
                  size={14}
                  strokeWidth={2.1}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--muted-foreground)]/60"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={L.searchPlaceholder}
                  data-oe-curriculum-search
                  className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--card)] pr-3 pl-9 text-[12.5px] text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]/55 focus:border-[var(--primary)]"
                />
              </div>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    ["all", L.filters.all],
                    ["mastered", L.filters.mastered],
                    ["pending", L.filters.pending],
                  ] as [StatusFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    data-oe-curriculum-filter={key}
                    onClick={() => setFilter(key)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-[11.5px] transition-colors",
                      filter === key
                        ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--primary)]/45 hover:text-[var(--foreground)]",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 目录列表 */}
          <div className="mx-auto w-full max-w-[1080px] px-6 pt-4 pb-16">
            {/*
             * ⛔ **载入中不要显示「没有符合搜索的课程」**——
             *    课程清单是客户端异步拉取的，首帧还没到货。
             *    静态导出时首屏 HTML 里课程列表是空的，
             *    所以这里必须给一个明确的骨架态，
             *    否则会先闪一下「没有课程」，再突然冒出 19 课。
             */}
            {!loaded ? (
              <ul
                data-oe-curriculum-skeleton
                aria-hidden
                className="divide-y divide-[var(--border)]"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <li key={i} className="flex items-center gap-4 py-4">
                    <span className="h-3 w-9 shrink-0 animate-pulse rounded bg-[var(--muted)]" />
                    <div className="min-w-0 flex-1">
                      <span className="block h-3 w-2/5 animate-pulse rounded bg-[var(--muted)]" />
                      <span className="mt-2 block h-2.5 w-3/5 animate-pulse rounded bg-[var(--muted)] opacity-70" />
                    </div>
                    <span className="h-5 w-14 shrink-0 animate-pulse rounded-full bg-[var(--muted)]" />
                  </li>
                ))}
              </ul>
            ) : filtered.length === 0 ? (
              <p className="py-16 text-center text-[12.5px] text-[var(--muted-foreground)]">
                {L.emptySearch}
              </p>
            ) : (
              <ul
                data-oe-curriculum-list
                className="divide-y divide-[var(--border)]"
              >
                {filtered.map((course) => {
                  const stars = starsByCourse.get(course.id) ?? 0;
                  const title = pickText(course.title, pageLocale);
                  const summary = pickText(course.summary, pageLocale);
                  return (
                    <li key={course.id}>
                      <div
                        data-oe-curriculum-item={course.id}
                        onClick={() => openCourse(course.id)}
                        className="group flex cursor-pointer items-start gap-4 py-4 transition-colors hover:bg-[var(--muted)]/45"
                      >
                        {/* 左：等宽编号 */}
                        <span className="mt-0.5 w-9 shrink-0 pt-0.5 font-mono text-[13px] font-semibold text-[var(--muted-foreground)] tabular-nums transition-colors group-hover:text-[var(--primary)]">
                          {course.no}
                        </span>

                        {/* 中：完整课程名 + 导语 */}
                        <div className="min-w-0 flex-1">
                          <p className="text-[14.5px] leading-snug font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                            {title}
                          </p>
                          <p className="mt-1 line-clamp-1 text-[12px] leading-relaxed text-[var(--muted-foreground)]">
                            {summary}
                          </p>
                        </div>

                        {/* 右：年龄胶囊 + 星标 + 备注 + 箭头 */}
                        <div className="flex shrink-0 items-center gap-2.5 pt-0.5">
                          <span className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                            {ageChip}
                          </span>
                          <span
                            className="flex items-center gap-0.5"
                            title={`${stars} / 3`}
                          >
                            {[0, 1, 2].map((i) => (
                              <Star
                                key={i}
                                size={13}
                                strokeWidth={2}
                                className={
                                  i < stars
                                    ? "fill-[#1D4ED8] text-[#1D4ED8] dark:fill-[#60A5FA] dark:text-[#60A5FA]"
                                    : "text-[var(--muted-foreground)]/28"
                                }
                              />
                            ))}
                          </span>
                          <CourseNoteButton
                            courseId={course.id}
                            courseNo={course.no}
                            courseTitle={title}
                            notes={notes}
                          />
                          <ArrowRight
                            size={15}
                            strokeWidth={2.1}
                            className="text-[var(--muted-foreground)]/45 transition-all group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
                          />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </>
      )}

      {/* 底部留白 */}
      <div className="h-8" aria-hidden />
    </div>
  );
}
