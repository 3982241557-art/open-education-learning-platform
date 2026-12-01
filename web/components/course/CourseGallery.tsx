"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Award, Check, Play, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import {
  assetUrl,
  loadCourses,
  type Course,
} from "@/lib/course-manifest";
import { isCoursePassed, readCourseRecord } from "@/lib/course-progress";

/**
 * 全课程画廊
 * ==========
 *
 * 一张干净的响应式卡片网格——把桌面同步来的**全部真实课程视频**
 * 像仿真库画廊一样铺开展示。
 *
 * 每张卡片：
 *
 * - **实心纯白精装卡**；
 * - 顶部是**自动截取的高清视频封面**（来自 ``posters/<编号>.jpg``，
 *   是视频 25% 处的真实画面）；
 * - 左上角是精致编号徽章 ``001``，右下角是视频时长；
 * - 下方是课程标题、核心主题标签、一句话现实启发摘要；
 * - 底部是当前状态（已观看 / 测验通过 / 已获单课凭证）。
 *
 * 点击任意卡片 **0 延迟**直达该课学习页——用的是 ``next/link``。
 *
 * 顶部工具栏
 * ----------
 *
 * 状态筛选（全部 / 已通关 / 未完成）、关键词搜索、实时总进度
 * （``已完成 X / N 课``）与直达证书页按钮。右侧各控件之间**留足
 * 间距**，绝不重叠遮挡。
 */

/** 状态筛选。 */
export type GalleryFilter = "all" | "passed" | "open";

export interface CourseGalleryProps {
  /** 顶部标题（可留空）。 */
  title?: string;
  /** 顶部栏右侧的附加内容。 */
  extra?: React.ReactNode;
}

