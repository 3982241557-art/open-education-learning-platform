"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  Pencil,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useProfile } from "@/context/ProfileContext";
import { useSubject } from "@/context/SubjectContext";
import { UserAvatar } from "@/components/profile/UserAvatar";
import {
  AGE_BANDS,
  SUBJECTS,
  findAgeBand,
  findSubject,
  pickAgeBandAge,
  pickAgeBandName,
  pickSubjectName,
  type AgeBandId,
  type SubjectId,
} from "@/lib/curriculum";
import { courseBand, courseSubject } from "@/lib/course-band";
import {
  loadCourses,
  pickText,
  type Course,
  type CourseLocale,
} from "@/lib/course-manifest";
import { readCourseRecord } from "@/lib/course-progress";
import {
  clearCourseNote,
  readNoteEntries,
  subscribeNotes,
  writeCourseNote,
  type NoteEntry,
} from "@/lib/course-notes";
import {
  readLastWatched,
  subscribeLastWatched,
  type LastWatchedCourse,
} from "@/lib/last-watched";
import { readActivity, subscribeActivity } from "@/lib/learner-activity";
import { PRESET_AVATARS } from "@/lib/avatars";
import { cn } from "@/lib/cn";

/**
 * 学习者中心
 * ==========
 *
 * 侧栏底部「学习者」入口打开的完整个人主页（``/me``）。
 *
 * 三个板块：
 *
 * * **A 头像与基础信息**——头像（预设 / 上传）+ 昵称 + 核心数据；
 * * **B 学习进度追踪**——总进度、分学科分学段的进度、最近学习；
 * * **C 全部学习笔记**——聚合每课的「我的备注」，可搜索 / 编辑 / 删除。
 *
 * ⛔ 与单课页共用同一份 ``localStorage``，通过事件实时双向同步。
 */
