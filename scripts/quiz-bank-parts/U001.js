module.exports = [
  {
    id: "U001-q1",
    stem: { "zh-CN": "面对指数复合函数，莱布尼茨法则（链式法则）的第一步是什么？", "zh-TW": "面對指數複合函數，萊布尼茨法則（鏈式法則）的第一步是什麼？", en: "For an exponential composite, what is the first step of the chain rule?" },
    options: {
      "zh-CN": ["画函数图像","降维拆解：把复合函数拆成外层与内层","先展开所有括号","直接求极限"],
      "zh-TW": ["畫函數圖像","降維拆解：把複合函數拆成外層與內層","先展開所有括號","直接求極限"],
      en: ["Plot the graph","Decompose: split the composite into an outer and inner function","Expand every bracket","Take a limit directly"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说第一步是把一团混池的方程剥离成外部框架和内部核心，而不是蛮力展开。", "zh-TW": "影片說第一步是把一團混池的方程剝離成外部框架和內部核心，而不是蠻力展開。", en: "The first move is peeling the mess into an outer frame and an inner core rather than brute-force expanding." },
  },
  {
    id: "U001-q2",
    stem: { "zh-CN": "链式法则的公式是什么？", "zh-TW": "鏈式法則的公式是什麼？", en: "What is the chain rule formula?" },
    options: {
      "zh-CN": ["(f∘g)′ = f′ + g′","(f∘g)′ = f′·g","(f∘g)′ = f(g′(x))","(f∘g)′(x) = f′(g(x))·g′(x)"],
      "zh-TW": ["(f∘g)′ = f′ + g′","(f∘g)′ = f′·g","(f∘g)′ = f(g′(x))","(f∘g)′(x) = f′(g(x))·g′(x)"],
      en: ["(f∘g)′ = f′ + g′","(f∘g)′ = f′·g","(f∘g)′ = f(g′(x))","(f∘g)′(x) = f′(g(x))·g′(x)"],
    },
    answer: 3,
    explain: { "zh-CN": "外层导数在内层取值，再乘内层导数，即「外部变化率乘以内部变化率」。", "zh-TW": "外層導數在內層取值，再乘內層導數，即「外部變化率乘以內部變化率」。", en: "The outer derivative evaluated at the inner, times the inner derivative: outer rate times inner rate." },
  },
  {
    id: "U001-q3",
    stem: { "zh-CN": "视频用「齿轮传动」作比喻，想说明什么？", "zh-TW": "影片用「齒輪傳動」作比喻，想說明什麼？", en: "What does the 'gear train' analogy illustrate?" },
    options: {
      "zh-CN": ["齿轮是圆的","齿轮会生热","整体变化率是各级齿轮变化率的乘积","所有齿轮转速相同"],
      "zh-TW": ["齒輪是圓的","齒輪會生熱","整體變化率是各級齒輪變化率的乘積","所有齒輪轉速相同"],
      en: ["Gears are round","Gears heat up","The overall rate is the product of each gear's rate","All gears spin equally"],
    },
    answer: 2,
    explain: { "zh-CN": "就像精密齿轮传动，不必死磕整体，只要外部变化率乘内部变化率，就是整体的变化率。", "zh-TW": "就像精密齒輪傳動，不必死磕整體，只要外部變化率乘內部變化率，就是整體的變化率。", en: "You need not tackle the whole: outer rate times inner rate gives the overall rate, like meshing gears." },
  },
  {
    id: "U001-q4",
    stem: { "zh-CN": "为什么「倒数相乘的底层逻辑」会出现「乘」而不是「加」？", "zh-TW": "為什麼「倒數相乘的底層邏輯」會出現「乘」而不是「加」？", en: "Why does the rule multiply rather than add?" },
    options: {
      "zh-CN": ["因为导数都是正数","因为加法太简单","因为齿轮不能相加","因为变化率是逐级放大，内层变化被外层按比例再次放大"],
      "zh-TW": ["因為導數都是正數","因為加法太簡單","因為齒輪不能相加","因為變化率是逐級放大，內層變化被外層按比例再次放大"],
      en: ["Derivatives are all positive","Addition is too simple","Gears cannot be added","Rates compound: an inner change is amplified again by the outer rate"],
    },
    answer: 3,
    explain: { "zh-CN": "内层先产生一个小变化，外层再按自己的变化率把它放大，两次放大的效果是相乘。", "zh-TW": "內層先產生一個小變化，外層再按自己的變化率把它放大，兩次放大的效果是相乘。", en: "The inner produces a small change, the outer amplifies it again, and two amplifications compose multiplicatively." },
  },
  {
    id: "U001-q5",
    stem: { "zh-CN": "设 y = e^(2x)，用链式法则求 y′。", "zh-TW": "設 y = e^(2x)，用鏈式法則求 y′。", en: "For y = e^(2x), find y′ with the chain rule." },
    options: {
      "zh-CN": ["2e^(2x)","e^(2x)","e^2","2xe^(2x)"],
      "zh-TW": ["2e^(2x)","e^(2x)","e^2","2xe^(2x)"],
      en: ["2e^(2x)","e^(2x)","e^2","2xe^(2x)"],
    },
    answer: 0,
    explain: { "zh-CN": "外层 e^u 导数是 e^u，内层 2x 导数是 2，乘起来得 2e^(2x)。", "zh-TW": "外層 e^u 導數是 e^u，內層 2x 導數是 2，乘起來得 2e^(2x)。", en: "The outer e^u derives to e^u, the inner 2x to 2, giving 2e^(2x)." },
  },
  {
    id: "U001-q6",
    stem: { "zh-CN": "设 y = ln(sin x)，求 y′。", "zh-TW": "設 y = ln(sin x)，求 y′。", en: "For y = ln(sin x), find y′." },
    options: {
      "zh-CN": ["1/sin x","tan x","cos x","cot x"],
      "zh-TW": ["1/sin x","tan x","cos x","cot x"],
      en: ["1/sin x","tan x","cos x","cot x"],
    },
    answer: 3,
    explain: { "zh-CN": "外层 ln u 导数是 1/u，内层 sin x 导数是 cos x，得 cos x/sin x = cot x。", "zh-TW": "外層 ln u 導數是 1/u，內層 sin x 導數是 cos x，得 cos x/sin x = cot x。", en: "Outer ln u gives 1/u and inner sin x gives cos x, so cos x/sin x = cot x." },
  },
  {
    id: "U001-q7",
    stem: { "zh-CN": "把复合结构看成「外部框架 + 内部核心」，最大的好处是什么？", "zh-TW": "把複合結構看成「外部框架 + 內部核心」，最大的好處是什麼？", en: "What is the main benefit of viewing a composite as outer frame plus inner core?" },
    options: {
      "zh-CN": ["可以省略计算","图形更漂亮","可以分层求导，避免整体硬算","导数一定为 1"],
      "zh-TW": ["可以省略計算","圖形更漂亮","可以分層求導，避免整體硬算","導數一定為 1"],
      en: ["You can skip computation","Prettier graphs","You can differentiate layer by layer instead of tackling the whole","The derivative is always 1"],
    },
    answer: 2,
    explain: { "zh-CN": "分层后每层都是简单函数，各自求导再相乘，比整体暴力展开可靠得多。", "zh-TW": "分層後每層都是簡單函數，各自求導再相乘，比整體暴力展開可靠得多。", en: "Each layer becomes simple, differentiated and multiplied, far more reliable than brute expansion." },
  },
  {
    id: "U001-q8",
    stem: { "zh-CN": "链式法则能否连续嵌套多层使用？", "zh-TW": "鏈式法則能否連續嵌套多層使用？", en: "Can the chain rule nest over several layers?" },
    options: {
      "zh-CN": ["不能，最多两层","能，逐层向外乘即可","只有两层时成立","需要改成加法"],
      "zh-TW": ["不能，最多兩層","能，逐層向外乘即可","只有兩層時成立","需要改成加法"],
      en: ["No, at most two","Yes, multiply layer by layer outward","Only for two layers","Switch to addition"],
    },
    answer: 1,
    explain: { "zh-CN": "对于 e^(sin(2x)) 这类三层复合，就一路从最内层向外逐层求导相乘。", "zh-TW": "對於 e^(sin(2x)) 這類三層複合，就一路從最內層向外逐層求導相乘。", en: "For something like e^(sin(2x)), differentiate from the innermost outward, multiplying as you go." },
  },
  {
    id: "U001-q9",
    stem: { "zh-CN": "为什么暴力展开在考场上会失败？", "zh-TW": "為什麼暴力展開在考場上會失敗？", en: "Why does brute-force expansion fail in an exam?" },
    options: {
      "zh-CN": ["展开会出错","展开后项数爆炸，算到收卷也算不完","老师不允许","展开后无法求导"],
      "zh-TW": ["展開會出錯","展開後項數爆炸，算到收卷也算不完","老師不允許","展開後無法求導"],
      en: ["Expansion is wrong","Terms explode and you cannot finish before time runs out","Teachers forbid it","You cannot differentiate after"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说如果头铁选择暴力展开，算到收卷你也解不开，所以要学会拆解而不是硬扯。", "zh-TW": "影片說如果頭鐵選擇暴力展開，算到收卷你也解不開，所以要學會拆解而不是硬扯。", en: "Brute expansion leaves you unfinished when time is up, so decomposition beats stubbornness." },
  },
  {
    id: "U001-q10",
    stem: { "zh-CN": "链式法则的直觉「变化率相乘」在什么意义上是对的？", "zh-TW": "鏈式法則的直覺「變化率相乘」在什麼意義上是對的？", en: "In what sense is 'rates multiply' correct?" },
    options: {
      "zh-CN": ["只在整数上成立","只是比喻，没有数学意义","小变化量逐级传递，每一级都按局部变化率放大，比例相乘","需要先取对数"],
      "zh-TW": ["只在整數上成立","只是比喻，沒有數學意義","小變化量逐級傳遞，每一級都按局部變化率放大，比例相乘","需要先取對數"],
      en: ["Only for integers","Just a metaphor","Small increments pass through levels, each amplified by a local rate, so the factors multiply","Take a logarithm first"],
    },
    answer: 2,
    explain: { "zh-CN": "Δy ≈ f′·Δu 且 Δu ≈ g′·Δx，代入得 Δy ≈ f′·g′·Δx，比例确实是逐级相乘。", "zh-TW": "Δy ≈ f′·Δu 且 Δu ≈ g′·Δx，代入得 Δy ≈ f′·g′·Δx，比例確實是逐級相乘。", en: "With Δy ≈ f′·Δu and Δu ≈ g′·Δx, substitution gives Δy ≈ f′·g′·Δx, so the factors do multiply." },
  },
];
