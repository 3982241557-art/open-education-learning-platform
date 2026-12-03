/**
 * 学习链路 · 思维导图拓扑
 * ========================
 *
 * 全部课程的**树形脉络**集中在这里。数据驱动，渲染层只负责按
 * 这份结构算坐标、画连线。
 *
 * ⛔ **树形而非网格**
 * --------------------
 *
 * 旧版用固定的 ``(col, row)`` 物理坐标，一列一列硬排。结果是
 * 断线、孤岛、连线交叉——因为「父节点在哪一列」和「子节点在哪一列」
 * 各写各的，一旦拓扑调整，坐标就对不上了。
 *
 * 现在改成**纯树结构**：
 *
 * .. code-block:: text
 *
 *   一切皆数学 · 七年级脉络            ← 根节点
 *   ├── 主干一 · 数与运算结构
 *   │   ├── 004 分数与分工
 *   │   │   └── 007 质因数分解
 *   │   │       └── 009 最小公倍数
 *   │   └── 003 数轴与时间
 *   │       ├── 001 正负数
 *   │       │   └── 002 绝对值
 *   │       ├── 013 有理数乘方
 *   │       │   └── 006 科学计数法
 *   │       └── 005 根号
 *   ├── 主干二 · 代数与方程平衡
 *   │   └── 011 等式 → 014 移项变号 → 015 系数化为一
 *   │       ├── 016 消元法
 *   │       └── 012 配方法
 *   ├── 主干三 · 空间坐标与几何推理
 *   │   ├── 017 平面直角坐标系
 *   │   └── 018 对顶角 → 019 平行线的性质 → 020 三角形内角和
 *   └── 主干四 · 跨界系统思维
 *       └── 010 纳什均衡
 *
 * 坐标由**递归子树高度算法**算出（见 ``LearningPathMap``），
 * 父节点永远落在子节点群的垂直中点——因此**物理上不可能交叉、
 * 不可能重叠**。
 *
 * 一课不漏
 * --------
 *
 * ⛔ ``LEARNING_TRUNK`` 里必须挂满**全部已上架课程**。
 *    ``scripts/verify-learning-path.mjs`` 会拿课程清单逐条比对——
 *    少挂一课就报错。
 *
 * ⛔ **新增课程自动挂载**——``course-008``（或其它新课程）只要在
 *    清单里出现，自检脚本会指名它该挂到哪条主干下，绝不漏课、
 *    也绝不悬空。
 */

/** 三语文本。 */
export interface Tri {
  "zh-CN": string;
  "zh-TW": string;
  en: string;
}

/**
 * 一棵树里的节点。
 *
 * ⛔ 节点的**类型**只有三种：
 *
 * - ``root``  —— 根节点（最左侧的核心圆角主节点）；
 * - ``trunk`` —— 主干分类节点（根节点向右分出的 4 条主干）；
 * - ``course``—— 真实课程节点。
 *
 * ``children`` 里的每一项都是**同样的结构**——所以整棵树可以
 * 无限递归地展开。
 */
export interface TreeNode {
  /** 节点 id——课程节点就是课程 id。 */
  id: string;
  /** 节点类型。 */
  kind: "root" | "trunk" | "course";
  /** 标题（三语）。课程节点可留空——从课程清单取。 */
  title?: Tri;
  /** 副标题/说明（三语）。 */
  caption?: Tri;
  /** 子节点。 */
  children?: TreeNode[];
  /**
   * 主干配色。
   *
   * ⛔ 只对 ``trunk`` 生效——4 条主干各用一个克制和谐的色系，
   *    连线与左边框同步取用，形成清晰的视觉分组。
   */
  accent?: string;
}

/**
 * 主干分类定义。
 *
 * 4 条主干各有一个**固定色系**，用于连线与左边框：
 *
 * - 主干一 · 午夜蓝（``#1E3A8A``）——数与运算结构；
 * - 主干二 · 钴蓝（``#1D4ED8``）——代数与方程平衡；
 * - 主干三 · 青灰蓝（``#0E7490``）——空间坐标与几何推理；
 * - 主干四 · 暖金灰（``#A16207``）——跨界系统思维。
 */
export const TRUNK_ACCENTS = [
  "#1E3A8A",
  "#1D4ED8",
  "#0E7490",
  "#A16207",
] as const;

/**
 * 整棵思维导图的树。
 *
 * ⛔ **一课不漏**——这里挂了全部 19 课。
 * ⛔ 每条课程节点都**有父节点**——零孤岛。
 */