export default function CourseGallery({ title, extra }: CourseGalleryProps) {
  const { isEn, pick, locale } = useCourseLanguage();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [query, setQuery] = useState("");
  const [tick, setTick] = useState(0);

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

  const rows = useMemo(
    () =>
      courses.map((course) => {
        const record = readCourseRecord(course.id);
        return {
          course,
          record,
          passed: isCoursePassed(course.id),
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [courses, tick],
  );

  const completed = rows.filter((row) => row.passed).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(({ course, passed }) => {
      if (filter === "passed" && !passed) return false;
      if (filter === "open" && passed) return false;
      if (!q) return true;
      const haystack = [
        course.no,
        course.title["zh-CN"],
        course.title["zh-TW"],
        course.title.en,
        course.summary["zh-CN"],
        course.summary["zh-TW"],
        course.summary.en,
        course.tags.map((tag) => `${tag["zh-CN"]} ${tag.en}`).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query, rows]);

  const labels = useMemo(
    () => ({
      all: isEn ? "All" : locale === "zh-TW" ? "全部" : "全部",
      passed: isEn ? "Passed" : locale === "zh-TW" ? "已通關" : "已通关",
      open: isEn ? "Not finished" : locale === "zh-TW" ? "未完成" : "未完成",
      search: isEn
        ? "Search courses"
        : locale === "zh-TW"
          ? "搜尋課程 / 主題"
          : "搜索课程 / 主题",
      empty: isEn
        ? "No matching course"
        : locale === "zh-TW"
          ? "沒有符合條件的課程"
          : "没有符合条件的课程",
      hint: isEn
        ? "Try another filter."
        : locale === "zh-TW"
          ? "換個篩選條件試試。"
          : "换个筛选条件试试。",
      watched: isEn ? "Watched" : locale === "zh-TW" ? "已觀看" : "已观看",
      quiz: isEn ? "Quiz passed" : locale === "zh-TW" ? "測驗通過" : "测验通过",
      credential: isEn
        ? "Credential"
        : locale === "zh-TW"
          ? "已獲憑證"
          : "已获凭证",
      progress: isEn
        ? `${completed} / ${courses.length} done`
        : locale === "zh-TW"
          ? `已完成 ${completed} / ${courses.length} 課`
          : `已完成 ${completed} / ${courses.length} 课`,
    }),
    [completed, courses.length, isEn, locale],
  );

  return (
    <div className="flex h-full min-h-0 flex-col bg-[var(--background)]">
      {/* ── 顶部工具栏 ── */}
      <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-[var(--border)] bg-[var(--card)] px-5 py-3">
        <div className="min-w-0 shrink-0">
          {title ? (
            <h1 className="truncate font-serif text-[16px] leading-tight font-semibold text-[var(--foreground)]">
              {title}
            </h1>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-5">
          {/* 状态筛选 */}
          <div className="flex shrink-0 items-stretch rounded-lg border border-[var(--border)] bg-[var(--background)] p-0.5">
            {(
              [
                { id: "all" as const, label: labels.all },
                { id: "passed" as const, label: labels.passed },
                { id: "open" as const, label: labels.open },
              ]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[11.5px] font-medium transition-colors",
                  filter === item.id
                    ? "bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--card)]",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 搜索框 */}
          <div className="relative min-w-[160px] max-w-[260px] flex-1">
            <Search
              size={13}
              strokeWidth={2.2}
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--muted-foreground)]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.search}
              className="h-8 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] pr-2.5 pl-7.5 text-[11.5px] text-[var(--foreground)] outline-none transition-colors focus:border-[var(--ink-inverse)]"
            />
          </div>

          {/* 实时总进度 */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--muted)]">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-500"
                style={{
                  width: `${
                    courses.length > 0 ? (completed / courses.length) * 100 : 0
                  }%`,
                }}
              />
            </div>
            <span className="font-mono text-[11px] whitespace-nowrap text-[var(--muted-foreground)]">
              {labels.progress}
            </span>
          </div>

          {extra}
        </div>
      </header>

      {/* ── 画廊 ── */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1240px] px-6 py-6">
          {!loaded ? (
            <div className="flex items-center justify-center py-24">
              <span
                aria-busy="true"
                className="block h-6 w-6 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--ink-inverse)]"
              />
            </div>
          ) : visible.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-[13px] font-medium text-[var(--foreground)]">
                {labels.empty}
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">{labels.hint}</p>
            </div>
          ) : (
            <div
              data-oe-course-gallery
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map(({ course, record, passed }) => (
                <Link
                  key={course.id}
                  href={`/lab?course=${encodeURIComponent(course.id)}`}
                  data-oe-course-card
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition-colors hover:border-[var(--ink-inverse)]"
                >
                  {/* 高清封面 */}
                  <div className="relative aspect-video overflow-hidden border-b border-[var(--border)] bg-[#0B162C]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetUrl(course.posterPath)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    {/* 编号徽章 */}
                    <span className="absolute top-2.5 left-2.5 flex h-6 w-9 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[10.5px] font-semibold text-[var(--ink-inverse-foreground)]">
                      {course.no}
                    </span>
                    {/* 时长 */}
                    <span className="absolute right-2.5 bottom-2.5 rounded bg-[var(--ink-inverse)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-inverse-foreground)]">
                      {formatDuration(course.duration)}
                    </span>
                    {/* 悬停播放 */}
                    <span className="absolute inset-0 flex items-center justify-center bg-[var(--ink-inverse)] opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ink-inverse)] text-[var(--ink-inverse-foreground)]">
                        <Play size={16} strokeWidth={2.4} className="ml-0.5" />
                      </span>
                    </span>
                  </div>

                  {/* 卡片正文 */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-[15px] leading-snug font-semibold text-[var(--foreground)]">
                      {pick(course.title)}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
                      {pick(course.summary)}
                    </p>

                    {/* 主题标签 */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {course.tags.map((tag) => (
                        <span
                          key={tag.en}
                          className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]"
                        >
                          {pick(tag)}
                        </span>
                      ))}
                    </div>

                    {/* 状态 */}
                    <div className="mt-3 flex items-center gap-2 border-t border-[var(--border)] pt-3">
                      <StatusChip
                        active={record.videoCompleted}
                        label={labels.watched}
                      />
                      {record.quizPassed ? (
                        <StatusChip
                          active={record.quizPassed}
                          label={labels.quiz}
                        />
                      ) : null}
                      {passed ? (
                        <StatusChip
                          active
                          icon={<Award size={9} strokeWidth={2.8} />}
                          label={labels.credential}
                        />
                      ) : null}
                      <span className="ml-auto font-mono text-[10.5px] text-[var(--muted-foreground)]">
                        {record.quizScore}/3
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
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

/** 状态小徽标。 */
function StatusChip({
  label,
  active = false,
  icon,
}: {
  label: string;
  active?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px]",
        active
          ? "border-[var(--primary)]/35 bg-[var(--primary)]/8 text-[var(--primary)]"
          : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]",
      )}
    >
      {icon ?? <Check size={9} strokeWidth={3} />}
      {label}
    </span>
  );
}
