/* M057 · 一次函数：大脑为何总爱直来直去 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M057-q1",
    type: "single",
    stem: t(
      "一次函数 y=3x−2 的斜率是？",
      "一次函數 y=3x−2 的斜率是？",
      "The slope of y = 3x − 2 is?",
    ),
    options: o(["3", "−2", "2", "1/3"], ["3", "−2", "2", "1/3"], ["3", "−2", "2", "1/3"]),
    optionExplains: o(
      ["y=kx+b 中 k=3，正确。", "−2 是截距 b。", "2 把截距符号看错了，且它是 b 不是 k。", "1/3 是 k 的倒数，混淆了。"],
      ["y=kx+b 中 k=3，正確。", "−2 是截距 b。", "2 把截距符號看錯了，且它是 b 不是 k。", "1/3 是 k 的倒數，混淆了。"],
      ["In y = kx + b, k = 3, correct.", "−2 is the intercept b.", "2 mis-signs the intercept, and it is b, not k.", "1/3 is the reciprocal of k, a mix-up."],
    ),
    answer: 0,
    explain: t("k=3 即斜率。", "k=3 即斜率。", "The slope is k = 3."),
  },
  {
    id: "M057-q2",
    type: "single",
    stem: t(
      "一次函数 y=−2x+5 的图像？",
      "一次函數 y=−2x+5 的圖像？",
      "The graph of y = −2x + 5?",
    ),
    options: o(["随 x 增大而下降", "随 x 增大而上升", "是水平线", "过原点"], ["隨 x 增大而下降", "隨 x 增大而上升", "是水平線", "過原點"],
      ["Falls as x grows", "Rises as x grows", "Is horizontal", "Passes the origin"]),
    optionExplains: o(
      ["k=−2<0，图像下降，正确。", "上升要求 k>0。", "水平线要求 k=0。", "过原点要求 b=0，而 b=5。"],
      ["k=−2<0，圖像下降，正確。", "上升要求 k>0。", "水平線要求 k=0。", "過原點要求 b=0，而 b=5。"],
      ["k = −2 < 0, so it falls, correct.", "Rising needs k > 0.", "Horizontal needs k = 0.", "Passing the origin needs b = 0, but b = 5."],
    ),
    answer: 0,
    explain: t("k<0 所以下降。", "k<0 所以下降。", "Since k < 0 the line falls."),
  },
  {
    id: "M057-q3",
    type: "single",
    stem: t(
      "出租车起步价 10 元、每公里 2 元，车费 y 与里程 x 的关系为？",
      "計程車起跳價 10 元、每公里 2 元，車費 y 與里程 x 的關係為？",
      "A taxi charges 10 flat plus 2 per km. The fare y against distance x is?",
    ),
    options: o(["y=2x+10", "y=10x+2", "y=2x", "y=12x"], ["y=2x+10", "y=10x+2", "y=2x", "y=12x"], ["y = 2x + 10", "y = 10x + 2", "y = 2x", "y = 12x"]),
    optionExplains: o(
      ["每公里 2 元是斜率，起步 10 元是截距，正确。", "把斜率与截距对调了。", "漏掉了起步价。", "把两个数相加当成了单价。"],
      ["每公里 2 元是斜率，起跳 10 元是截距，正確。", "把斜率與截距對調了。", "漏掉了起跳價。", "把兩個數相加當成了單價。"],
      ["2 per km is the slope, 10 flat is the intercept, correct.", "Slope and intercept are swapped.", "The flat fee is missing.", "The two numbers were added into one rate."],
    ),
    answer: 0,
    explain: t("y=2x+10。", "y=2x+10。", "y = 2x + 10."),
  },
  {
    id: "M057-q4",
    type: "single",
    stem: t(
      "两条直线 y=2x+1 与 y=x+4 的交点横坐标是？",
      "兩條直線 y=2x+1 與 y=x+4 的交點橫坐標是？",
      "Where do y = 2x + 1 and y = x + 4 cross (x-coordinate)?",
    ),
    options: o(["3", "1", "4", "−3"], ["3", "1", "4", "−3"], ["3", "1", "4", "−3"]),
    optionExplains: o(
      ["令 2x+1=x+4 得 x=3，正确。", "1 只是其中一条线的截距。", "4 是另一条线的截距。", "−3 符号错误。"],
      ["令 2x+1=x+4 得 x=3，正確。", "1 只是其中一條線的截距。", "4 是另一條線的截距。", "−3 符號錯誤。"],
      ["Set 2x + 1 = x + 4 to get x = 3, correct.", "1 is one line's intercept.", "4 is the other's intercept.", "−3 has the wrong sign."],
    ),
    answer: 0,
    explain: t("2x+1=x+4 ⇒ x=3。", "2x+1=x+4 ⇒ x=3。", "2x + 1 = x + 4 gives x = 3."),
  },
  {
    id: "M057-q5",
    type: "single",
    stem: t(
      "两方案 A：y=3x+20，B：y=5x，多久后 B 比 A 贵（x>？）",
      "兩方案 A：y=3x+20，B：y=5x，多久後 B 比 A 貴（x>？）",
      "Plan A: y = 3x + 20, plan B: y = 5x. For which x is B costlier?",
    ),
    options: o(["x>10", "x<10", "x>5", "x<5"], ["x>10", "x<10", "x>5", "x<5"], ["x > 10", "x < 10", "x > 5", "x < 5"]),
    optionExplains: o(
      ["5x>3x+20 ⇒ x>10，正确。", "小于 10 时 A 更贵。", "5 是系数之差，不是门槛。", "5 与门槛无关。"],
      ["5x>3x+20 ⇒ x>10，正確。", "小於 10 時 A 更貴。", "5 是係數之差，不是門檻。", "5 與門檻無關。"],
      ["5x > 3x + 20 gives x > 10, correct.", "Below 10, A costs more.", "5 is the difference of slopes, not the threshold.", "5 is unrelated to the threshold."],
    ),
    answer: 0,
    explain: t("交点 x=10，之后 B 更贵。", "交點 x=10，之後 B 更貴。", "They cross at x = 10; beyond it B costs more."),
  },
  {
    id: "M057-q6",
    type: "single",
    stem: t(
      "一公里五分钟推算全程，问题在于？",
      "一公里五分鐘推算全程，問題在於？",
      "Extrapolating the whole race from five minutes per km fails because?",
    ),
    options: o(["现实速度会随体力变化，并非匀速", "一公里太短", "五分钟太慢", "时间不能相加"],
      ["現實速度會隨體力變化，並非勻速", "一公里太短", "五分鐘太慢", "時間不能相加"],
      ["Real pace changes with stamina; it is not constant", "A kilometre is too short", "Five minutes is too slow", "Time cannot be added"]),
    optionExplains: o(
      ["直线模型只在局部可靠，正确。", "长度不是关键。", "快慢不是关键。", "时间当然可加。"],
      ["直線模型只在局部可靠，正確。", "長度不是關鍵。", "快慢不是關鍵。", "時間當然可加。"],
      ["A linear model only holds locally, correct.", "Length is not the issue.", "Speed is not the issue.", "Time obviously adds."],
    ),
    answer: 0,
    explain: t("匀速假设在长距离上失效。", "勻速假設在長距離上失效。", "The constant-speed assumption breaks over distance."),
  },
  {
    id: "M057-q7",
    type: "single",
    stem: t(
      "一次函数 y=kx+b 中，b 表示？",
      "一次函數 y=kx+b 中，b 表示？",
      "In y = kx + b, b represents?",
    ),
    options: o(["x=0 时的函数值（截距）", "斜率", "x 的最大值", "函数的零点"], ["x=0 時的函數值（截距）", "斜率", "x 的最大值", "函數的零點"],
      ["The value at x = 0 (the intercept)", "The slope", "The maximum x", "The function's zero"]),
    optionExplains: o(
      ["b=f(0)，即纵截距，正确。", "斜率是 k。", "b 与 x 的范围无关。", "零点是解 kx+b=0 的 x。"],
      ["b=f(0)，即縱截距，正確。", "斜率是 k。", "b 與 x 的範圍無關。", "零點是解 kx+b=0 的 x。"],
      ["b = f(0), the intercept, correct.", "The slope is k.", "b is unrelated to x's range.", "The zero is x solving kx + b = 0."],
    ),
    answer: 0,
    explain: t("b 是 x=0 时的值。", "b 是 x=0 時的值。", "b is the value at x = 0."),
  },
  {
    id: "M057-q8",
    type: "single",
    stem: t(
      "健身房 A 底费 100、每次 10；B 免底费、每次 20。办几次卡两者相同？",
      "健身房 A 底費 100、每次 10；B 免底費、每次 20。辦幾次卡兩者相同？",
      "Gym A: 100 base + 10 a visit; B: 0 base + 20 a visit. After how many visits do they match?",
    ),
    options: o(["10 次", "5 次", "20 次", "100 次"], ["10 次", "5 次", "20 次", "100 次"], ["10 visits", "5 visits", "20 visits", "100 visits"]),
    optionExplains: o(
      ["100+10x=20x ⇒ x=10，正确。", "5 次时 A 仍更便宜。", "20 次时 B 已远贵于 A。", "100 次已超出交点。"],
      ["100+10x=20x ⇒ x=10，正確。", "5 次時 A 仍更便宜。", "20 次時 B 已遠貴於 A。", "100 次已超出交點。"],
      ["100 + 10x = 20x gives x = 10, correct.", "At 5 visits A is still cheaper.", "At 20 visits B is far costlier.", "100 visits is past the crossing."],
    ),
    answer: 0,
    explain: t("解 100+10x=20x 得 x=10。", "解 100+10x=20x 得 x=10。", "100 + 10x = 20x gives x = 10."),
  },
  {
    id: "M057-q9",
    type: "multiple",
    stem: t(
      "关于一次函数 y=kx+b，下列说法正确的是？",
      "關於一次函數 y=kx+b，下列說法正確的是？",
      "For y = kx + b, which statements are correct?",
    ),
    options: o(
      ["k 决定倾斜程度", "b 决定与 y 轴的交点", "k=0 时是水平线", "图像一定是曲线"],
      ["k 決定傾斜程度", "b 決定與 y 軸的交點", "k=0 時是水平線", "圖像一定是曲線"],
      ["k sets the steepness", "b sets the y-intercept", "k = 0 gives a horizontal line", "The graph must be a curve"],
    ),
    optionExplains: o(
      ["|k| 越大越陡，正确。", "x=0 时 y=b，正确。", "k=0 时 y=b 恒为常数，正确。", "一次函数的图像是直线。"],
      ["|k| 越大越陡，正確。", "x=0 時 y=b，正確。", "k=0 時 y=b 恆為常數，正確。", "一次函數的圖像是直線。"],
      ["Larger |k| is steeper, correct.", "At x = 0, y = b, correct.", "When k = 0, y = b is constant, a horizontal line, correct.", "A linear function graphs as a straight line."],
    ),
    answer: [0, 1, 2],
    explain: t("k 管坡度、b 管截距；k=0 为水平线；图像是直线。", "k 管坡度、b 管截距；k=0 為水平線；圖像是直線。", "k sets slope, b the intercept; k = 0 is horizontal; the graph is a line."),
  },
  {
    id: "M057-q10",
    type: "fill",
    stem: t(
      "一次函数 y=4x−1，当 x=2 时 y=____。",
      "一次函數 y=4x−1，當 x=2 時 y=____。",
      "For y = 4x − 1, when x = 2, y = ____.",
    ),
    fillAnswer: "7",
    explain: t("y=4×2−1=7。", "y=4×2−1=7。", "y = 4×2 − 1 = 7."),
  },
];
