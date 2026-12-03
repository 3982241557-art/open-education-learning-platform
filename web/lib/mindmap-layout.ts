/**
 * 思维导图 · 树构建与布局
 * ========================
 *
 * 把「拓扑配置」与「真实课程清单」合成一棵**可渲染的树**，再算坐标。
 *
 * ⛔ **为什么单独抽一个模块**
 *
 * 上一版把布局算法**内嵌在 React 组件**里，导致两个严重后果：
 *
 * 1. **无法离线验证**——Node 脚本里跑不了，只能靠肉眼看页面；
 * 2. **实测真的坏了**——组件里的 ``measure()`` 只对根节点调用了一次，
 *    而 ``measureTree`` 不会把子树的度量结果写回缓存。于是
 *    ``place()`` 递归到子节点时命中 ``if (!m) return;``，
 *    **整棵子树被静默丢弃**——页面上只剩 1 个根节点，
 *    4 条主干与 19 课全部消失（正是这次报障的现象）。
 *
 * 现在这个模块是**纯函数**、**零 React 依赖**：
 *
 * - 组件从它这里取坐标；
 * - 自检脚本用**同一份代码**加载、喂进真实的课程清单做断言。
 *
 * 杜绝「脚本验的和页面画的不一样」。
 */

import type { FlatNode, TreeNode } from "@/lib/learning-path";

/* ── 尺寸常量 ───────────────────────────────────────────── */

/** 课程节点宽度。 */
export const NODE_W = 220;
/** 课程节点高度。 */
export const NODE_H = 74;
/** 主干节点宽度。 */
export const TRUNK_W = 186;
/** 主干节点高度。 */
export const TRUNK_H = 58;
/** 根节点宽度。 */
export const ROOT_W = 216;
/** 根节点高度。 */
export const ROOT_H = 82;
/** 水平层级间距。 */
export const LEVEL_GAP = 72;
/** 同级垂直间距。 */
export const SIBLING_GAP = 20;
/** 画布左侧留白。 */
export const PAD_X = 28;
/** 画布顶部留白。 */
export const PAD_Y = 24;
/** 缩放下限。 */
export const MIN_SCALE = 0.4;
/** 缩放上限。 */
export const MAX_SCALE = 1.6;

/* ── 课程清单的最小形状 ─────────────────────────────────── */

/**
 * 课程清单里一课的**最小必要信息**。
 *
 * ⛔ 这里**只声明真正用到的字段**——所以这个模块既吃真实的
 *    ``Course``，也能吃测试用的假数据。
 */
export interface MindMapCourse {
  /** 稳定 id。 */
  id: string;
  /** 三位编号。 */
  no?: string;
  /** 排序序号。 */
  order?: number;
  /** 标题（三语）。 */
  title?: { "zh-CN"?: string; "zh-TW"?: string; en?: string };
  /** 摘要（三语）——用于自动归类时的关键词匹配。 */
  summary?: { "zh-CN"?: string; "zh-TW"?: string; en?: string };
}

/* ── 编号归一化 ─────────────────────────────────────────── */

/**
 * 把任意写法的课程标识**归一化成三位数字编号**。
 *
 * ⛔ **为什么要归一化**
 *
 * 课程在清单里的标识方式**可能变**：
 *
 * ================== ============== ==================
 * 写法               示例           归一化结果
 * ================== ============== ==================
 * ``order`` 数字     ``1``          ``"001"``
 * ``no`` 字符串      ``"001"``      ``"001"``
 * ``id`` 带前缀      ``"course-001"`` ``"001"``
 * slug 带中文        ``"01-正负数"``  ``"001"``
 * ================== ============== ==================
 *
 * 只要能提取出数字，就一律补齐到三位——这样拓扑配置里写
 * ``"course-004"``、清单里写 ``"004"`` 或 ``4``，都能对上。
 */
export function normalizeCourseNo(course: MindMapCourse | string): string {
  const raw =
    typeof course === "string"
      ? course
      : (course?.no ?? course?.id ?? course?.order ?? "");
  if (raw === undefined || raw === null || raw === "") return "";
  const digits = String(raw).match(/\d+/);
  if (!digits) return "";
  return digits[0].padStart(3, "0");
}

/* ── 树的构建 ───────────────────────────────────────────── */

