#!/usr/bin/env node
/**
 * 生成 30 秒数学可视化短片的数据文件
 * ==================================
 *
 * 输出 ``web/public/data/viz-courses.json``。
 *
 * 为什么用脚本生成而不是手写 JSON
 * ------------------------------
 *
 * 数据里有大量**重复结构**——四幕节奏、cue 时间窗、三语标签。
 * 手写 JSON 极易出现「某一集的第三幕起止时间和别的集对不上」这种
 * 静默错误。脚本生成可以保证所有集的结构**完全一致**。
 *
 * 内容来源
 * --------
 *
 * - **001 · 原点平移与相对损益** —— 严格按用户提供的真实脚本；
 * - **002 · 舒适区的几何学** —— 沿用 ``lib/flagship-editorial.ts`` 里
 *   已经审定的「指数增长 × 舒适区」内容；
 * - **003 · 直觉为何总在撒谎** —— 沿用同一份编辑层里的
 *   「贝叶斯 × 基础率谬误」内容。
 *
 * ⛔ 单语纯净：每条文案只有 ``zhCN`` 与 ``en`` 两列，繁体由运行时
 *    字符转换完成——绝不出现「中英拼贴」。
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "web", "public", "data", "viz-courses.json");

/** 统一色板。 */
const palette = {
  bg: "#0B101A",
  primary: "#52A9C7",
  gold: "#D9AA4C",
  text: "#F1F5F9",
  guide: "rgba(255,255,255,0.12)",
};

