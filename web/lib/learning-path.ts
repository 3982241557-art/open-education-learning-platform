/**
 * 学习链路 · 年级阶段与分支拓扑
 * =============================
 *
 * 课程知识图谱的**唯一配置源**。
 *
 * 设计原则
 * --------
 *
 * 1. **按真实年级分段**——严格对应国内现行中小学数学教材
 *    （人教版 / 新课标）的学段顺序，每一段有明确的「主干」；
 * 2. **按先修关系分支**——每个节点声明它的**父节点**，连线用
 *    平滑贝塞尔曲线从父节点右侧连到子节点左侧；
 * 3. **一课不漏**——``courses-manifest.json`` 里的每一课都必须
 *    在此挂载。挂载新课时只需加一条记录，拓扑自动延展。
 *
 * 拓扑速览
 * --------
 *
 * .. code-block:: text
 *
 *   阶段 1 · 小学高段衔接（算术结构）
 *     004 分数与分工 ─┬─→ 009 最小公倍数
 *                    └─→ 007 质因数分解 ─→ 009 最小公倍数
 *
 *   阶段 2 · 七年级上（有理数与代数方程）
 *     003 数轴与时间（枢纽）
 *       ├─→ 001 正负数 ─┬─→ 002 绝对值
 *       │               └─→ 013 有理数乘方 ─→ 006 科学计数法
 *       ├─→ 006 科学计数法
 *       └─→ 011 等式 ─→ 014 移项变号 ─→ 015 系数化为一
 *
 *   阶段 3 · 七年级下（方程组 / 坐标系 / 几何）
 *     011 等式 ─→ 014 移项变号 ─→ 016 消元法
 *     003 数轴 ─→ 017 平面直角坐标系
 *     018 对顶角 ─→ 019 平行线的性质 ─→ 020 三角形内角和
 *
 *   阶段 4 · 八 / 九年级进阶（实数扩充与二次变形）
 *     002 绝对值 ─→ 005 根号
 *     015 系数化为一 ─→ 012 配方法
 *
 *   阶段 5 · 跨阶思维拓展（博弈与复杂系统）
 *     011 等式 ─→ 010 纳什均衡
 */

/** 一个学段阶段。 */
export interface LearningStage {
  /** 阶段稳定 id。 */
  id: string;
  /** 阶段序号（从 1 开始，决定由左到右的顺序）。 */
  order: number;
  /** 阶段标题（简体）。 */
  titleZh: string;
  /** 阶段标题（英文）。 */
  titleEn: string;
  /** 阶段副题——一句话说明这一段在数学体系里的位置。 */
  noteZh: string;
  /** 阶段副题（英文）。 */
  noteEn: string;
}

/**
 * 一个课程节点。
 *
 * ⛔ ``courseId`` 必须对应 ``courses-manifest.json`` 里的 ``id``。
 */
export interface LearningNode {
  /** 课程 id。 */
  courseId: string;
  /** 所属阶段 id。 */
  stageId: string;
  /**
   * 父节点 id（前置知识）。
   *
   * - 有值 → 从该节点**右侧**拉一条贝塞尔曲线连过来；
   * - 为空 → 该节点是这一段主干的**起点**。
   */
  parentId: string | null;
  /**
   * 同一阶段内的纵向次序。
   *
   * 决定节点在阶段列里的上下位置（越小越靠上）。
   */
  row: number;
}

/** 学段阶段。 */
export const LEARNING_STAGES: LearningStage[] = [
  {
    id: "stage-arithmetic",
    order: 1,
    titleZh: "小学高段衔接",
    titleEn: "Primary Bridge",
    noteZh: "数感与算术结构",
    noteEn: "Number sense and arithmetic structure",
  },
  {
    id: "stage-grade7a",
    order: 2,
    titleZh: "七年级上",
    titleEn: "Grade 7 · Term 1",
    noteZh: "有理数与代数方程",
    noteEn: "Rational numbers and equations",
  },
  {
    id: "stage-grade7b",
    order: 3,
    titleZh: "七年级下",
    titleEn: "Grade 7 · Term 2",
    noteZh: "方程组、坐标系与几何逻辑",
    noteEn: "Systems, coordinates and geometric logic",
  },
  {
    id: "stage-advance",
    order: 4,
    titleZh: "八 / 九年级进阶",
    titleEn: "Grades 8–9",
    noteZh: "实数扩充与二次变形",
    noteEn: "Extending the reals and quadratic forms",
  },
  {
    id: "stage-horizon",
    order: 5,
    titleZh: "跨阶思维拓展",
    titleEn: "Cross-Grade Extensions",
    noteZh: "博弈与复杂系统",
    noteEn: "Games and complex systems",
  },
];