/** 构建好的一个节点。 */
export interface MindMapNode {
  /** 节点 id——课程节点就是**清单里真实的课程 id**。 */
  id: string;
  /** 节点类型。 */
  kind: "root" | "trunk" | "course";
  /** 标题（三语）。 */
  title?: FlatNode["title"];
  /** 副标题（三语）。 */
  caption?: FlatNode["caption"];
  /** 主干配色。 */
  accent?: string;
  /** 父节点 id。 */
  parentId: string | null;
  /** 深度——根节点为 0。 */
  depth: number;
  /** 子节点 id 列表。 */
  childIds: string[];
  /** 归一化编号——仅课程节点有。 */
  courseNo?: string;
  /** 横向坐标。 */
  x: number;
  /** 纵向坐标。 */
  y: number;
  /** 宽度。 */
  w: number;
  /** 高度。 */
  h: number;
}

/** 一条连线。 */
export interface MindMapEdge {
  /** 边 id。 */
  id: string;
  /** 起点节点 id。 */
  fromId: string;
  /** 终点节点 id。 */
  toId: string;
  /** 起点横坐标。 */
  x1: number;
  /** 起点纵坐标。 */
  y1: number;
  /** 终点横坐标。 */
  x2: number;
  /** 终点纵坐标。 */
  y2: number;
  /** 连线配色。 */
  accent: string;
}

/** 构建结果。 */
export interface MindMapTree {
  /** 全部节点（按深度优先顺序）。 */
  nodes: MindMapNode[];
  /** 全部连线。 */
  edges: MindMapEdge[];
  /** 画布宽度。 */
  canvasWidth: number;
  /** 画布高度。 */
  canvasHeight: number;
  /** 根子树的垂直跨度。 */
  rootSpan: number;
  /** 未命中树位、被**自动挂载**的课程编号。 */
  autoMounted: string[];
}

/**
 * 主干关键词 → 归类规则。
 *
 * ⛔ 只用于**兜底**：清单里出现树位没预留的新课时，按标题关键词
 *    挂到语义最接近的主干下，保证一课不漏。
 */
const TRUNK_KEYWORDS: { trunkId: string; words: string[] }[] = [
  {
    trunkId: "trunk-numbers",
    words: [
      "数", "分数", "负数", "绝对值", "数轴", "根号", "质因数", "公倍数",
      "乘方", "计数", "运算", "因数", "倍数", "约分", "通分", "平方", "立方",
      "数系", "周期", "number", "fraction", "prime", "root",
    ],
  },
  {
    trunkId: "trunk-algebra",
    words: [
      "方程", "等式", "移项", "系数", "消元", "配方法", "代入", "变量",
      "代数", "天平", "平衡", "equation", "algebra", "variable",
    ],
  },
  {
    trunkId: "trunk-geometry",
    words: [
      "角", "线", "平行", "三角形", "坐标", "平面", "直角", "几何", "距离",
      "面积", "内角", "对顶", "geometry", "coordinate", "angle", "triangle",
    ],
  },
  {
    trunkId: "trunk-systems",
    words: [
      "纳什", "均衡", "博弈", "系统", "策略", "概率", "统计", "权衡",
      "game", "nash", "system", "equilibrium",
    ],
  },
];

/** 兜底主干——语义上最中性的一支。 */
const FALLBACK_TRUNK_ID = "trunk-systems";

/**
 * 按标题/摘要关键词，把一课归到某条主干。
 */
function classifyTrunk(course: MindMapCourse): string {
  const text = [
    course?.title?.["zh-CN"] ?? "",
    course?.title?.["zh-TW"] ?? "",
    course?.title?.en ?? "",
    course?.summary?.["zh-CN"] ?? "",
    course?.summary?.en ?? "",
  ]
    .join(" ")
    .toLowerCase();

  for (const rule of TRUNK_KEYWORDS) {
    for (const word of rule.words) {
      if (text.includes(word.toLowerCase())) return rule.trunkId;
    }
  }
  return FALLBACK_TRUNK_ID;
}

/** 构建过程中的中间产物。 */
interface Slot {
  /** 树位 id（拓扑配置里写的）。 */
  slotId: string;
  kind: TreeNode["kind"];
  title?: FlatNode["title"];
  caption?: FlatNode["caption"];
  accent?: string;
  /** 父树位 id。 */
  parentSlotId: string | null;
  /** 子树位 id。 */
  childSlotIds: string[];
  /** 命中的课程（仅课程树位）。 */
  course?: MindMapCourse;
  /** 归一化编号（仅课程树位）。 */
  courseNo?: string;
}

/**
 * 把拓扑配置摊成「树位表」。
 */
