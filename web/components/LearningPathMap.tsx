"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import { useTraditional } from "@/lib/use-bilingual";
import {
  loadCourses,
  type Course,
} from "@/lib/course-manifest";
import {
  FUTURE_BRANCHES,
  LEARNING_NODES,
  LEARNING_STAGES,
  type LearningNode,
} from "@/lib/learning-path";
import { isCoursePassed, readCourseRecord } from "@/lib/course-progress";

/**
 * 学习链路 · 横向思维导图
 * ========================
 *
 * 一张**从左向右生长**的课程知识图谱。
 *
 * 与旧版网格画廊的区别
 * --------------------
 *
 * 旧版把所有课程平铺成等宽等高的卡片阵列——看不出任何先修关系，
 * 二十张卡排成几行，视觉上只剩「一堆卡」。
 *
 * 现在按**国内现行中小学数学教材（人教版 / 新课标）的真实年级顺序**
 * 分成五个学段，每一段是一条纵向主干；主干之间再用**平滑贝塞尔
 * 曲线**把前置知识连到后续分叉上。整张图从左往右读，一眼能看出
 * 「数轴 → 正负数 → 绝对值 → 根号」这条链条。
 *
 * 拓扑配置在 ``web/lib/learning-path.ts``——新增课时只需加一条
 * 记录（阶段 + 父节点 + 行号），图谱自动延展。
 *
 * 交互
 * ----
 *
 * - **向右滚动**——触控板横向滑动、鼠标滚轮自动转横向、按住空白
 *   处拖拽漫游，三种方式都支持；
 * - **学段定位胶囊**——点一下平滑滚动到对应年级；
 * - **节点悬停**——弹出轻量预览卡，自动避开屏幕边缘；
 * - **节点点击**——0 延迟进入该课学习页。
 *
 * ⛔ **只有这张图可以横向滑动**。全站其余页面维持一屏视口。
 */

/** 一个节点在画布上的几何。 */
interface Placed {
  /** 课程。 */
  course: Course;
  /** 拓扑配置。 */
  node: LearningNode;
  /** 中心 x（像素）。 */
  x: number;
  /** 中心 y（像素）。 */
  y: number;
  /** 节点宽。 */
  w: number;
  /** 节点高。 */
  h: number;
  /** 是否已通关。 */
  passed: boolean;
  /** 视频是否已看。 */
  watched: boolean;
}

/** 节点宽度。 */
const NODE_W = 186;

/** 节点高度。 */
const NODE_H = 62;

/** 阶段列之间的水平间距。 */
const COL_GAP = 118;

/** 阶段标题带高度。 */
const STAGE_BAND = 74;

/** 画布上方的留白。 */
const TOP_PAD = 26;

/** 画布下方的留白。 */
const BOTTOM_PAD = 40;

/** 一条贝塞尔连线。 */
interface Edge {
  /** 起点 x。 */
  x1: number;
  /** 起点 y。 */
  y1: number;
  /** 终点 x。 */
  x2: number;
  /** 终点 y。 */
  y2: number;
  /** 是否为虚线（未来延展分支）。 */
  dashed: boolean;
}