/** 001 · 原点平移与相对损益。 */
const course001 = {
  no: "001",
  id: "origin-translation",
  renderer: "origin-translation",
  duration: 30,
  title: {
    zhCN: "原点平移与相对损益",
    en: "Origin Translation & Relative Payoff",
  },
  subtitle: {
    zhCN: "数轴平移与相对坐标（x′ = x − x₀） × 对比效应",
    en: "Number-line shifting and relative coordinates (x′ = x − x₀) × the contrast effect",
  },
  tags: [
    { zhCN: "高中数学 · 数轴与坐标变换", en: "Secondary Math · Coordinates & Transformations" },
    { zhCN: "认知心理学 · 对比效应", en: "Cognitive Psychology · Contrast Effect" },
  ],
  canvasText: {
    act1: { zhCN: "固定数值，绝对坐标", en: "Fixed Value, Absolute Point" },
    act2: { zhCN: "平移参考系，数值逆转", en: "Shift Origin, Invert Sign" },
    act3: { zhCN: "对比决定感知", en: "Perception Depends on Contrast" },
    act4: { zhCN: "坐标变了，得失也就换了位置", en: "Shift the origin, and gain turns into loss" },
    origin100: { zhCN: "x₀ = 100", en: "x₀ = 100" },
    formulaShift: { zhCN: "x′ = x − x₀", en: "x′ = x − x₀" },
    substitution: { zhCN: "x′ = 80 − 100 = −20", en: "x′ = 80 − 100 = −20" },
    valueMinus20: { zhCN: "x′ = −20", en: "x′ = −20" },
    frame50: { zhCN: "x₀ = 50 ⟹ x′ = +30", en: "x₀ = 50 ⟹ x′ = +30" },
    frame100: { zhCN: "x₀ = 100 ⟹ x′ = −20", en: "x₀ = 100 ⟹ x′ = −20" },
  },
  acts: [
    {
      from: 0,
      to: 6,
      title: { zhCN: "固定数值，绝对坐标", en: "Fixed Value, Absolute Point" },
    },
    {
      from: 6,
      to: 16,
      title: { zhCN: "平移参考系，数值逆转", en: "Shift Origin, Invert Sign" },
    },
    {
      from: 16,
      to: 24,
      title: { zhCN: "对比决定感知", en: "Perception Depends on Contrast" },
    },
    {
      from: 24,
      to: 30,
      title: { zhCN: "坐标变了，得失也就换了位置", en: "Shift the origin, and gain turns into loss" },
    },
  ],
  cues: [
    { at: 7.6, until: 15.4, text: { zhCN: "x′ = x − x₀", en: "x′ = x − x₀" }, style: "formula", y: 0.2 },
    { at: 9.8, until: 15.4, text: { zhCN: "x′ = 80 − 100 = −20", en: "x′ = 80 − 100 = −20" }, style: "formula", y: 0.29 },
    { at: 17.6, until: 23.4, text: { zhCN: "x₀ = 50 ⟹ x′ = +30", en: "x₀ = 50 ⟹ x′ = +30" }, style: "caption", y: 0.66 },
    { at: 17.6, until: 23.4, text: { zhCN: "x₀ = 100 ⟹ x′ = −20", en: "x₀ = 100 ⟹ x′ = −20" }, style: "caption", y: 0.73 },
  ],
  concept: {
    anchor: {
      zhCN: "高中数学 · 数轴平移与相对坐标（x′ = x − x₀）",
      en: "Secondary Mathematics · Number-line shifting and relative coordinates (x′ = x − x₀)",
    },
    formula: "x' = x - x_0",
    essence: {
      zhCN:
        "数轴上的正负并非客观测量的实体，完全取决于参考原点的标定位置。一个固定的客观量，在不同的原点下会得到相反的符号。",
      en:
        "The sign of a coordinate is not an absolute physical property; it is determined entirely by the chosen origin (x′ = x − x₀).",
    },
    psychology: {
      zhCN:
        "认知心理学中的「对比效应」表明，人类对收益与损失的幸福感来自激活的心理参照锚点，而非绝对拥有量。调整评价基准，主观世界中的亏欠与富足便立刻反转。",
      en:
        "Cognitive psychology's contrast effect reveals that subjective satisfaction stems from the reference anchor against which it is contrasted, not from absolute status. Moving the reference point instantly flips perceived gain into perceived loss.",
    },
    insight: {
      zhCN: "坐标变了，得失也就换了位置。",
      en: "Shift the origin, and gain turns into loss.",
    },
    tags: [
      { zhCN: "数学原理", en: "Mathematical principle" },
      { zhCN: "心理学机制", en: "Psychological mechanism" },
    ],
  },
  blueprint: {
    variable: {
      zhCN: "参考系原点滑块 x₀ ∈ [0, 150]；当前客观量固定在 x = 80。",
      en: "An origin slider x₀ ∈ [0, 150]; the objective quantity stays fixed at x = 80.",
    },
    action: {
      zhCN: "左右拖动底部原点滑块 x₀。",
      en: "Drag the origin slider x₀ left and right.",
    },
    contrast: {
      zhCN:
        "当 x₀ < 80 时背景泛起暖金微光，连线为正向矢量箭头，显示 +Δ；当拖至 x₀ > 80 时全屏瞬间冷缩，连线突变为向左的反向青色矢量，显示 −Δ。",
      en:
        "When x₀ < 80 a warm gold glow rises and the connector becomes a forward vector arrow showing +Δ; past x₀ > 80 the frame cools instantly and the connector flips into a reversed cyan vector showing −Δ.",
    },
    epiphany: {
      zhCN:
        "实体光点从未移动分毫。所有焦虑与满足，仅仅来自自己用手拖动的原点刻度。",
      en:
        "The physical point never moves by a fraction. All the anxiety and all the satisfaction come from the origin tick you dragged yourself.",
    },
  },
  quiz: [
    {
      stem: {
        zhCN:
          "如果将月度考核的基准参考点 x₀ 设为「团队最高业绩值」，则对于团队中绝大多数成员而言，其转换后的相对坐标 x′ 具有什么数学特征？",
        en:
          "If the baseline x₀ is set to the team's top performance, what mathematical property holds for most members' relative coordinates x′?",
      },
      options: {
        zhCN: ["x′ > 0", "x′ ≤ 0", "x′ = x₀", "x′ 的符号随机震荡"],
        en: [
          "x′ > 0",
          "x′ ≤ 0",
          "x′ = x₀",
          "The sign of x′ oscillates randomly",
        ],
      },
      answer: 1,
      explain: {
        zhCN:
          "当 x₀ = x_max 时，对任意成员均有 x ≤ x_max，故 x′ = x − x_max ≤ 0，必然产生全员亏损的心理错觉。",
        en:
          "When x₀ = x_max, the inequality x − x_max ≤ 0 always holds, creating an illusion of deficit for the whole team.",
      },
    },
    {
      stem: {
        zhCN:
          "商场在标价 1000 元（划线价）的商品旁标注「现价 300 元」，这在数学坐标转换与心理学机制中属于哪种操作？",
        en:
          "A store displays “Original Price 1000, Now 300.” What operation is this in coordinate shifting and in psychology?",
      },
      options: {
        zhCN: [
          "降低绝对物理量",
          "人为构造高位原点以诱发对比效应",
          "消除数轴的单位长度",
          "绝对值塌缩",
        ],
        en: [
          "Decreasing the absolute quantity",
          "Artificially raising the origin to trigger the contrast effect",
          "Eliminating the unit length of the scale",
          "Absolute value collapse",
        ],
      },
      answer: 1,
      explain: {
        zhCN:
          "商家通过提供极高的参考原点 x₀ = 1000，使消费者在计算 300 − 1000 = −700 时产生巨额获益的感知差。",
        en:
          "Setting a high reference anchor of x₀ = 1000 amplifies the perceived saving when the shopper computes 300 − 1000 = −700.",
      },
    },
    {
      stem: {
        zhCN:
          "设两组评价体系的原点分别为 A 与 B（A < B），若某人的实际状态量为 C 且满足 A < C < B。下列叙述何者成立？",
        en:
          "Given origins A < B, if an individual's state C satisfies A < C < B, which statement is true?",
      },
      options: {
        zhCN: [
          "在 A 体系下为正，在 B 体系下为负",
          "在两体系下均为负",
          "状态 C 的物理量发生了衰减",
          "体系转换改变了 C 到两点的绝对距离比例",
        ],
        en: [
          "Positive under system A, negative under system B",
          "Negative under both systems",
          "The physical quantity of C has diminished",
          "Changing systems altered the distance ratio",
        ],
      },
      answer: 0,
      explain: {
        zhCN:
          "由 C − A > 0 且 C − B < 0 可知，同一状态在不同参照系下呈现完全对立的定性评价。",
        en:
          "Because C − A > 0 and C − B < 0, the identical state yields opposite signs under different reference frames.",
      },
    },
  ],
};

