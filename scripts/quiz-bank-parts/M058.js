/* M058 · 反比例函数：为何越拖延压力越大 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M058-q1",
    type: "single",
    stem: t(
      "反比例函数 y=6/x 中，x=2 时 y 等于？",
      "反比例函數 y=6/x 中，x=2 時 y 等於？",
      "For y = 6/x, when x = 2, y equals?",
    ),
    options: o(["3", "12", "4", "1/3"], ["3", "12", "4", "1/3"], ["3", "12", "4", "1/3"]),
    optionExplains: o(
      ["6÷2=3，正确。", "12 是乘而不是除。", "4 与 6/x 无对应。", "1/3 是倒过来了。"],
      ["6÷2=3，正確。", "12 是乘而不是除。", "4 與 6/x 無對應。", "1/3 是倒過來了。"],
      ["6 ÷ 2 = 3, correct.", "12 multiplies instead of dividing.", "4 does not match 6/x.", "1/3 is inverted."],
    ),
    answer: 0,
    explain: t("y=6/2=3。", "y=6/2=3。", "y = 6/2 = 3."),
  },
  {
    id: "M058-q2",
    type: "single",
    stem: t(
      "反比例函数 y=k/x 的图像是？",
      "反比例函數 y=k/x 的圖像是？",
      "The graph of y = k/x is?",
    ),
    options: o(["双曲线", "抛物线", "直线", "圆"], ["雙曲線", "拋物線", "直線", "圓"], ["A hyperbola", "A parabola", "A line", "A circle"]),
    optionExplains: o(
      ["两支对称的双曲线，正确。", "抛物线是二次函数。", "直线是一次函数。", "圆不是函数图像。"],
      ["兩支對稱的雙曲線，正確。", "拋物線是二次函數。", "直線是一次函數。", "圓不是函數圖像。"],
      ["Two symmetric branches: a hyperbola, correct.", "A parabola belongs to a quadratic.", "A line belongs to a linear function.", "A circle is not a function graph."],
    ),
    answer: 0,
    explain: t("y=k/x 的图像是双曲线。", "y=k/x 的圖像是雙曲線。", "y = k/x graphs as a hyperbola."),
  },
  {
    id: "M058-q3",
    type: "single",
    stem: t(
      "12 小时作业、剩 4 天，单日工作量是？",
      "12 小時作業、剩 4 天，單日工作量是？",
      "Twelve hours of work, 4 days left: the daily load is?",
    ),
    options: o(["3 小时", "8 小时", "4 小时", "48 小时"], ["3 小時", "8 小時", "4 小時", "48 小時"], ["3 hours", "8 hours", "4 hours", "48 hours"]),
    optionExplains: o(
      ["12÷4=3，正确。", "8 是把 12−4。", "4 是剩余天数。", "48 是相乘。"],
      ["12÷4=3，正確。", "8 是把 12−4。", "4 是剩餘天數。", "48 是相乘。"],
      ["12 ÷ 4 = 3, correct.", "8 comes from 12 − 4.", "4 is the days left.", "48 multiplies."],
    ),
    answer: 0,
    explain: t("单日=总量÷天数=12/4=3。", "單日=總量÷天數=12/4=3。", "Daily = total ÷ days = 12/4 = 3."),
  },
  {
    id: "M058-q4",
    type: "single",
    stem: t(
      "y=8/x 的图像永远不碰坐标轴，说明？",
      "y=8/x 的圖像永遠不碰坐標軸，說明？",
      "The graph of y = 8/x never touches the axes. This means?",
    ),
    options: o(["x、y 都不能为 0", "x 可以为 0", "y 可以为 0", "图像过原点"],
      ["x、y 都不能為 0", "x 可以為 0", "y 可以為 0", "圖像過原點"],
      ["Neither x nor y can be 0", "x can be 0", "y can be 0", "The graph passes the origin"]),
    optionExplains: o(
      ["x=0 无定义，y=8/x 也总不为 0，正确。", "x=0 时分母为零，不成立。", "y 恒不为零。", "不过原点。"],
      ["x=0 無定義，y=8/x 也總不為 0，正確。", "x=0 時分母為零，不成立。", "y 恆不為零。", "不過原點。"],
      ["x = 0 is undefined and y is never 0, correct.", "x = 0 makes the denominator zero.", "y is never zero.", "It misses the origin."],
    ),
    answer: 0,
    explain: t("y=k/x 中 x≠0 且 y≠0。", "y=k/x 中 x≠0 且 y≠0。", "In y = k/x, x ≠ 0 and y ≠ 0."),
  },
  {
    id: "M058-q5",
    type: "single",
    stem: t(
      "反比例曲线越靠近 y 轴，越？",
      "反比例曲線越靠近 y 軸，越？",
      "Closer to the y-axis, the hyperbola becomes?",
    ),
    options: o(["陡峭", "平缓", "水平", "变成直线"], ["陡峭", "平緩", "水平", "變成直線"], ["Steep", "Flat", "Horizontal", "A straight line"]),
    optionExplains: o(
      ["x 趋近 0，y 急速增大，正确。", "平缓出现在远离 y 轴处。", "曲线不会水平。", "始终是曲线。"],
      ["x 趨近 0，y 急速增大，正確。", "平緩出現在遠離 y 軸處。", "曲線不會水平。", "始終是曲線。"],
      ["As x → 0, y shoots up, correct.", "Flatness is far from the y-axis.", "It never goes horizontal.", "It stays curved."],
    ),
    answer: 0,
    explain: t("x 越小，k/x 越大，曲线越陡。", "x 越小，k/x 越大，曲線越陡。", "The smaller x, the larger k/x, the steeper the curve."),
  },
  {
    id: "M058-q6",
    type: "single",
    stem: t(
      "三个人分摊 60 元车费，人均？",
      "三個人分攤 60 元車費，人均？",
      "Three people split a 60 fare; each pays?",
    ),
    options: o(["20 元", "30 元", "15 元", "60 元"], ["20 元", "30 元", "15 元", "60 元"], ["20", "30", "15", "60"]),
    optionExplains: o(
      ["60÷3=20，正确。", "30 是两人分摊。", "15 是四人分摊。", "60 是一人独付。"],
      ["60÷3=20，正確。", "30 是兩人分攤。", "15 是四人分攤。", "60 是一人獨付。"],
      ["60 ÷ 3 = 20, correct.", "30 is for two people.", "15 is for four.", "60 is one person alone."],
    ),
    answer: 0,
    explain: t("人均=总额÷人数=60/3=20。", "人均=總額÷人數=60/3=20。", "Each pays total ÷ people = 60/3 = 20."),
  },
  {
    id: "M058-q7",
    type: "single",
    stem: t(
      "拖延症为何“早期无感、末期崩溃”？",
      "拖延症為何「早期無感、末期崩潰」？",
      "Why does procrastination feel fine early and break late?",
    ),
    options: o(
      ["曲线早期平缓、末期陡峭", "总量会变化", "人数会变多", "时间会变长"],
      ["曲線早期平緩、末期陡峭", "總量會變化", "人數會變多", "時間會變長"],
      ["The curve is flat early, steep late", "The total changes", "More people join", "Time grows longer"],
    ),
    optionExplains: o(
      ["平坦区增量小、陡峭区增量大，正确。", "总量固定，才形成反比例。", "人数与拖延无关。", "期限是固定的。"],
      ["平坦區增量小、陡峭區增量大，正確。", "總量固定，才形成反比例。", "人數與拖延無關。", "期限是固定的。"],
      ["Small increments on the flat part, huge ones on the steep part, correct.", "A fixed total is what makes it inverse.", "People are irrelevant here.", "The deadline is fixed."],
    ),
    answer: 0,
    explain: t("反比例曲线先平后陡。", "反比例曲線先平後陡。", "The hyperbola is flat then steep."),
  },
  {
    id: "M058-q8",
    type: "single",
    stem: t(
      "若 y=k/x 过点 (2,5)，则 k 等于？",
      "若 y=k/x 過點 (2,5)，則 k 等於？",
      "If y = k/x passes (2, 5), then k equals?",
    ),
    options: o(["10", "5", "2", "7"], ["10", "5", "2", "7"], ["10", "5", "2", "7"]),
    optionExplains: o(
      ["k=xy=2×5=10，正确。", "5 只是纵坐标。", "2 只是横坐标。", "7 是相加。"],
      ["k=xy=2×5=10，正確。", "5 只是縱坐標。", "2 只是橫坐標。", "7 是相加。"],
      ["k = xy = 2×5 = 10, correct.", "5 is only the y-coordinate.", "2 is only the x-coordinate.", "7 adds them."],
    ),
    answer: 0,
    explain: t("k=xy=10。", "k=xy=10。", "k = xy = 10."),
  },
  {
    id: "M058-q9",
    type: "multiple",
    stem: t(
      "关于 y=k/x（k>0），下列说法正确的是？",
      "關於 y=k/x（k>0），下列說法正確的是？",
      "For y = k/x with k > 0, which statements are correct?",
    ),
    options: o(
      ["x 增大时 y 减小", "图像不过原点", "x 可以为 0", "xy 恒为 k"],
      ["x 增大時 y 減小", "圖像不過原點", "x 可以為 0", "xy 恆為 k"],
      ["y falls as x grows", "The graph misses the origin", "x can be 0", "xy always equals k"],
    ),
    optionExplains: o(
      ["乘积固定，一个增大另一个减小，正确。", "x、y 均不能为零，正确。", "x=0 无定义。", "这是反比例的定义，正确。"],
      ["乘積固定，一個增大另一個減小，正確。", "x、y 均不能為零，正確。", "x=0 無定義。", "這是反比例的定義，正確。"],
      ["With a fixed product, one grows as the other shrinks, correct.", "Neither x nor y is zero, correct.", "x = 0 is undefined.", "That is the definition, correct."],
    ),
    answer: [0, 1, 3],
    explain: t("k>0 时双曲线在一、三象限，xy=k。", "k>0 時雙曲線在一、三象限，xy=k。", "For k > 0 the branches lie in quadrants I and III, with xy = k."),
  },
  {
    id: "M058-q10",
    type: "fill",
    stem: t(
      "12 小时作业只剩 2 天，单日需做 ____ 小时。",
      "12 小時作業只剩 2 天，單日需做 ____ 小時。",
      "Twelve hours of work with 2 days left needs ____ hours a day.",
    ),
    fillAnswer: "6",
    explain: t("12÷2=6。", "12÷2=6。", "12 ÷ 2 = 6."),
  },
];
