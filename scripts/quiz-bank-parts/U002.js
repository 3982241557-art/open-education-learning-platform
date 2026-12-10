module.exports = [
  {
    id: "U002-q1",
    stem: { "zh-CN": "在普通算术里，0/0 是什么？", "zh-TW": "在普通算術裡，0/0 是什麼？", en: "In ordinary arithmetic, what is 0/0?" },
    options: {
      "zh-CN": ["无定义（未定式）","等于 0","等于 1","等于无穷大"],
      "zh-TW": ["無定義（未定式）","等於 0","等於 1","等於無窮大"],
      en: ["Undefined (an indeterminate form)","0","1","Infinity"],
    },
    answer: 0,
    explain: { "zh-CN": "0/0 没有确定意义，既可以凑近任何值，所以称为未定式，需要另找办法。", "zh-TW": "0/0 沒有確定意義，既可以湊近任何值，所以稱為未定式，需要另找辦法。", en: "0/0 has no fixed value and can approach anything, so it is indeterminate and needs another tool." },
  },
  {
    id: "U002-q2",
    stem: { "zh-CN": "洛必达法则适用的典型条件是什么？", "zh-TW": "洛必達法則適用的典型條件是什麼？", en: "What is the typical condition for L'Hôpital's rule?" },
    options: {
      "zh-CN": ["分母不为零","极限呈 0/0 或 ∞/∞ 型且函数可导","函数连续即可","任何极限"],
      "zh-TW": ["分母不為零","極限呈 0/0 或 ∞/∞ 型且函數可導","函數連續即可","任何極限"],
      en: ["Denominator nonzero","A 0/0 or ∞/∞ limit with differentiable functions","Merely continuous","Any limit"],
    },
    answer: 1,
    explain: { "zh-CN": "洛必达法则专治 0/0 和 ∞/∞ 这两类未定式，且要求在邻域内可导。", "zh-TW": "洛必達法則專治 0/0 和 ∞/∞ 這兩類未定式，且要求在鄰域內可導。", en: "It targets the 0/0 and ∞/∞ forms, needing differentiability near the point." },
  },
  {
    id: "U002-q3",
    stem: { "zh-CN": "洛必达法则的操作是什么？", "zh-TW": "洛必達法則的操作是什麼？", en: "What does L'Hôpital's rule do?" },
    options: {
      "zh-CN": ["对分子分母分别求导，再取极限","把分母乘上去","对整体求导","令 x 等于 0"],
      "zh-TW": ["對分子分母分別求導，再取極限","把分母乘上去","對整體求導","令 x 等於 0"],
      en: ["Differentiate numerator and denominator separately, then take the limit","Multiply by the denominator","Differentiate the whole","Set x = 0"],
    },
    answer: 0,
    explain: { "zh-CN": "前提是 0/0 或 ∞/∞，然后 lim f/g = lim f′/g′，分子分母各自求导。", "zh-TW": "前提是 0/0 或 ∞/∞，然後 lim f/g = lim f′/g′，分子分母各自求導。", en: "Under 0/0 or ∞/∞, lim f/g = lim f′/g′, differentiating each separately." },
  },
  {
    id: "U002-q4",
    stem: { "zh-CN": "为什么不能把洛必达法则用在所有极限上？", "zh-TW": "為什麼不能把洛必達法則用在所有極限上？", en: "Why can't L'Hôpital's rule be applied to every limit?" },
    options: {
      "zh-CN": ["它只在 0/0 或 ∞/∞ 等未定式下有效，否则会得到错误结果","它不是定理","它只在整数上有效","它太慢"],
      "zh-TW": ["它只在 0/0 或 ∞/∞ 等未定式下有效，否則會得到錯誤結果","它不是定理","它只在整數上有效","它太慢"],
      en: ["It holds only for indeterminate forms like 0/0 or ∞/∞; otherwise results are wrong","It is not a theorem","Only for integers","It is too slow"],
    },
    answer: 0,
    explain: { "zh-CN": "如果极限本身不是未定式，直接求导比值会给出与真实极限无关的答案。", "zh-TW": "如果極限本身不是未定式，直接求導比值會給出與真實極限無關的答案。", en: "If the limit is not indeterminate, the derivative ratio is unrelated to the true limit." },
  },
  {
    id: "U002-q5",
    stem: { "zh-CN": "用洛必达法则求 lim(x→0) sin x / x。", "zh-TW": "用洛必達法則求 lim(x→0) sin x / x。", en: "Use L'Hôpital to find lim(x→0) sin x / x." },
    options: {
      "zh-CN": ["∞","0","1","不存在"],
      "zh-TW": ["∞","0","1","不存在"],
      en: ["∞","0","1","Does not exist"],
    },
    answer: 2,
    explain: { "zh-CN": "是 0/0 型，分子分母求导得 cos x / 1，x→0 时为 1。", "zh-TW": "是 0/0 型，分子分母求導得 cos x / 1，x→0 時為 1。", en: "It is 0/0; differentiating gives cos x / 1, which is 1 at x = 0." },
  },
  {
    id: "U002-q6",
    stem: { "zh-CN": "用洛必达法则求 lim(x→∞) x / e^x。", "zh-TW": "用洛必達法則求 lim(x→∞) x / e^x。", en: "Use L'Hôpital to find lim(x→∞) x / e^x." },
    options: {
      "zh-CN": ["1","e","0","∞"],
      "zh-TW": ["1","e","0","∞"],
      en: ["1","e","0","∞"],
    },
    answer: 2,
    explain: { "zh-CN": "是 ∞/∞ 型，求导得 1 / e^x，x→∞ 时趋于 0，说明指数增长远快于线性。", "zh-TW": "是 ∞/∞ 型，求導得 1 / e^x，x→∞ 時趨於 0，說明指數增長遠快於線性。", en: "It is ∞/∞; the derivative ratio 1/e^x tends to 0, showing exponential growth outpaces linear." },
  },
  {
    id: "U002-q7",
    stem: { "zh-CN": "如果一次求导后仍是 0/0，该怎么办？", "zh-TW": "如果一次求導後仍是 0/0，該怎麼辦？", en: "If it is still 0/0 after one differentiation, what then?" },
    options: {
      "zh-CN": ["立即放弃","检查条件后可再次使用，直到不再是未定式","直接取倒数","改为加法"],
      "zh-TW": ["立即放棄","檢查條件後可再次使用，直到不再是未定式","直接取倒數","改為加法"],
      en: ["Give up","Check the conditions and apply it again until no longer indeterminate","Take the reciprocal","Switch to addition"],
    },
    answer: 1,
    explain: { "zh-CN": "只要仍是 0/0 或 ∞/∞ 且满足可导条件，就重复求导，直到能直接算出极限。", "zh-TW": "只要仍是 0/0 或 ∞/∞ 且滿足可導條件，就重複求導，直到能直接算出極限。", en: "As long as it stays indeterminate and differentiable, repeat until the limit is direct." },
  },
  {
    id: "U002-q8",
    stem: { "zh-CN": "洛必达法则失败的常见情形是什么？", "zh-TW": "洛必達法則失敗的常見情形是什麼？", en: "When does L'Hôpital commonly fail?" },
    options: {
      "zh-CN": ["求导后比值震荡不收敛，或原式本就不是未定式","x 很大","分子为常数","分母为正"],
      "zh-TW": ["求導後比值震盪不收斂，或原式本就不是未定式","x 很大","分子為常數","分母為正"],
      en: ["The derivative ratio oscillates without converging, or the form was never indeterminate","x is large","Numerator is constant","Denominator is positive"],
    },
    answer: 0,
    explain: { "zh-CN": "例如含 sin(1/x) 的极限，求导后反而更乱，说明不能盲用，要先判断是否真的适用。", "zh-TW": "例如含 sin(1/x) 的極限，求導後反而更亂，說明不能盲用，要先判斷是否真的適用。", en: "With terms like sin(1/x), differentiating muddles it, so verify applicability before using it." },
  },
  {
    id: "U002-q9",
    stem: { "zh-CN": "洛必达法则在几何上（切线斜率）的直觉解释是什么？", "zh-TW": "洛必達法則在幾何上（切線斜率）的直覺解釋是什麼？", en: "What is the geometric intuition for the rule?" },
    options: {
      "zh-CN": ["曲线是直线","交点不存在","在交点附近两条曲线近似于它们的切线，比值由斜率之比主导","面积为零"],
      "zh-TW": ["曲線是直線","交點不存在","在交點附近兩條曲線近似於它們的切線，比值由斜率之比主導","面積為零"],
      en: ["Curves are straight","No intersection","Near the intersection the curves resemble their tangents, so the ratio is governed by the slopes","Area is zero"],
    },
    answer: 2,
    explain: { "zh-CN": "当 f 与 g 同时趋零，比值就由它们在该点附近的上升速度（斜率）决定，即 f′/g′。", "zh-TW": "當 f 與 g 同時趨零，比值就由它們在該點附近的上升速度（斜率）決定，即 f′/g′。", en: "When f and g both vanish, the ratio is set by how fast each rises, i.e. the slope ratio f′/g′." },
  },
  {
    id: "U002-q10",
    stem: { "zh-CN": "使用洛必达法则前必须先检验什么？", "zh-TW": "使用洛必達法則前必須先檢驗什麼？", en: "What must you verify before applying it?" },
    options: {
      "zh-CN": ["是否有图","函数是否为正","是否为 0/0 或 ∞/∞，以及邻域内可导、分母导数不为零","x 是否为整数"],
      "zh-TW": ["是否有圖","函數是否為正","是否為 0/0 或 ∞/∞，以及鄰域內可導、分母導數不為零","x 是否為整數"],
      en: ["A graph exists","Function is positive","Whether it is 0/0 or ∞/∞, differentiable nearby, with nonzero denominator derivative","x is an integer"],
    },
    answer: 2,
    explain: { "zh-CN": "三个条件缺一不可：未定式、可导、g′ 不为零，否则结论不能保证成立。", "zh-TW": "三個條件缺一不可：未定式、可導、g′ 不為零，否則結論不能保證成立。", en: "Three conditions must hold: indeterminate form, differentiability and g′ ≠ 0." },
  },
];
