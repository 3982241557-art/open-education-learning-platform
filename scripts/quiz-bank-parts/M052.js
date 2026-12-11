module.exports = [
  {
    id: "M052-q1",
    stem: { "zh-CN": "解分式方程时为什么可能算出「假解」？", "zh-TW": "解分式方程時為什麼可能算出「假解」？", en: "Why can solving a fraction equation give a false solution?" },
    options: {
      "zh-CN": ["因为两边同乘了含未知数的式子", "因为算错了", "因为分母一定为零", "因为方程没有解"],
      "zh-TW": ["因為兩邊同乘了含未知數的式子", "因為算錯了", "因為分母一定為零", "因為方程沒有解"],
      en: ["Because both sides were multiplied by an expression containing the unknown", "Because of arithmetic mistakes", "Because the denominator is always zero", "Because the equation has no solution"],
    },
    answer: 0,
    explain: { "zh-CN": "去分母时同乘一个可能为零的式子，会引入原方程不成立的解，这类解叫增根。", "zh-TW": "去分母時同乘一個可能為零的式子，會引入原方程不成立的解，這類解叫增根。", en: "Clearing denominators multiplies by something that may be zero, introducing roots the original equation never allowed: extraneous roots." },
  },
  {
    id: "M052-q2",
    stem: { "zh-CN": "解完分式方程后必须做什么？", "zh-TW": "解完分式方程後必須做什麼？", en: "What must you always do after solving a fraction equation?" },
    options: {
      "zh-CN": ["代回原方程检验", "再算一遍", "取绝对值", "直接写答案"],
      "zh-TW": ["代回原方程檢驗", "再算一遍", "取絕對值", "直接寫答案"],
      en: ["Substitute back into the original equation", "Compute again", "Take absolute values", "Write the answer directly"],
    },
    answer: 0,
    explain: { "zh-CN": "只有代回原方程仍然成立，解才有效；使分母为零的解必须舍去。", "zh-TW": "只有代回原方程仍然成立，解才有效；使分母為零的解必須捨去。", en: "A solution counts only if it still satisfies the original; any that makes a denominator zero must be discarded." },
  },
  {
    id: "M052-q3",
    stem: { "zh-CN": "1/(x − 1) = 2/(x − 1) 的解是什么？", "zh-TW": "1/(x − 1) = 2/(x − 1) 的解是什麼？", en: "What is the solution of 1/(x − 1) = 2/(x − 1)?" },
    options: {
      "zh-CN": ["x = 1", "无解", "x = 0", "x = 2"],
      "zh-TW": ["x = 1", "無解", "x = 0", "x = 2"],
      en: ["x = 1", "No solution", "x = 0", "x = 2"],
    },
    answer: 1,
    explain: { "zh-CN": "去分母得 1 = 2，矛盾，所以方程无解；若只盯分子会误以为 x = 1 是解，但它让分母为零。", "zh-TW": "去分母得 1 = 2，矛盾，所以方程無解；若只盯分子會誤以為 x = 1 是解，但它讓分母為零。", en: "Clearing gives 1 = 2, a contradiction, so there is no solution; watching only the numerator might suggest x = 1, but it zeroes the denominator." },
  },
  {
    id: "M052-q4",
    stem: { "zh-CN": "增根是怎么产生的？", "zh-TW": "增根是怎麼產生的？", en: "How do extraneous roots arise?" },
    options: {
      "zh-CN": ["乘以了值为零的式子", "加减出错", "分母太大", "未知数太多"],
      "zh-TW": ["乘以了值為零的式子", "加減出錯", "分母太大", "未知數太多"],
      en: ["By multiplying by an expression equal to zero", "Arithmetic errors", "Denominators too large", "Too many unknowns"],
    },
    answer: 0,
    explain: { "zh-CN": "等式两边同乘 0 会变成 0 = 0，任何数都「成立」，于是混进假解。", "zh-TW": "等式兩邊同乘 0 會變成 0 = 0，任何數都「成立」，於是混進假解。", en: "Multiplying by zero turns any equation into 0 = 0, which every number satisfies, so false roots sneak in." },
  },
  {
    id: "M052-q5",
    stem: { "zh-CN": "分式方程 (x + 1)/(x − 1) = 2 的解是？", "zh-TW": "分式方程 (x + 1)/(x − 1) = 2 的解是？", en: "Solve (x + 1)/(x − 1) = 2." },
    options: {
      "zh-CN": ["x = 3", "x = 1", "x = −1", "x = 2"],
      "zh-TW": ["x = 3", "x = 1", "x = −1", "x = 2"],
      en: ["x = 3", "x = 1", "x = −1", "x = 2"],
    },
    answer: 0,
    explain: { "zh-CN": "去分母：x + 1 = 2x − 2，得 x = 3；代回 x − 1 = 2 ≠ 0，故有效。", "zh-TW": "去分母：x + 1 = 2x − 2，得 x = 3；代回 x − 1 = 2 ≠ 0，故有效。", en: "Clearing: x + 1 = 2x − 2, so x = 3; back-substitution gives x − 1 = 2 ≠ 0, so it is valid." },
  },
  {
    id: "M052-q6",
    stem: { "zh-CN": "什么样的解必须舍去？", "zh-TW": "什麼樣的解必須捨去？", en: "Which solutions must be discarded?" },
    options: {
      "zh-CN": ["使原方程某个分母为零的", "负数的", "分数的", "大于 10 的"],
      "zh-TW": ["使原方程某個分母為零的", "負數的", "分數的", "大於 10 的"],
      en: ["Those making some original denominator zero", "Negative ones", "Fractional ones", "Those above 10"],
    },
    answer: 0,
    explain: { "zh-CN": "原方程在这些点没有意义，所以即使算出来也要舍去。", "zh-TW": "原方程在這些點沒有意義，所以即使算出來也要捨去。", en: "The original equation is undefined there, so even a computed root must go." },
  },
  {
    id: "M052-q7",
    stem: { "zh-CN": "解方程时「只盯分子」最容易漏掉什么？", "zh-TW": "解方程時「只盯分子」最容易漏掉什麼？", en: "What does watching only the numerator miss?" },
    options: {
      "zh-CN": ["分母是否为零", "符号", "题目条件", "单位"],
      "zh-TW": ["分母是否為零", "符號", "題目條件", "單位"],
      en: ["Whether the denominator is zero", "Signs", "Given conditions", "Units"],
    },
    answer: 0,
    explain: { "zh-CN": "分子为零不等于式子为零，分母同时为零时它其实无意义。", "zh-TW": "分子為零不等於式子為零，分母同時為零時它其實無意義。", en: "A zero numerator alone is not enough; if the denominator vanishes too, the expression is undefined." },
  },
  {
    id: "M052-q8",
    stem: { "zh-CN": "检验时最该优先检查什么？", "zh-TW": "檢驗時最該優先檢查什麼？", en: "What should checking prioritise?" },
    options: {
      "zh-CN": ["各分母是否为零", "计算是否快", "答案是否漂亮", "是否整数"],
      "zh-TW": ["各分母是否為零", "計算是否快", "答案是否漂亮", "是否整數"],
      en: ["Whether any denominator is zero", "Speed", "Whether the answer is pretty", "Whether it is an integer"],
    },
    answer: 0,
    explain: { "zh-CN": "增根几乎都来自分母为零，先查这一点最关键。", "zh-TW": "增根幾乎都來自分母為零，先查這一點最關鍵。", en: "Extraneous roots almost always come from a zero denominator, so check that first." },
  },
  {
    id: "M052-q9",
    stem: { "zh-CN": "方程 1/x = 0 有解吗？", "zh-TW": "方程 1/x = 0 有解嗎？", en: "Does 1/x = 0 have a solution?" },
    options: {
      "zh-CN": ["x = 0", "没有解", "x = 1", "x = ∞"],
      "zh-TW": ["x = 0", "沒有解", "x = 1", "x = ∞"],
      en: ["x = 0", "No solution", "x = 1", "x = ∞"],
    },
    answer: 1,
    explain: { "zh-CN": "分子恒为 1，不可能等于 0；x = 0 又让分母为零，所以无解。", "zh-TW": "分子恆為 1，不可能等於 0；x = 0 又讓分母為零，所以無解。", en: "The numerator is always 1, never 0, and x = 0 zeroes the denominator, so there is no solution." },
  },
  {
    id: "M052-q10",
    stem: { "zh-CN": "两道方程去分母后相同，是否解也一定相同？", "zh-TW": "兩道方程去分母後相同，是否解也一定相同？", en: "If two equations share a cleared form, do they share solutions?" },
    options: {
      "zh-CN": ["不一定，还要看原方程的定义域", "一定相同", "一定不同", "无法判断"],
      "zh-TW": ["不一定，還要看原方程的定義域", "一定相同", "一定不同", "無法判斷"],
      en: ["Not necessarily, the original domains matter", "Always the same", "Always different", "Undecidable"],
    },
    answer: 0,
    explain: { "zh-CN": "去分母会扩大定义域，原方程排除了哪些点，要一一还原。", "zh-TW": "去分母會擴大定義域，原方程排除了哪些點，要一一還原。", en: "Clearing widens the domain; points the original excluded must be restored one by one." },
  },
];