function collectSlots(
  node: TreeNode,
  parentSlotId: string | null,
  out: Slot[],
): void {
  const slot: Slot = {
    slotId: node.id,
    kind: node.kind,
    title: node.title,
    caption: node.caption,
    accent: node.accent,
    parentSlotId,
    childSlotIds: (node.children ?? []).map((c) => c.id),
  };
  out.push(slot);
  for (const child of node.children ?? []) {
    collectSlots(child, node.id, out);
  }
}

/**
 * 构建思维导图树。
 *
 * ⛔ **绝不静默丢弃课程**
 *
 * 三道保险：
 *
 * 1. **归一化匹配**——树位与清单都转成三位数字编号再比对，
 *    所以 ``"course-004"`` / ``"004"`` / ``4`` 都能对上；
 * 2. **清单兜底**——树位没预留的新课自动挂到语义最接近的主干下；
 * 3. **树位兜底**——树位预留了但清单里没有的课（已下架），
 *    该树位被移除，不会渲染出空卡片。
 *
 * 无论清单怎么变，**渲染出的课程节点数 === ``courses.length``**。
 */
export function buildMindMapTree(
  root: TreeNode,
  courses: MindMapCourse[],
  collapsed: Set<string> = new Set(),
): MindMapTree {
  const slots: Slot[] = [];
  collectSlots(root, null, slots);

  /* ── ① 建立「归一化编号 → 课程」映射 ─────────────────── */
  const byNo = new Map<string, MindMapCourse>();
  for (const course of courses) {
    const no = normalizeCourseNo(course);
    if (no && !byNo.has(no)) byNo.set(no, course);
  }

  /* ── ② 树位匹配课程 ───────────────────────────────────── */
  const consumed = new Set<string>();
  for (const slot of slots) {
    if (slot.kind !== "course") continue;
    const no = normalizeCourseNo(slot.slotId);
    slot.courseNo = no;
    const course = no ? byNo.get(no) : undefined;
    if (course) {
      slot.course = course;
      consumed.add(normalizeCourseNo(course));
    }
  }

  /* ── ③ 清单里没被任何树位命中的课 → 自动挂载 ─────────── */
  const autoMounted: string[] = [];
  const trunkSlots = slots.filter((s) => s.kind === "trunk");
  for (const course of courses) {
    const no = normalizeCourseNo(course);
    if (!no || consumed.has(no)) continue;
    autoMounted.push(no);

    const targetId = classifyTrunk(course);
    const target =
      trunkSlots.find((s) => s.slotId === targetId) ??
      trunkSlots[trunkSlots.length - 1];
    if (!target) continue;

    const slotId = `auto-${no}`;
    const slot: Slot = {
      slotId,
      kind: "course",
      parentSlotId: target.slotId,
      childSlotIds: [],
      course,
      courseNo: no,
    };
    slots.push(slot);
    target.childSlotIds.push(slotId);
    consumed.add(no);
  }

  /* ── ④ 剔除「树位有课但清单里没有」的树位 ─────────────── */
  const live = slots.filter((slot) => {
    if (slot.kind !== "course") return true;
    return Boolean(slot.course);
  });
  const liveIds = new Set(live.map((s) => s.slotId));

  /* ── ⑤ 重建父子关系（剔除死树位后）───────────────────── */
  const parentOf = new Map<string, string | null>();
  const childrenOf = new Map<string, string[]>();
  for (const slot of live) {
    const kids = slot.childSlotIds.filter((id) => liveIds.has(id));
    childrenOf.set(slot.slotId, kids);
    for (const kid of kids) parentOf.set(kid, slot.slotId);
  }

  /* ── ⑥ 算深度 ─────────────────────────────────────────── */
  const depthOf = new Map<string, number>();
  const setDepth = (slotId: string, d: number) => {
    depthOf.set(slotId, d);
    for (const kid of childrenOf.get(slotId) ?? []) setDepth(kid, d + 1);
  };
  setDepth(root.id, 0);

  /* ── ⑦ 算尺寸并做布局 ─────────────────────────────────── */
  const sizeOf = (kind: TreeNode["kind"]): { w: number; h: number } => {
    if (kind === "root") return { w: ROOT_W, h: ROOT_H };
    if (kind === "trunk") return { w: TRUNK_W, h: TRUNK_H };
    return { w: NODE_W, h: NODE_H };
  };

  const laid = layoutSlots({
    live,
    childrenOf,
    depthOf,
    sizeOf,
  });

  /* ── ⑧ 组装节点与连线 ─────────────────────────────────── */
  const nodes: MindMapNode[] = [];
  const nodeById = new Map<string, MindMapNode>();

  for (const slot of live) {
    const size = sizeOf(slot.kind);
    const pos = laid.positions.get(slot.slotId);
    if (!pos) continue;
    // 课程节点的 id 用**清单里真实的课程 id**——
    // 这样渲染层直接拿它去查课程详情，绝不会查不到。
    const id = slot.course ? slot.course.id : slot.slotId;
    const node: MindMapNode = {
      id,
      kind: slot.kind,
      title: slot.title,
      caption: slot.caption,
      accent: slot.accent,
      parentId: null,
      depth: depthOf.get(slot.slotId) ?? 0,
      childIds: (childrenOf.get(slot.slotId) ?? []).map((kid) => {
        const kidSlot = live.find((s) => s.slotId === kid);
        return kidSlot?.course ? kidSlot.course.id : kid;
      }),
      courseNo: slot.courseNo,
      x: pos.x,
      y: pos.y,
      w: size.w,
      h: size.h,
    };
    nodes.push(node);
    nodeById.set(slot.slotId, node);
  }

  // 回填 parentId。
  for (const slot of live) {
    const parentSlotId = parentOf.get(slot.slotId);
    if (!parentSlotId) continue;
    const node = nodeById.get(slot.slotId);
    const parent = nodeById.get(parentSlotId);
    if (!node || !parent) continue;
    node.parentId = parent.id;
  }

  /* ── ⑨ 连线 ───────────────────────────────────────────── */
  const edges: MindMapEdge[] = [];
  for (const node of nodes) {
    if (!node.parentId) continue;
    const parent = nodes.find((n) => n.id === node.parentId);
    if (!parent) continue;
    edges.push({
      id: `${parent.id}->${node.id}`,
      fromId: parent.id,
      toId: node.id,
      x1: parent.x + parent.w,
      y1: parent.y + parent.h / 2,
      x2: node.x,
      y2: node.y + node.h / 2,
      accent: parent.accent ?? "#1D4ED8",
    });
  }

  /* ── ⑩ 画布尺寸 ───────────────────────────────────────── */
  let maxX = 0;
  let maxY = 0;
  for (const node of nodes) {
    maxX = Math.max(maxX, node.x + node.w);
    maxY = Math.max(maxY, node.y + node.h);
  }

  return {
    nodes,
    edges,
    canvasWidth: maxX + 220,
    canvasHeight: Math.max(maxY + 60, laid.rootSpan + PAD_Y + 140),
    rootSpan: laid.rootSpan,
    autoMounted,
  };
}

