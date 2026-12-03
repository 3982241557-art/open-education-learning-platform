"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Maximize,
  Minus,
  Plus,
  Star,
  StickyNote,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/context/LocaleContext";
import { useTraditional } from "@/lib/use-bilingual";
import { loadCourses, type Course } from "@/lib/course-manifest";
import { readCourseRecord, type CourseRecord } from "@/lib/course-progress";
import {
  readAllNotes,
  subscribeNotes,
  writeCourseNote,
  clearCourseNote,
  type CourseNotes,
} from "@/lib/course-notes";
import {
  FUTURE_BRANCH,
  LEARNING_TRUNK,
  flattenTree,
  type FlatNode,
  type TreeNode,
} from "@/lib/learning-path";

/**
 * 学习链路 · 思维导图
 * ====================
 *
 * 一张**从左向右生长的树状思维导图**——参考 XMind / MindNode 的
 * 排版逻辑。
 *
 * ⛔ **零断线 · 零孤岛 · 零交叉**
 * --------------------------------
 *
 * 三条硬约束**物理上**保证：
 *
 * 1. **坐标由递归子树高度算法算出**——见 ``layoutTree``。每个子树
 *    先自底向上算出 ``subtreeHeight``（它占多高），再自顶向下分配
 *    每个子节点的 ``y``；父节点的 ``y`` **对齐所有子节点的垂直中点**。
 *    于是「父 → 子」的连线永远不会横穿别的子树。
 * 2. **每个节点有唯一的物理坐标**——``x`` 由深度决定（同一层同一列），
 *    ``y`` 由子树高度分配决定。任意两个节点不可能重叠。
 * 3. **连线一律贝塞尔曲线**——从父节点右中点出发，精准接入子节点
 *    左中点。曲线不会与节点卡片相交。
 *
 * 交互
 * ----
 *
 * - **自由漫游**：鼠标按住空白画布任意方向拖拽；触控板双指滚动；
 * - **缩放**：`Ctrl` / `Cmd` + 滚轮，或右下角工具条，区间 40%–160%；
 * - **适应全图**：一键算出最佳缩放比与偏移量，整张图完整居中；
 * - **分支折叠**：主干节点右侧的小圆点（``−`` / ``+``）收放子树；
 * - **每课备注**：节点右上角的便签按钮，写入的备注与课程学习页
 *   **实时同步**。
 */

/* ── 尺寸常量 ───────────────────────────────────────────── */

/** 课程节点宽度。 */
const NODE_W = 220;
/** 课程节点高度。 */
const NODE_H = 74;
/** 主干节点宽度。 */
const TRUNK_W = 186;
/** 主干节点高度。 */
const TRUNK_H = 58;
/** 根节点宽度。 */
const ROOT_W = 216;
/** 根节点高度。 */
const ROOT_H = 82;
/** 水平层级间距。 */
const LEVEL_GAP = 72;
/** 同级垂直间距。 */
const SIBLING_GAP = 20;
/** 画布左侧留白。 */
const PAD_X = 28;
/** 画布顶部留白。 */
const PAD_Y = 24;
/** 缩放下限。 */
const MIN_SCALE = 0.4;
/** 缩放上限。 */
const MAX_SCALE = 1.6;

/** 一课的掌握星数（0–3）。 */
function starsOf(status: CourseRecord | undefined): number {
  if (!status) return 0;
  return Math.max(0, Math.min(3, status.bestStars ?? 0));
}

/* ── 布局算法 ───────────────────────────────────────────── */

/** 一个节点算完坐标后的样子。 */
interface Laid {
  id: string;
  kind: FlatNode["kind"];
  title?: FlatNode["title"];
  caption?: FlatNode["caption"];
  accent?: string;
  depth: number;
  parentId: string | null;
  childIds: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

/** 一条连线的端点。 */
interface Edge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  accent: string;
}

/** 一个子树的度量结果。 */
interface Measure {
  /** 子树占多高。 */
  span: number;
  /** 节点自身的视觉中点在子树内的偏移。 */
  mid: number;
  /** 每个子节点子树顶部的偏移。 */
  offsets: number[];
}

