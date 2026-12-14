/* M062 · 分段函数：真实世界为什么分段运行 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M062-q1",
    type: "single",
    stem: t(
      "f(x)=x+1（x<0），f(x)=2x（x≥0），则 f(−2)=？",
      "f(x)=x+1（x<0），f(x)=2x（x≥0），則 f(−2)=？",
      "With f(x) = x + 1 for x < 0 and f(x) = 2x for x ≥ 0, f(−2) = ?",
    ),
    options: o(["−1", "−4", "2", "1"], ["−1", "−4", "2", "1"], ["−1", "−4", "2", "1"]),
    optionExplains: o(
      ["−2<0 用第一段：−2+1=−1，正确。", "−4 用了第二段，段选错了。", "2 也用了第二段。", "1 是 x=0 的值。"],
      ["−2<0 用第一段：−2+1=−1，正確。", "−4 用了第二段，段選錯了。", "2 也用了第二段。", "1 是 x=0 的值。"],
      ["−2 < 0 uses the first piece: −2 + 1 = −1, correct.", "−4 uses the wrong piece.", "2 also uses the wrong piece.", "1 is the value at x = 0."],
    ),
    answer: 0,
    explain: t("先看 x 落在哪段，再代入。", "先看 x 落在哪段，再代入。", "First pick the piece x falls in, then substitute."),
  },
  {
    id: "M062-q2",
    type: "single",
    stem: t(
      "同上分段函数，f(3)=？",
      "同上分段函數，f(3)=？",
      "For the same function, f(3) = ?",
    ),
    options: o(["6", "4", "3", "2"], ["6", "4", "3", "2"], ["6", "4", "3", "2"]),
    optionExplains: o(
      ["3≥0 用第二段：2×3=6，正确。", "4 用了第一段。", "3 是输入。", "2 是系数。"],
      ["3≥0 用第二段：2×3=6，正確。", "4 用了第一段。", "3 是輸入。", "2 是係數。"],
      ["3 ≥ 0 uses the second piece: 2×3 = 6, correct.", "4 uses the first piece.", "3 is the input.", "2 is the coefficient."],
    ),
    answer: 0,
    explain: t("3≥0，用 2x。", "3≥0，用 2x。", "3 ≥ 0, so use 2x."),
  },
  {
    id: "M062-q3",
    type: "single",
    stem: t(
      "拼接点上的实心点表示？",
      "拼接點上的實心點表示？",
      "A solid dot at a joint means?",
    ),
    options: o(["该点取到边界值", "该点不取", "没有定义", "一定连续"],
      ["該點取到邊界值", "該點不取", "沒有定義", "一定連續"],
      ["That point includes the boundary value", "That point is excluded", "It is undefined", "It is always continuous"]),
    optionExplains: o(
      ["实心=取到，正确。", "空心才是不取。", "实心表示已定义。", "实心不代表连续。"],
      ["實心=取到，正確。", "空心才是不取。", "實心表示已定義。", "實心不代表連續。"],
      ["Solid means included, correct.", "Hollow is excluded.", "Solid means defined.", "Solid does not imply continuity."],
    ),
    answer: 0,
    explain: t("实心取到，空心不取。", "實心取到，空心不取。", "Solid includes, hollow excludes."),
  },
  {
    id: "M062-q4",
    type: "single",
    stem: t(
      "冰块加热到 0°C 时温度计不动，是因为？",
      "冰塊加熱到 0°C 時溫度計不動，是因為？",
      "Heating ice to 0 °C leaves the thermometer flat because?",
    ),
    options: o(["冰水混合物吸热但温度不变", "温度计坏了", "冰没有吸热", "温度下降"],
      ["冰水混合物吸熱但溫度不變", "溫度計壞了", "冰沒有吸熱", "溫度下降"],
      ["The ice-water mix absorbs heat without warming", "The thermometer is broken", "The ice absorbs no heat", "Temperature drops"]),
    optionExplains: o(
      ["相变吸热而温度平台，正确。", "温度计正常。", "冰在吸热融化。", "温度保持 0°C。"],
      ["相變吸熱而溫度平台，正確。", "溫度計正常。", "冰在吸熱融化。", "溫度保持 0°C。"],
      ["Latent heat during the phase change, correct.", "The thermometer is fine.", "The ice is melting and absorbing heat.", "It holds at 0 °C."],
    ),
    answer: 0,
    explain: t("融化阶段温度保持在 0°C。", "融化階段溫度保持在 0°C。", "During melting the temperature stays at 0 °C."),
  },
  {
    id: "M062-q5",
    type: "single",
    stem: t(
      "阶梯电价体现的是？",
      "階梯電價體現的是？",
      "Tiered power pricing reflects?",
    ),
    options: o(["按用量区间分段计费", "单价恒定", "用电越多越便宜", "与用量无关"],
      ["按用量區間分段計費", "單價恆定", "用電越多越便宜", "與用量無關"],
      ["Different rates per usage tier", "A constant rate", "Cheaper as you use more", "Independent of usage"]),
    optionExplains: o(
      ["越过门槛换一档费率，正是分段，正确。", "单价随档变化。", "通常越用越贵。", "显然与用量有关。"],
      ["越過門檻換一檔費率，正是分段，正確。", "單價隨檔變化。", "通常越用越貴。", "顯然與用量有關。"],
      ["Crossing a threshold changes the rate, exactly piecewise, correct.", "The rate changes per tier.", "Usually pricier as you use more.", "Clearly tied to usage."],
    ),
    answer: 0,
    explain: t("按区间切换费率，即分段函数。", "按區間切換費率，即分段函數。", "Switching rates by interval is a piecewise function."),
  },
  {
    id: "M062-q6",
    type: "single",
    stem: t(
      "分段函数在拼接点最容易出错的是？",
      "分段函數在拼接點最容易出錯的是？",
      "At joints, what is the most error-prone?",
    ),
    options: o(["边界值归属哪一段", "斜率大小", "图像颜色", "x 的单位"],
      ["邊界值歸屬哪一段", "斜率大小", "圖像顏色", "x 的單位"],
      ["Which piece owns the boundary value", "The slope size", "The graph's colour", "The unit of x"]),
    optionExplains: o(
      ["重或漏都因归属不清，正确。", "斜率通常直接可算。", "颜色不影响数学。", "单位是另一回事。"],
      ["重或漏都因歸屬不清，正確。", "斜率通常直接可算。", "顏色不影響數學。", "單位是另一回事。"],
      ["Double-counting or gaps both come from unclear ownership, correct.", "Slopes are usually direct.", "Colour does not affect maths.", "Units are separate."],
    ),
    answer: 0,
    explain: t("先看清实心/空心，再算边界值。", "先看清實心/空心，再算邊界值。", "Check solid or hollow before evaluating the boundary."),
  },
  {
    id: "M062-q7",
    type: "single",
    stem: t(
      "f(x)=3（x<1），f(x)=x²（x≥1），则 f(1)=？",
      "f(x)=3（x<1），f(x)=x²（x≥1），則 f(1)=？",
      "With f(x) = 3 for x < 1 and f(x) = x² for x ≥ 1, f(1) = ?",
    ),
    options: o(["1", "3", "0", "2"], ["1", "3", "0", "2"], ["1", "3", "0", "2"]),
    optionExplains: o(
      ["1≥1 用第二段：1²=1，正确。", "3 是 x<1 时的值。", "0 不是。", "2 不是。"],
      ["1≥1 用第二段：1²=1，正確。", "3 是 x<1 時的值。", "0 不是。", "2 不是。"],
      ["1 ≥ 1 uses the second piece: 1² = 1, correct.", "3 applies when x < 1.", "0 is wrong.", "2 is wrong."],
    ),
    answer: 0,
    explain: t("x=1 属于 x≥1 段。", "x=1 屬於 x≥1 段。", "x = 1 belongs to x ≥ 1."),
  },
  {
    id: "M062-q8",
    type: "single",
    stem: t(
      "为什么“一条公式管不住”真实世界？",
      "為什麼「一條公式管不住」真實世界？",
      "Why can one formula fail to describe the real world?",
    ),
    options: o(["状态在门槛处会突变", "公式总是错的", "世界只有直线", "数学不够用"],
      ["狀態在門檻處會突變", "公式總是錯的", "世界只有直線", "數學不夠用"],
      ["State jumps at thresholds", "Formulas are always wrong", "The world is only straight lines", "Maths is insufficient"]),
    optionExplains: o(
      ["突变让单一规则失效，需分段，正确。", "许多公式仍然有效。", "世界远非只有直线。", "数学恰恰能处理。"],
      ["突變讓單一規則失效，需分段，正確。", "許多公式仍然有效。", "世界遠非只有直線。", "數學恰恰能處理。"],
      ["Jumps break a single rule, so we split, correct.", "Many formulas still work.", "The world is far from all straight.", "Maths handles it well."],
    ),
    answer: 0,
    explain: t("门槛突变是分段的根源。", "門檻突變是分段的根源。", "Threshold jumps are why we go piecewise."),
  },
  {
    id: "M062-q9",
    type: "multiple",
    stem: t(
      "关于分段函数，正确的是？",
      "關於分段函數，正確的是？",
      "For a piecewise function, which are correct?",
    ),
    options: o(
      ["不同区间可不同式子", "拼接点要交代实心/空心", "必须有 3 段", "边界属于哪段要明确"],
      ["不同區間可不同式子", "拼接點要交代實心/空心", "必須有 3 段", "邊界屬於哪段要明確"],
      ["Intervals can differ", "Joints need solid or hollow", "It must have 3 pieces", "Boundary ownership must be clear"],
    ),
    optionExplains: o(
      ["分段的本质，正确。", "避免重叠或空缺，正确。", "段数可多可少。", "边界归属是核心，正确。"],
      ["分段的本質，正確。", "避免重疊或空缺，正確。", "段數可多可少。", "邊界歸屬是核心，正確。"],
      ["That is the essence, correct.", "To avoid overlap or gaps, correct.", "It can have any number of pieces.", "Ownership is central, correct."],
    ),
    answer: [0, 1, 3],
    explain: t("分段：各自规则 + 清晰边界。", "分段：各自規則 + 清晰邊界。", "Piecewise: separate rules with clear boundaries."),
  },
  {
    id: "M062-q10",
    type: "fill",
    stem: t(
      "f(x)=2x（x<0），f(x)=x+5（x≥0），则 f(2)=____。",
      "f(x)=2x（x<0），f(x)=x+5（x≥0），則 f(2)=____。",
      "f(x) = 2x for x < 0 and x + 5 for x ≥ 0; f(2) = ____.",
    ),
    fillAnswer: "7",
    explain: t("2≥0，用 x+5=7。", "2≥0，用 x+5=7。", "2 ≥ 0, so x + 5 = 7."),
  },
];