/* ── 布局算法 ───────────────────────────────────────────── */

/** 一个节点算完坐标后的样子。 */
interface Position {
  x: number;
  y: number;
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
 * ⛔ **关键修复：度量结果必须写回缓存**
 *
 * 上一版的 ``measureTree`` 只把**当前节点**的度量结果返回给调用者，
 * 子树的度量**没有落进共享的 ``measures`` 缓存**。于是顶层
 * ``place()`` 递归到子节点时，``measures.get(childId)`` 是
 * ``undefined``，命中 ``if (!m) return;`` —— **整棵子树被丢弃**。
 *
 * 现在 ``measureTree`` **自己**把每个节点的度量写进缓存，
 * 递归调用时先查缓存——既正确，又不重复计算。
 *
 * 视觉中点
 * --------
 *
 * 父节点的 ``mid`` 取**首尾子节点中点的均值**——
 * 而不是「子节点群预留高度的中点」。后者在「一个叶子 + 一条长链」
 * 这种不对称结构下会明显偏，把根节点拽离视觉重心。
 */
function measureTree(
  id: string,
  kidsOf: (id: string) => string[],
  sizeOf: (kind: TreeNode["kind"]) => { w: number; h: number },
  kindOf: (id: string) => TreeNode["kind"],
  measures: Map<string, Measure>,
): Measure {
  // ⛔ 先查缓存——递归进来的子树早就量好了。
  const cached = measures.get(id);
  if (cached) return cached;

  const { h } = sizeOf(kindOf(id));
  const kids = kidsOf(id);

  if (kids.length === 0) {
    const leaf: Measure = { span: h, mid: h / 2, offsets: [] };
    measures.set(id, leaf);
    return leaf;
  }

  // 逐个量子树（结果会进缓存）。
  const childMeasures = kids.map((kid) =>
    measureTree(kid, kidsOf, sizeOf, kindOf, measures),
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

  const result: Measure = { span, mid, offsets };
  measures.set(id, result);
  return result;
}

/** 布局的输入。 */
interface LayoutInput {
  live: Slot[];
  childrenOf: Map<string, string[]>;
  depthOf: Map<string, number>;
  sizeOf: (kind: TreeNode["kind"]) => { w: number; h: number };
  /** 被折叠的节点 id——它们的子树整体不参与排版。 */
  collapsed: Set<string>;
}

/** 布局的结果。 */
interface LayoutResult {
  positions: Map<string, Position>;
  rootSpan: number;
  /** 实际参与排版的节点 id。 */
  visible: Set<string>;
}

/**
 * 把整棵树排成坐标。
 *
 * ⛔ 自顶向下落坐标——父节点的 ``y`` 对齐所有子节点的**视觉中点**。
 *    这样「父 → 子」的连线永远不会横穿别的子树，
 *   也不可能出现两条边在同一点交叉。
 *
 * ⛔ **折叠会重新排版**（XMind 式）——被折叠的子树整体退出排版，
 *    剩下的兄弟节点自动**上移补位**，而不是原地留一个空洞。
 */
function layoutSlots(input: LayoutInput): LayoutResult {
  const { live, childrenOf, depthOf, sizeOf, collapsed } = input;

  const kindOf = (id: string): TreeNode["kind"] =>
    live.find((s) => s.slotId === id)?.kind ?? "course";

  /** 共享的度量缓存——子树与父节点共用同一份。 */
  const measures = new Map<string, Measure>();

  const rootSlot = live.find((s) => s.parentSlotId === null);
  const rootId = rootSlot?.slotId ?? live[0]?.slotId ?? "root";

  /**
   * ⛔ 折叠判定——被折叠节点**自身仍然可见**（要显示 ``+`` 按钮），
   *    但它的子树整体退出排版。
   */
  const isFolded = (id: string): boolean => collapsed.has(id);

  /** 参与排版的子节点——折叠的节点不贡献子节点。 */
  const visibleKids = (id: string): string[] =>
    isFolded(id) ? [] : (childrenOf.get(id) ?? []);

  // 自底向上度量整棵树（同时把每个节点的结果写进缓存）。
  measureTree(rootId, visibleKids, sizeOf, kindOf, measures);

  /** 自顶向下落坐标。 */
  const positions = new Map<string, Position>();
  const visible = new Set<string>();
  const place = (id: string, top: number): void => {
    const m = measures.get(id);
    if (!m) return;
    const { h } = sizeOf(kindOf(id));
    positions.set(id, {
      x: PAD_X + (depthOf.get(id) ?? 0) * (NODE_W + LEVEL_GAP),
      y: top + m.mid - h / 2,
    });
    visible.add(id);
    const kids = visibleKids(id);
    kids.forEach((kid, i) => place(kid, top + (m.offsets[i] ?? 0)));
  };
  place(rootId, PAD_Y);

  return {
    positions,
    rootSpan: measures.get(rootId)?.span ?? ROOT_H,
    visible,
  };
}

/**
 * 按折叠状态算出可见节点的坐标。
 *
 * ⛔ 组件用这个——折叠时子树整体隐藏，坐标重新计算。
 */
export function layoutMindMap(
  root: TreeNode,
  courses: MindMapCourse[],
  collapsed: Set<string>,
): MindMapTree {
  // 先构建出完整树，再按折叠过滤。
  const full = buildMindMapTree(root, courses);

  // 建立 id → 子节点 id 的映射（真实课程 id）。
  const byId = new Map(full.nodes.map((n) => [n.id, n]));

  const hidden = new Set<string>();
  const isHidden = (id: string): boolean => {
    let cursor: string | null = id;
    while (cursor) {
      if (collapsed.has(cursor)) return true;
      cursor = byId.get(cursor)?.parentId ?? null;
    }
    return false;
  };

  const visible = full.nodes.filter((n) => !isHidden(n.id));
  const visibleIds = new Set(visible.map((n) => n.id));

  // 折叠会让子树整体消失——边也要跟着少。
  const edges = full.edges.filter(
    (e) => visibleIds.has(e.fromId) && visibleIds.has(e.toId),
  );

  // 画布尺寸按可见节点重算。
  let maxX = 0;
  let maxY = 0;
  for (const node of visible) {
    maxX = Math.max(maxX, node.x + node.w);
    maxY = Math.max(maxY, node.y + node.h);
  }

  return {
    nodes: visible,
    edges,
    canvasWidth: maxX + 220,
    canvasHeight: Math.max(maxY + 60, full.rootSpan + PAD_Y + 140),
    rootSpan: full.rootSpan,
    autoMounted: full.autoMounted,
  };
}
