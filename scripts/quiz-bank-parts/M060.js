/* M060 · 二次函数顶点式：如何一眼锁定最高点 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M060-q1",
    type: "single",
    stem: t(
      "y=(x−3)²+4 的顶点是？",
      "y=(x−3)²+4 的頂點是？",
      "The vertex of y = (x − 3)² + 4 is?",
    ),
    options: o(["(3,4)", "(−3,4)", "(3,−4)", "(4,3)"], ["(3,4)", "(−3,4)", "(3,−4)", "(4,3)"], ["(3, 4)", "(−3, 4)", "(3, −4)", "(4, 3)"]),
    optionExplains: o(
      ["x−3 归零于 3，再加 4，正确。", "括号里是减 3，顶点在 +3。", "常数是 +4。", "横纵坐标写反了。"],
      ["x−3 歸零於 3，再加 4，正確。", "括號裡是減 3，頂點在 +3。", "常數是 +4。", "橫縱坐標寫反了。"],
      ["x − 3 zeroes at 3, plus 4, correct.", "It is minus 3, so the vertex is at +3.", "The constant is +4.", "Coordinates are swapped."],
    ),
    answer: 0,
    explain: t("顶点 (h,k)=(3,4)。", "頂點 (h,k)=(3,4)。", "Vertex (h, k) = (3, 4)."),
  },
  {
    id: "M060-q2",
    type: "single",
    stem: t(
      "y=(x+2)²−1 的顶点是？",
      "y=(x+2)²−1 的頂點是？",
      "The vertex of y = (x + 2)² − 1 is?",
    ),
    options: o(["(−2,−1)", "(2,−1)", "(−2,1)", "(2,1)"], ["(−2,−1)", "(2,−1)", "(−2,1)", "(2,1)"], ["(−2, −1)", "(2, −1)", "(−2, 1)", "(2, 1)"]),
    optionExplains: o(
      ["x+2 归零于 −2，正确。", "符号反了。", "常数是 −1。", "两处都反了。"],
      ["x+2 歸零於 −2，正確。", "符號反了。", "常數是 −1。", "兩處都反了。"],
      ["x + 2 zeroes at −2, correct.", "Sign flipped.", "The constant is −1.", "Both flipped."],
    ),
    answer: 0,
    explain: t("左加右减：x+2 即 h=−2。", "左加右減：x+2 即 h=−2。", "Left add, right subtract: x + 2 means h = −2."),
  },
  {
    id: "M060-q3",
    type: "single",
    stem: t(
      "把 y=x² 向右平移 2、向上平移 3，得到？",
      "把 y=x² 向右平移 2、向上平移 3，得到？",
      "Shift y = x² right 2 and up 3: you get?",
    ),
    options: o(["y=(x−2)²+3", "y=(x+2)²+3", "y=(x−2)²−3", "y=(x+3)²+2"],
      ["y=(x−2)²+3", "y=(x+2)²+3", "y=(x−2)²−3", "y=(x+3)²+2"],
      ["y = (x − 2)² + 3", "y = (x + 2)² + 3", "y = (x − 2)² − 3", "y = (x + 3)² + 2"]),
    optionExplains: o(
      ["右移减、上移加，正确。", "左移才写成加。", "下移才写成减。", "平移量与方向都错了。"],
      ["右移減、上移加，正確。", "左移才寫成加。", "下移才寫成減。", "平移量與方向都錯了。"],
      ["Right subtract, up add, correct.", "Only a left shift adds.", "Only a down shift subtracts.", "Both amounts and directions are wrong."],
    ),
    answer: 0,
    explain: t("右 2 上 3：y=(x−2)²+3。", "右 2 上 3：y=(x−2)²+3。", "Right 2, up 3: y = (x − 2)² + 3."),
  },
  {
    id: "M060-q4",
    type: "single",
    stem: t(
      "y=x²−6x+5 配方后为？",
      "y=x²−6x+5 配方後為？",
      "Completing the square for y = x² − 6x + 5 gives?",
    ),
    options: o(["y=(x−3)²−4", "y=(x−3)²+4", "y=(x+3)²−4", "y=(x−6)²+5"],
      ["y=(x−3)²−4", "y=(x−3)²+4", "y=(x+3)²−4", "y=(x−6)²+5"],
      ["y = (x − 3)² − 4", "y = (x − 3)² + 4", "y = (x + 3)² − 4", "y = (x − 6)² + 5"]),
    optionExplains: o(
      ["x²−6x+9−4=(x−3)²−4，正确。", "常数应为 5−9=−4。", "括号应是 x−3。", "没有完成配方。"],
      ["x²−6x+9−4=(x−3)²−4，正確。", "常數應為 5−9=−4。", "括號應是 x−3。", "沒有完成配方。"],
      ["x² − 6x + 9 − 4 = (x − 3)² − 4, correct.", "The constant is 5 − 9 = −4.", "The bracket is x − 3.", "The square was not completed."],
    ),
    answer: 0,
    explain: t("加 9 减 9：y=(x−3)²−4。", "加 9 減 9：y=(x−3)²−4。", "Add and subtract 9: y = (x − 3)² − 4."),
  },
  {
    id: "M060-q5",
    type: "single",
    stem: t(
      "y=2(x−1)²+3 的开口方向与顶点？",
      "y=2(x−1)²+3 的開口方向與頂點？",
      "For y = 2(x − 1)² + 3, the opening and vertex are?",
    ),
    options: o(["向上，(1,3)", "向下，(1,3)", "向上，(2,3)", "向下，(2,3)"],
      ["向上，(1,3)", "向下，(1,3)", "向上，(2,3)", "向下，(2,3)"],
      ["Upward, (1, 3)", "Downward, (1, 3)", "Upward, (2, 3)", "Downward, (2, 3)"]),
    optionExplains: o(
      ["a=2>0 向上，顶点 (1,3)，正确。", "a>0 应向上。", "2 是开口宽度系数，不是 h。", "方向和顶点都错。"],
      ["a=2>0 向上，頂點 (1,3)，正確。", "a>0 應向上。", "2 是開口寬度係數，不是 h。", "方向和頂點都錯。"],
      ["a = 2 > 0 opens up, vertex (1, 3), correct.", "a > 0 opens up.", "2 is the width factor, not h.", "Both are wrong."],
    ),
    answer: 0,
    explain: t("a>0 向上；顶点 (1,3)。", "a>0 向上；頂點 (1,3)。", "a > 0 opens up; the vertex is (1, 3)."),
  },
  {
    id: "M060-q6",
    type: "single",
    stem: t(
      "为什么顶点式里写成 x−h 而不是 x+h？",
      "為什麼頂點式裡寫成 x−h 而不是 x+h？",
      "Why is the vertex form written x − h rather than x + h?",
    ),
    options: o(["为了在 x=h 时括号归零", "因为 h 总是负数", "为了让开口向下", "因为 x 不能为负"],
      ["為了在 x=h 時括號歸零", "因為 h 總是負數", "為了讓開口向下", "因為 x 不能為負"],
      ["So the bracket zeroes at x = h", "Because h is always negative", "To make it open downward", "Because x cannot be negative"]),
    optionExplains: o(
      ["归零开关正对应顶点，正确。", "h 可为正可为负。", "开口由 a 决定。", "x 当然可以为负。"],
      ["歸零開關正對應頂點，正確。", "h 可為正可為負。", "開口由 a 決定。", "x 當然可以為負。"],
      ["The zeroing switch targets the vertex, correct.", "h can be positive or negative.", "Opening comes from a.", "x can surely be negative."],
    ),
    answer: 0,
    explain: t("x=h 时 x−h=0，恰是顶点。", "x=h 時 x−h=0，恰是頂點。", "At x = h, x − h = 0, exactly the vertex."),
  },
  {
    id: "M060-q7",
    type: "single",
    stem: t(
      "y=−(x−2)²+7 的最大值是？",
      "y=−(x−2)²+7 的最大值是？",
      "The maximum of y = −(x − 2)² + 7 is?",
    ),
    options: o(["7", "2", "−7", "9"], ["7", "2", "−7", "9"], ["7", "2", "−7", "9"]),
    optionExplains: o(
      ["平方项≤0，最大为 7，正确。", "2 是顶点横坐标。", "−7 符号错了。", "9 是错加了 2。"],
      ["平方項≤0，最大為 7，正確。", "2 是頂點橫坐標。", "−7 符號錯了。", "9 是錯加了 2。"],
      ["The square is ≤ 0, so the max is 7, correct.", "2 is the vertex x.", "−7 has the wrong sign.", "9 wrongly adds 2."],
    ),
    answer: 0,
    explain: t("顶点 y 值即最大值 7。", "頂點 y 值即最大值 7。", "The vertex's y-value, 7, is the maximum."),
  },
  {
    id: "M060-q8",
    type: "single",
    stem: t(
      "y=(x−h)²+k 中，k 决定？",
      "y=(x−h)²+k 中，k 決定？",
      "In y = (x − h)² + k, k determines?",
    ),
    options: o(["顶点的上下位置", "开口宽度", "顶点的左右位置", "开口方向"],
      ["頂點的上下位置", "開口寬度", "頂點的左右位置", "開口方向"],
      ["The vertex's vertical position", "The opening width", "The vertex's horizontal position", "The opening direction"]),
    optionExplains: o(
      ["k 是纵坐标，正确。", "宽度由 a 决定。", "左右由 h 决定。", "方向由 a 的符号决定。"],
      ["k 是縱坐標，正確。", "寬度由 a 決定。", "左右由 h 決定。", "方向由 a 的符號決定。"],
      ["k is the y-coordinate, correct.", "Width comes from a.", "Horizontal position is h.", "Direction comes from a's sign."],
    ),
    answer: 0,
    explain: t("h 管左右，k 管上下。", "h 管左右，k 管上下。", "h sets horizontal, k vertical."),
  },
  {
    id: "M060-q9",
    type: "multiple",
    stem: t(
      "关于顶点式 y=a(x−h)²+k，下列说法正确的是？",
      "關於頂點式 y=a(x−h)²+k，下列說法正確的是？",
      "For y = a(x − h)² + k, which are correct?",
    ),
    options: o(
      ["顶点为 (h,k)", "a<0 开口向下", "a 决定开口宽窄", "顶点为 (k,h)"],
      ["頂點為 (h,k)", "a<0 開口向下", "a 決定開口寬窄", "頂點為 (k,h)"],
      ["The vertex is (h, k)", "a < 0 opens downward", "a sets the width", "The vertex is (k, h)"],
    ),
    optionExplains: o(
      ["定义即此，正确。", "a 的符号决定方向，正确。", "|a| 越大越窄，正确。", "坐标写反了。"],
      ["定義即此，正確。", "a 的符號決定方向，正確。", "|a| 越大越窄，正確。", "坐標寫反了。"],
      ["That is the definition, correct.", "a's sign gives the direction, correct.", "Larger |a| is narrower, correct.", "Coordinates are swapped."],
    ),
    answer: [0, 1, 2],
    explain: t("顶点 (h,k)，a 管形状，符号管方向。", "頂點 (h,k)，a 管形狀，符號管方向。", "Vertex (h, k); a sets shape and its sign the direction."),
  },
  {
    id: "M060-q10",
    type: "fill",
    stem: t(
      "y=(x−5)² 的顶点横坐标是 ____。",
      "y=(x−5)² 的頂點橫坐標是 ____。",
      "The vertex x-coordinate of y = (x − 5)² is ____.",
    ),
    fillAnswer: "5",
    explain: t("x−5 归零于 5。", "x−5 歸零於 5。", "x − 5 zeroes at 5."),
  },
];