/** 002 · 舒适区的几何学。 */
const course002 = {
  no: "002",
  id: "comfort-geometry",
  renderer: "comfort-geometry",
  duration: 30,
  title: {
    zhCN: "舒适区的几何学",
    en: "The Geometry of the Comfort Zone",
  },
  subtitle: {
    zhCN: "指数函数与复利（ A(t) = A₀(1+r)ᵗ ） × 舒适区收缩与微习惯复利",
    en: "Exponential functions and compounding ( A(t) = A₀(1+r)ᵗ ) × comfort-zone contraction and micro-habit compounding",
  },
  tags: [
    { zhCN: "高中数学 · 指数函数", en: "Secondary Math · Exponential functions" },
    { zhCN: "心理学 · 舒适区与微习惯", en: "Psychology · Comfort zone and micro-habits" },
  ],
  canvasText: {
    act1: { zhCN: "两条同样大小的环", en: "Two rings of equal size" },
    act2: { zhCN: "同一套规则，相反的斜率", en: "One rule, opposite slopes" },
    act3: { zhCN: "第八年，两种命运", en: "Year eight, two fates" },
    act4: { zhCN: "原地不动也是一种斜率", en: "Standing still is a slope too" },
    hundred: { zhCN: "100%", en: "100%" },
    slopes: {
      zhCN: "r < 0 收缩　　r > 0 绽放",
      en: "r < 0 contracts　　r > 0 blooms",
    },
    year8: { zhCN: "第 8 年：15%　vs　1024%", en: "Year 8: 15%　vs　1024%" },
    shrinkLabel: { zhCN: "收缩", en: "Contracts" },
    bloomLabel: { zhCN: "绽放", en: "Blooms" },
  },
  acts: [
    {
      from: 0,
      to: 6,
      title: { zhCN: "两条同样大小的环", en: "Two rings of equal size" },
    },
    {
      from: 6,
      to: 16,
      title: { zhCN: "同一套规则，相反的斜率", en: "One rule, opposite slopes" },
    },
    {
      from: 16,
      to: 24,
      title: { zhCN: "第八年，两种命运", en: "Year eight, two fates" },
    },
    {
      from: 24,
      to: 30,
      title: { zhCN: "原地不动也是一种斜率", en: "Standing still is a slope too" },
    },
  ],
  cues: [
    { at: 7.0, until: 15.4, text: { zhCN: "A(t) = A₀(1 + r)ᵗ", en: "A(t) = A₀(1 + r)ᵗ" }, style: "formula", y: 0.2 },
    { at: 10.4, until: 15.4, text: { zhCN: "r < 0  收缩        r > 0  绽放", en: "r < 0  contracts        r > 0  blooms" }, style: "caption", y: 0.3 },
    { at: 17.4, until: 23.4, text: { zhCN: "第 8 年：15%   vs   1024%", en: "Year 8: 15%   vs   1024%" }, style: "formula", y: 0.78 },
  ],
  concept: {
    anchor: {
      zhCN: "高中数学 · 指数函数与指数增长（A(t) = A₀(1+r)ᵗ）",
      en: "Secondary Mathematics · Exponential functions and growth (A(t) = A₀(1+r)ᵗ)",
    },
    formula: "A(t) = A_0(1+r)^{t}",
    essence: {
      zhCN:
        "每一步的增量由「当前的大小」决定，而不是由起点决定——所以复利是一条越走越陡的曲线，不是一条直线。",
      en:
        "Each step is sized by what you already have, not by where you started — that is why compounding curves upward instead of running straight.",
    },
    psychology: {
      zhCN:
        "舒适区是一个有边界的圆。圈内是确定性，圈外是可能性。心理学称之为「退行性舒适」：从不主动扩展边界的人，能力总量会以一个负的 r 缓慢衰减。",
      en:
        "A comfort zone is a ring: certainty inside, possibility outside. Psychology calls the alternative regressive comfort — total capacity decays at a negative r for anyone who never widens the boundary.",
    },
    insight: {
      zhCN: "你以为你在原地不动，其实你在缩小。",
      en: "You think you are standing still, but you are shrinking.",
    },
    tags: [
      { zhCN: "数学原理", en: "Mathematical principle" },
      { zhCN: "心理学机制", en: "Psychological mechanism" },
    ],
  },
  blueprint: {
    variable: {
      zhCN: "变化率滑块 r ∈ [−30%, +50%]；时间跨度滑块 n ∈ [1, 15] 年；起始量 A₀ = 100。",
      en: "A rate slider r ∈ [−30%, +50%]; a span slider n ∈ [1, 15] years; starting value A₀ = 100.",
    },
    action: {
      zhCN: "左右拖动「变化率 r」与「时间跨度 n」两条滑块。",
      en: "Drag the rate slider r and the span slider n.",
    },
    contrast: {
      zhCN:
        "r 为负时左环持续收缩并逐渐暗下，r 为正时右环持续外扩并泛起暖金辉光；n 拉长时两条曲线的差距按复利放大到肉眼可见。",
      en:
        "A negative r keeps shrinking the left ring and dims it; a positive r keeps expanding the right ring with a warm gold bloom. Stretching n amplifies the gap between the two curves until it is plainly visible.",
    },
    epiphany: {
      zhCN:
        "复利世界里真正要选的从来不是「做多少」，而是「以什么速度做」。改变 r，比加倍努力更有杠杆。",
      en:
        "In a compounding world the choice was never how much to do, but at what rate. Moving r has far more leverage than doubling the effort.",
    },
  },
  quiz: [
    {
      stem: {
        zhCN:
          "一个能力量为 100 的学习者，连续 3 年按 r = −10% 衰减。若要让他在第 4 年回到 100，最少需要一年的增长率是多少？",
        en:
          "A learner starts at 100 and decays at r = −10% for three years. What single-year growth rate brings them back to 100 in year four?",
      },
      options: {
        zhCN: ["约 11%", "约 33%", "约 37%", "约 100%"],
        en: ["about 11%", "about 33%", "about 37%", "about 100%"],
      },
      answer: 2,
      explain: {
        zhCN:
          "100×0.9³ = 72.9，回到 100 需要 100/72.9 − 1 ≈ 37%。直觉觉得「33% 够」，是因为把一次性的补偿当成了稳定的增长。",
        en:
          "100×0.9³ = 72.9, so returning to 100 needs 100/72.9 − 1 ≈ 37%. The “33%” instinct treats a one-off compensation as stable growth.",
      },
    },
    {
      stem: {
        zhCN:
          "小李说：「我每天进步 1%，一年后比现在强 37%，所以要按 37% 的力度努力。」这句话错在哪里？",
        en:
          "Xiaoli says: “I improve 1% a day, so after a year I am 37% stronger — so I should work 37% harder.” Where is the mistake?",
      },
      options: {
        zhCN: [
          "37% 算错了，应该是 40%",
          "进步 1% 的基数每天在变，一年后的结果远大于 37%",
          "每天进步 1% 不现实",
          "没有错，努力与回报成正比",
        ],
        en: [
          "37% is miscalculated; it should be 40%",
          "The base changes every day, so a year of 1% gains far exceeds 37%",
          "1% a day is unrealistic",
          "No mistake — effort and return are proportional",
        ],
      },
      answer: 1,
      explain: {
        zhCN:
          "复利下 1.01³⁶⁵ ≈ 37.8，这还只是「每天 1%」这一种口径。若把进步理解为「当前能力的 1%」，第 365 天的增量本身已经比第 1 天大 37 倍。",
        en:
          "With compounding, 1.01³⁶⁵ ≈ 37.8 — and that is only for one reading of “1%”. If the gain is 1% of current ability, the day-365 increment is already 37 times the day-1 increment.",
      },
    },
    {
      stem: {
        zhCN:
          "为什么「保持现状」在复利世界里等价于「持续退行」，而不是「持平」？",
        en:
          "Why is “staying put” equivalent to continuous regression rather than “flat” in a compounding world?",
      },
      options: {
        zhCN: [
          "因为环境在变，学习者不变就是相对落后",
          "因为复利公式只对正增长有意义",
          "因为人的记忆力会自然衰退",
          "因为复利是线性而非指数的",
        ],
        en: [
          "Because the world moves; standing still is relative decline",
          "Because the formula only works for positive growth",
          "Because memory naturally fades",
          "Because compounding is linear, not exponential",
        ],
      },
      answer: 0,
      explain: {
        zhCN:
          "复利公式里 r = 0 确实是持平，但现实里没有任何一个能力维度会自动守恒：工具会变、对手会变、标准会变。「原地」在坐标系里是移动的——r 事实上是负的。",
        en:
          "In the formula r = 0 really is flat, but no dimension of ability holds still by itself: tools change, rivals change, standards change. “Standing still” is itself motion — in practice r is negative.",
      },
    },
  ],
};