export default function LearnerCentre() {
  const { locale } = useLocale();
  const { profile, save } = useProfile();
  const { subject: activeSubject } = useSubject();

  const pageLocale: CourseLocale =
    locale === "en" ? "en" : locale === "zh-TW" ? "zh-TW" : "zh-CN";
  const isEn = pageLocale === "en";
  const isTw = pageLocale === "zh-TW";

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);
  const [notes, setNotes] = useState<NoteEntry[]>([]);
  const [lastWatched, setLastWatched] = useState<LastWatchedCourse | null>(
    null,
  );
  const [activity, setActivity] = useState<Record<string, number>>({});

  /* ── 载入课程清单 ─────────────────────────────────────────── */
  useEffect(() => {
    let alive = true;
    void loadCourses().then((list) => {
      if (!alive) return;
      setCourses(list);
      setLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  /* ── 进度 / 笔记 / 最近学习 / 活跃：订阅变化 ──────────────── */
  useEffect(() => {
    const refresh = () => {
      setTick((n) => n + 1);
      setNotes(readNoteEntries());
      setLastWatched(readLastWatched());
      setActivity(readActivity());
    };
    refresh();
    const offNotes = subscribeNotes(refresh);
    const offLast = subscribeLastWatched(refresh);
    const offAct = subscribeActivity(refresh);
    window.addEventListener("classique:course-progress-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      offNotes();
      offLast();
      offAct();
      window.removeEventListener("classique:course-progress-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const coursesById = useMemo(() => {
    const map = new Map<string, Course>();
    for (const course of courses) map.set(course.id, course);
    return map;
  }, [courses]);

  /* ── 进度汇总（按学科 + 学段）──────────────────────────────── */
  const progress = useMemo(() => {
    const record = (course: Course) => readCourseRecord(course.id);
    const bySubject = new Map<
      SubjectId,
      {
        total: number;
        done: number;
        stars: number;
        bands: Map<AgeBandId, { total: number; done: number; stars: number }>;
      }
    >();
    for (const course of courses) {
      const s = courseSubject(course);
      const b = courseBand(course) as AgeBandId;
      const item = bySubject.get(s) ?? {
        total: 0,
        done: 0,
        stars: 0,
        bands: new Map(),
      };
      const band = item.bands.get(b) ?? { total: 0, done: 0, stars: 0 };
      const r = record(course);
      const stars = r.videoCompleted ? Math.max(0, Math.min(3, r.bestStars)) : 0;
      const done = r.videoCompleted && stars >= 3 ? 1 : 0;
      item.total += 1;
      item.done += done;
      item.stars += stars;
      band.total += 1;
      band.done += done;
      band.stars += stars;
      item.bands.set(b, band);
      bySubject.set(s, item);
    }
    let total = 0;
    let done = 0;
    let stars = 0;
    for (const item of bySubject.values()) {
      total += item.total;
      done += item.done;
      stars += item.stars;
    }
    return { bySubject, total, done, stars };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courses, tick]);

  /* ── 最近学习 / 近期课程 ──────────────────────────────────── */
  const recent = useMemo(() => {
    const rows = courses
      .map((course) => {
        const r = readCourseRecord(course.id);
        const stars = r.videoCompleted
          ? Math.max(0, Math.min(3, r.bestStars))
          : 0;
        const at = Math.max(activity[course.id] ?? 0, r.completedAt ?? 0);
        return { course, stars, touched: r.videoCompleted || stars > 0, at };
      })
      .filter((row) => row.touched)
      .sort((a, b) => b.at - a.at)
      .slice(0, 6);
    return rows;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courses, activity, tick]);

  /* ── 笔记搜索 ─────────────────────────────────────────────── */
  const [noteQuery, setNoteQuery] = useState("");
  const filteredNotes = useMemo(() => {
    const q = noteQuery.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((note) => {
      const course = coursesById.get(note.courseId);
      const title = course ? pickText(course.title, pageLocale) : "";
      return (
        note.text.toLowerCase().includes(q) ||
        title.toLowerCase().includes(q) ||
        (course?.no ?? "").toLowerCase().includes(q)
      );
    });
  }, [notes, noteQuery, coursesById, pageLocale]);

  /* ── 昵称编辑 ─────────────────────────────────────────────── */
  const [nickname, setNickname] = useState("");
  const [editingName, setEditingName] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setNickname(profile.nickname);
  }, [profile.nickname]);
  useEffect(() => {
    if (editingName) nameRef.current?.focus();
  }, [editingName]);
  const commitName = () => {
    void save({ nickname: nickname.trim() });
    setEditingName(false);
  };

  /* ── 头像上传：压缩为 Base64 ──────────────────────────────── */
  const fileRef = useRef<HTMLInputElement>(null);
  const onPickFile = useCallback(
    async (file: File | null) => {
      if (!file) return;
      const dataUrl = await compressImage(file, 160);
      if (dataUrl) await save({ avatar_url: dataUrl });
    },
    [save],
  );

  /* ── 笔记编辑 / 删除 ─────────────────────────────────────── */
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  const startEditNote = (note: NoteEntry) => {
    setEditingNote(note.courseId);
    setNoteDraft(note.text);
  };
  const saveNote = (courseId: string) => {
    writeCourseNote(courseId, noteDraft);
    setEditingNote(null);
  };
  const deleteNote = (courseId: string) => {
    clearCourseNote(courseId);
    if (editingNote === courseId) setEditingNote(null);
  };

  /* ── 三语文案 ─────────────────────────────────────────────── */
  const L = useMemo(
    () => ({
      title: isEn ? "Learner Centre" : isTw ? "學習者中心" : "学习者中心",
      subtitle: isEn
        ? "Your avatar, learning progress and every note in one place."
        : isTw
          ? "頭像、學習進度與全部筆記，集中在一處。"
          : "头像、学习进度与全部笔记，集中在一处。",
      back: isEn ? "← Home" : isTw ? "← 首頁" : "← 首页",
      defaultName: isEn ? "Learner" : isTw ? "學習者" : "学习者",
      coursesDone: isEn ? "courses mastered" : isTw ? "課滿星" : "课满星",
      starsEarned: isEn ? "stars earned" : isTw ? "累計星數" : "累计星数",
      notesTotal: isEn ? "notes saved" : isTw ? "筆記總數" : "笔记总数",
      changeAvatar: isEn
        ? "Change avatar"
        : isTw
          ? "更換頭像"
          : "更换头像",
      uploadPhoto: isEn
        ? "Upload photo"
        : isTw
          ? "上傳本地圖片"
          : "上传本地图片",
      usePreset: isEn ? "Or pick a preset" : isTw ? "或選擇預設" : "或选择预设",

      progressTitle: isEn
        ? "Learning progress"
        : isTw
          ? "學習進度"
          : "学习进度",
      overall: isEn ? "Overall" : isTw ? "總進度" : "总进度",
      recentTitle: isEn ? "Recently learned" : isTw ? "最近學習" : "最近学习",
      continueLearning: isEn
        ? "Continue"
        : isTw
          ? "繼續學習"
          : "继续学习",
      noRecent: isEn
        ? "Nothing learned yet. Open a course to begin."
        : isTw
          ? "還沒有學習記錄，打開一課開始吧。"
          : "还没有学习记录，打开一课开始吧。",
      fullStars: isEn ? "Full stars" : isTw ? "滿星" : "满星",

      notesTitle: isEn ? "All my notes" : isTw ? "全部筆記" : "全部笔记",
      notesSearch: isEn
        ? "Search notes…"
        : isTw
          ? "搜尋筆記……"
          : "搜索笔记……",
      notesEmpty: isEn
        ? "No notes yet. Anything you write under “My Notes” in a course syncs here automatically."
        : isTw
          ? "暫無學習筆記，在課程學習頁「我的備註」中記錄的內容會自動同步到這裡。"
          : "暂无学习笔记，在课程学习页「我的备注」中记录的内容会自动同步到这里。",
      notesNoMatch: isEn
        ? "No note matches your search."
        : isTw
          ? "沒有符合搜尋的筆記。"
          : "没有符合搜索的笔记。",
      edit: isEn ? "Edit" : isTw ? "編輯" : "编辑",
      save: isEn ? "Save" : isTw ? "儲存" : "保存",
      cancel: isEn ? "Cancel" : isTw ? "取消" : "取消",
      delete: isEn ? "Delete" : isTw ? "刪除" : "删除",
      openCourse: isEn
        ? "Open course"
        : isTw
          ? "進入課程"
          : "进入课程",
      updated: isEn ? "Updated" : isTw ? "更新於" : "更新于",
      never: isEn ? "Earlier" : isTw ? "較早" : "较早",
    }),
    [isEn, isTw],
  );

  const displayName = profile.nickname.trim() || L.defaultName;
  const noteCount = notes.length;
  const progressPct =
    progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  const fmtTime = (ms: number) => {
    if (!ms) return L.never;
    const d = new Date(ms);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const subjectName = (id: SubjectId) =>
    pickSubjectName(findSubject(id), pageLocale);

  return (
    <div
      data-oe-learner-centre
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[var(--background)]"
    >
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-6 pb-16">
        {/* 抬头 */}
        <div className="mb-5 flex items-center gap-3">
          <Link
            href="/"
            className="text-[11.5px] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            {L.back}
          </Link>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <p className="text-[12.5px] font-medium tracking-[0.02em] text-[var(--primary)]">
              {isEn ? "Learner" : isTw ? "學習者" : "学习者"}
            </p>
            <h1 className="mt-1.5 font-[family-name:var(--font-serif-sc)] text-[28px] leading-tight font-semibold tracking-tight text-[var(--foreground)] sm:text-[36px]">
              {L.title}
            </h1>
            <p className="mt-1.5 text-[12.5px] text-[var(--muted-foreground)]">
              {L.subtitle}
            </p>
          </div>
        </div>

        {/* ══ 板块 A · 头像与基础信息 ══ */}
        <section
          data-oe-learner-section="identity"
          className="mt-7 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
        >
          <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
            {/* 头像 + 更换 */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <UserAvatar size={72} />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  title={L.changeAvatar}
                  className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-sm transition-colors hover:bg-[var(--muted)]"
                >
                  <Camera size={13} strokeWidth={2.1} />
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    void onPickFile(event.target.files?.[0] ?? null);
                    event.target.value = "";
                  }}
                />
              </div>
              <div className="min-w-0">
                {/* 昵称 */}
                {editingName ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      ref={nameRef}
                      value={nickname}
                      maxLength={24}
                      onChange={(event) => setNickname(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") commitName();
                        if (event.key === "Escape") setEditingName(false);
                      }}
                      className="h-8 w-40 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 text-[14px] font-semibold text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      type="button"
                      onClick={commitName}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)]"
                    >
                      <Check size={14} strokeWidth={2.4} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingName(true)}
                    className="group flex items-center gap-1.5"
                  >
                    <span className="text-[18px] font-semibold text-[var(--foreground)]">
                      {displayName}
                    </span>
                    <Pencil
                      size={12}
                      strokeWidth={2.1}
                      className="text-[var(--muted-foreground)]/60 transition-colors group-hover:text-[var(--primary)]"
                    />
                  </button>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {PRESET_AVATARS.map((preset) => {
                    const active =
                      !profile.avatar_url && profile.avatar_id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        title={preset.name}
                        aria-pressed={active}
                        onClick={() =>
                          void save({ avatar_id: preset.id, avatar_url: "" })
                        }
                        className={cn(
                          "h-6 w-6 overflow-hidden rounded-full ring-offset-2 ring-offset-[var(--card)] transition-all",
                          active
                            ? "ring-2 ring-[var(--primary)]"
                            : "opacity-70 hover:opacity-100",
                        )}
                        style={{
                          background: `linear-gradient(135deg, ${preset.colors[0]}, ${preset.colors[1]})`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 同行核心数据 */}
            <div className="ml-auto grid grid-cols-3 gap-x-7 gap-y-2">
              <Stat
                value={loaded ? `${progress.done} / ${progress.total}` : "—"}
                label={L.coursesDone}
              />
              <Stat value={String(progress.stars)} label={L.starsEarned} />
              <Stat value={String(noteCount)} label={L.notesTotal} />
            </div>
          </div>
        </section>

        {/* ══ 板块 B · 学习进度追踪 ══ */}
        <section
          data-oe-learner-section="progress"
          className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
        >
          <h2 className="text-[13px] font-semibold tracking-[0.02em] text-[var(--foreground)]">
            {L.progressTitle}
          </h2>

          {/* 总进度条 */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="text-[var(--muted-foreground)]">{L.overall}</span>
              <span className="font-mono text-[var(--foreground)]">
                {progress.done} / {progress.total} · {progressPct}%
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--muted)]">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* 分学科 × 分学段 */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SUBJECTS.map((s) => {
              const item = progress.bySubject.get(s.id);
              const total = item?.total ?? 0;
              const done = item?.done ?? 0;
              const stars = item?.stars ?? 0;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <div
                  key={s.id}
                  data-oe-learner-subject={s.id}
                  className={cn(
                    "rounded-xl border p-4",
                    s.id === activeSubject
                      ? "border-[var(--primary)]/40 bg-[var(--primary)]/[0.04]"
                      : "border-[var(--border)] bg-[var(--background)]",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[12.5px] font-semibold text-[var(--foreground)]">
                      {subjectName(s.id)}
                    </p>
                    <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                      {done} / {total}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--primary)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-[10.5px] text-[var(--muted-foreground)]">
                    <Star
                      size={10}
                      className="fill-[#1D4ED8] text-[#1D4ED8] dark:fill-[#60A5FA] dark:text-[#60A5FA]"
                    />
                    {stars} {isEn ? "stars" : isTw ? "星" : "星"}
                  </div>
                  <ul className="mt-2 space-y-1">
                    {AGE_BANDS.map((b) => {
                      const band = item?.bands.get(b.id);
                      if (!band || band.total === 0) return null;
                      return (
                        <li
                          key={b.id}
                          className="flex items-center justify-between text-[10.5px] text-[var(--muted-foreground)]"
                        >
                          <span>
                            {pickAgeBandAge(b, pageLocale)} ·{" "}
                            {pickAgeBandName(b, pageLocale)}
                          </span>
                          <span className="font-mono">
                            {band.done} / {band.total}
                          </span>
                        </li>
                      );
                    })}
                    {(item?.total ?? 0) === 0 ? (
                      <li className="text-[10.5px] text-[var(--muted-foreground)]/70">
                        {isEn
                          ? "In preparation"
                          : isTw
                            ? "籌備中"
                            : "筹备中"}
                      </li>
                    ) : null}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* 最近学习 */}
          <div className="mt-6">
            <h3 className="text-[11px] font-medium tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
              {L.recentTitle}
            </h3>

            {/* 一键继续：来自 lastWatchedCourse；旧课已下架时自动隐藏 */}
            {lastWatched && coursesById.has(lastWatched.courseId) ? (
              <LastWatchedCard
                last={lastWatched}
                locale={pageLocale}
                isEn={isEn}
                isTw={isTw}
                continueLabel={L.continueLearning}
              />
            ) : null}

            {recent.length === 0 ? (
              <p className="mt-3 text-[11.5px] text-[var(--muted-foreground)]">
                {L.noRecent}
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--border)]">
                {recent.map((row) => (
                  <li key={row.course.id}>
                    <Link
                      href={`/lab?course=${encodeURIComponent(row.course.id)}&subject=${courseSubject(row.course)}&band=${courseBand(row.course)}`}
                      className="group flex items-center gap-3 py-2.5"
                    >
                      <span className="w-10 shrink-0 font-mono text-[11px] text-[var(--muted-foreground)]">
                        {row.course.no}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[12.5px] text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                        {pickText(row.course.title, pageLocale)}
                      </span>
                      <span className="flex shrink-0 items-center gap-0.5">
                        {[0, 1, 2].map((i) => (
                          <Star
                            key={i}
                            size={11}
                            className={
                              i < row.stars
                                ? "fill-[#1D4ED8] text-[#1D4ED8] dark:fill-[#60A5FA] dark:text-[#60A5FA]"
                                : "text-[var(--muted-foreground)]/25"
                            }
                          />
                        ))}
                      </span>
                      <ArrowRight
                        size={13}
                        className="shrink-0 text-[var(--muted-foreground)]/40 transition-all group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* ══ 板块 C · 全部笔记 ══ */}
        <section
          data-oe-learner-section="notes"
          className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[13px] font-semibold tracking-[0.02em] text-[var(--foreground)]">
              {L.notesTitle}
              <span className="ml-2 font-mono text-[11px] font-normal text-[var(--muted-foreground)]">
                {noteCount}
              </span>
            </h2>
            <div className="relative min-w-[200px] flex-1 sm:max-w-[280px]">
              <Search
                size={13}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--muted-foreground)]/60"
              />
              <input
                type="search"
                value={noteQuery}
                onChange={(event) => setNoteQuery(event.target.value)}
                placeholder={L.notesSearch}
                className="h-8 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] pr-3 pl-8 text-[11.5px] text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]/55 focus:border-[var(--primary)]"
              />
            </div>
          </div>

          {noteCount === 0 ? (
            <p className="mt-5 text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
              {L.notesEmpty}
            </p>
          ) : filteredNotes.length === 0 ? (
            <p className="mt-5 text-[11.5px] text-[var(--muted-foreground)]">
              {L.notesNoMatch}
            </p>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {filteredNotes.map((note) => {
                const course = coursesById.get(note.courseId);
                const title = course
                  ? pickText(course.title, pageLocale)
                  : note.courseId;
                const band = course ? courseBand(course) : "middle";
                const bandMeta = findAgeBand(band as AgeBandId);
                const editing = editingNote === note.courseId;
                return (
                  <li
                    key={note.courseId}
                    className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={
                          course
                            ? `/lab?course=${encodeURIComponent(course.id)}&subject=${courseSubject(course)}&band=${courseBand(course)}`
                            : "/lab"
                        }
                        className="min-w-0 flex-1 group"
                      >
                        <p className="flex items-center gap-1.5">
                          <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                            {course?.no ?? ""}
                          </span>
                          <span className="truncate text-[12px] font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                            {title}
                          </span>
                        </p>
                        <span className="mt-1 inline-block rounded-full border border-[var(--border)] px-1.5 py-px text-[9.5px] text-[var(--muted-foreground)]">
                          {pickAgeBandAge(bandMeta, pageLocale)} ·{" "}
                          {pickAgeBandName(bandMeta, pageLocale)}
                        </span>
                      </Link>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          title={L.edit}
                          onClick={() => startEditNote(note)}
                          className="rounded-md p-1 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          type="button"
                          title={L.delete}
                          onClick={() => deleteNote(note.courseId)}
                          className="rounded-md p-1 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[#b91c1c]"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    {editing ? (
                      <div className="mt-2">
                        <textarea
                          value={noteDraft}
                          onChange={(event) => setNoteDraft(event.target.value)}
                          rows={4}
                          autoFocus
                          className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-2 text-[11.5px] leading-relaxed text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                        />
                        <div className="mt-1.5 flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingNote(null)}
                            className="rounded-md border border-[var(--border)] px-2 py-1 text-[10.5px] text-[var(--foreground)]"
                          >
                            {L.cancel}
                          </button>
                          <button
                            type="button"
                            onClick={() => saveNote(note.courseId)}
                            className="rounded-md bg-[var(--primary)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--primary-foreground)]"
                          >
                            {L.save}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-2 line-clamp-4 text-[11.5px] leading-relaxed whitespace-pre-wrap text-[var(--foreground)]/85">
                        {note.text}
                      </p>
                    )}

                    <p className="mt-2 text-[9.5px] text-[var(--muted-foreground)]/70">
                      {note.updatedAt > 0
                        ? `${L.updated} ${fmtTime(note.updatedAt)}`
                        : L.never}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/** 一项核心数据。 */
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-right sm:text-left">
      <p className="font-mono text-[18px] leading-none font-semibold text-[var(--foreground)]">
        {value}
      </p>
      <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">{label}</p>
    </div>
  );
}

/** 「上一次学习」一键继续卡。 */
function LastWatchedCard({
  last,
  locale,
  isEn,
  isTw,
  continueLabel,
}: {
  last: LastWatchedCourse;
  locale: CourseLocale;
  isEn: boolean;
  isTw: boolean;
  continueLabel: string;
}) {
  const bandMeta = findAgeBand(last.band);
  const subjectMeta = findSubject(last.subject);
  return (
    <div
      data-oe-learner-last
      className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/[0.05] px-4 py-3"
    >
      <div className="min-w-0 flex-1">
        <p className="text-[9.5px] font-medium tracking-[0.12em] text-[var(--primary)] uppercase">
          {isEn ? "Last watched" : isTw ? "上一次學習" : "上一次学习"}
        </p>
        <p className="mt-1 truncate text-[12.5px] font-semibold text-[var(--foreground)]">
          <span className="mr-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
            {last.no}
          </span>
          {pickText(last.title, locale)}
        </p>
        <p className="mt-0.5 text-[10.5px] text-[var(--muted-foreground)]">
          {pickSubjectName(subjectMeta, locale as "zh-CN" | "zh-TW" | "en")} ·{" "}
          {pickAgeBandAge(bandMeta, locale as "zh-CN" | "zh-TW" | "en")}
        </p>
      </div>
      <Link
        href={`/lab?course=${encodeURIComponent(last.courseId)}&subject=${last.subject}&band=${last.band}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 py-2 text-[11.5px] font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
      >
        {continueLabel}
        <ArrowRight size={12} strokeWidth={2.2} />
      </Link>
    </div>
  );
}

/**
 * 把图片压缩成小尺寸 Base64。
 *
 * ⛔ 头像只需要 160px 见方——原图动辄几 MB，直接塞进
 *    ``localStorage``（约 5MB）会瞬间爆掉。
 */
async function compressImage(file: File, size: number): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
  bitmap.close?.();
  return canvas.toDataURL("image/jpeg", 0.82);
}
