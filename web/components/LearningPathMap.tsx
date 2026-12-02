"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/context/LocaleContext";
import { useTraditional } from "@/lib/use-bilingual";
import { loadCourses, type Course } from "@/lib/course-manifest";
import { readCourseRecord, type CourseRecord } from "@/lib/course-progress";
import {
  FUTURE_BRANCHES,
  LEARNING_NODES,
  LEARNING_STAGES,
  type LearningNode,
} from "@/lib/learning-path";

/**
 * 学习链路 · 年级思维导图
 * ========================
 *
 * 把全部已上架课程按**国内现行数学教材的年级与先修关系**织成一张
 * 从左向右生长的横向知识图谱。
 *
 * 零重叠排版算法
 * --------------
 *
 * ⛔ **每个节点拥有唯一的 ``(col, row)`` 物理坐标**——布局层直接
 *    按它排版，绝不二次计算。同一列内垂直步距固定 ``ROW_STEP``，
 *    相邻列横向步距固定 ``COL_STEP``，节点宽高都是定值。
 *    因此**物理上绝不可能**出现两个节点压在一起。
 *
 * ⛔ **列标题安全区**——画布最上方 ``HEADER_H`` 像素是学段标题的
 *    专属区域，课程节点一律从 ``HEADER_H + 28`` 像素以下开始。
 *
 * 交互
 * ----
 *
 * - **只在画布内**允许向右水平滚动（滚轮自动转为横向）；
 * - 鼠标按住空白处可左右拖拽漫游；
 * - 顶部有**学段定位胶囊**，点击平滑滚动到对应学段；
 * - 悬停节点弹出**预览浮卡**，自动避开屏幕边缘防裁切；
 * - 悬停时高亮该节点的**上游与下游因果通路**。
 */

/** 节点卡片宽度。 */
const NODE_W = 240;
/** 节点卡片高度。 */
const NODE_H = 68;
/** 横向步进——列宽 240 + 列间距 110。 */
const COL_STEP = 350;
/** 纵向步进——节点高 68 + 净间隙 28。 */
const ROW_STEP = 96;
/** 列标题安全区高度。 */
const HEADER_H = 64;
/** 课程节点起始纵坐标。 */
const NODES_TOP = HEADER_H + 28;
/** 画布左侧留白。 */
const PAD_X = 28;
/** 延展尾列的节点宽度。 */
const FUTURE_W = 208;

/** 一课的掌握星数（0–3）。 */
function starsOf(status: CourseRecord | undefined): number {
  if (!status) return 0;
  return Math.max(0, Math.min(3, status.bestStars ?? 0));
}

/**
 * 主组件。
 */