export default function LearningPathMap() {
  const { isEn, locale, pick, pickList } = useCourseLanguage();
  /**
   * 繁体转换。
   *
   * ⛔ 学段标题、节点标签这些**来自配置文件的简体原文**必须经过
   *    这里转成繁体，否则繁体模式下会出现「半繁半简」。
   */
  const tw = useTraditional();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);

  /** 横向滚动容器。 */
  const scrollRef = useRef<HTMLDivElement | null>(null);

  /** 悬停中的节点。 */
  const [hovered, setHovered] = useState<string | null>(null);

  /** 鼠标位置（用于浮卡定位）。 */
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  /** 拖拽漫游状态。 */
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScroll: 0, moved: false });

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

  /**
   * 课程 id → 课程。
   */
  const byId = useMemo(() => {
    const map = new Map<string, Course>();
    for (const course of courses) map.set(course.id, course);
    return map;
  }, [courses]);

  /**
   * 把节点摆到画布上。
   *
   * 每个阶段占一列；列内按 ``row`` 从上往下排。
   */
  const { placed, edges, canvasW, canvasH } = useMemo(() => {
    const stageIndex = new Map(
      LEARNING_STAGES.map((stage, i) => [stage.id, i] as const),
    );

    // 收集每个阶段的节点。
    const byStage = new Map<string, LearningNode[]>();
    for (const node of LEARNING_NODES) {
      const list = byStage.get(node.stageId) ?? [];
      list.push(node);
      byStage.set(node.stageId, list);
    }
    // 行号排序——保证纵向次序稳定。
    for (const list of byStage.values()) {
      list.sort((a, b) => a.row - b.row);
    }

    // 每一列的行数——用来垂直居中。
    const maxRows = Math.max(
      1,
      ...[...byStage.values()].map((list) => list.length),
    );

    const rowPitch = NODE_H + 34;
    const bodyH = maxRows * rowPitch;
    const height = TOP_PAD + bodyH + BOTTOM_PAD;

    const placedList: Placed[] = [];
    const placedMap = new Map<string, Placed>();

    LEARNING_STAGES.forEach((stage, col) => {
      const list = byStage.get(stage.id) ?? [];
      const colX = col * (NODE_W + COL_GAP) + NODE_W / 2;
      // 垂直居中这一列。
      const colH = list.length * rowPitch;
      const startY = TOP_PAD + (bodyH - colH) / 2 + rowPitch / 2;

      list.forEach((node, i) => {
        const course = byId.get(node.courseId);
        if (!course) return;
        const record = readCourseRecord(course.id);
        const item: Placed = {
          course,
          node,
          x: colX,
          y: startY + i * rowPitch,
          w: NODE_W,
          h: NODE_H,
          passed: isCoursePassed(course.id),
          watched: record.videoCompleted,
        };
        placedList.push(item);
        placedMap.set(node.courseId, item);
      });
    });

    // 连线——父节点右侧 → 子节点左侧。
    const edgeList: Edge[] = [];
    for (const node of LEARNING_NODES) {
      if (!node.parentId) continue;
      const from = placedMap.get(node.parentId);
      const to = placedMap.get(node.courseId);
      if (!from || !to) continue;
      edgeList.push({
        x1: from.x + from.w / 2,
        y1: from.y,
        x2: to.x - to.w / 2,
        y2: to.y,
        dashed: false,
      });
    }

    // 未来延展分支——从已上架课程右侧拉出极淡虚线。
    for (const branch of FUTURE_BRANCHES) {
      const from = placedMap.get(branch.fromCourseId);
      if (!from) continue;
      edgeList.push({
        x1: from.x + from.w / 2,
        y1: from.y,
        x2: from.x + from.w / 2 + 150,
        y2: height * branch.ratio,
        dashed: true,
      });
    }

    const width =
      LEARNING_STAGES.length * (NODE_W + COL_GAP) + NODE_W + 260;

    return {
      placed: placedList,
      edges: edgeList,
      canvasW: width,
      canvasH: height,
    };
  }, [byId, tick]);

  /**
   * 平滑滚动到某个学段。
   */
  const scrollToStage = useCallback((stageId: string) => {
    const el = scrollRef.current;
    if (!el) return;
    const index = LEARNING_STAGES.findIndex((s) => s.id === stageId);
    if (index < 0) return;
    const target = index * (NODE_W + COL_GAP) - 24;
    el.scrollTo({ left: target, behavior: "smooth" });
  }, []);

  /**
   * 鼠标滚轮 → 横向滚动。
   *
   * ⛔ 只有当纵向溢出几乎为零（也就是内容能一屏装下）时才拦截；
   *    否则保留原生纵向滚动，避免劫持用户的正常滚动。
   */
  const onWheel = useCallback((event: React.WheelEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    const canScrollX = el.scrollWidth > el.clientWidth + 4;
    if (!canScrollX) return;
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    el.scrollLeft += event.deltaY;
  }, []);

  /**
   * 按住空白处左右拖拽漫游。
   */
  const onPointerDown = useCallback((event: React.PointerEvent) => {
    const target = event.target as HTMLElement;
    // 节点和按钮自己处理点击，不要被拖拽劫持。
    if (target.closest("a, button")) return;
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event: React.PointerEvent) => {
    const drag = dragRef.current;
    const el = scrollRef.current;
    if (!drag.active || !el) return;
    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) > 4) drag.moved = true;
    el.scrollLeft = drag.startScroll - dx;
  }, []);

  const onPointerUp = useCallback((event: React.PointerEvent) => {
    const el = scrollRef.current;
    if (el && el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
    dragRef.current.active = false;
  }, []);

  /**
   * 进度统计。
   */
  const stats = useMemo(() => {
    const total = courses.length;
    const done = courses.filter((c) => isCoursePassed(c.id)).length;
    return { total, done };
  }, [courses, tick]);

  /**
   * 悬停浮卡——自动避开屏幕边缘。
   */
  const hoverCard = useMemo(() => {
    if (!hovered) return null;
    const item = placed.find((p) => p.course.id === hovered);
    if (!item) return null;

    const cardW = 268;
    const cardH = 128;
    const pad = 14;
    let left = pointer.x + 18;
    let top = pointer.y - cardH / 2;
    // 右侧放不下 → 翻到左边。
    if (left + cardW > window.innerWidth - pad) {
      left = pointer.x - cardW - 18;
    }
    // 上下夹紧。
    top = Math.max(pad, Math.min(top, window.innerHeight - cardH - pad));

    return { item, left, top, cardW };
  }, [hovered, placed, pointer]);

  if (!loaded) {
    return (
      <div className="flex h-full items-center justify-center text-[13px] text-[var(--muted-foreground)]">
        {isEn ? "Loading the learning path…" : tw("正在载入学习链路…")}
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* ══════════════ 顶部导航条 ══════════════ */}
      <div className="shrink-0 border-b border-[var(--border)] bg-[var(--background)] px-5 py-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* 学段快速定位胶囊 */}
          <nav className="flex flex-wrap items-center gap-1.5">
            {LEARNING_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => scrollToStage(stage.id)}
                className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {isEn ? stage.titleEn : tw(stage.titleZh)}
              </button>
            ))}
          </nav>

          <div className="flex-1" />

          {/* 进度计数 */}
          <span className="text-[11.5px] font-medium whitespace-nowrap text-[var(--muted-foreground)]">
            {isEn
              ? `${stats.done} / ${stats.total} courses passed`
              : tw(`已通关 ${stats.done} / ${stats.total} 课`)}
          </span>

          {/* 左右轻滑箭头 */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={isEn ? "Scroll left" : tw("向左滚动")}
              onClick={() =>
                scrollRef.current?.scrollBy({ left: -420, behavior: "smooth" })
              }
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <ChevronLeft size={14} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              aria-label={isEn ? "Scroll right" : tw("向右滚动")}
              onClick={() =>
                scrollRef.current?.scrollBy({ left: 420, behavior: "smooth" })
              }
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <ChevronRight size={14} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════ 思维导图主舞台 ══════════════ */}
      <div
        ref={scrollRef}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative min-h-0 flex-1 cursor-grab overflow-x-auto overflow-y-hidden active:cursor-grabbing"
        style={{ scrollBehavior: "smooth" }}
      >
        <div
          className="relative"
          style={{ width: canvasW, height: canvasH }}
        >
          {/* ── 连线层（SVG 贝塞尔曲线） ── */}
          <svg
            className="pointer-events-none absolute inset-0"
            width={canvasW}
            height={canvasH}
            aria-hidden="true"
          >
            <defs>
              <marker
                id="oe-lp-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path
                  d="M 0 1 L 9 5 L 0 9 z"
                  className="fill-[var(--border-strong)]"
                />
              </marker>
            </defs>
            {edges.map((edge, i) => {
              const dx = Math.max(36, (edge.x2 - edge.x1) * 0.45);
              return (
                <path
                  key={i}
                  d={`M ${edge.x1} ${edge.y1} C ${edge.x1 + dx} ${edge.y1}, ${
                    edge.x2 - dx
                  } ${edge.y2}, ${edge.x2} ${edge.y2}`}
                  fill="none"
                  strokeWidth={edge.dashed ? 1 : 1.4}
                  strokeDasharray={edge.dashed ? "4 5" : undefined}
                  className={
                    edge.dashed
                      ? "stroke-[var(--muted-foreground)] opacity-35"
                      : "stroke-[var(--border-strong)] opacity-80"
                  }
                  markerEnd={edge.dashed ? undefined : "url(#oe-lp-arrow)"}
                />
              );
            })}
          </svg>

          {/* ── 阶段标题带 ── */}
          {LEARNING_STAGES.map((stage, col) => (
            <div
              key={stage.id}
              className="absolute top-0"
              style={{
                left: col * (NODE_W + COL_GAP),
                width: NODE_W,
              }}
            >
              <div className="border-b border-[var(--border)] pb-2">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--primary)] uppercase">
                  {String(stage.order).padStart(2, "0")}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-serif-sc)] text-[14px] leading-tight font-semibold text-[var(--foreground)]">
                  {isEn ? stage.titleEn : tw(stage.titleZh)}
                </p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-[var(--muted-foreground)]">
                  {isEn ? stage.noteEn : tw(stage.noteZh)}
                </p>
              </div>
            </div>
          ))}

          {/* ── 课程节点 ── */}
          {placed.map((item) => {
            const title = pick(item.course.title);
            // 只要「简明课题标题」——冒号前的那一截。
            const short = title.split(/[：:]/)[0].trim();
            return (
              <Link
                key={item.course.id}
                href={`/lab?course=${encodeURIComponent(item.course.id)}`}
                onMouseEnter={(event) => {
                  setHovered(item.course.id);
                  const rect = event.currentTarget.getBoundingClientRect();
                  setPointer({ x: rect.right, y: rect.top + rect.height / 2 });
                }}
                onMouseMove={(event) => {
                  setPointer({ x: event.clientX, y: event.clientY });
                }}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  "absolute flex items-center gap-2.5 rounded-xl border bg-[var(--card)] px-3 transition-all",
                  "hover:border-[var(--primary)] hover:shadow-[0_10px_28px_-14px_rgba(11,22,44,0.42)]",
                  item.passed
                    ? "border-[var(--primary)]/45"
                    : "border-[var(--border)]",
                )}
                style={{
                  left: item.x - item.w / 2,
                  top: item.y - item.h / 2,
                  width: item.w,
                  height: item.h,
                }}
              >
                {/* 状态小圆点 */}
                <span className="shrink-0">
                  {item.passed ? (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
                      <Check size={10} strokeWidth={3.2} />
                    </span>
                  ) : item.watched ? (
                    <span className="block h-2.5 w-2.5 rounded-full bg-[#1D4ED8]" />
                  ) : (
                    <span className="block h-2.5 w-2.5 rounded-full bg-[var(--muted-foreground)] opacity-40" />
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold tracking-[0.1em] text-[var(--muted-foreground)]">
                    {item.course.no}
                  </span>
                  <span className="mt-0.5 block truncate text-[12.5px] leading-tight font-medium text-[var(--foreground)]">
                    {short}
                  </span>
                </span>
              </Link>
            );
          })}

          {/* ── 未来延展占位分支 ── */}
          {FUTURE_BRANCHES.map((branch) => {
            const from = placed.find((p) => p.course.id === branch.fromCourseId);
            if (!from) return null;
            const label = isEn ? branch.labelEn : tw(branch.labelZh);
            return (
              <div
                key={branch.id}
                className="pointer-events-none absolute flex w-[188px] items-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--card)]/40 px-3 py-2.5 opacity-60"
                style={{
                  left: from.x + from.w / 2 + 150,
                  top: canvasH * branch.ratio - 24,
                }}
              >
                <span className="text-[11px] leading-snug text-[var(--muted-foreground)]">
                  {label}
                </span>
              </div>
            );
          })}

          {/* ── 右侧渐变提示 · 可继续向右探索 ── */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-[var(--background)] to-transparent"
          />
        </div>
      </div>

      {/* ══════════════ 悬停浮卡 ══════════════ */}
      {hoverCard ? (
        <div
          className="pointer-events-none fixed z-50 w-[268px] rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5 shadow-[0_18px_44px_-16px_rgba(11,22,44,0.4)]"
          style={{ left: hoverCard.left, top: hoverCard.top }}
        >
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--muted-foreground)]">
            {hoverCard.item.course.no} ·{" "}
            {isEn ? "In progress" : tw("学习中")}
          </p>
          <p className="mt-1 font-[family-name:var(--font-serif-sc)] text-[13.5px] leading-snug font-semibold text-[var(--foreground)]">
            {pick(hoverCard.item.course.title)}
          </p>
          <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
            {pick(hoverCard.item.course.summary)}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {hoverCard.item.course.tags.map((tag) => (
              <span
                key={pick(tag)}
                className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]"
              >
                {pick(tag)}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
