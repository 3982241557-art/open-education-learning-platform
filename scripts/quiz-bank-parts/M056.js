/* M056 · 函数本质：看透变化的底层规律 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M056-q1",
    type: "single",
    stem: t(
      "函数的定义要求，一个输入对应几个输出？",
      "函數的定義要求，一個輸入對應幾個輸出？",
      "By definition, how many outputs may one input of a function have?",
    ),
    options: o(["唯一一个", "两个", "任意多个", "零个"], ["唯一一個", "兩個", "任意多個", "零個"], ["Exactly one", "Two", "Any number", "Zero"]),
    optionExplains: o(
      ["函数的核心就是单值对应：一个输入只给一个结果，正确。", "两个结果就说明它不是函数。", "多值对应违反函数定义。", "定义域内的输入必须有输出。"],
      ["函數的核心就是單值對應：一個輸入只給一個結果，正確。", "兩個結果就說明它不是函數。", "多值對應違反函數定義。", "定義域內的輸入必須有輸出。"],
      ["The core of a function is single-valued mapping: one input, one result, correct.", "Two results would disqualify it as a function.", "Multi-valued mapping violates the definition.", "An input in the domain must have an output."],
    ),
    answer: 0,
    explain: t("函数要求一个输入对应唯一的输出。", "函數要求一個輸入對應唯一的輸出。", "A function maps each input to exactly one output."),
  },
  {
    id: "M056-q2",
    type: "single",
    stem: t(
      "下列哪种关系不是函数？",
      "下列哪種關係不是函數？",
      "Which relation is NOT a function?",
    ),
    options: o(
      ["每个学号对应唯一的姓名", "同一个 x 对应 y=x² 的两个值", "税率对应唯一收入", "日期对应唯一星期"],
      ["每個學號對應唯一的姓名", "同一個 x 對應 y=x² 的兩個值", "稅率對應唯一收入", "日期對應唯一星期"],
      ["Each student ID maps to one name", "The same x maps to two values of y = x²", "Tax rate maps to one income", "A date maps to one weekday"],
    ),
    optionExplains: o(
      ["学号与姓名一一对应，是函数。", "同一个 x 出现两个 y，违反唯一性，不是函数，正确。", "税率随收入唯一确定，是函数。", "日期唯一对应星期，是函数。"],
      ["學號與姓名一一對應，是函數。", "同一個 x 出現兩個 y，違反唯一性，不是函數，正確。", "稅率隨收入唯一確定，是函數。", "日期唯一對應星期，是函數。"],
      ["ID to name is one-to-one, a function.", "One x with two y breaks uniqueness, so it is not a function, correct.", "Tax rate is determined by income, a function.", "A date maps to one weekday, a function."],
    ),
    answer: 1,
    explain: t("一个 x 对应两个 y，违反函数的唯一性。", "一個 x 對應兩個 y，違反函數的唯一性。", "One x with two y violates the uniqueness of a function."),
  },
  {
    id: "M056-q3",
    type: "single",
    stem: t(
      "往快满的水杯里滴水，最后一滴导致溢出，这体现了什么？",
      "往快滿的水杯裡滴水，最後一滴導致溢出，這體現了什麼？",
      "A nearly full glass overflows at one more drop. This shows?",
    ),
    options: o(
      ["临界点：超过某值后状态突变", "函数是直线", "输入越多输出越少", "滴水与水杯无关"],
      ["臨界點：超過某值後狀態突變", "函數是直線", "輸入越多輸出越少", "滴水與水杯無關"],
      ["A threshold: state jumps once a value is passed", "The function is a straight line", "More input means less output", "Drops are unrelated to the glass"],
    ),
    optionExplains: o(
      ["越过临界点状态突然改变，正是非线性关系的典型特征，正确。", "溢出的突变更像陡增，而非直线。", "输出随输入突然增大，方向恰恰相反。", "水杯正是这个非线性的直观例子。"],
      ["越過臨界點狀態突然改變，正是非線性關係的典型特徵，正確。", "溢出的突變更像陡增，而非直線。", "輸出並非隨輸入減少，而是突然增大。", "水杯正是這個非線性的直觀例子。"],
      ["Past the threshold the state jumps, a hallmark of nonlinear relations, correct.", "The spill is a sharp rise, not a straight line.", "The output suddenly grows rather than shrinks.", "The glass is exactly the vivid example of this nonlinearity."],
    ),
    answer: 0,
    explain: t("数值越过临界点，状态发生突变。", "數值越過臨界點，狀態發生突變。", "Past the threshold, the state changes abruptly."),
  },
  {
    id: "M056-q4",
    type: "single",
    stem: t(
      "若 f(x)=2x+1，则 f(3) 等于？",
      "若 f(x)=2x+1，則 f(3) 等於？",
      "If f(x) = 2x + 1, then f(3) equals?",
    ),
    options: o(["7", "6", "5", "3"], ["7", "6", "5", "3"], ["7", "6", "5", "3"]),
    optionExplains: o(
      ["f(3)=2×3+1=7，正确。", "6 漏了常数 1。", "5 用了 x=2。", "3 只是输入本身。"],
      ["f(3)=2×3+1=7，正確。", "6 漏了常數 1。", "5 用了 x=2。", "3 只是輸入本身。"],
      ["f(3) = 2×3 + 1 = 7, correct.", "6 forgot the constant 1.", "5 used x = 2.", "3 is just the input."],
    ),
    answer: 0,
    explain: t("把 x=3 代入：2×3+1=7。", "把 x=3 代入：2×3+1=7。", "Substitute x = 3: 2×3 + 1 = 7."),
  },
  {
    id: "M056-q5",
    type: "single",
    stem: t(
      "“y=f(x)”中，x 通常称为？",
      "「y=f(x)」中，x 通常稱為？",
      "In y = f(x), x is usually called?",
    ),
    options: o(["自变量", "因变量", "常数", "函数值"], ["自變數", "因變數", "常數", "函數值"], ["The input (independent variable)", "The output (dependent variable)", "A constant", "The function value"]),
    optionExplains: o(
      ["x 是主动输入的变量，正确。", "因变量是随 x 变化的 y。", "x 可取不同值，并非固定常数。", "函数值是 f(x)，即输出。"],
      ["x 是主動輸入的變數，正確。", "因變數是隨 x 變化的 y。", "x 可取不同值，並非固定常數。", "函數值是 f(x)，即輸出。"],
      ["x is the variable you feed in, correct.", "The dependent variable is y, which follows x.", "x varies, so it is no fixed constant.", "The function value is f(x), the output."],
    ),
    answer: 0,
    explain: t("x 是自变量，y 是因变量。", "x 是自變數，y 是因變數。", "x is the input; y is the dependent output."),
  },
  {
    id: "M056-q6",
    type: "single",
    stem: t(
      "自动售货机“按同一个键却掉出不同东西”，违背了函数的哪条要求？",
      "自動販賣機「按同一個鍵卻掉出不同東西」，違背了函數的哪條要求？",
      "A dispenser giving different items for the same button violates which requirement?",
    ),
    options: o(["一个输入对应唯一输出", "输入必须是数字", "函数必须有图像", "输出必须为正"],
      ["一個輸入對應唯一輸出", "輸入必須是數字", "函數必須有圖像", "輸出必須為正"],
      ["One input to one output", "Inputs must be numbers", "A function must have a graph", "Outputs must be positive"]),
    optionExplains: o(
      ["同键不同物，正是“一个输入多个输出”，正确。", "输入可以是任意对象，不必是数字。", "函数未必非要画图。", "输出没有正负限制。"],
      ["同鍵不同物，正是「一個輸入多個輸出」，正確。", "輸入可以是任意對象，不必是數字。", "函數未必非要畫圖。", "輸出沒有正負限制。"],
      ["Same button, different items: one input, many outputs, correct.", "Inputs can be anything, not only numbers.", "A function need not be drawn.", "Outputs have no sign restriction."],
    ),
    answer: 0,
    explain: t("唯一性是函数最基本的铁律。", "唯一性是函數最基本的鐵律。", "Uniqueness is the most basic rule of a function."),
  },
  {
    id: "M056-q7",
    type: "single",
    stem: t(
      "在嘈杂马路上把音量从 50 调到 60，听感几乎不变，说明？",
      "在嘈雜馬路上把音量從 50 調到 60，聽感幾乎不變，說明？",
      "Turning volume from 50 to 60 on a noisy road barely changes what you hear. This means?",
    ),
    options: o(["听感与音量的关系在此段很平缓", "音量和听感毫无关系", "音量越小越响", "听觉一定是线性的"],
      ["聽感與音量的關係在此段很平緩", "音量和聽感毫無關係", "音量越小越響", "聽覺一定是線性的"],
      ["The loudness-volume relation is flat here", "Volume and loudness are unrelated", "Lower volume sounds louder", "Hearing must be linear"]),
    optionExplains: o(
      ["关系并非处处相同，此段恰好平缓，正确。", "整体仍有关系，只是此段平缓。", "与常识相反。", "恰恰说明听觉是非线性的。"],
      ["關係並非處處相同，此段恰好平緩，正確。", "整體仍有關係，只是此段平緩。", "與常識相反。", "恰恰說明聽覺是非線性的。"],
      ["The relation is not uniform; here it happens to be flat, correct.", "There is still an overall relation, flat only here.", "Contradicts common sense.", "It actually shows hearing is nonlinear."],
    ),
    answer: 0,
    explain: t("同一关系在不同区间变化率不同。", "同一關係在不同區間變化率不同。", "The same relation changes at different rates across intervals."),
  },
  {
    id: "M056-q8",
    type: "single",
    stem: t(
      "函数图像能帮我们最直接地看到什么？",
      "函數圖像能幫我們最直接地看到什麼？",
      "What does a function's graph show most directly?",
    ),
    options: o(["变化趋势与拐点", "输入的具体单位", "计算步骤", "公式来源"], ["變化趨勢與拐點", "輸入的具體單位", "計算步驟", "公式來源"], ["Trends and turning points", "The units of the input", "The calculation steps", "Where the formula came from"]),
    optionExplains: o(
      ["图像把趋势与拐点可视化，正确。", "单位不在图像上。", "图像不展示步骤。", "公式来源与图像无关。"],
      ["圖像把趨勢與拐點可視化，正確。", "單位不在圖像上。", "圖像不展示步驟。", "公式來源與圖像無關。"],
      ["The graph visualises trends and turning points, correct.", "Units are not on the graph.", "Graphs do not show steps.", "A formula's origin is unrelated to its graph."],
    ),
    answer: 0,
    explain: t("图像让趋势与临界点一眼可见。", "圖像讓趨勢與臨界點一眼可見。", "A graph makes trends and thresholds visible at a glance."),
  },
  {
    id: "M056-q9",
    type: "multiple",
    stem: t(
      "关于函数 y=f(x)，下列说法正确的是？",
      "關於函數 y=f(x)，下列說法正確的是？",
      "For a function y = f(x), which statements are correct?",
    ),
    options: o(
      ["每个 x 至多对应一个 y", "y 可以随 x 变化", "同一个 x 可以有两个 y", "x 是自变量"],
      ["每個 x 至多對應一個 y", "y 可以隨 x 變化", "同一個 x 可以有兩個 y", "x 是自變數"],
      ["Each x has at most one y", "y can change with x", "The same x can have two y's", "x is the input"],
    ),
    optionExplains: o(
      ["唯一性是函数的定义，正确。", "函数描述的正是对应与变化，正确。", "两个 y 就不是函数了。", "x 是输入，正确。"],
      ["唯一性是函數的定義，正確。", "函數描述的正是對應與變化，正確。", "兩個 y 就不是函數了。", "x 是輸入，正確。"],
      ["Uniqueness is the definition, correct.", "A function describes correspondence and change, correct.", "Two y's would break it.", "x is the input, correct."],
    ),
    answer: [0, 1, 3],
    explain: t("函数 = 单值对应，y 随 x 变，x 是自变量。", "函數 = 單值對應，y 隨 x 變，x 是自變數。", "A function is single-valued: y follows x, and x is the input."),
  },
  {
    id: "M056-q10",
    type: "fill",
    stem: t(
      "若 f(x)=x²，则 f(4)=____。",
      "若 f(x)=x²，則 f(4)=____。",
      "If f(x) = x², then f(4) = ____.",
    ),
    fillAnswer: "16",
    explain: t("f(4)=4²=16。", "f(4)=4²=16。", "f(4) = 4² = 16."),
  },
];
