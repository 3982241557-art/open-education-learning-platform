/**
 * 学习链路 · 拓扑配置
 * ====================
 *
 * 全部课程的**学段归属与先修关系**都集中在这里。新增课程时只
 * 需要在 ``LEARNING_NODES`` 里挂一条记录——它落在哪个学段、
 * 站在第几列第几行——图谱就会自动把它接上。
 *
 * ⛔ **零重叠硬约束**
 *
 * 每个节点都必须拥有**唯一的** ``(col, row)`` 坐标。任何两个节点
 * 都不允许站在同一格子里。``scripts/verify-learning-path.mjs`` 会
 * 逐格核对这条红线。
 *
 * ⛔ **列标题安全区**
 *
 * 画布最上方 ``HEADER_H`` 像素是**学段标题的专属安全区**。课程
 * 节点一律从 ``HEADER_H + 28`` 像素以下开始排布，任何节点都压
 * 不到标题上。
 *
 * 学段编排（严格对照国内人教版七年级真实脉络）
 * ---------------------------------------------
 *
 * ============== ==================================================
 * 学段 1        算术衔接——分数 / 质因数分解 / 最小公倍数
 * 学段 2        七年级上——数与方程（数轴枢纽 + 等式分支）
 * 学段 3        七年级下——实数、方程组、坐标系与几何逻辑
 * 学段 4        思维延伸——配方法与博弈
 * 延展尾列      八年级及以后——尚未开设，以轻盈虚线框克制呈现
 * ============== ==================================================
 */

/** 三语文本。 */
export interface Tri {
  "zh-CN": string;
  "zh-TW": string;
  en: string;
}

/** 一个学段。 */
export interface LearningStage {
  /** 阶段 key。 */
  key: string;
  /** 阶段顺序——从左到右。 */
  order: number;
  /** 阶段标题。 */
  title: Tri;
  /** 阶段副标。 */
  caption: Tri;
}

/**
 * 一课在图谱中的位置。
 *
 * ⛔ ``col`` 与 ``row`` 是**物理坐标**——布局层直接按它排版，
 *    绝不二次计算，从根本上杜绝节点互相压字。
 */
export interface LearningNode {
  /** 课程 id。 */
  courseId: string;
  /** 所属学段 key。 */
  stage: string;
  /** 横向列号——从 0 开始，向右生长。 */
  col: number;
  /** 纵向行号——从 0 开始，向下生长。 */
  row: number;
  /** 父节点——前置课程 id。 */
  parent?: string;
}

/** 学段定义。 */
export const LEARNING_STAGES: LearningStage[] = [
  {
    key: "primary",
    order: 1,
    title: {
      "zh-CN": "算术衔接",
      "zh-TW": "算術銜接",
      en: "Arithmetic Bridge",
    },
    caption: {
      "zh-CN": "分数 · 质因数 · 公倍数",
      "zh-TW": "分數 · 質因數 · 公倍數",
      en: "Fractions, prime factors, common multiples",
    },
  },
  {
    key: "g7a",
    order: 2,
    title: {
      "zh-CN": "七年级上",
      "zh-TW": "七年級上",
      en: "Grade 7 · Term 1",
    },
    caption: {
      "zh-CN": "有理数与代数方程",
      "zh-TW": "有理數與代數方程",
      en: "Rationals and algebraic equations",
    },
  },
  {
    key: "g7b",
    order: 3,
    title: {
      "zh-CN": "七年级下",
      "zh-TW": "七年級下",
      en: "Grade 7 · Term 2",
    },
    caption: {
      "zh-CN": "实数 · 方程组 · 几何逻辑",
      "zh-TW": "實數 · 方程組 · 幾何邏輯",
      en: "Reals, systems and geometric logic",
    },
  },
  {
    key: "think",
    order: 4,
    title: {
      "zh-CN": "思维延伸",
      "zh-TW": "思維延伸",
      en: "Beyond the Syllabus",
    },
    caption: {
      "zh-CN": "配方法与博弈",
      "zh-TW": "配方法與博弈",
      en: "Completing the square and games",
    },
  },
];

/**
 * 节点拓扑。
 *
 * ⛔ **全部已上架课程都在这里**——一课不漏。
 * ⛔ 每个 ``(col, row)`` 组合全局唯一。
 */
