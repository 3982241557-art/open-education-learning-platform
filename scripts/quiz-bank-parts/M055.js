/* M055 · 韦达定理：如何不解具体数值看穿全局 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M055-q1",
    type: "single",
    stem: t(
      "方程 x²−7x+12=0 的两根之和是多少？",
      "方程 x²−7x+12=0 的兩根之和是多少？",
      "What is the sum of the two roots of x² − 7x + 12 = 0?",
    ),
    options: o(["7", "−7", "12", "−12"], ["7", "−7", "12", "−12"], ["7", "−7", "12", "−12"]),
    optionExplains: o(
      ["由 x₁+x₂=−b/a 得 −(−7)/1=7，正确。", "符号取反多了一次：−b/a 中 b=−7，结果是 +7。", "12 是两根之积 c/a，并非两根之和。", "−12 只是常数项的相反数，与两根之和无关。"],
      ["由 x₁+x₂=−b/a 得 −(−7)/1=7，正確。", "符號取反多了一次：−b/a 中 b=−7，結果是 +7。", "12 是兩根之積 c/a，並非兩根之和。", "−12 只是常數項的相反數，與兩根之和無關。"],
      ["From x₁+x₂ = −b/a we get −(−7)/1 = 7, correct.", "You flipped the sign twice: with b = −7, −b/a is +7.", "12 is the product c/a, not the sum.", "−12 is just the opposite of the constant, unrelated to the sum."],
    ),
    answer: 0,
    explain: t("x₁+x₂=−b/a=−(−7)=7。", "x₁+x₂=−b/a=−(−7)=7。", "x₁ + x₂ = −b/a = −(−7) = 7."),
  },
  {
    id: "M055-q2",
    type: "single",
    stem: t(
      "方程 2x²−6x+4=0 的两根之积是多少？",
      "方程 2x²−6x+4=0 的兩根之積是多少？",
      "What is the product of the two roots of 2x² − 6x + 4 = 0?",
    ),
    options: o(["2", "3", "4", "−2"], ["2", "3", "4", "−2"], ["2", "3", "4", "−2"]),
    optionExplains: o(
      ["x₁x₂=c/a=4/2=2，正确。", "3 是两根之和 −b/a=6/2，容易与之混淆。", "4 是常数项本身，忘了除以 a。", "−2 符号错了，c 与 a 同号，积为正。"],
      ["x₁x₂=c/a=4/2=2，正確。", "3 是兩根之和 −b/a=6/2，容易與之混淆。", "4 是常數項本身，忘了除以 a。", "−2 符號錯了，c 與 a 同號，積為正。"],
      ["x₁x₂ = c/a = 4/2 = 2, correct.", "3 is the sum −b/a = 6/2, a common mix-up.", "4 is the constant itself; you forgot to divide by a.", "−2 has the wrong sign: c and a share a sign, so the product is positive."],
    ),
    answer: 0,
    explain: t("x₁x₂=c/a=4/2=2。", "x₁x₂=c/a=4/2=2。", "x₁x₂ = c/a = 4/2 = 2."),
  },
  {
    id: "M055-q3",
    type: "single",
    stem: t(
      "若方程 x²−5x+k=0 的两根之积为 6，则 k 等于？",
      "若方程 x²−5x+k=0 的兩根之積為 6，則 k 等於？",
      "If the two roots of x² − 5x + k = 0 have product 6, what is k?",
    ),
    options: o(["6", "5", "−6", "11"], ["6", "5", "−6", "11"], ["6", "5", "−6", "11"]),
    optionExplains: o(
      ["两根之积就是常数项 c/a=k，所以 k=6，正确。", "5 是两根之和（−b/a），并非之积。", "−6 符号错了，积为正说明 k 为正。", "11 是两根之和与积相加的结果，没有依据。"],
      ["兩根之積就是常數項 c/a=k，所以 k=6，正確。", "5 是兩根之和（−b/a），並非之積。", "−6 符號錯了，積為正說明 k 為正。", "11 是兩根之和與積相加的結果，沒有依據。"],
      ["The product is the constant c/a = k, so k = 6, correct.", "5 is the sum (−b/a), not the product.", "−6 has the wrong sign: a positive product means k is positive.", "11 has no basis; it just adds sum and product."],
    ),
    answer: 0,
    explain: t("x₁x₂=k=6。", "x₁x₂=k=6。", "x₁x₂ = k = 6."),
  },
  {
    id: "M055-q4",
    type: "single",
    stem: t(
      "方程 x²−x−2=0 的两个根是？",
      "方程 x²−x−2=0 的兩個根是？",
      "The two roots of x² − x − 2 = 0 are?",
    ),
    options: o(["−1 和 2", "1 和 2", "−1 和 −2", "1 和 −2"], ["−1 和 2", "1 和 2", "−1 和 −2", "1 和 −2"], ["−1 and 2", "1 and 2", "−1 and −2", "1 and −2"]),
    optionExplains: o(
      ["和为 1、积为 −2，正好对应 −b/a 与 c/a，正确。", "1+2=3 不等于两根之和 1，不符。", "两数之和为 −3，不等于 1。", "1+(−2)=−1，不等于两根之和 1。"],
      ["和為 1、積為 −2，正好對應 −b/a 與 c/a，正確。", "1+2=3 不等於兩根之和 1，不符。", "兩數之和為 −3，不等於 1。", "1+(−2)=−1，不等於兩根之和 1。"],
      ["Sum 1, product −2, matching −b/a and c/a, correct.", "1+2 = 3, not the sum 1.", "Their sum is −3, not 1.", "1 + (−2) = −1, not the sum 1."],
    ),
    answer: 0,
    explain: t("和为 1、积为 −2，故两根为 −1 与 2。", "和為 1、積為 −2，故兩根為 −1 與 2。", "Sum 1 and product −2 give roots −1 and 2."),
  },
  {
    id: "M055-q5",
    type: "single",
    stem: t(
      "用韦达定理之前，为什么必须先算判别式？",
      "用韋達定理之前，為什麼必須先算判別式？",
      "Why check the discriminant before using Vieta's formulas?",
    ),
    options: o(
      ["Δ<0 时没有实数根，和与积就没有实际意义", "Δ 就是两根之积", "Δ 可以代替 a", "Δ>0 时方程一定无解"],
      ["Δ<0 時沒有實數根，和與積就沒有實際意義", "Δ 就是兩根之積", "Δ 可以代替 a", "Δ>0 時方程一定無解"],
      ["When Δ < 0 there are no real roots, so sum and product mean nothing", "Δ is the product of the roots", "Δ can replace a", "When Δ > 0 the equation has no solution"],
    ),
    optionExplains: o(
      ["判别式决定有没有实数根，负时和与积再漂亮也对应不到实根，正确。", "Δ 是 b²−4ac，与两根之积 c/a 完全不同。", "Δ 含 a、b、c 三者，不能代替 a。", "Δ>0 恰恰说明有两个不同的实数根。"],
      ["判別式決定有沒有實數根，負時和與積再漂亮也對應不到實根，正確。", "Δ 是 b²−4ac，與兩根之積 c/a 完全不同。", "Δ 含 a、b、c 三者，不能代替 a。", "Δ>0 恰恰說明有兩個不同的實數根。"],
      ["The discriminant decides whether real roots exist; when negative, sum and product point to none, correct.", "Δ is b² − 4ac, unrelated to the product c/a.", "Δ involves a, b and c, so it cannot replace a.", "Δ > 0 in fact means two distinct real roots."],
    ),
    answer: 0,
    explain: t("Δ=b²−4ac；Δ<0 时无实数根。", "Δ=b²−4ac；Δ<0 時無實數根。", "Δ = b² − 4ac; when Δ < 0 there are no real roots."),
  },
  {
    id: "M055-q6",
    type: "single",
    stem: t(
      "20 米木条围花毯，若长为 x，则宽为 10−x，面积方程是？",
      "20 米木條圍花毯，若長為 x，則寬為 10−x，面積方程是？",
      "With 20 m of timber and length x, the width is 10 − x. The area equation is?",
    ),
    options: o(["x(10−x)=30", "x(10+x)=30", "2x(10−x)=30", "x+(10−x)=30"], ["x(10−x)=30", "x(10+x)=30", "2x(10−x)=30", "x+(10−x)=30"], ["x(10−x) = 30", "x(10+x) = 30", "2x(10−x) = 30", "x + (10−x) = 30"]),
    optionExplains: o(
      ["长乘宽等于面积，x(10−x)=30，正确。", "周长给定时长宽应为 10−x，而非 10+x。", "20 米已是一圈周长，长宽之和为 10，不需再乘 2。", "这是长宽之和，恒为 10，与面积无关。"],
      ["長乘寬等於面積，x(10−x)=30，正確。", "周長給定時長寬應為 10−x，而非 10+x。", "20 米已是一圈周長，長寬之和為 10，不需再乘 2。", "這是長寬之和，恆為 10，與面積無關。"],
      ["Length times width is area: x(10 − x) = 30, correct.", "With the perimeter fixed the width is 10 − x, not 10 + x.", "20 m is the whole perimeter, so the sides sum to 10; no extra factor of 2.", "That is the side sum, always 10, unrelated to area."],
    ),
    answer: 0,
    explain: t("面积=长×宽=x(10−x)=30。", "面積=長×寬=x(10−x)=30。", "Area = length × width = x(10 − x) = 30."),
  },
  {
    id: "M055-q7",
    type: "single",
    stem: t(
      "方程 x²−10x+30=0 的判别式 Δ 等于？",
      "方程 x²−10x+30=0 的判別式 Δ 等於？",
      "The discriminant Δ of x² − 10x + 30 = 0 equals?",
    ),
    options: o(["−20", "20", "100", "130"], ["−20", "20", "100", "130"], ["−20", "20", "100", "130"]),
    optionExplains: o(
      ["Δ=100−120=−20，正确，说明无实数根。", "20 漏了负号。", "100 只是 b²。", "130 是把 120 加成了正号。"],
      ["Δ=100−120=−20，正確，說明無實數根。", "20 漏了負號。", "100 只是 b²。", "130 是把 120 加成了正號。"],
      ["Δ = 100 − 120 = −20, correct: no real roots.", "20 dropped the minus sign.", "100 is only b².", "130 turns 4ac positive."],
    ),
    answer: 0,
    explain: t("Δ=(−10)²−4·1·30=100−120=−20。", "Δ=(−10)²−4·1·30=100−120=−20。", "Δ = (−10)² − 4·1·30 = 100 − 120 = −20."),
  },
  {
    id: "M055-q8",
    type: "single",
    stem: t(
      "若 x₁、x₂ 是 x²+3x−4=0 的两根，则 x₁x₂ 等于？",
      "若 x₁、x₂ 是 x²+3x−4=0 的兩根，則 x₁x₂ 等於？",
      "If x₁, x₂ solve x² + 3x − 4 = 0, then x₁x₂ equals?",
    ),
    options: o(["−4", "4", "−3", "3"], ["−4", "4", "−3", "3"], ["−4", "4", "−3", "3"]),
    optionExplains: o(
      ["x₁x₂=c/a=−4，正确。", "4 符号错了，c=−4。", "−3 是两根之和，不是之积。", "3 是把 −b/a 的符号算错了。"],
      ["x₁x₂=c/a=−4，正確。", "4 符號錯了，c=−4。", "−3 是兩根之和，不是之積。", "3 是把 −b/a 的符號算錯了。"],
      ["x₁x₂ = c/a = −4, correct.", "4 has the wrong sign: c = −4.", "−3 is the sum, not the product.", "3 mis-signs −b/a."],
    ),
    answer: 0,
    explain: t("x₁x₂=c/a=−4。", "x₁x₂=c/a=−4。", "x₁x₂ = c/a = −4."),
  },
  {
    id: "M055-q9",
    type: "multiple",
    stem: t(
      "关于一元二次方程 ax²+bx+c=0（Δ≥0），下列说法正确的是？",
      "關於一元二次方程 ax²+bx+c=0（Δ≥0），下列說法正確的是？",
      "For ax² + bx + c = 0 with Δ ≥ 0, which statements are correct?",
    ),
    options: o(
      ["两根之和为 −b/a", "两根之积为 c/a", "两根之和等于 c/a", "Δ=b²−4ac"],
      ["兩根之和為 −b/a", "兩根之積為 c/a", "兩根之和等於 c/a", "Δ=b²−4ac"],
      ["The sum is −b/a", "The product is c/a", "The sum equals c/a", "Δ = b² − 4ac"],
    ),
    optionExplains: o(
      ["韦达定理给出和等于 −b/a，正确。", "韦达定理给出积等于 c/a，正确。", "和是 −b/a，与 c/a 不是一回事。", "判别式的定义就是 b²−4ac，正确。"],
      ["韋達定理給出和等於 −b/a，正確。", "韋達定理給出積等於 c/a，正確。", "和是 −b/a，與 c/a 不是一回事。", "判別式的定義就是 b²−4ac，正確。"],
      ["Vieta gives the sum as −b/a, correct.", "Vieta gives the product as c/a, correct.", "The sum is −b/a, a different quantity from c/a.", "The discriminant is defined as b² − 4ac, correct."],
    ),
    answer: [0, 1, 3],
    explain: t("韦达定理：x₁+x₂=−b/a，x₁x₂=c/a；Δ=b²−4ac。", "韋達定理：x₁+x₂=−b/a，x₁x₂=c/a；Δ=b²−4ac。", "Vieta: x₁ + x₂ = −b/a, x₁x₂ = c/a; and Δ = b² − 4ac."),
  },
  {
    id: "M055-q10",
    type: "fill",
    stem: t(
      "若 x²−8x+c=0 的两根之积为 15，则 c=____。",
      "若 x²−8x+c=0 的兩根之積為 15，則 c=____。",
      "If the roots of x² − 8x + c = 0 multiply to 15, then c = ____.",
    ),
    fillAnswer: "15",
    explain: t("两根之积等于常数项 c/a=c，所以 c=15。", "兩根之積等於常數項 c/a=c，所以 c=15。", "The product equals c/a = c, so c = 15."),
  },
];
