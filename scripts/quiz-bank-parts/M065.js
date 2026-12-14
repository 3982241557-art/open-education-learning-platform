/* M065 · 函数最值：如何精准锁定“最省与最大” */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M065-q1",
    type: "single",
    stem: t(
      "y=x²−2x+3 的最小值是？",
      "y=x²−2x+3 的最小值是？",
      "The minimum of y = x² − 2x + 3 is?",
    ),
    options: o(["2", "3", "1", "−2"], ["2", "3", "1", "−2"], ["2", "3", "1", "−2"]),
    optionExplains: o(
      ["顶点 x=1，y=1−2+3=2，正确。", "3 是常数项。", "1 是顶点横坐标。", "−2 是 b 的相反数。"],
      ["頂點 x=1，y=1−2+3=2，正確。", "3 是常數項。", "1 是頂點橫坐標。", "−2 是 b 的相反數。"],
      ["Vertex x = 1, y = 1 − 2 + 3 = 2, correct.", "3 is the constant.", "1 is the vertex x.", "−2 is −b."],
    ),
    answer: 0,
    explain: t("顶点 (1,2)，a>0 取最小 2。", "頂點 (1,2)，a>0 取最小 2。", "Vertex (1, 2); with a > 0 the minimum is 2."),
  },
  {
    id: "M065-q2",
    type: "single",
    stem: t(
      "理想谷底 x=5，但 x 最大只能取 3，最优点在？",
      "理想谷底 x=5，但 x 最大只能取 3，最優點在？",
      "The ideal valley is at x = 5 but x ≤ 3; the best point is?",
    ),
    options: o(["x=3", "x=5", "x=0", "x=8"],
      ["x=3", "x=5", "x=0", "x=8"],
      ["x = 3", "x = 5", "x = 0", "x = 8"]),
    optionExplains: o(
      ["越界就贴最近边界，正确。", "5 不可行。", "0 离谷底更远。", "8 也越界。"],
      ["越界就貼最近邊界，正確。", "5 不可行。", "0 離谷底更遠。", "8 也越界。"],
      ["Out of range, clamp to the nearest boundary, correct.", "5 is infeasible.", "0 is farther from the valley.", "8 is also out of range."],
    ),
    answer: 0,
    explain: t("理想越界，取最近可行边界。", "理想越界，取最近可行邊界。", "When the ideal is out of range, take the nearest feasible boundary."),
  },
  {
    id: "M065-q3",
    type: "single",
    stem: t(
      "U 形成本曲线的谷底代表？",
      "U 形成本曲線的谷底代表？",
      "The bottom of a U-shaped cost curve is?",
    ),
    options: o(["最低成本点", "最高成本点", "拐点", "零点"],
      ["最低成本點", "最高成本點", "拐點", "零點"],
      ["The lowest cost", "The highest cost", "An inflection", "A zero"]),
    optionExplains: o(
      ["谷底即最小，正确。", "最高在两端。", "谷底是极小值点。", "未必为零。"],
      ["谷底即最小，正確。", "最高在兩端。", "谷底是極小值點。", "未必為零。"],
      ["The valley is the minimum, correct.", "The maximum is at the ends.", "The valley is a minimum point.", "It need not be zero."],
    ),
    answer: 0,
    explain: t("先降后升的转折即最小值。", "先降後升的轉折即最小值。", "Falling then rising marks the minimum."),
  },
  {
    id: "M065-q4",
    type: "single",
    stem: t(
      "若成本是一条直线且单调递增，最优在？",
      "若成本是一條直線且單調遞增，最優在？",
      "If cost is a straight increasing line, the optimum is?",
    ),
    options: o(["最小可行边界", "直线中点", "无穷远处", "原点总是最优"],
      ["最小可行邊界", "直線中點", "無窮遠處", "原點總是最優"],
      ["The smallest feasible boundary", "The midpoint", "At infinity", "The origin always"]),
    optionExplains: o(
      ["单调递增，越左越省，取最小可行值，正确。", "中点不是极小。", "无穷处成本最大。", "原点若不可行则不成立。"],
      ["單調遞增，越左越省，取最小可行值，正確。", "中點不是極小。", "無窮處成本最大。", "原點若不可行則不成立。"],
      ["Increasing means cheaper to the left, so take the smallest feasible value, correct.", "The midpoint is not minimal.", "Cost is largest at infinity.", "The origin may be infeasible."],
    ),
    answer: 0,
    explain: t("递增直线在最小可行处最小。", "遞增直線在最小可行處最小。", "An increasing line is smallest at the smallest feasible value."),
  },
  {
    id: "M065-q5",
    type: "single",
    stem: t(
      "y=−x²+4x 的最大值是？",
      "y=−x²+4x 的最大值是？",
      "The maximum of y = −x² + 4x is?",
    ),
    options: o(["4", "2", "8", "0"], ["4", "2", "8", "0"], ["4", "2", "8", "0"]),
    optionExplains: o(
      ["顶点 x=2，y=−4+8=4，正确。", "2 是横坐标。", "8 是 4x 的值。", "0 是根。"],
      ["頂點 x=2，y=−4+8=4，正確。", "2 是橫坐標。", "8 是 4x 的值。", "0 是根。"],
      ["Vertex x = 2, y = −4 + 8 = 4, correct.", "2 is the x-coordinate.", "8 is the value of 4x.", "0 is a root."],
    ),
    answer: 0,
    explain: t("顶点 (2,4)，a<0 取最大 4。", "頂點 (2,4)，a<0 取最大 4。", "Vertex (2, 4); with a < 0 the maximum is 4."),
  },
  {
    id: "M065-q6",
    type: "single",
    stem: t(
      "为什么最优解要考虑边界？",
      "為什麼最優解要考慮邊界？",
      "Why must the optimum consider boundaries?",
    ),
    options: o(["理想极值可能超出可行范围", "边界总是最优", "边界没有意义", "极值不存在"],
      ["理想極值可能超出可行範圍", "邊界總是最優", "邊界沒有意義", "極值不存在"],
      ["The ideal extremum may lie outside the feasible range", "Boundaries are always best", "Boundaries are meaningless", "Extrema never exist"]),
    optionExplains: o(
      ["越界时最优退回边界，正确。", "未必，只是越界时。", "边界正是约束。", "通常存在。"],
      ["越界時最優退回邊界，正確。", "未必，只是越界時。", "邊界正是約束。", "通常存在。"],
      ["When out of range the optimum retreats to the boundary, correct.", "Only when out of range.", "Boundaries are the constraints.", "They usually exist."],
    ),
    answer: 0,
    explain: t("先求极值，再看是否可行。", "先求極值，再看是否可行。", "Find the extremum, then check feasibility."),
  },
  {
    id: "M065-q7",
    type: "single",
    stem: t(
      "y=x²+2x−3 的顶点横坐标是？",
      "y=x²+2x−3 的頂點橫坐標是？",
      "The vertex x of y = x² + 2x − 3 is?",
    ),
    options: o(["−1", "1", "−3", "2"], ["−1", "1", "−3", "2"], ["−1", "1", "−3", "2"]),
    optionExplains: o(
      ["x=−b/(2a)=−2/2=−1，正确。", "符号反了。", "−3 是常数项。", "2 是 b。"],
      ["x=−b/(2a)=−2/2=−1，正確。", "符號反了。", "−3 是常數項。", "2 是 b。"],
      ["x = −b/(2a) = −2/2 = −1, correct.", "Sign flipped.", "−3 is the constant.", "2 is b."],
    ),
    answer: 0,
    explain: t("x=−b/(2a)=−1。", "x=−b/(2a)=−1。", "x = −b/(2a) = −1."),
  },
  {
    id: "M065-q8",
    type: "single",
    stem: t(
      "两股力量叠加成 U 形，说明？",
      "兩股力量疊加成 U 形，說明？",
      "Two forces adding into a U shape means?",
    ),
    options: o(["一个减、一个增，存在平衡点", "都递增", "都递减", "没有最值"],
      ["一個減、一個增，存在平衡點", "都遞增", "都遞減", "沒有最值"],
      ["One falls, one rises, so a balance exists", "Both increase", "Both decrease", "There is no extremum"]),
    optionExplains: o(
      ["相反趋势叠加出极小，正确。", "都增则单调。", "都减则单调。", "U 形必有最值。"],
      ["相反趨勢疊加出極小，正確。", "都增則單調。", "都減則單調。", "U 形必有最值。"],
      ["Opposite trends create a minimum, correct.", "Both increasing is monotone.", "Both decreasing is monotone.", "A U shape always has an extremum."],
    ),
    answer: 0,
    explain: t("一升一降，叠加出谷底。", "一升一降，疊加出谷底。", "One up, one down, and they add into a valley."),
  },
  {
    id: "M065-q9",
    type: "multiple",
    stem: t(
      "关于函数最值，正确的是？",
      "關於函數最值，正確的是？",
      "For extrema, which are correct?",
    ),
    options: o(
      ["a>0 的抛物线有最小值", "越界时取最近边界", "极值点处先导为零", "最值一定在顶点"],
      ["a>0 的拋物線有最小值", "越界時取最近邊界", "極值點處先導為零", "最值一定在頂點"],
      ["a > 0 has a minimum", "Out of range, take the nearest boundary", "The slope is zero at an extremum", "The extremum is always the vertex"],
    ),
    optionExplains: o(
      ["开口向上取顶点最小值，正确。", "约束下的最优规则，正确。", "极值处切线水平，正确。", "有边界时可能在边界。"],
      ["開口向上取頂點最小值，正確。", "約束下的最優規則，正確。", "極值處切線水平，正確。", "有邊界時可能在邊界。"],
      ["Opening up, the vertex is the minimum, correct.", "The rule under constraints, correct.", "The tangent is horizontal at an extremum, correct.", "With boundaries it may be on the boundary."],
    ),
    answer: [0, 1, 2],
    explain: t("开口定最值方向，边界可能改变答案。", "開口定最值方向，邊界可能改變答案。", "Opening sets the direction; boundaries can move the answer."),
  },
  {
    id: "M065-q10",
    type: "fill",
    stem: t(
      "y=(x−2)²+1 的最小值是 ____。",
      "y=(x−2)²+1 的最小值是 ____。",
      "The minimum of y = (x − 2)² + 1 is ____.",
    ),
    fillAnswer: "1",
    explain: t("平方项≥0，最小为 1。", "平方項≥0，最小為 1。", "The square is ≥ 0, so the minimum is 1."),
  },
];
