"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Award, Check, Play, Search } from "lucide-react";
import VizThumbnail from "@/components/viz/VizThumbnail";
import { cn } from "@/lib/cn";
import { useVizLanguage } from "@/lib/viz-i18n";
import { loadVizCourses, type VizCourse } from "@/lib/viz-courses";
import { isVizCoursePassed, readVizRecord } from "@/lib/viz-progress";

/**
 * 全课程视觉画廊
 * ================
 *
 * 一张干净的响应式卡片网格。每张卡片：
 *
 * - **纯白实心精装卡**；
 * - 顶部是**深色底实时绘制的专属微型几何缩略图**（复用短片本体
 *   的渲染器，所以封面与内容天然一致）；
 * - 缩略图左上角是精致编号徽章 ``001``，右上角是 ``30s`` 标识；
 * - 下方是课程标题、``数学原理 × 心理学`` 双标签与当前状态
 *   （已观看 / 测验通过 / 已获凭证）。
 *
 * 点击任意卡片 **0 延迟**直达该课学习页——用的是 ``next/link``，
 * 没有中间路由跳转。
 *
 * 顶部栏包含状态筛选（全部 / 已通关 / 未完成）、搜索框与整体学习
 * 进度条。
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
  const { isEn, pick, tw } = useVizLanguage();

  const [courses, setCourses] = useState<VizCourse[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [query, setQuery] = useState("");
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

  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    window.addEventListener("oe:viz-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("oe:viz-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  const rows = useMemo(
    () =>
      courses.map((course) => {
        const record = readVizRecord(course.id);
        return {
          course,
          record,
          passed: isVizCoursePassed(course.id),
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [courses, tick],
  );

  const completed = rows.filter((r) => r.passed).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(({ course, passed }) => {
      if (filter === "passed" && !passed) return false;
      if (filter === "open" && passed) return false;
      if (!q) return true;
      const haystack = [
        course.title.zhCN,
        course.title.en,
        course.subtitle.zhCN,
        course.subtitle.en,
        course.tags.map((t) => `${t.zhCN} ${t.en}`).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query, rows]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F8FAFC]">
      {/* ── 顶部栏 ── */}
      <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-5 py-3">
        <div className="min-w-0">
          {title ? (
            <h1 className="truncate font-serif text-[16px] leading-tight font-semibold text-[#0F172A]">
              {title}
            </h1>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          {/* 状态筛选 */}
          <div className="flex items-stretch rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
            {(
              [
                { id: "all" as const, label: isEn ? "All" : tw("全部") },
                { id: "passed" as const, label: isEn ? "Passed" : tw("已通关") },
                { id: "open" as const, label: isEn ? "Not started" : tw("未完成") },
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
                    ? "bg-[#0B162C] text-white"
                    : "text-[#334155] hover:bg-white",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 搜索框 */}
          <div className="relative min-w-0 max-w-[240px] flex-1">
            <Search
              size={13}
              strokeWidth={2.2}
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[#94A3B8]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={isEn ? "Search courses" : tw("搜索课程 / 主题")}
              className="h-8 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pr-2.5 pl-7.5 text-[11.5px] text-[#0F172A] outline-none transition-colors focus:border-[#0B162C]"
            />
          </div>

          {/* 整体学习进度条 */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#F1F5F9]">
              <div
                className="h-full rounded-full bg-[#52A9C7] transition-[width] duration-500"
                style={{
                  width: `${
                    courses.length > 0 ? (completed / courses.length) * 100 : 0
                  }%`,
                }}
              />
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[#334155]">
              {isEn
                ? `${completed} / ${courses.length} done`
                : tw(`已完成 ${completed} / ${courses.length} 课`)}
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
                className="block h-6 w-6 animate-spin rounded-full border-2 border-[#E2E8F0] border-t-[#0B162C]"
              />
            </div>
          ) : visible.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-[13px] font-medium text-[#0F172A]">
                {isEn ? "No matching course" : tw("没有符合条件的短片")}
              </p>
              <p className="mt-1 text-[12px] text-[#64748B]">
                {isEn ? "Try another filter." : tw("换个筛选条件试试。")}
              </p>
            </div>
          ) : (
            <div
              data-oe-viz-gallery
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map(({ course, record, passed }) => (
                <Link
                  key={course.id}
                  href={`/lab?course=${encodeURIComponent(course.id)}`}
                  data-oe-viz-card
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#0B162C]"
                >
                  {/* 深色几何缩略图 */}
                  <div className="relative aspect-video overflow-hidden border-b border-[#0B101A] bg-[#0B101A]">
                    <VizThumbnail renderer={course.renderer} />
                    <span className="absolute top-2.5 left-2.5 flex h-6 w-8 items-center justify-center rounded bg-[#0B101A] font-mono text-[10.5px] font-semibold text-white">
                      {course.no}
                    </span>
                    <span className="absolute top-2.5 right-2.5 rounded bg-[#0B101A] px-2 py-1 font-mono text-[10px] text-white/80">
                      30s
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B101A] text-white">
                        <Play size={16} strokeWidth={2.4} className="ml-0.5" />
                      </span>
                    </span>
                  </div>

                  {/* 卡片正文 */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-[15px] leading-snug font-semibold text-[#0F172A]">
                      {pick(course.title)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-[#64748B]">
                      {pick(course.subtitle)}
                    </p>

                    {/* 数学原理 × 心理学 双标签 */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {course.tags.map((tag) => (
                        <span
                          key={tag.en}
                          className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[10px] text-[#64748B]"
                        >
                          {pick(tag)}
                        </span>
                      ))}
                    </div>

                    {/* 当前状态 */}
                    <div className="mt-3 flex items-center gap-2 border-t border-[#E2E8F0] pt-3">
                      <StatusChip
                        active={record.videoCompleted}
                        label={isEn ? "Watched" : tw("已观看")}
                      />
                      {record.quizPassed ? (
                        <StatusChip
                          active
                          icon={<Award size={9} strokeWidth={2.8} />}
                          label={isEn ? "Credential" : tw("已获凭证")}
                        />
                      ) : null}
                      <span className="ml-auto font-mono text-[10.5px] text-[#94A3B8]">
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
          ? "border-[#52A9C7] bg-[#52A9C7]/8 text-[#1F6E86]"
          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]",
      )}
    >
      {icon ?? <Check size={9} strokeWidth={3} />}
      {label}
    </span>
  );
}