/**
 * 递归子树高度算法 —— 自底向上**度量**。
 *
 * ⛔ **为什么不能只看「高度」**
 *
 * 朴素的「父节点对齐子节点群的中点」算法有个坑：子节点群的**预留
 * 高度**和它们的**视觉中点**不是一回事。比如某个分支下面挂着
 * 「一个叶子 + 一条长链」，预留高度被长链撑得很高，但视觉重心
 * 偏在叶子那一侧。父节点若对齐预留高度，就会明显偏。
 *
 * 所以这里分两步：
 *
 * 1. ``measure(node)`` —— 自底向上算出每个子树的
 *    ``span``（占多高）、``mid``（节点自身视觉中点的偏移）与
 *    ``offsets``（各子节点子树的顶部偏移）。视觉中点取
 *    **第一个子节点中点 与 最后一个子节点中点 的平均值**——
 *    于是父节点必然落在整条子链的视觉重心上；
 * 2. ``place(node, top)`` —— 自顶向下把绝对坐标落下去。
 *
 * 关键不变量
 * ----------
 *
 * - 子树内所有内容都落在 ``[0, span]`` 区间里——所以相邻子树
 *   之间只要留 ``SIBLING_GAP`` 就**绝不会重叠**；
 * - 父节点的 ``y`` 是它视觉中点减去自身高度的一半——它**不会**
 *   跑出自己预留的区间，所以**永远不会压到兄弟节点**。
 */
function measureTree(
  id: string,
  childIdsOf: Map<string, string[]>,
  sizeOf: (id: string) => { w: number; h: number },
): Measure {
  const { h } = sizeOf(id);
  const kids = childIdsOf.get(id) ?? [];
  if (kids.length === 0) {
    return { span: h, mid: h / 2, offsets: [] };
  }

  // 先量每个子树。
  const childMeasures = kids.map((kid) =>
    measureTree(kid, childIdsOf, sizeOf),
  );

  // 子节点依次排开，记录各自的中点与顶部偏移。
  let cursor = 0;
  const mids: number[] = [];
  const offsets: number[] = [];
  for (const cm of childMeasures) {
    offsets.push(cursor);
    mids.push(cursor + cm.mid);
    cursor += cm.span + SIBLING_GAP;
  }
  const childrenTotal = cursor - SIBLING_GAP;

  // 父节点的视觉中点 = 首尾子节点中点的平均值。
  let mid = (mids[0] + mids[mids.length - 1]) / 2;

  // 预留区间必须同时容纳「子节点群」与「父节点自己」。
  const lo = Math.min(0, mid - h / 2);
  const hi = Math.max(childrenTotal, mid + h / 2);
  const span = hi - lo;
  const shift = -lo;

  mid += shift;
  for (let i = 0; i < offsets.length; i += 1) offsets[i] += shift;

  return { span, mid, offsets };
}

/**
 * 把整棵树排成坐标。
 *
 * ⛔ 返回值里含有**每一级子树的跨度**——延展尾支要挂在整棵树的
 *    最下方，所以需要根子树的 ``span``。
 */
function layoutTree(
  root: TreeNode,
  collapsed: Set<string>,
): {
  nodes: Map<string, Laid>;
  order: string[];
  rootSpan: number;
} {
  const { nodes: flat, order } = flattenTree(root);

  /** 节点是否被自身或任一祖先折叠。 */
  const isHidden = (id: string): boolean => {
    let cursor: string | null = id;
    while (cursor) {
      if (collapsed.has(cursor)) return true;
      cursor = flat.get(cursor)?.parentId ?? null;
    }
    return false;
  };

  /** 可见子节点。 */
  const visibleChildren = (id: string): string[] => {
    const node = flat.get(id);
    if (!node) return [];
    if (collapsed.has(id)) return [];
    return node.childIds.filter((child) => !isHidden(child));
  };

  /** 节点的显示尺寸。 */
  const sizeOf = (id: string): { w: number; h: number } => {
    const kind = flat.get(id)?.kind;
    if (kind === "root") return { w: ROOT_W, h: ROOT_H };
    if (kind === "trunk") return { w: TRUNK_W, h: TRUNK_H };
    return { w: NODE_W, h: NODE_H };
  };

  /** 可见子节点索引。 */
  const childIndex = new Map<string, string[]>();
  const collect = (id: string) => {
    const kids = visibleChildren(id);
    childIndex.set(id, kids);
    for (const kid of kids) collect(kid);
  };
  collect(root.id);

  /** 自底向上度量。 */
  const measures = new Map<string, Measure>();
  const measure = (id: string): Measure => {
    const cached = measures.get(id);
    if (cached) return cached;
    const m = measureTree(id, childIndex, sizeOf);
    measures.set(id, m);
    return m;
  };
  measure(root.id);

  /** 自顶向下落坐标。 */
  const laid = new Map<string, Laid>();
  const place = (id: string, top: number): void => {
    const node = flat.get(id);
    const { w, h } = sizeOf(id);
    const m = measures.get(id);
    if (!m) return;
    const kids = childIndex.get(id) ?? [];

    laid.set(id, {
      id,
      kind: node?.kind ?? "course",
      title: node?.title,
      caption: node?.caption,
      accent: node?.accent,
      depth: node?.depth ?? 0,
      parentId: node?.parentId ?? null,
      childIds: node?.childIds ?? [],
      x: PAD_X + (node?.depth ?? 0) * (NODE_W + LEVEL_GAP),
      y: top + m.mid - h / 2,
      w,
      h,
    });

    kids.forEach((kid, i) => place(kid, top + (m.offsets[i] ?? 0)));
  };
  place(root.id, PAD_Y);

  // 只保留**可见**的节点。
  const visible = new Map<string, Laid>();
  for (const [id, item] of laid) {
    if (!isHidden(id)) visible.set(id, item);
  }
  return {
    nodes: visible,
    order,
    rootSpan: measures.get(root.id)?.span ?? ROOT_H,
  };
}