/** 003 · 直觉为何总在撒谎。 */
const course003 = {
  no: "003",
  id: "bayes-base-rate",
  renderer: "bayes-base-rate",
  duration: 30,
  title: {
    zhCN: "直觉为何总在撒谎",
    en: "Why Intuition Keeps Lying",
  },
  subtitle: {
    zhCN: "概率与条件概率（贝叶斯定理） × 基础率谬误",
    en: "Probability and conditional probability (Bayes' theorem) × base-rate neglect",
  },
  tags: [
    { zhCN: "初高中数学 · 条件概率", en: "Secondary Math · Conditional probability" },
    { zhCN: "认知心理学 · 基础率谬误", en: "Cognitive Psychology · Base-rate neglect" },
  ],
  canvasText: {
    act1: { zhCN: "一万人里有多少病人", en: "How many of ten thousand are sick" },
    act2: { zhCN: "闸门筛过之后", en: "After the gate" },
    act3: { zhCN: "两个条件被调换了", en: "Two conditions, swapped" },
    act4: { zhCN: "99% 描述的是检测器", en: "The 99% describes the detector" },
    posteriorLabel: { zhCN: "P(患病 ∣ 阳性)", en: "P(sick | positive)" },
    posteriorValue: { zhCN: "67%", en: "67%" },
    swappedCondition: {
      zhCN: "P(阳性∣患病) = 99%   ≠   P(患病∣阳性) ≈ 50%",
      en: "P(positive|sick) = 99%   ≠   P(sick|positive) ≈ 50%",
    },
    tenThousand: { zhCN: "10 000", en: "10 000" },
    population: { zhCN: "100 患病 · 9 900 健康", en: "100 sick · 9 900 healthy" },
    prevalenceMark: { zhCN: "基础率 10%", en: "Base rate 10%" },
    groupTP: { zhCN: "真阳性", en: "True positive" },
    groupFP: { zhCN: "假阳性", en: "False positive" },
    groupFN: { zhCN: "漏检", en: "Missed" },
    groupTN: { zhCN: "真阴性", en: "True negative" },
  },
  acts: [
    {
      from: 0,
      to: 6,
      title: { zhCN: "一万人里有多少病人", en: "How many of ten thousand are sick" },
    },
    {
      from: 6,
      to: 16,
      title: { zhCN: "闸门筛过之后", en: "After the gate" },
    },
    {
      from: 16,
      to: 24,
      title: { zhCN: "两个条件被调换了", en: "Two conditions, swapped" },
    },
    {
      from: 24,
      to: 30,
      title: { zhCN: "99% 描述的是检测器", en: "The 99% describes the detector" },
    },
  ],
  cues: [
    { at: 7.4, until: 15.4, text: { zhCN: "P(A∣B) = P(B∣A)·P(A) / P(B)", en: "P(A∣B) = P(B∣A)·P(A) / P(B)" }, style: "formula", y: 0.2 },
    { at: 11.0, until: 15.4, text: { zhCN: "阳性 198 人 · 真患病 99 人", en: "198 positives · 99 truly sick" }, style: "caption", y: 0.3 },
    { at: 17.4, until: 23.4, text: { zhCN: "P(阳性∣患病) = 99%   ≠   P(患病∣阳性) ≈ 50%", en: "P(positive∣sick) = 99%   ≠   P(sick∣positive) ≈ 50%" }, style: "formula", y: 0.78 },
  ],
  concept: {
    anchor: {
      zhCN: "初高中数学 · 概率与条件概率（贝叶斯定理）",
      en: "Secondary Mathematics · Probability and conditional probability (Bayes' theorem)",
    },
    formula:
      "P(A\\mid B)=\\frac{P(B\\mid A)\\,P(A)}{P(B\\mid A)\\,P(A)+P(B\\mid \\neg A)\\,P(\\neg A)}",
    essence: {
      zhCN:
        "后验同时被「检测有多准」和「这类人本来有多少」决定。只盯着前者，就会把基础率整条丢掉——这就是直觉撒谎的地方。",
      en:
        "The posterior depends on both how good the test is and how common the condition is. Focusing on only the first throws away the base rate — exactly where intuition goes wrong.",
    },
    psychology: {
      zhCN:
        "基础率谬误的危险在于：基础率恰恰是最难被察觉的那一项，因为它来自背景知识，而现场情绪只关心那个检测器有多准。筛查、简历初筛、算法推荐，全都是同一个结构。",
      en:
        "Base-rate neglect is dangerous precisely because the base rate is the hardest thing to notice: it lives in background knowledge, while the emotion of the moment only measures the detector. Screening, résumé filtering and recommendation feeds are one structure.",
    },
    insight: {
      zhCN: "99% 的准确率，描述的是检测器，不是被检测的人。",
      en: "A 99% accuracy describes the detector, not the person being tested.",
    },
    tags: [
      { zhCN: "数学原理", en: "Mathematical principle" },
      { zhCN: "心理学机制", en: "Psychological mechanism" },
    ],
  },
  blueprint: {
    variable: {
      zhCN: "基础概率滑块（患病率 0.1%–50%）；检测灵敏度滑块（50%–100%）；误报率滑块（0%–20%）。",
      en: "A prior slider (prevalence 0.1%–50%); a sensitivity slider (50%–100%); a false-positive rate slider (0%–20%).",
    },
    action: {
      zhCN: "拖动三条滑块；100 颗粒子随之平滑重排到真阳性 / 假阳性 / 漏检 / 真阴性四组。",
      en: "Drag the three sliders; 100 particles smoothly re-sort into true positive, false positive, missed and true negative.",
    },
    contrast: {
      zhCN:
        "把误报率拉高时，假阳性组迅速膨胀，后验数字塌陷；把基础概率拉高时，真阳性组扩张，后验随之抬升。四组柱状条与后验读数实时联动。",
      en:
        "Raising the false-positive rate makes the false-positive group swell and the posterior collapse; raising the prior expands the true-positive group and lifts the posterior. The four bars and the posterior readout move together.",
    },
    epiphany: {
      zhCN:
        "检测器几乎没有出错，错的是我们对「阳性」这个词的解读。我们把 P(阳性∣患病) 当成了 P(患病∣阳性)。",
      en:
        "The detector is almost never wrong. What is wrong is our reading of the word “positive” — we mistake P(positive∣sick) for P(sick∣positive).",
    },
  },
  quiz: [
    {
      stem: {
        zhCN:
          "一种病的患病率是 0.5%，检测灵敏度 99%，误报率 5%。阳性之后真正患病的概率最接近多少？",
        en:
          "A disease has prevalence 0.5%. A test is 99% sensitive with a 5% false-positive rate. After a positive result, the probability of actually being sick is closest to:",
      },
      options: {
        zhCN: ["约 99%", "约 90%", "约 9%", "约 50%"],
        en: ["about 99%", "about 90%", "about 9%", "about 50%"],
      },
      answer: 2,
      explain: {
        zhCN:
          "一万人中 50 人患病 → 约 50 人阳性；9950 人健康 → 约 498 人误报。阳性共 548 人，真患病 50 人，50/548 ≈ 9%。",
        en:
          "Among 10,000, 50 are sick → about 50 positives; 9,950 healthy → about 498 false positives. Out of 548 positives, 50 are truly sick: 50/548 ≈ 9%.",
      },
    },
    {
      stem: {
        zhCN:
          "在同一个总体里做两次独立检测，两次都是阳性。此时仍坚持「99% 准确」的人，最可能忽略了什么？",
        en:
          "Two independent tests in the same population both come back positive. The person who still says “99% accurate” is most likely ignoring:",
      },
      options: {
        zhCN: [
          "检测本身的硬件误差",
          "两次阳性的联合证据改变了后验",
          "样本量太小",
          "两次检测的时间间隔",
        ],
        en: [
          "Hardware error in the device",
          "The joint evidence of two positives changes the posterior",
          "The sample size being too small",
          "The interval between the two tests",
        ],
      },
      answer: 1,
      explain: {
        zhCN:
          "两次阳性后，仍是健康者的概率约为 0.05×0.05 = 0.25%。此时再谈「检测 99% 准」就是拿错了对偶事件。",
        en:
          "After two positives, the chance of still being healthy is about 0.05×0.05 = 0.25%. Quoting “99% accurate” now is using the wrong conditional.",
      },
    },
    {
      stem: {
        zhCN: "为什么「把基础率补回来」就能拆掉基础率谬误？",
        en: "Why does putting the base rate back dismantle base-rate neglect?",
      },
      options: {
        zhCN: [
          "因为基础率是可以测量的精确数字",
          "因为后验是「检测特征」与「人群构成」两条证据的联合，后者不能省略",
          "因为基础率与灵敏度无关",
          "因为基础率总是比灵敏度小",
        ],
        en: [
          "Because the base rate is a precise measurable number",
          "Because the posterior is the joint of detector quality and population composition, and the latter cannot be omitted",
          "Because the base rate is unrelated to sensitivity",
          "Because the base rate is always smaller than the sensitivity",
        ],
      },
      answer: 1,
      explain: {
        zhCN:
          "P(患病∣阳性) 的分母里同时含有患病者贡献的阳性与健康者贡献的假阳性。省略基础率就等于把后半项从分母里拿掉——分母变小，后验被虚假地放大。",
        en:
          "The denominator of P(sick∣positive) contains both the positives from the sick and the false positives from the healthy. Dropping the base rate removes the second term — the denominator shrinks and the posterior inflates falsely.",
      },
    },
  ],
};

const data = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  palette,
  courses: [course001, course002, course003],
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`, "utf8");

console.log(`✅ 已生成 ${OUT}`);
console.log(`   ${data.courses.length} 集 · ${data.courses.reduce((n, c) => n + c.quiz.length, 0)} 道测验题`);
for (const c of data.courses) {
  const acts = c.acts.map((a) => `${a.from}–${a.to}s`).join(" · ");
  console.log(`   ${c.no} ${c.id}  [${acts}]`);
}
