/* M061 · 抛物线如何划定安全边界 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M061-q1",
    type: "single",
    stem: t(
      "抛物线 y=−x²+4 与水平线 y=3 有几个交点？",
      "拋物線 y=−x²+4 與水平線 y=3 有幾個交點？",
      "How many intersections do y = −x² + 4 and y = 3 have?",
    ),
    options: o(["2 个", "1 个", "0 个", "3 个"], ["2 個", "1 個", "0 個", "3 個"], ["2", "1", "0", "3"]),
    optionExplains: o(
      ["−x²+4=3 ⇒ x²=1，两个解，正确。", "相切才是一个。", "无解才是零个。", "二次方程最多两个。"],
      ["−x²+4=3 ⇒ x²=1，兩個解，正確。", "相切才是一個。", "無解才是零個。", "二次方程最多兩個。"],
      ["−x² + 4 = 3 gives x² = 1, two solutions, correct.", "Tangent gives one.", "No solution gives zero.", "A quadratic has at most two."],
    ),
    answer: 0,
    explain: t("x²=1 ⇒ x=±1，两个交点。", "x²=1 ⇒ x=±1，兩個交點。", "x² = 1 gives x = ±1, two intersections."),
  },
  {
    id: "M061-q2",
    type: "single",
    stem: t(
      "当水平线抬高到 y=4（顶点），与 y=−x²+4 有几个交点？",
      "當水平線抬高到 y=4（頂點），與 y=−x²+4 有幾個交點？",
      "Raise the line to y = 4 (the vertex); how many intersections with y = −x² + 4?",
    ),
    options: o(["1 个（相切）", "2 个", "0 个", "无穷个"],
      ["1 個（相切）", "2 個", "0 個", "無窮個"],
      ["1 (tangent)", "2", "0", "Infinitely many"]),
    optionExplains: o(
      ["两点合一，恰相切，正确。", "顶点处只有一个。", "等于顶点仍有交点。", "只有抛物线本身重合才无穷。"],
      ["兩點合一，恰相切，正確。", "頂點處只有一個。", "等於頂點仍有交點。", "只有拋物線本身重合才無窮。"],
      ["The two points merge into a tangent, correct.", "At the vertex there is only one.", "At the vertex there is still one.", "Only coincident curves give infinitely many."],
    ),
    answer: 0,
    explain: t("线过顶点时相切，仅一个交点。", "線過頂點時相切，僅一個交點。", "Through the vertex the line is tangent, one point."),
  },
  {
    id: "M061-q3",
    type: "single",
    stem: t(
      "水平线超过顶点（y>4），与 y=−x²+4 有几个交点？",
      "水平線超過頂點（y>4），與 y=−x²+4 有幾個交點？",
      "Above the vertex (y > 4), how many intersections with y = −x² + 4?",
    ),
    options: o(["0 个", "1 个", "2 个", "4 个"], ["0 個", "1 個", "2 個", "4 個"], ["0", "1", "2", "4"]),
    optionExplains: o(
      ["−x²+4=m>4 无解，正确。", "顶点高度才是一个。", "低于顶点才是两个。", "不可能有四个。"],
      ["−x²+4=m>4 無解，正確。", "頂點高度才是一個。", "低於頂點才是兩個。", "不可能有四個。"],
      ["−x² + 4 = m > 4 has no solution, correct.", "Only at the vertex height is there one.", "Below the vertex there are two.", "Four is impossible."],
    ),
    answer: 0,
    explain: t("线高于顶点，无交点，系统失去缓冲。", "線高於頂點，無交點，系統失去緩衝。", "Above the vertex there are no intersections and no buffer."),
  },
  {
    id: "M061-q4",
    type: "single",
    stem: t(
      "安全区间是指？",
      "安全區間是指？",
      "The safe interval is?",
    ),
    options: o(["两个交点之间的区间", "顶点以上的区间", "抛物线以外的区间", "坐标轴区间"],
      ["兩個交點之間的區間", "頂點以上的區間", "拋物線以外的區間", "坐標軸區間"],
      ["The span between the two intersections", "The region above the vertex", "Outside the parabola", "An axis interval"]),
    optionExplains: o(
      ["两交点夹住的部分才是安全区间，正确。", "顶点以上没有交点。", "外部不是安全区。", "与坐标轴无关。"],
      ["兩交點夾住的部分才是安全區間，正確。", "頂點以上沒有交點。", "外部不是安全區。", "與坐標軸無關。"],
      ["The part bracketed by the intersections, correct.", "There are no intersections above the vertex.", "Outside is not the safe zone.", "Axes are irrelevant."],
    ),
    answer: 0,
    explain: t("安全区间=两交点之间。", "安全區間=兩交點之間。", "The safe interval lies between the two intersections."),
  },
  {
    id: "M061-q5",
    type: "single",
    stem: t(
      "解 x²−4x+3=0 得 x=？",
      "解 x²−4x+3=0 得 x=？",
      "Solve x² − 4x + 3 = 0: x = ?",
    ),
    options: o(["1 或 3", "−1 或 −3", "2 或 3", "0 或 4"], ["1 或 3", "−1 或 −3", "2 或 3", "0 或 4"], ["1 or 3", "−1 or −3", "2 or 3", "0 or 4"]),
    optionExplains: o(
      ["(x−1)(x−3)=0，正确。", "符号错了。", "2 不是根。", "0 不是根。"],
      ["(x−1)(x−3)=0，正確。", "符號錯了。", "2 不是根。", "0 不是根。"],
      ["(x − 1)(x − 3) = 0, correct.", "Signs are wrong.", "2 is not a root.", "0 is not a root."],
    ),
    answer: 0,
    explain: t("因式分解得 1 和 3。", "因式分解得 1 和 3。", "Factoring gives 1 and 3."),
  },
  {
    id: "M061-q6",
    type: "single",
    stem: t(
      "判断二次方程 ax²+bx+c=m 有几个交点，看？",
      "判斷二次方程 ax²+bx+c=m 有幾個交點，看？",
      "To count intersections of ax² + bx + c = m, check?",
    ),
    options: o(["判别式 Δ", "a 的符号", "顶点坐标", "b 的大小"], ["判別式 Δ", "a 的符號", "頂點坐標", "b 的大小"],
      ["The discriminant Δ", "The sign of a", "The vertex coordinates", "The size of b"]),
    optionExplains: o(
      ["Δ>0 两个、Δ=0 一个、Δ<0 零个，正确。", "符号定开口方向，不定交点数。", "顶点是位置，判交点用 Δ。", "b 的大小不直接决定。"],
      ["Δ>0 兩個、Δ=0 一個、Δ<0 零個，正確。", "符號定開口方向，不定交點數。", "頂點是位置，判交點用 Δ。", "b 的大小不直接決定。"],
      ["Δ > 0 two, Δ = 0 one, Δ < 0 none, correct.", "The sign sets direction, not the count.", "The vertex is position; Δ counts.", "b alone does not decide."],
    ),
    answer: 0,
    explain: t("Δ 的正负决定交点数。", "Δ 的正負決定交點數。", "The sign of Δ decides the count."),
  },
  {
    id: "M061-q7",
    type: "single",
    stem: t(
      "车流越密通行量先升后降，说明？",
      "車流越密通行量先升後降，說明？",
      "Throughput rising then falling with density shows?",
    ),
    options: o(["存在一个最优密度", "越密越好", "越疏越好", "与密度无关"],
      ["存在一個最優密度", "越密越好", "越疏越好", "與密度無關"],
      ["There is an optimal density", "Denser is always better", "Sparser is always better", "It is unrelated to density"]),
    optionExplains: o(
      ["先升后降必有最高点，即最优密度，正确。", "过密会拥堵。", "过疏通行量低。", "显然相关。"],
      ["先升後降必有最高點，即最優密度，正確。", "過密會擁堵。", "過疏通行量低。", "顯然相關。"],
      ["Rising then falling implies a peak, the optimal density, correct.", "Too dense jams.", "Too sparse is low throughput.", "Clearly related."],
    ),
    answer: 0,
    explain: t("抛物线的顶点即最优密度。", "拋物線的頂點即最優密度。", "The parabola's vertex is the optimal density."),
  },
  {
    id: "M061-q8",
    type: "single",
    stem: t(
      "用药“安全治疗窗”对应哪种数学结构？",
      "用藥「安全治療窗」對應哪種數學結構？",
      "A drug's “therapeutic window” matches which structure?",
    ),
    options: o(["剂量-收益抛物线与两条水平线之间的区间", "一条直线", "一个圆", "指数曲线"],
      ["劑量-收益拋物線與兩條水平線之間的區間", "一條直線", "一個圓", "指數曲線"],
      ["The interval between a dose-response parabola and two horizontal lines", "A straight line", "A circle", "An exponential curve"]),
    optionExplains: o(
      ["有效下限与毒性上限夹出区间，正确。", "直线无窗口结构。", "圆与本模型无关。", "指数不呈先升后降。"],
      ["有效下限與毒性上限夾出區間，正確。", "直線無窗口結構。", "圓與本模型無關。", "指數不呈先升後降。"],
      ["Efficacy floor and toxicity ceiling bracket it, correct.", "A line has no window.", "A circle is unrelated.", "An exponential does not rise then fall."],
    ),
    answer: 0,
    explain: t("两条水平线夹住抛物线，形成治疗窗。", "兩條水平線夾住拋物線，形成治療窗。", "Two horizontal lines bracketing the parabola form the window."),
  },
  {
    id: "M061-q9",
    type: "multiple",
    stem: t(
      "关于水平线与抛物线 y=−x²+4 的交点，正确的是？",
      "關於水平線與拋物線 y=−x²+4 的交點，正確的是？",
      "For a horizontal line and y = −x² + 4, which are correct?",
    ),
    options: o(
      ["低于顶点时两个交点", "等于顶点时相切", "高于顶点时无交点", "永远都有两个交点"],
      ["低於頂點時兩個交點", "等於頂點時相切", "高於頂點時無交點", "永遠都有兩個交點"],
      ["Below the vertex: two points", "At the vertex: tangent", "Above the vertex: none", "Always two points"],
    ),
    optionExplains: o(
      ["Δ>0，两个，正确。", "Δ=0，一个，正确。", "Δ<0，零个，正确。", "只在一定高度内成立。"],
      ["Δ>0，兩個，正確。", "Δ=0，一個，正確。", "Δ<0，零個，正確。", "只在一定高度內成立。"],
      ["Δ > 0, two, correct.", "Δ = 0, one, correct.", "Δ < 0, none, correct.", "Only within a height range."],
    ),
    answer: [0, 1, 2],
    explain: t("交点由 Δ 决定：正两、零一、负无。", "交點由 Δ 決定：正兩、零一、負無。", "Δ decides: positive two, zero one, negative none."),
  },
  {
    id: "M061-q10",
    type: "fill",
    stem: t(
      "y=−x²+9 的顶点纵坐标是 ____。",
      "y=−x²+9 的頂點縱坐標是 ____。",
      "The vertex y-coordinate of y = −x² + 9 is ____.",
    ),
    fillAnswer: "9",
    explain: t("顶点为 (0,9)。", "頂點為 (0,9)。", "The vertex is (0, 9)."),
  },
];