export const LEARNING_NODES: LearningNode[] = [
  // ── 学段 1 · 算术衔接（col 0–2）─────────────────────────────
  { courseId: "course-004", stage: "primary", col: 0, row: 0 },
  { courseId: "course-007", stage: "primary", col: 1, row: 0, parent: "course-004" },
  { courseId: "course-009", stage: "primary", col: 2, row: 0, parent: "course-007" },

  // ── 学段 2 · 七年级上（col 3–7）────────────────────────────
  { courseId: "course-003", stage: "g7a", col: 3, row: 0 },
  { courseId: "course-001", stage: "g7a", col: 4, row: 0, parent: "course-003" },
  { courseId: "course-002", stage: "g7a", col: 4, row: 1, parent: "course-003" },
  { courseId: "course-006", stage: "g7a", col: 4, row: 2, parent: "course-003" },
  { courseId: "course-013", stage: "g7a", col: 4, row: 3, parent: "course-003" },
  { courseId: "course-011", stage: "g7a", col: 5, row: 0, parent: "course-001" },
  { courseId: "course-014", stage: "g7a", col: 6, row: 0, parent: "course-011" },
  { courseId: "course-015", stage: "g7a", col: 7, row: 0, parent: "course-014" },

  // ── 学段 3 · 七年级下（col 8–10）───────────────────────────
  { courseId: "course-005", stage: "g7b", col: 8, row: 0, parent: "course-006" },
  { courseId: "course-016", stage: "g7b", col: 8, row: 1, parent: "course-015" },
  { courseId: "course-017", stage: "g7b", col: 8, row: 2, parent: "course-003" },
  { courseId: "course-018", stage: "g7b", col: 8, row: 3 },
  { courseId: "course-019", stage: "g7b", col: 9, row: 0, parent: "course-018" },
  { courseId: "course-020", stage: "g7b", col: 10, row: 0, parent: "course-019" },

  // ── 学段 4 · 思维延伸（col 11–12）──────────────────────────
  { courseId: "course-012", stage: "think", col: 11, row: 0, parent: "course-015" },
  { courseId: "course-010", stage: "think", col: 12, row: 0, parent: "course-012" },
];

/**
 * 未来延展尾列。
 *
 * ⛔ 这些是**尚未开设**的学段——以极淡虚线自然延展，传达
 *    「整套图谱远未止步」的感觉。
 * ⛔ 它**独占一列空间**，绝不悬浮叠压在任何课程节点上。
 */
export interface FutureBranch {
  /** 分支 id。 */
  id: string;
  /** 分支标题。 */
  title: Tri;
  /** 状态说明。 */
  caption: Tri;
  /** 横向列号——紧接最后一列之后。 */
  col: number;
  /** 纵向行号。 */
  row: number;
}

/** 未来延展分支。 */
export const FUTURE_BRANCHES: FutureBranch[] = [
  {
    id: "grade8",
    title: {
      "zh-CN": "八年级 · 持续演进中",
      "zh-TW": "八年級 · 持續演進中",
      en: "Grade 8 · Evolving",
    },
    caption: {
      "zh-CN": "函数 · 不等式 · 数据分析",
      "zh-TW": "函數 · 不等式 · 數據分析",
      en: "Functions, inequalities, data analysis",
    },
    col: 13,
    row: 0,
  },
  {
    id: "grade9",
    title: {
      "zh-CN": "九年级 · 持续演进中",
      "zh-TW": "九年級 · 持續演進中",
      en: "Grade 9 · Evolving",
    },
    caption: {
      "zh-CN": "二次函数 · 圆与概率",
      "zh-TW": "二次函數 · 圓與機率",
      en: "Quadratics, circles and probability",
    },
    col: 13,
    row: 1,
  },
  {
    id: "senior",
    title: {
      "zh-CN": "高中数学 · 持续演进中",
      "zh-TW": "高中數學 · 持續演進中",
      en: "Senior Secondary · Evolving",
    },
    caption: {
      "zh-CN": "微积分与空间结构",
      "zh-TW": "微積分與空間結構",
      en: "Calculus and spatial structure",
    },
    col: 13,
    row: 2,
  },
];

/** 拿到某学段的全部节点。 */
export function nodesOfStage(stageKey: string): LearningNode[] {
  return LEARNING_NODES.filter((n) => n.stage === stageKey);
}