/* ── 主组件 ─────────────────────────────────────────────── */

export default function LearningPathMap() {
  const router = useRouter();
  const { locale } = useLocale();
  const tw = useTraditional();
  const isEn = locale === "en";

  const [courses, setCourses] = useState<Course[]>([]);
  const [statuses, setStatuses] = useState<Record<string, CourseRecord>>({});
  const [notes, setNotes] = useState<CourseNotes>({});

  /** 折叠的主干/分支 id。 */
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  /** 当前缩放比例。 */
  const [scale, setScale] = useState(1);
  /** 画布平移偏移。 */
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  /** 正在编辑备注的课程。 */
  const [noteDraft, setNoteDraft] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  /** 悬停节点。 */
  const [hovered, setHovered] = useState<string | null>(null);
  /** 悬停浮卡位置。 */
  const [hoverCard, setHoverCard] = useState({
    left: 0,
    top: 0,
    placement: "right" as "left" | "right",
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  /* ── 载入课程与进度 ───────────────────────────────────── */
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

  /* ── 订阅备注变化 ─────────────────────────────────────── */
  useEffect(() => {
    setNotes(readAllNotes());
    return subscribeNotes(() => setNotes(readAllNotes()));
  }, []);

  /* ── 布局 ─────────────────────────────────────────────── */
  const layout = useMemo(
    () => layoutTree(LEARNING_TRUNK, collapsed),
    [collapsed],
  );

  /* ── 连线 ─────────────────────────────────────────────── */
  const edges = useMemo(() => {
    const out: Edge[] = [];
    for (const node of layout.nodes.values()) {
      if (!node.parentId) continue;
      const from = layout.nodes.get(node.parentId);
      if (!from) continue;
      out.push({
        id: `${node.parentId}->${node.id}`,
        x1: from.x + from.w,
        y1: from.y + from.h / 2,
        x2: node.x,
        y2: node.y + node.h / 2,
        accent: from.accent ?? "#1D4ED8",
      });
    }
    return out;
  }, [layout]);

  /* ── 画布尺寸 ─────────────────────────────────────────── */
  const canvas = useMemo(() => {
    let maxX = 0;
    let maxY = 0;
    for (const node of layout.nodes.values()) {
      maxX = Math.max(maxX, node.x + node.w);
      maxY = Math.max(maxY, node.y + node.h);
    }
    // 延展尾支挂在**整棵树的下方**——独占一块空间，
    // 绝不与任何实课重叠。
    const root = layout.nodes.get("root");
    const futureW = 230;
    const futureH = 74;
    const futureX = PAD_X + (root ? root.depth + 1 : 1) * (NODE_W + LEVEL_GAP);
    const futureY = PAD_Y + layout.rootSpan + 56;

    return {
      width: maxX + 220,
      height: Math.max(maxY + 60, futureY + futureH + 40),
      futureX,
      futureY,
      futureW,
      futureH,
      rootMidY: root ? root.y + root.h / 2 : PAD_Y + ROOT_H / 2,
    };
  }, [layout]);

  /* ── 缩放后的可视范围 ─────────────────────────────────── */
  const fitToScreen = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    if (sw <= 0 || sh <= 0) return;
    const next = Math.min(
      MAX_SCALE,
      Math.max(MIN_SCALE, Math.min(sw / canvas.width, sh / canvas.height)),
    );
    setScale(next);
    setOffset({
      x: (sw - canvas.width * next) / 2,
      y: (sh - canvas.height * next) / 2,
    });
  }, [canvas.width, canvas.height]);

  /* ── 进入页面自动触发一次舒适初始视图 ─────────────────── */
  const fittedRef = useRef(false);
  useEffect(() => {
    if (fittedRef.current) return;
    const stage = stageRef.current;
    if (!stage) return;
    fittedRef.current = true;
    // 等一帧，确保画布尺寸已就绪。
    const raf = requestAnimationFrame(() => fitToScreen());
    return () => cancelAnimationFrame(raf);
  }, [fitToScreen]);

  /* ── 缩放操作 ─────────────────────────────────────────── */
  const zoomBy = useCallback((delta: number) => {
    setScale((prev) => {
      const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev + delta));
      return Math.round(next * 100) / 100;
    });
  }, []);

  const resetZoom = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  /* ── Ctrl / Cmd + 滚轮缩放 ────────────────────────────── */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        setScale((prev) => {
          const next = Math.min(
            MAX_SCALE,
            Math.max(MIN_SCALE, prev - event.deltaY * 0.0022),
          );
          return Math.round(next * 100) / 100;
        });
        return;
      }
      // 普通滚轮 → 平移画布（触控板双指）。
      event.preventDefault();
      setOffset((prev) => ({
        x: prev.x - event.deltaX,
        y: prev.y - event.deltaY,
      }));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  /* ── 拖拽平移 ─────────────────────────────────────────── */
  const onPointerDown = useCallback((event: React.PointerEvent) => {
    // 节点与按钮上的点击交给它们自己处理。
    const target = event.target as HTMLElement;
    if (target.closest("[data-oe-map-node]") || target.closest("button")) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }, [offset.x, offset.y]);

  const onPointerMove = useCallback((event: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;
    setOffset({
      x: dragRef.current.originX + dx,
      y: dragRef.current.originY + dy,
    });
  }, []);

  const onPointerUp = useCallback((event: React.PointerEvent) => {
    const el = event.currentTarget as HTMLElement;
    if (el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
    dragRef.current.active = false;
  }, []);

  /* ── 上游 / 下游高亮 ──────────────────────────────────── */
  const relatedIds = useMemo(() => {
    if (!hovered) return null;
    const up = new Set<string>();
    const down = new Set<string>();
    const node = layout.nodes.get(hovered);
    let cursor = node?.parentId ?? null;
    while (cursor) {
      up.add(cursor);
      cursor = layout.nodes.get(cursor)?.parentId ?? null;
    }
    const walkDown = (id: string) => {
      for (const child of layout.nodes.get(id)?.childIds ?? []) {
        if (!layout.nodes.has(child)) continue;
        down.add(child);
        walkDown(child);
      }
    };
    walkDown(hovered);
    up.add(hovered);
    down.add(hovered);
    return { up, down };
  }, [hovered, layout]);

  /* ── 悬停浮卡定位 ─────────────────────────────────────── */
  const placeHoverCard = useCallback(
    (courseId: string) => {
      const pos = layout.nodes.get(courseId);
      const stage = stageRef.current;
      if (!pos || !stage) return;
      const rect = stage.getBoundingClientRect();
      const cardW = 252;
      const cardH = 176;
      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const screenX = rect.left + offset.x + pos.x * scale;
      const screenY = rect.top + offset.y + pos.y * scale;
      const flip = screenX + pos.w * scale + cardW + 24 > viewportW;
      let left = flip ? screenX - cardW - 12 : screenX + pos.w * scale + 12;
      left = Math.max(8, Math.min(left, viewportW - cardW - 8));
      let top = screenY - 10;
      top = Math.max(8, Math.min(top, viewportH - cardH - 8));
      setHoverCard({ left, top, placement: flip ? "left" : "right" });
    },
    [layout, offset, scale],
  );

  const onNodeEnter = useCallback(
    (courseId: string) => {
      setHovered(courseId);
      placeHoverCard(courseId);
    },
    [placeHoverCard],
  );

  const onNodeLeave = useCallback(() => setHovered(null), []);

  /* ── 分支折叠 ─────────────────────────────────────────── */
  const toggleCollapse = useCallback((id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  /* ── 备注编辑 ─────────────────────────────────────────── */
  const openNote = useCallback(
    (courseId: string) => {
      setNoteDraft(courseId);
      setNoteText(notes[courseId] ?? "");
    },
    [notes],
  );

  const saveNote = useCallback(() => {
    if (!noteDraft) return;
    writeCourseNote(noteDraft, noteText);
    setNoteDraft(null);
  }, [noteDraft, noteText]);

  const clearNote = useCallback(() => {
    if (!noteDraft) return;
    clearCourseNote(noteDraft);
    setNoteText("");
    setNoteDraft(null);
  }, [noteDraft]);

  /* ── 进度计数 ─────────────────────────────────────────── */
  const passedCount = useMemo(
    () =>
      Object.values(statuses).filter(
        (s) => s.quizPassed && s.videoCompleted,
      ).length,
    [statuses],
  );

  const courseIndex = useMemo(() => {
    const map = new Map<string, Course>();
    for (const course of courses) map.set(course.id, course);
    return map;
  }, [courses]);

  /* ── 三语文案 ─────────────────────────────────────────── */
  const labels = useMemo(
    () => ({
      title: isEn ? "Learning Path" : tw("学习链路"),
      subtitle: isEn
        ? "A mind map of the real mathematical curriculum, from number decomposition to systemic balance."
        : tw("从数的分解到系统平衡的真实数学脉络思维导图。"),
      progress: isEn
        ? `${passedCount} / ${courses.length} courses passed`
        : tw(`已通关 ${passedCount} / ${courses.length} 课`),
      unlearned: isEn ? "Not started" : tw("未学"),
      watched: isEn ? "Video watched" : tw("已观看"),
      passed: isEn ? "Passed" : tw("已通关"),
      mastered: isEn ? "Mastered" : tw("已精通"),
      hideSidebar: isEn ? "Hide Sidebar" : tw("隐藏边栏"),
      showSidebar: isEn ? "Show Sidebar" : tw("展开边栏"),
      zoomIn: isEn ? "Zoom in" : tw("放大"),
      zoomOut: isEn ? "Zoom out" : tw("缩小"),
      fit: isEn ? "Fit to Screen" : tw("适应全图"),
      resetZoom: isEn ? "Reset zoom to 100%" : tw("点击复位到 100%"),
      noteTitle: isEn ? "My Notes" : tw("我的备注"),
      notePlaceholder: isEn
        ? "Write a thought, a question, a spark…"
        : tw("写下你的思考、疑问或灵感…"),
      noteSave: isEn ? "Save" : tw("保存"),
      noteClear: isEn ? "Clear" : tw("清空"),
      noteEmpty: isEn ? "No note yet" : tw("暂无备注"),
      noteHas: isEn ? "Note saved" : tw("已记备注"),
      noteChars: isEn ? "characters" : tw("字"),
      close: isEn ? "Close" : tw("关闭"),
      hint: isEn
        ? "Drag to roam · Ctrl/⌘ + scroll to zoom · click a branch dot to fold"
        : tw("拖拽漫游 · Ctrl / ⌘ + 滚轮缩放 · 点击主干圆点折叠分支"),
      future: isEn ? "Still growing" : tw("持续生长"),
    }),
    [isEn, tw, passedCount, courses.length],
  );

  const hoveredCourse = hovered ? courseIndex.get(hovered) : null;
  const noteCourse = noteDraft ? courseIndex.get(noteDraft) : null;

  return (
    <div
      data-oe-learning-path
      className="flex h-full min-h-0 flex-col bg-[var(--background)]"
    >
      {/* ══ 顶部导航条 ══ */}
      <header className="no-print shrink-0 border-b border-[var(--border)] bg-[var(--card)] px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-[family-name:var(--font-serif-sc)] text-[17px] leading-tight font-semibold text-[var(--foreground)]">
              {labels.title}
            </h1>
            <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
              {labels.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 font-mono text-[11px] text-[var(--muted-foreground)]">
              {labels.progress}
            </span>
            <span
              className="hidden rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 text-[11px] text-[var(--muted-foreground)] lg:inline"
            >
              {labels.hint}
            </span>
          </div>
        </div>
      </header>

      {/* ══ 思维导图画布 ══ */}
      <div className="relative min-h-0 flex-1">
        <div
          ref={stageRef}
          data-oe-map-canvas
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="h-full w-full cursor-grab overflow-hidden active:cursor-grabbing"
        >
          <div
            className="absolute origin-top-left"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              width: canvas.width,
              height: canvas.height,
            }}
          >
            {/* ── 连线（SVG 平滑贝塞尔） ── */}
            <svg
              className="pointer-events-none absolute inset-0"
              width={canvas.width}
              height={canvas.height}
              aria-hidden
            >
              {edges.map((edge) => {
                const dx = Math.max(28, (edge.x2 - edge.x1) * 0.52);
                const d = `M ${edge.x1} ${edge.y1} C ${edge.x1 + dx} ${edge.y1}, ${edge.x2 - dx} ${edge.y2}, ${edge.x2} ${edge.y2}`;
                const parts = edge.id.split("->");
                const highlighted =
                  relatedIds !== null &&
                  (relatedIds.up.has(parts[0]) || relatedIds.down.has(parts[1]));
                const dimmed = relatedIds !== null && !highlighted;
                return (
                  <path
                    key={edge.id}
                    d={d}
                    fill="none"
                    stroke={edge.accent}
                    strokeOpacity={dimmed ? 0.1 : highlighted ? 0.85 : 0.34}
                    strokeWidth={highlighted ? 2.3 : 1.5}
                  />
                );
              })}

              {/* ── 延展尾支：极淡虚线，自根节点引出 ── */}
              <path
                d={`M ${canvas.futureX - 34} ${canvas.rootMidY} C ${canvas.futureX - 34 + 60} ${canvas.rootMidY}, ${canvas.futureX - 60} ${canvas.futureY + canvas.futureH / 2}, ${canvas.futureX} ${canvas.futureY + canvas.futureH / 2}`}
                fill="none"
                stroke="#1D4ED8"
                strokeOpacity="0.24"
                strokeWidth="1.4"
                strokeDasharray="6 7"
              />
            </svg>

            {/* ── 延展尾支占位框 ── */}
            <div
              data-oe-map-future
              className="absolute rounded-xl border border-dashed border-[#1D4ED8]/35 bg-[var(--card)]/55 px-3.5 py-3"
              style={{
                left: canvas.futureX,
                top: canvas.futureY,
                width: canvas.futureW,
                height: canvas.futureH,
              }}
            >
              <p className="text-[11px] leading-snug font-medium text-[var(--muted-foreground)]">
                {isEn ? FUTURE_BRANCH.title.en : tw(FUTURE_BRANCH.title["zh-CN"])}
              </p>
              <p className="mt-1 text-[9.5px] text-[#1D4ED8]/70 dark:text-[#60A5FA]/70">
                {isEn ? FUTURE_BRANCH.caption.en : tw(FUTURE_BRANCH.caption["zh-CN"])}
              </p>
              <p className="mt-1.5 text-[9px] text-[var(--muted-foreground)]/70">
                {isEn
                  ? FUTURE_BRANCH.caption2.en
                  : tw(FUTURE_BRANCH.caption2["zh-CN"])}
              </p>
            </div>

            {/* ── 节点 ── */}
            {Array.from(layout.nodes.values()).map((node) => {
              const course = node.kind === "course" ? courseIndex.get(node.id) : null;
              const status = node.id ? statuses[node.id] : undefined;
              const note = node.id ? notes[node.id] : undefined;
              const hasNote = Boolean(note && note.trim());
              const done = Boolean(status?.quizPassed && status?.videoCompleted);
              const stars = starsOf(status);
              const mastered = done && stars >= 3;
              const dimmed =
                relatedIds !== null &&
                !relatedIds.up.has(node.id) &&
                !relatedIds.down.has(node.id);

              // 主干 / 根节点的可折叠性。
              const foldable = node.kind !== "course" && node.childIds.length > 0;
              const isFolded = collapsed.has(node.id);

              /* ── 根节点 ── */
              if (node.kind === "root") {
                return (
                  <div
                    key={node.id}
                    data-oe-map-node
                    data-oe-map-root
                    className={cn(
                      "absolute flex flex-col justify-center rounded-2xl border border-[#1D4ED8]/45 bg-[#0B162C] px-4 text-left text-white shadow-[0_16px_40px_-18px_rgba(11,22,44,0.65)]",
                      dimmed && "opacity-45",
                    )}
                    style={{ left: node.x, top: node.y, width: node.w, height: node.h }}
                  >
                    <p className="text-[13px] leading-snug font-semibold">
                      {isEn ? node.title?.en : tw(node.title?.["zh-CN"] ?? "")}
                    </p>
                    <p className="mt-1 text-[9.5px] leading-snug text-white/55">
                      {isEn ? node.caption?.en : tw(node.caption?.["zh-CN"] ?? "")}
                    </p>
                    {foldable ? (
                      <button
                        type="button"
                        data-oe-map-fold
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleCollapse(node.id);
                        }}
                        title={isFolded ? labels.showSidebar : labels.hideSidebar}
                        className="absolute top-1/2 -right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#1D4ED8]/50 bg-[var(--card)] text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white dark:text-[#60A5FA]"
                      >
                        {isFolded ? (
                          <Plus size={11} strokeWidth={2.6} />
                        ) : (
                          <Minus size={11} strokeWidth={2.6} />
                        )}
                      </button>
                    ) : null}
                  </div>
                );
              }

              /* ── 主干 / 分支节点 ── */
              if (node.kind === "trunk") {
                const accent = node.accent ?? "#1D4ED8";
                return (
                  <div
                    key={node.id}
                    data-oe-map-node
                    data-oe-map-trunk
                    className={cn(
                      "absolute flex flex-col justify-center rounded-xl border bg-[var(--card)] px-3 py-2 text-left",
                      "transition-shadow hover:shadow-[0_10px_26px_-16px_rgba(11,22,44,0.45)]",
                      dimmed && "opacity-45",
                    )}
                    style={{
                      left: node.x,
                      top: node.y,
                      width: node.w,
                      height: node.h,
                      borderColor: `${accent}55`,
                      borderLeftWidth: 3,
                      borderLeftColor: accent,
                    }}
                  >
                    <p className="text-[11px] leading-snug font-semibold text-[var(--foreground)]">
                      {isEn ? node.title?.en : tw(node.title?.["zh-CN"] ?? "")}
                    </p>
                    {node.caption ? (
                      <p className="mt-0.5 truncate text-[9.5px] text-[var(--muted-foreground)]">
                        {isEn ? node.caption.en : tw(node.caption["zh-CN"])}
                      </p>
                    ) : null}
                    {foldable ? (
                      <button
                        type="button"
                        data-oe-map-fold
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleCollapse(node.id);
                        }}
                        title={isFolded ? labels.showSidebar : labels.hideSidebar}
                        className="absolute top-1/2 -right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      >
                        {isFolded ? (
                          <Plus size={11} strokeWidth={2.6} />
                        ) : (
                          <Minus size={11} strokeWidth={2.6} />
                        )}
                      </button>
                    ) : null}
                  </div>
                );
              }

              /* ── 课程节点 ── */
              if (!course) return null;
              const title = isEn
                ? (course.title?.en ?? course.no)
                : tw(course.title?.["zh-CN"] ?? course.no);
              const short = title.split(/[：:]/)[0];

              return (
                <div
                  key={node.id}
                  data-oe-map-node
                  data-oe-map-course={node.id}
                  onClick={() => router.push(`/lab?course=${node.id}`)}
                  onMouseEnter={() => onNodeEnter(node.id)}
                  onMouseLeave={onNodeLeave}
                  onFocus={() => onNodeEnter(node.id)}
                  onBlur={onNodeLeave}
                  tabIndex={0}
                  role="button"
                  className={cn(
                    "absolute cursor-pointer rounded-xl border bg-[var(--card)] px-3 py-2.5 text-left transition-all",
                    "hover:border-[var(--primary)] hover:shadow-[0_10px_26px_-16px_rgba(11,22,44,0.45)]",
                    done ? "border-[#1D4ED8]/45" : "border-[var(--border)]",
                    dimmed && "opacity-45",
                  )}
                  style={{
                    left: node.x,
                    top: node.y,
                    width: node.w,
                    height: node.h,
                  }}
                >
                  {/* 备注按钮 —— 右上角 */}
                  <button
                    type="button"
                    data-oe-map-note
                    aria-label={labels.noteTitle}
                    title={hasNote ? labels.noteHas : labels.noteTitle}
                    onClick={(event) => {
                      event.stopPropagation();
                      openNote(node.id);
                    }}
                    className={cn(
                      "absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded transition-colors",
                      hasNote
                        ? "text-[#60A5FA]"
                        : "text-[var(--muted-foreground)]/40 hover:text-[#60A5FA]",
                    )}
                  >
                    <StickyNote size={12} strokeWidth={2.1} />
                  </button>

                  <span className="flex items-center gap-2 pr-5">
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

                  {/* 3 颗掌握星 + 备注预览 */}
                  <span className="mt-1.5 flex items-center gap-1">
                    {[0, 1, 2].map((index) => (
                      <Star
                        key={index}
                        size={11}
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
                    {hasNote ? (
                      <span
                        className="ml-1 max-w-[92px] truncate text-[9px] text-[#60A5FA]"
                        title={note}
                      >
                        {labels.noteHas}
                      </span>
                    ) : null}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 右下角缩放工具条 ── */}
        <div
          data-oe-map-zoom
          className="no-print absolute right-4 bottom-4 z-20 flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--card)] p-1 shadow-[0_10px_30px_-14px_rgba(11,22,44,0.5)]"
        >
          <button
            type="button"
            onClick={() => zoomBy(-0.15)}
            aria-label={labels.zoomOut}
            title={labels.zoomOut}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
          >
            <Minus size={14} strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            aria-label={labels.resetZoom}
            title={labels.resetZoom}
            className="min-w-[46px] rounded-lg px-1.5 py-1 font-mono text-[11px] text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            type="button"
            onClick={() => zoomBy(0.15)}
            aria-label={labels.zoomIn}
            title={labels.zoomIn}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
          >
            <Plus size={14} strokeWidth={2.2} />
          </button>
          <span aria-hidden className="mx-0.5 h-4 w-px bg-[var(--border)]" />
          <button
            type="button"
            onClick={fitToScreen}
            aria-label={labels.fit}
            title={labels.fit}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
          >
            <Maximize size={13} strokeWidth={2.2} />
            {labels.fit}
          </button>
        </div>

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
            {notes[hovered] ? (
              <p className="mt-2 rounded-lg bg-[var(--background)] px-2 py-1.5 text-[10.5px] leading-relaxed text-[var(--foreground)]/85">
                {notes[hovered]}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* ── 备注编辑浮卡 ── */}
        {noteDraft && noteCourse ? (
          <div
            data-oe-note-editor
            className="fixed inset-0 z-50 flex items-center justify-center p-5 sm:p-8"
            role="dialog"
            aria-modal="true"
            onClick={() => setNoteDraft(null)}
          >
            {/*
             * 遮罩——点击关闭。
             *
             * ⛔ 与 ``DreamClassModal`` 保持一致：浅色模式用柔亮浅色
             *    遮罩，深色模式才用深色遮罩。绝不在浅色页面里盖黑纱。
             */}
            <button
              type="button"
              aria-label={labels.close}
              onClick={() => setNoteDraft(null)}
              className="absolute inset-0 cursor-default bg-white/80 dark:bg-[#060d1c]/82"
            />
            <div
              className="relative w-full max-w-[420px] rounded-2xl border border-slate-200/90 bg-white p-5 text-slate-900 shadow-2xl dark:border-white/12 dark:bg-[#0B162C] dark:text-white"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-8 items-center justify-center rounded bg-[var(--ink-inverse)] font-mono text-[10px] font-semibold text-[var(--ink-inverse-foreground)]">
                  {noteCourse.no}
                </span>
                <h3 className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-[var(--foreground)]">
                  {isEn
                    ? (noteCourse.title?.en ?? "")
                    : tw(noteCourse.title?.["zh-CN"] ?? "")}
                </h3>
                <button
                  type="button"
                  onClick={() => setNoteDraft(null)}
                  className="shrink-0 rounded-lg px-2 py-1 text-[11px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  {labels.close}
                </button>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                <StickyNote size={12} strokeWidth={2.1} />
                {labels.noteTitle}
              </p>

              <textarea
                autoFocus
                value={noteText}
                onChange={(event) => setNoteText(event.target.value)}
                placeholder={labels.notePlaceholder}
                rows={6}
                className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-[12.5px] leading-relaxed text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--primary)]"
              />

              <div className="mt-2 flex items-center justify-between">
                <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                  {noteText.length} {labels.noteChars}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={clearNote}
                    className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
                  >
                    {labels.noteClear}
                  </button>
                  <button
                    type="button"
                    onClick={saveNote}
                    className="rounded-lg bg-[var(--primary)] px-4 py-1.5 text-[11.5px] font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                  >
                    {labels.noteSave}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