export default function LearningPathMap() {
  const router = useRouter();
  const { locale } = useLocale();
  const tw = useTraditional();

  const isEn = locale === "en";

  /** 全部课程。 */
  const [courses, setCourses] = useState<Course[]>([]);
  /** 每课的状态。 */
  const [statuses, setStatuses] = useState<Record<string, CourseRecord>>({});

  /** 滚动容器。 */
  const scrollRef = useRef<HTMLDivElement | null>(null);
  /** 拖拽状态。 */
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
  }>({ active: false, startX: 0, startScroll: 0 });

  /** 悬停的节点。 */
  const [hovered, setHovered] = useState<string | null>(null);
  /** 浮卡位置。 */
  const [hoverCard, setHoverCard] = useState({
    left: 0,
    top: 0,
    placement: "right" as "left" | "right",
  });

  /** 当前学段。 */
  const [activeStage, setActiveStage] = useState(LEARNING_STAGES[0].key);

  /* ── 载入课程与进度 ───────────────────────────────────────── */
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      void loadCourses().then((list) => {
        if (!alive) return;
        setCourses(list);
        const map: Record<string, CourseRecord> = {};
        for (const course of list) map[course.id] = readCourseRecord(course.id);
        setStatuses(map);
      });
    };
    refresh();
    const onUpdate = () => refresh();
    window.addEventListener("classique:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      alive = false;
      window.removeEventListener("classique:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  /* ── 学段 → 列区间 ───────────────────────────────────────── */
  const stageCols = useMemo(() => {
    const map = new Map<string, { start: number; end: number }>();
    for (const stage of LEARNING_STAGES) {
      const cols = LEARNING_NODES.filter((n) => n.stage === stage.key).map(
        (n) => n.col,
      );
      if (cols.length === 0) continue;
      map.set(stage.key, { start: Math.min(...cols), end: Math.max(...cols) });
    }
    return map;
  }, []);

  /* ── 节点坐标：严格的 (col, row) → (x, y) ───────────────── */
  const nodePositions = useMemo(() => {
    const out = new Map<string, { x: number; y: number }>();
    for (const node of LEARNING_NODES) {
      out.set(node.courseId, {
        x: PAD_X + node.col * COL_STEP,
        y: NODES_TOP + node.row * ROW_STEP,
      });
    }
    return out;
  }, []);

  /* ── 连线 ─────────────────────────────────────────────────── */
  const edges = useMemo(() => {
    const out: {
      id: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }[] = [];
    for (const node of LEARNING_NODES) {
      if (!node.parent) continue;
      const from = nodePositions.get(node.parent);
      const to = nodePositions.get(node.courseId);
      if (!from || !to) continue;
      out.push({
        id: `${node.parent}->${node.courseId}`,
        x1: from.x + NODE_W,
        y1: from.y + NODE_H / 2,
        x2: to.x,
        y2: to.y + NODE_H / 2,
      });
    }
    return out;
  }, [nodePositions]);

  /* ── 上游 / 下游高亮集合 ─────────────────────────────────── */
  const relatedIds = useMemo(() => {
    if (!hovered) return null;
    const up = new Set<string>();
    const down = new Set<string>();
    const byId = new Map(LEARNING_NODES.map((n) => [n.courseId, n]));

    // 向上游追溯。
    let cursor = byId.get(hovered)?.parent;
    while (cursor) {
      up.add(cursor);
      cursor = byId.get(cursor)?.parent;
    }
    // 向下游遍历。
    const walkDown = (id: string) => {
      for (const node of LEARNING_NODES) {
        if (node.parent !== id) continue;
        down.add(node.courseId);
        walkDown(node.courseId);
      }
    };
    walkDown(hovered);
    up.add(hovered);
    down.add(hovered);
    return { up, down };
  }, [hovered]);

  /* ── 未来延展尾列 ─────────────────────────────────────────── */
  const futureBoxes = useMemo(() => {
    const lastCol = LEARNING_NODES.reduce((max, n) => Math.max(max, n.col), 0);
    const lastNode = LEARNING_NODES.find((n) => n.col === lastCol);
    const originY = lastNode
      ? nodePositions.get(lastNode.courseId)!.y + NODE_H / 2
      : NODES_TOP;
    const x = PAD_X + (lastCol + 1) * COL_STEP;
    return FUTURE_BRANCHES.map((branch) => ({
      branch,
      x,
      y: NODES_TOP + branch.row * ROW_STEP,
      originY,
    }));
  }, [nodePositions]);

  /* ── 画布尺寸 ─────────────────────────────────────────────── */
  const maxCol = useMemo(
    () =>
      Math.max(
        ...LEARNING_NODES.map((n) => n.col),
        ...FUTURE_BRANCHES.map((b) => b.col),
      ),
    [],
  );
  const maxRow = useMemo(
    () => Math.max(...LEARNING_NODES.map((n) => n.row)),
    [],
  );
  const canvasWidth = PAD_X * 2 + (maxCol + 1) * COL_STEP + FUTURE_W;
  const canvasHeight = NODES_TOP + (maxRow + 1) * ROW_STEP + 36;

  /* ── 滚轮转横向 ───────────────────────────────────────────── */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      // 只在画布内接管纵向滚轮，转为横向。
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        el.scrollLeft += event.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  /* ── 拖拽漫游 ─────────────────────────────────────────────── */
  const onPointerDown = useCallback((event: React.PointerEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    // 节点上的点击交给节点自己处理。
    if ((event.target as HTMLElement).closest("[data-oe-map-node]")) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
    };
    el.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event: React.PointerEvent) => {
    const el = scrollRef.current;
    if (!el || !dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.startScroll - dx;
  }, []);

  const onPointerUp = useCallback((event: React.PointerEvent) => {
    const el = scrollRef.current;
    if (el?.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
    dragRef.current.active = false;
  }, []);

  /* ── 节点悬停 → 定位浮卡 ─────────────────────────────────── */
  const placeHoverCard = useCallback(
    (courseId: string) => {
      const pos = nodePositions.get(courseId);
      const el = scrollRef.current;
      if (!pos || !el) return;
      const cardW = 252;
      const cardH = 172;
      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const rect = el.getBoundingClientRect();
      // 节点在视口中的实际位置。
      const screenX = rect.left + pos.x - el.scrollLeft;
      const screenY = rect.top + pos.y;
      // ⛔ **自动避开屏幕边缘**——靠右时翻到左侧，靠下时上移。
      const flip = screenX + NODE_W + cardW + 24 > viewportW;
      let left = flip ? screenX - cardW - 12 : screenX + NODE_W + 12;
      left = Math.max(8, Math.min(left, viewportW - cardW - 8));
      let top = screenY - 10;
      top = Math.max(8, Math.min(top, viewportH - cardH - 8));
      setHoverCard({ left, top, placement: flip ? "left" : "right" });
    },
    [nodePositions],
  );

  const onNodeEnter = useCallback(
    (courseId: string) => {
      setHovered(courseId);
      placeHoverCard(courseId);
    },
    [placeHoverCard],
  );

  const onNodeLeave = useCallback(() => setHovered(null), []);

  /* ── 学段定位 ─────────────────────────────────────────────── */
  const scrollToStage = useCallback(
    (key: string) => {
      const el = scrollRef.current;
      if (!el) return;
      const cols = stageCols.get(key);
      if (!cols) return;
      const target = PAD_X + cols.start * COL_STEP - 20;
      el.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
      setActiveStage(key);
    },
    [stageCols],
  );

  const scrollBy = useCallback((delta: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  }, []);

  /* ── 滚动时更新当前学段 ───────────────────────────────────── */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const left = el.scrollLeft;
      let current = LEARNING_STAGES[0].key;
      for (const stage of LEARNING_STAGES) {
        const cols = stageCols.get(stage.key);
        if (!cols) continue;
        if (left >= PAD_X + cols.start * COL_STEP - COL_STEP * 0.6) {
          current = stage.key;
        }
      }
      setActiveStage(current);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [stageCols]);

  /* ── 进度计数 ─────────────────────────────────────────────── */
  const passedCount = useMemo(
    () =>
      Object.values(statuses).filter(
        (s) => s.quizPassed && s.videoCompleted,
      ).length,
    [statuses],
  );

  /* ── 课程索引 ─────────────────────────────────────────────── */
  const courseIndex = useMemo(() => {
    const map = new Map<string, Course>();
    for (const course of courses) map.set(course.id, course);
    return map;
  }, [courses]);

  /* ── 三语文案 ─────────────────────────────────────────────── */
  const labels = useMemo(
    () => ({
      title: isEn ? "Learning Path" : tw("学习链路"),
      subtitle: isEn
        ? "A knowledge map woven from the real grade-by-grade sequence of the mathematics curriculum."
        : tw("依据数学教材真实年级与先修关系编织的知识图谱。"),
      progress: isEn
        ? `${passedCount} / ${courses.length} courses passed`
        : tw(`已通关 ${passedCount} / ${courses.length} 课`),
      hint: isEn ? "Scroll right to explore" : tw("继续向右探索"),
      unlearned: isEn ? "Not started" : tw("未学"),
      watched: isEn ? "Video watched" : tw("已观看"),
      passed: isEn ? "Passed" : tw("已通关"),
      future: isEn ? "Continuing to grow" : tw("持续向右生长"),
      futureNote: isEn
        ? "The map keeps growing to the right. These branches are being prepared."
        : tw("图谱会持续向右生长，这些分支正在筹备。"),
      scrollLeft: isEn ? "Scroll left" : tw("向左滚动"),
      scrollRight: isEn ? "Scroll right" : tw("向右滚动"),
      mastered: isEn ? "Mastered" : tw("已精通"),
    }),
    [isEn, tw, passedCount, courses.length],
  );

  /** 悬停节点对应的课程。 */
  const hoveredCourse = hovered ? courseIndex.get(hovered) : null;

  return (
    <div
      data-oe-learning-path
      className="flex h-full min-h-0 flex-col bg-[var(--background)]"
    >
      {/* ══ 顶部导航条 ══ */}
      <header className="no-print shrink-0 border-b border-[var(--border)] bg-[var(--card)] px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* 标题 */}
          <div className="min-w-0">
            <h1 className="font-[family-name:var(--font-serif-sc)] text-[17px] leading-tight font-semibold text-[var(--foreground)]">
              {labels.title}
            </h1>
            <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
              {labels.subtitle}
            </p>
          </div>

          {/* 学段定位胶囊 + 计数 + 箭头 */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background)] p-1">
              {LEARNING_STAGES.map((stage) => {
                const active = stage.key === activeStage;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => scrollToStage(stage.key)}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-[11px] whitespace-nowrap transition-colors",
                      active
                        ? "bg-[var(--primary)] font-medium text-[var(--primary-foreground)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]",
                    )}
                  >
                    {isEn ? stage.title.en : tw(stage.title["zh-CN"])}
                  </button>
                );
              })}
            </div>

            {/* 进度计数 */}
            <span className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 font-mono text-[11px] text-[var(--muted-foreground)]">
              {labels.progress}
            </span>

            {/* 左右箭头 */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollBy(-COL_STEP)}
                aria-label={labels.scrollLeft}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <ChevronLeft size={15} strokeWidth={2.3} />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(COL_STEP)}
                aria-label={labels.scrollRight}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <ChevronRight size={15} strokeWidth={2.3} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ══ 思维导图主舞台 ══ */}
      <div className="relative min-h-0 flex-1">
        <div
          ref={scrollRef}
          data-oe-map-canvas
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="h-full w-full cursor-grab overflow-x-auto overflow-y-hidden active:cursor-grabbing"
        >
          <div
            className="relative"
            style={{ width: canvasWidth, height: canvasHeight }}
          >
            {/*
             * ── 列标题安全区 ──
             *
             * ⛔ 学段标题固定在画布最上方 ``HEADER_H`` 像素内，课程
             *    节点一律从 ``NODES_TOP`` 以下开始排布，标题与节点
             *    永不相撞。
             */}
            {LEARNING_STAGES.map((stage) => {
              const cols = stageCols.get(stage.key);
              if (!cols) return null;
              const left = PAD_X + cols.start * COL_STEP;
              const width = (cols.end - cols.start + 1) * COL_STEP;
              return (
                <div
                  key={stage.key}
                  data-oe-stage-header
                  className="absolute"
                  style={{ left, top: 0, width, height: HEADER_H }}
                >
                  <div className="flex h-full items-center gap-3">
                    <span className="h-8 w-px shrink-0 bg-[var(--primary)]/45" />
                    <div className="min-w-0">
                      <p className="truncate font-[family-name:var(--font-serif-sc)] text-[14px] leading-tight font-semibold text-[var(--foreground)]">
                        {isEn ? stage.title.en : tw(stage.title["zh-CN"])}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] text-[var(--muted-foreground)]">
                        {isEn ? stage.caption.en : tw(stage.caption["zh-CN"])}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* ── 连线（SVG 平滑贝塞尔） ── */}
            <svg
              className="pointer-events-none absolute inset-0"
              width={canvasWidth}
              height={canvasHeight}
              aria-hidden
            >
              <defs>
                <linearGradient id="classique-edge" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.16" />
                </linearGradient>
              </defs>
              {edges.map((edge) => {
                const dx = (edge.x2 - edge.x1) / 2;
                const d = `M ${edge.x1} ${edge.y1} C ${edge.x1 + dx} ${edge.y1}, ${edge.x2 - dx} ${edge.y2}, ${edge.x2} ${edge.y2}`;
                const highlighted =
                  relatedIds !== null &&
                  (relatedIds.up.has(edge.id.split("->")[0]) ||
                    relatedIds.down.has(edge.id.split("->")[1]));
                const dimmed = relatedIds !== null && !highlighted;
                return (
                  <path
                    key={edge.id}
                    d={d}
                    fill="none"
                    stroke={highlighted ? "#1D4ED8" : "url(#oe-edge)"}
                    strokeOpacity={dimmed ? 0.1 : highlighted ? 0.75 : 1}
                    strokeWidth={highlighted ? 2.2 : 1.6}
                  />
                );
              })}
              {/* 未来延展虚线 */}
              {futureBoxes.map((item) => {
                const dx = 74;
                const d = `M ${item.x - 30} ${item.originY} C ${item.x - 30 + dx} ${item.originY}, ${item.x - dx} ${item.y + NODE_H / 2}, ${item.x} ${item.y + NODE_H / 2}`;
                return (
                  <path
                    key={item.branch.id}
                    d={d}
                    fill="none"
                    stroke="#1D4ED8"
                    strokeOpacity="0.22"
                    strokeWidth="1.3"
                    strokeDasharray="5 6"
                  />
                );
              })}
            </svg>

            {/* ── 未来延展占位节点 ── */}
            {futureBoxes.map((item) => (
              <div
                key={item.branch.id}
                data-oe-map-future
                className="absolute rounded-xl border border-dashed border-[#1D4ED8]/35 bg-[var(--card)]/55 px-3.5 py-3"
                style={{ left: item.x, top: item.y, width: FUTURE_W }}
              >
                <p className="text-[11px] leading-snug font-medium text-[var(--muted-foreground)]">
                  {isEn
                    ? item.branch.title.en
                    : tw(item.branch.title["zh-CN"])}
                </p>
                <p className="mt-1 text-[9.5px] text-[#1D4ED8]/70 dark:text-[#60A5FA]/70">
                  {isEn
                    ? item.branch.caption.en
                    : tw(item.branch.caption["zh-CN"])}
                </p>
              </div>
            ))}

            {/* ── 课程节点 ── */}
            {LEARNING_NODES.map((node: LearningNode) => {
              const pos = nodePositions.get(node.courseId);
              const course = courseIndex.get(node.courseId);
              if (!pos || !course) return null;
              const status = statuses[node.courseId];
              const title = isEn
                ? (course.title?.en ?? course.no)
                : tw(course.title?.["zh-CN"] ?? course.no);
              // 标题只取冒号前的主干——节点上不堆长句。
              const short = title.split(/[：:]/)[0];
              const done = Boolean(
                status?.quizPassed && status?.videoCompleted,
              );
              const stars = starsOf(status);
              const mastered = done && stars >= 3;
              const dimmed =
                relatedIds !== null &&
                !relatedIds.up.has(node.courseId) &&
                !relatedIds.down.has(node.courseId);

              return (
                <button
                  key={node.courseId}
                  type="button"
                  data-oe-map-node
                  onClick={() => router.push(`/lab?course=${node.courseId}`)}
                  onMouseEnter={() => onNodeEnter(node.courseId)}
                  onMouseLeave={onNodeLeave}
                  onFocus={() => onNodeEnter(node.courseId)}
                  onBlur={onNodeLeave}
                  className={cn(
                    "absolute rounded-xl border bg-[var(--card)] px-3 py-2.5 text-left transition-all",
                    "hover:border-[var(--primary)] hover:shadow-[0_10px_26px_-16px_rgba(11,22,44,0.45)]",
                    done
                      ? "border-[#1D4ED8]/45"
                      : "border-[var(--border)]",
                    dimmed && "opacity-45",
                  )}
                  style={{
                    left: pos.x,
                    top: pos.y,
                    width: NODE_W,
                    height: NODE_H,
                  }}
                >
                  <span className="flex items-center gap-2">
                    <span className="flex h-5 w-7 shrink-0 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[9.5px] font-semibold text-[var(--ink-inverse-foreground)]">
                      {course.no}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium text-[var(--foreground)]">
                      {short}
                    </span>
                    {mastered ? (
                      <span className="shrink-0 rounded-full bg-[#1D4ED8] px-1.5 py-0.5 text-[8.5px] font-medium text-white">
                        {labels.mastered}
                      </span>
                    ) : null}
                  </span>

                  {/* 3 颗掌握星 */}
                  <span className="mt-2 flex items-center gap-1">
                    {[0, 1, 2].map((index) => (
                      <Star
                        key={index}
                        size={12}
                        strokeWidth={2}
                        className={
                          index < stars
                            ? "fill-[#1D4ED8] text-[#1D4ED8]"
                            : "fill-transparent text-[var(--muted-foreground)]/35"
                        }
                      />
                    ))}
                    {status?.videoCompleted && !done ? (
                      <span className="ml-1 h-2 w-2 rounded-full bg-[#1D4ED8]" />
                    ) : !status?.videoCompleted ? (
                      <span className="ml-1 h-2 w-2 rounded-full bg-[var(--muted-foreground)]/30" />
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 右侧渐变提示 ── */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--background)] to-transparent"
        />

        {/* ── 悬停浮卡 ── */}
        {hovered && hoveredCourse ? (
          <div
            data-oe-map-preview
            className="pointer-events-none fixed z-30 w-[252px] rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5 shadow-[0_18px_44px_-18px_rgba(11,22,44,0.5)]"
            style={{ left: hoverCard.left, top: hoverCard.top }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-7 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[9.5px] font-semibold text-[var(--ink-inverse-foreground)]">
                {hoveredCourse.no}
              </span>
              <p className="min-w-0 flex-1 truncate text-[12px] font-semibold text-[var(--foreground)]">
                {isEn
                  ? (hoveredCourse.title?.en ?? "")
                  : tw(hoveredCourse.title?.["zh-CN"] ?? "")}
              </p>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted-foreground)]">
              {isEn
                ? (hoveredCourse.summary?.en ?? "")
                : tw(hoveredCourse.summary?.["zh-CN"] ?? "")}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {(hoveredCourse.tags ?? []).slice(0, 3).map((tag) => (
                <span
                  key={tag.en}
                  className="rounded-full border border-[var(--border)] px-1.5 py-0.5 text-[9.5px] text-[var(--muted-foreground)]"
                >
                  {isEn ? tag.en : tw(tag["zh-CN"])}
                </span>
              ))}
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 text-[10px] font-medium">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  statuses[hovered]?.quizPassed &&
                    statuses[hovered]?.videoCompleted
                    ? "bg-[#1D4ED8]"
                    : statuses[hovered]?.videoCompleted
                      ? "bg-[#1D4ED8]/60"
                      : "bg-[var(--muted-foreground)]/30",
                )}
              />
              <span className="text-[var(--muted-foreground)]">
                {statuses[hovered]?.quizPassed &&
                statuses[hovered]?.videoCompleted
                  ? labels.passed
                  : statuses[hovered]?.videoCompleted
                    ? labels.watched
                    : labels.unlearned}
              </span>
            </p>
          </div>
        ) : null}
      </div>

      {/* ══ 底部提示 ══ */}
      <footer className="no-print shrink-0 border-t border-[var(--border)] bg-[var(--card)] px-5 py-2.5">
        <p className="text-[10.5px] text-[var(--muted-foreground)]">
          <span className="font-medium text-[var(--foreground)]">
            {labels.future}
          </span>
          <span className="mx-1.5">·</span>
          {labels.futureNote}
          <span className="mx-1.5">·</span>
          {labels.hint}
        </p>
      </footer>
    </div>
  );
}