/**
 * 课程节点拓扑。
 *
 * ⛔ **每一课都必须在这里出现**——``scripts/verify-learning-path.mjs``
 *    会核对 ``courses-manifest.json`` 与本表是否严格一致。
 */
export const LEARNING_NODES: LearningNode[] = [
  // ── 阶段 1 · 小学高段衔接 ──
  {
    courseId: "course-004",
    stageId: "stage-arithmetic",
    parentId: null,
    row: 1,
  },
  {
    courseId: "course-007",
    stageId: "stage-arithmetic",
    parentId: "course-004",
    row: 2,
  },
  {
    courseId: "course-009",
    stageId: "stage-arithmetic",
    parentId: "course-007",
    row: 3,
  },

  // ── 阶段 2 · 七年级上 ──
  // 数轴是这一段的枢纽——一切「有方向」的量都从这里长出来。
  {
    courseId: "course-003",
    stageId: "stage-grade7a",
    parentId: null,
    row: 1,
  },
  {
    courseId: "course-001",
    stageId: "stage-grade7a",
    parentId: "course-003",
    row: 2,
  },
  {
    courseId: "course-002",
    stageId: "stage-grade7a",
    parentId: "course-001",
    row: 3,
  },
  {
    courseId: "course-013",
    stageId: "stage-grade7a",
    parentId: "course-001",
    row: 4,
  },
  {
    courseId: "course-006",
    stageId: "stage-grade7a",
    parentId: "course-013",
    row: 5,
  },
  {
    courseId: "course-011",
    stageId: "stage-grade7a",
    parentId: "course-003",
    row: 6,
  },
  {
    courseId: "course-014",
    stageId: "stage-grade7a",
    parentId: "course-011",
    row: 7,
  },
  {
    courseId: "course-015",
    stageId: "stage-grade7a",
    parentId: "course-014",
    row: 8,
  },

  // ── 阶段 3 · 七年级下 ──
  {
    courseId: "course-016",
    stageId: "stage-grade7b",
    parentId: "course-014",
    row: 1,
  },
  {
    courseId: "course-017",
    stageId: "stage-grade7b",
    parentId: "course-003",
    row: 2,
  },
  {
    courseId: "course-018",
    stageId: "stage-grade7b",
    parentId: null,
    row: 3,
  },
  {
    courseId: "course-019",
    stageId: "stage-grade7b",
    parentId: "course-018",
    row: 4,
  },
  {
    courseId: "course-020",
    stageId: "stage-grade7b",
    parentId: "course-019",
    row: 5,
  },

  // ── 阶段 4 · 八 / 九年级进阶 ──
  {
    courseId: "course-005",
    stageId: "stage-advance",
    parentId: "course-002",
    row: 1,
  },
  {
    courseId: "course-012",
    stageId: "stage-advance",
    parentId: "course-015",
    row: 2,
  },

  // ── 阶段 5 · 跨阶思维拓展 ──
  {
    courseId: "course-010",
    stageId: "stage-horizon",
    parentId: "course-011",
    row: 1,
  },
];

/**
 * 未来学段延展占位。
 *
 * ⛔ 这些**不是课程**——它们是「这套图谱还没走完」的视觉声明。
 *    虚线、半透明、极淡，一眼看出是留白而不是缺课。
 */
export interface FutureBranch {
  /** 稳定 id。 */
  id: string;
  /** 标签（简体）。 */
  labelZh: string;
  /** 标签（英文）。 */
  labelEn: string;
  /** 从哪个已上架课程的右侧引出。 */
  fromCourseId: string;
  /** 纵向位置（0–1，相对于画布高度）。 */
  ratio: number;
}

export const FUTURE_BRANCHES: FutureBranch[] = [
  {
    id: "future-functions",
    labelZh: "八 / 九年级 · 函数与图像（延展中）",
    labelEn: "Grades 8–9 · Functions and Graphs (in progress)",
    fromCourseId: "course-017",
    ratio: 0.2,
  },
  {
    id: "future-statistics",
    labelZh: "概率与统计推断（延展中）",
    labelEn: "Probability and Statistical Inference (in progress)",
    fromCourseId: "course-006",
    ratio: 0.52,
  },
  {
    id: "future-calculus",
    labelZh: "高中数学 · 微积分与空间结构（延展中）",
    labelEn: "Senior Maths · Calculus and Spatial Structure (in progress)",
    fromCourseId: "course-012",
    ratio: 0.82,
  },
];

/** 拿到某阶段的 id。 */
export function stageById(id: string): LearningStage | undefined {
  return LEARNING_STAGES.find((stage) => stage.id === id);
}

/** 拿到某课程的节点配置。 */
export function nodeByCourseId(
  courseId: string,
): LearningNode | undefined {
  return LEARNING_NODES.find((node) => node.courseId === courseId);
}