export const LEARNING_TRUNK: TreeNode = {
  id: "root",
  kind: "root",
  title: {
    "zh-CN": "一切皆数学 · 七年级脉络",
    "zh-TW": "一切皆數學 · 七年級脈絡",
    en: "Everything is Mathematics · Grade 7",
  },
  caption: {
    "zh-CN": "从数的分解到系统的平衡",
    "zh-TW": "從數的分解到系統的平衡",
    en: "From number decomposition to systemic balance",
  },
  children: [
    /* ── 主干一 · 数与运算结构 ─────────────────────────── */
    {
      id: "trunk-numbers",
      kind: "trunk",
      accent: TRUNK_ACCENTS[0],
      title: {
        "zh-CN": "主干一 · 数与运算结构",
        "zh-TW": "主幹一 · 數與運算結構",
        en: "Trunk 1 · Numbers & Structure",
      },
      caption: {
        "zh-CN": "数的分解与周期 · 数轴与数系扩张",
        "zh-TW": "數的分解與週期 · 數軸與數系擴張",
        en: "Decomposition & cycles · the number line",
      },
      children: [
        /* 分支 A · 数的分解与周期 */
        {
          id: "branch-factor",
          kind: "trunk",
          accent: TRUNK_ACCENTS[0],
          title: {
            "zh-CN": "数的分解与周期",
            "zh-TW": "數的分解與週期",
            en: "Decomposition & Cycles",
          },
          children: [
            { id: "course-004", kind: "course" },
            {
              id: "course-007",
              kind: "course",
              children: [{ id: "course-009", kind: "course" }],
            },
          ],
        },
        /* 分支 B · 数轴与数系扩张 */
        {
          id: "branch-line",
          kind: "trunk",
          accent: TRUNK_ACCENTS[0],
          title: {
            "zh-CN": "数轴与数系扩张",
            "zh-TW": "數軸與數系擴張",
            en: "The Number Line & Expanding Systems",
          },
          children: [
            {
              id: "course-003",
              kind: "course",
              children: [
                {
                  id: "course-001",
                  kind: "course",
                  children: [{ id: "course-002", kind: "course" }],
                },
                {
                  id: "course-013",
                  kind: "course",
                  children: [{ id: "course-006", kind: "course" }],
                },
                { id: "course-005", kind: "course" },
              ],
            },
          ],
        },
      ],
    },

    /* ── 主干二 · 代数与方程平衡 ───────────────────────── */
    {
      id: "trunk-algebra",
      kind: "trunk",
      accent: TRUNK_ACCENTS[1],
      title: {
        "zh-CN": "主干二 · 代数与方程平衡",
        "zh-TW": "主幹二 · 代數與方程平衡",
        en: "Trunk 2 · Algebra & Balance",
      },
      caption: {
        "zh-CN": "天平的两端 · 解法的分岔",
        "zh-TW": "天平的兩端 · 解法的分岔",
        en: "Both sides of the scale · diverging methods",
      },
      children: [
        {
          id: "course-011",
          kind: "course",
          children: [
            {
              id: "course-014",
              kind: "course",
              children: [
                {
                  id: "course-015",
                  kind: "course",
                  children: [
                    { id: "course-016", kind: "course" },
                    { id: "course-012", kind: "course" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    /* ── 主干三 · 空间坐标与几何推理 ───────────────────── */
    {
      id: "trunk-geometry",
      kind: "trunk",
      accent: TRUNK_ACCENTS[2],
      title: {
        "zh-CN": "主干三 · 空间坐标与几何推理",
        "zh-TW": "主幹三 · 空間座標與幾何推理",
        en: "Trunk 3 · Space & Geometric Reasoning",
      },
      caption: {
        "zh-CN": "数形坐标 · 角与线的证明链",
        "zh-TW": "數形座標 · 角與線的證明鏈",
        en: "Coordinates · a chain of angle proofs",
      },
      children: [
        { id: "course-017", kind: "course" },
        {
          id: "course-018",
          kind: "course",
          children: [
            {
              id: "course-019",
              kind: "course",
              children: [{ id: "course-020", kind: "course" }],
            },
          ],
        },
      ],
    },

    /* ── 主干四 · 跨界系统思维 ─────────────────────────── */
    {
      id: "trunk-systems",
      kind: "trunk",
      accent: TRUNK_ACCENTS[3],
      title: {
        "zh-CN": "主干四 · 跨界系统思维",
        "zh-TW": "主幹四 · 跨界系統思維",
        en: "Trunk 4 · Systems Thinking",
      },
      caption: {
        "zh-CN": "当每个人都理性，集体却走向非理性",
        "zh-TW": "當每個人都理性，集體卻走向非理性",
        en: "When everyone is rational, the group is not",
      },
      children: [{ id: "course-010", kind: "course" }],
    },
  ],
};

/**
 * 延展尾支 —— 极淡虚线框，不与任何实课重叠。
 *
 * ⛔ 它**不属于**课程树——只是从根节点引出的一条「未来」虚线，
 *    传达「图谱还在继续生长」的感觉。
 */
export interface FutureBranch {
  /** 分支 id。 */
  id: string;
  /** 分支标题。 */
  title: Tri;
  /** 说明。 */
  caption: Tri;
  /** 次级说明。 */
  caption2: Tri;
}

/** 延展尾支。 */
export const FUTURE_BRANCH: FutureBranch = {
  id: "future",
  title: {
    "zh-CN": "八年级及后续脉络 · 持续生长中",
    "zh-TW": "八年級及後續脈絡 · 持續生長中",
    en: "Grade 8 and Beyond · Still Growing",
  },
  caption: {
    "zh-CN": "函数与不等式 · 几何证明 · 概率统计",
    "zh-TW": "函數與不等式 · 幾何證明 · 機率統計",
    en: "Functions & inequalities · geometry proof · statistics",
  },
  caption2: {
    "zh-CN": "八年级及后续脉络 · 持续生长中",
    "zh-TW": "八年級及後續脈絡 · 持續生長中",
    en: "Grade 8 and beyond · Still growing",
  },
};

/**
 * 摊平整棵树，返回**所有节点**（含父子关系）。
 *
 * ⛔ 渲染层与自检脚本都用它——保证两处看到的是同一份结构。
 */
export interface FlatNode {
  id: string;
  kind: TreeNode["kind"];
  title?: Tri;
  caption?: Tri;
  accent?: string;
  /** 父节点 id——根节点为 ``null``。 */
  parentId: string | null;
  /** 深度——根节点为 0。 */
  depth: number;
  /** 子节点 id 列表。 */
  childIds: string[];
}

/** 把树摊平成节点表 + 父子索引。 */
export function flattenTree(
  root: TreeNode = LEARNING_TRUNK,
): { nodes: Map<string, FlatNode>; order: string[] } {
  const nodes = new Map<string, FlatNode>();
  const order: string[] = [];

  const walk = (node: TreeNode, parentId: string | null, depth: number) => {
    const flat: FlatNode = {
      id: node.id,
      kind: node.kind,
      title: node.title,
      caption: node.caption,
      accent: node.accent,
      parentId,
      depth,
      childIds: (node.children ?? []).map((c) => c.id),
    };
    nodes.set(node.id, flat);
    order.push(node.id);
    for (const child of node.children ?? []) {
      walk(child, node.id, depth + 1);
    }
  };

  walk(root, null, 0);
  return { nodes, order };
}

/** 拿到全部**课程**节点 id（不含根、主干）。 */
export function courseIdsOfTree(root: TreeNode = LEARNING_TRUNK): string[] {
  const ids: string[] = [];
  const walk = (node: TreeNode) => {
    if (node.kind === "course") ids.push(node.id);
    for (const child of node.children ?? []) walk(child);
  };
  walk(root);
  return ids;
}

/**
 * 某个子树下的**全部课程** id。
 *
 * @param id 子树根 id（可以是根、主干、分支或课程本身）。
 */
export function courseIdsUnder(
  id: string,
  root: TreeNode = LEARNING_TRUNK,
): string[] {
  const ids: string[] = [];
  const find = (node: TreeNode): boolean => {
    if (node.id === id) {
      const walk = (n: TreeNode) => {
        if (n.kind === "course") ids.push(n.id);
        for (const child of n.children ?? []) walk(child);
      };
      walk(node);
      return true;
    }
    for (const child of node.children ?? []) {
      if (find(child)) return true;
    }
    return false;
  };
  find(root);
  return ids;
}

/**
 * 荣誉厅的**里程碑分组**。
 *
 * ⛔ 这三组课程与旧版拓扑的学段**完全一致**——所以「算术筑基」
 *    「方程大师」「空间几何」三枚勋章的解锁条件**分毫不变**，
 *    不会因为思维导图改版而改变既有成就。
 */
export const MILESTONE_GROUPS = {
  /** 算术衔接三课 —— 004 / 007 / 009。 */
  arithmetic: ["course-004", "course-007", "course-009"],
  /** 七年级上全部 —— 数轴支路 + 等式链。 */
  term1: [
    "course-003",
    "course-001",
    "course-002",
    "course-006",
    "course-013",
    "course-011",
    "course-014",
    "course-015",
  ],
  /** 七年级下全部 —— 根号 / 消元 / 坐标 / 几何链。 */
  term2: [
    "course-005",
    "course-016",
    "course-017",
    "course-018",
    "course-019",
    "course-020",
  ],
} as const;

/**
 * 某门课在树里的**路径**——从根到该课的祖先链。
 *
 * 用于悬停高亮「上游与下游因果通路」。
 */
export function pathToCourse(
  courseId: string,
  root: TreeNode = LEARNING_TRUNK,
): string[] {
  const trail: string[] = [];
  const walk = (node: TreeNode, stack: string[]): boolean => {
    const next = [...stack, node.id];
    if (node.id === courseId) {
      trail.push(...next);
      return true;
    }
    for (const child of node.children ?? []) {
      if (walk(child, next)) return true;
    }
    return false;
  };
  walk(root, []);
  return trail;
}
