/* M059 · 二次函数：为什么万物皆有完美的顶点 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M059-q1",
    type: "single",
    stem: t(
      "抛物线 y=−x²+6x 的顶点横坐标是？",
      "拋物線 y=−x²+6x 的頂點橫坐標是？",
      "The vertex of y = −x² + 6x has x-coordinate?",
    ),
    options: o(["3", "6", "−3", "0"], ["3", "6", "−3", "0"], ["3", "6", "−3", "0"]),
    optionExplains: o(
      ["x=−b/(2a)=−6/(−2)=3，正确。", "6 是 b 的绝对值。", "−3 符号错了。", "0 是一根，不是顶点。"],
      ["x=−b/(2a)=−6/(−2)=3，正確。", "6 是 b 的絕對值。", "−3 符號錯了。", "0 是一根，不是頂點。"],
      ["x = −b/(2a) = −6/(−2) = 3, correct.", "6 is |b|.", "−3 has the wrong sign.", "0 is a root, not the vertex."],
    ),
    answer: 0,
    explain: t("顶点 x=−b/(2a)=3。", "頂點 x=−b/(2a)=3。", "Vertex x = −b/(2a) = 3."),
  },
  {
    id: "M059-q2",
    type: "single",
    stem: t(
      "抛物线 y=−x²+6x 的顶点纵坐标是？",
      "拋物線 y=−x²+6x 的頂點縱坐標是？",
      "The vertex y-coordinate of y = −x² + 6x is?",
    ),
    options: o(["9", "6", "3", "0"], ["9", "6", "3", "0"], ["9", "6", "3", "0"]),
    optionExplains: o(
      ["代入 x=3：−9+18=9，正确。", "6 是系数。", "3 是横坐标。", "0 是函数的一个零点。"],
      ["代入 x=3：−9+18=9，正確。", "6 是係數。", "3 是橫坐標。", "0 是函數的一個零點。"],
      ["Substitute x = 3: −9 + 18 = 9, correct.", "6 is a coefficient.", "3 is the x-coordinate.", "0 is a zero of the function."],
    ),
    answer: 0,
    explain: t("y(3)=−9+18=9。", "y(3)=−9+18=9。", "y(3) = −9 + 18 = 9."),
  },
  {
    id: "M059-q3",
    type: "single",
    stem: t(
      "y=ax²+bx+c 中 a<0，抛物线开口？",
      "y=ax²+bx+c 中 a<0，拋物線開口？",
      "In y = ax² + bx + c with a < 0, the parabola opens?",
    ),
    options: o(["向下", "向上", "向左", "向右"], ["向下", "向上", "向左", "向右"], ["Downward", "Upward", "Left", "Right"]),
    optionExplains: o(
      ["a<0 开口向下，有最高点，正确。", "向上要求 a>0。", "抛物线开口不会朝左右。", "同上。"],
      ["a<0 開口向下，有最高點，正確。", "向上要求 a>0。", "拋物線開口不會朝左右。", "同上。"],
      ["a < 0 opens down, giving a maximum, correct.", "Upward needs a > 0.", "A parabola never opens left or right.", "Same as above."],
    ),
    answer: 0,
    explain: t("a<0 开口向下。", "a<0 開口向下。", "a < 0 makes it open downward."),
  },
  {
    id: "M059-q4",
    type: "single",
    stem: t(
      "利润是两股对立力量相乘，为何会出现平方项？",
      "利潤是兩股對立力量相乘，為何會出現平方項？",
      "Profit multiplies two opposing forces; why does a square term appear?",
    ),
    options: o(["其中一个力量本身含价格，相乘就产生平方", "因为价格是常数", "因为利润是直线", "因为开口向上"],
      ["其中一個力量本身含價格，相乘就產生平方", "因為價格是常數", "因為利潤是直線", "因為開口向上"],
      ["One force itself contains the price, so the product squares it", "Because price is constant", "Because profit is linear", "Because it opens upward"]),
    optionExplains: o(
      ["(价格)×(人数)，人数随价格变化，展开即得平方项，正确。", "价格恰是变量。", "乘积关系不是直线。", "此处开口向下。"],
      ["(價格)×(人數)，人數隨價格變化，展開即得平方項，正確。", "價格恰是變數。", "乘積關係不是直線。", "此處開口向下。"],
      ["(price) × (buyers), and buyers depend on price, so expanding squares it, correct.", "Price is exactly the variable.", "A product is not linear.", "Here it opens downward."],
    ),
    answer: 0,
    explain: t("价格×销量，销量随价格变，展开得平方项。", "價格×銷量，銷量隨價格變，展開得平方項。", "Price × quantity, with quantity depending on price, expands to a square."),
  },
  {
    id: "M059-q5",
    type: "single",
    stem: t(
      "抛物线开口越窄，说明？",
      "拋物線開口越窄，說明？",
      "A narrower parabola means?",
    ),
    options: o(["偏离顶点后下降越快，容错越低", "顶点越高", "一定过原点", "没有顶点"],
      ["偏離頂點後下降越快，容錯越低", "頂點越高", "一定過原點", "沒有頂點"],
      ["It falls faster away from the vertex; less room for error", "The vertex is higher", "It must pass the origin", "It has no vertex"]),
    optionExplains: o(
      ["|a| 越大越窄，收益对偏差越敏感，正确。", "顶点高度由 k 决定，与宽窄无关。", "与是否过原点无关。", "每条抛物线都有顶点。"],
      ["|a| 越大越窄，收益對偏差越敏感，正確。", "頂點高度由 k 決定，與寬窄無關。", "與是否過原點無關。", "每條拋物線都有頂點。"],
      ["Larger |a| is narrower, making payoff sensitive to deviation, correct.", "Vertex height comes from k, not width.", "Unrelated to the origin.", "Every parabola has a vertex."],
    ),
    answer: 0,
    explain: t("开口窄 = |a| 大 = 偏差代价大。", "開口窄 = |a| 大 = 偏差代價大。", "Narrow opening means large |a| and a costly deviation."),
  },
  {
    id: "M059-q6",
    type: "single",
    stem: t(
      "熬夜刷题过了顶点后，效率会？",
      "熬夜刷題過了頂點後，效率會？",
      "Past the vertex, cramming efficiency?",
    ),
    options: o(["下降", "继续上升", "保持不变", "变成负数图像"],
      ["下降", "繼續上升", "保持不變", "變成負數圖像"],
      ["Falls", "Keeps rising", "Stays constant", "Turns into a negative graph"]),
    optionExplains: o(
      ["过了最高点，多熬反而拖垮效率，正确。", "顶点之后不再上升。", "并非恒定。", "效率仍是正值，只是下降。"],
      ["過了最高點，多熬反而拖垮效率，正確。", "頂點之後不再上升。", "並非恆定。", "效率仍是正值，只是下降。"],
      ["Past the peak, extra hours drag it down, correct.", "It stops rising after the vertex.", "It is not constant.", "Efficiency stays positive, just falling."],
    ),
    answer: 0,
    explain: t("过顶点后函数值下降。", "過頂點後函數值下降。", "Past the vertex the value falls."),
  },
  {
    id: "M059-q7",
    type: "single",
    stem: t(
      "y=x²−4x+1 的最小值是？",
      "y=x²−4x+1 的最小值是？",
      "The minimum of y = x² − 4x + 1 is?",
    ),
    options: o(["−3", "1", "4", "−4"], ["−3", "1", "4", "−4"], ["−3", "1", "4", "−4"]),
    optionExplains: o(
      ["顶点 x=2，y=4−8+1=−3，正确。", "1 是常数项。", "4 是 b² 的一部分。", "−4 是 2a 的值。"],
      ["頂點 x=2，y=4−8+1=−3，正確。", "1 是常數項。", "4 是 b² 的一部分。", "−4 是 2a 的值。"],
      ["Vertex x = 2, y = 4 − 8 + 1 = −3, correct.", "1 is the constant.", "4 is part of b².", "−4 is 2a."],
    ),
    answer: 0,
    explain: t("顶点 (2,−3)，a>0 取最小 −3。", "頂點 (2,−3)，a>0 取最小 −3。", "Vertex (2, −3); with a > 0 the minimum is −3."),
  },
  {
    id: "M059-q8",
    type: "single",
    stem: t(
      "抛物线 y=−x²+4 的最高点是？",
      "拋物線 y=−x²+4 的最高點是？",
      "The highest point of y = −x² + 4 is?",
    ),
    options: o(["(0,4)", "(4,0)", "(2,0)", "(0,−4)"], ["(0,4)", "(4,0)", "(2,0)", "(0,−4)"], ["(0, 4)", "(4, 0)", "(2, 0)", "(0, −4)"]),
    optionExplains: o(
      ["顶点 x=0，y=4，正确。", "(4,0) 是零点。", "(2,0) 是零点之一。", "(0,−4) 符号错了。"],
      ["頂點 x=0，y=4，正確。", "(4,0) 是零點。", "(2,0) 是零點之一。", "(0,−4) 符號錯了。"],
      ["Vertex x = 0, y = 4, correct.", "(4, 0) is a root.", "(2, 0) is a root.", "(0, −4) has the wrong sign."],
    ),
    answer: 0,
    explain: t("顶点为 (0,4)。", "頂點為 (0,4)。", "The vertex is (0, 4)."),
  },
  {
    id: "M059-q9",
    type: "multiple",
    stem: t(
      "关于 y=ax²+bx+c（a<0），下列说法正确的是？",
      "關於 y=ax²+bx+c（a<0），下列說法正確的是？",
      "For y = ax² + bx + c with a < 0, which are correct?",
    ),
    options: o(
      ["有最大值", "顶点横坐标为 −b/(2a)", "开口向下", "没有顶点"],
      ["有最大值", "頂點橫坐標為 −b/(2a)", "開口向下", "沒有頂點"],
      ["It has a maximum", "The vertex x is −b/(2a)", "It opens downward", "It has no vertex"],
    ),
    optionExplains: o(
      ["开口向下，顶点即最大值，正确。", "顶点公式，正确。", "a<0，正确。", "每条抛物线都有顶点。"],
      ["開口向下，頂點即最大值，正確。", "頂點公式，正確。", "a<0，正確。", "每條拋物線都有頂點。"],
      ["Opening down, the vertex is the maximum, correct.", "The vertex formula, correct.", "a < 0, correct.", "Every parabola has a vertex."],
    ),
    answer: [0, 1, 2],
    explain: t("a<0 开口向下、有最大值，顶点 x=−b/(2a)。", "a<0 開口向下、有最大值，頂點 x=−b/(2a)。", "With a < 0 it opens down, has a maximum, and the vertex is at x = −b/(2a)."),
  },
  {
    id: "M059-q10",
    type: "fill",
    stem: t(
      "y=−(x−2)²+5 的最大值是 ____。",
      "y=−(x−2)²+5 的最大值是 ____。",
      "The maximum of y = −(x − 2)² + 5 is ____.",
    ),
    fillAnswer: "5",
    explain: t("平方项最小为 0，故最大值为 5。", "平方項最小為 0，故最大值為 5。", "The square is at least 0, so the maximum is 5."),
  },
];
