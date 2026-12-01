module.exports = [
{
      id: "015-q1",
      stem: {
        "zh-CN": "「系数化为一」的目标是什么？",
        "zh-TW": "「係數化為一」的目標是什麼？",
        en: "What is the goal of normalising the coefficient to one?",
      },
      options: {
        "zh-CN": ["把未知数的系数变成 1", "把常数项变成 1", "把分数变成整数", "把等式变成不等式"],
        "zh-TW": ["把未知數的係數變成 1", "把常數項變成 1", "把分數變成整數", "把等式變成不等式"],
        en: ["To turn the coefficient of the unknown into 1", "To turn the constant term into 1", "To turn fractions into integers", "To turn an equation into an inequality"],
      },
      answer: 0,
      explain: {
        "zh-CN": "系数化为一之后，未知数前面的伪装被剥掉，方程进入最直接的形式。",
        "zh-TW": "係數化為一之後，未知數前面的偽裝被剝掉，方程進入最直接的形式。",
        en: "Once the coefficient of the unknown is one, the disguise in front of the variable has been stripped away and the equation takes its most direct form.",
      },
    },
    {
      id: "015-q2",
      stem: {
        "zh-CN": "解方程 \(5x = 20\)，系数化为一之后得到什么？",
        "zh-TW": "解方程 \(5x = 20\)，係數化為一之後得到什麼？",
        en: "Solving 5x equals 20, what does normalising the coefficient give?",
      },
      options: {
        "zh-CN": ["\(x = 4\)", "\(x = 100\)", "\(x = 25\)", "\(x = 5\)"],
        "zh-TW": ["\(x = 4\)", "\(x = 100\)", "\(x = 25\)", "\(x = 5\)"],
        en: ["x equals 4", "x equals 100", "x equals 25", "x equals 5"],
      },
      answer: 0,
      explain: {
        "zh-CN": "两边同时除以 5 得 \(x = 4\)。系数被除掉，未知数露出本来面目。",
        "zh-TW": "兩邊同時除以 5 得 \(x = 4\)。係數被除掉，未知數露出本來面目。",
        en: "Dividing both sides by 5 gives x equals 4. The coefficient is removed and the unknown appears in its own right.",
      },
    },
    {
      id: "015-q3",
      stem: {
        "zh-CN": "视频把「系数」类比为什么？",
        "zh-TW": "影片把「係數」類比為什麼？",
        en: "What does the video compare a coefficient to?",
      },
      options: {
        "zh-CN": ["放大镜", "挡在未知数前面的一层外壳或伪装", "枷锁", "价格标签"],
        "zh-TW": ["放大鏡", "擋在未知數前面的一層外殼或偽裝", "枷鎖", "價格標籤"],
        en: ["A magnifying glass", "A shell or disguise standing in front of the unknown", "A shackle", "A price tag"],
      },
      answer: 1,
      explain: {
        "zh-CN": "系数把未知数包裹起来，让人看不清它本身。剥掉外壳，真实消耗立刻显形。",
        "zh-TW": "係數把未知數包裹起來，讓人看不清它本身。剝掉外殼，真實消耗立刻顯形。",
        en: "A coefficient wraps the unknown and obscures it. Peel the shell away and the true cost appears at once.",
      },
    },
    {
      id: "015-q4",
      stem: {
        "zh-CN": "为什么系数化为一有时需要用分数？",
        "zh-TW": "為什麼係數化為一有時需要用分數？",
        en: "Why does normalising sometimes require a fraction?",
      },
      options: {
        "zh-CN": ["因为分数更好算", "因为系数本身是小数，除以它得到的正是分数", "因为 x 是分数", "因为等式两边长度要一样"],
        "zh-TW": ["因為分數更好算", "因為係數本身是小數，除以它得到的正是分數", "因為 x 是分數", "因為等式兩邊長度要一樣"],
        en: ["Because fractions are easier to compute", "Because the coefficient is itself a decimal, and dividing by it yields precisely a fraction", "Because x is a fraction", "Because both sides must be the same length"],
      },
      answer: 1,
      explain: {
        "zh-CN": "除以小数得到分数，这是完全正常的步骤，并非特例。",
        "zh-TW": "除以小數得到分數，這是完全正常的步驟，並非特例。",
        en: "Dividing by a decimal produces a fraction, and that is an entirely ordinary step rather than a special case.",
      },
    },
    {
      id: "015-q5",
      stem: {
        "zh-CN": "解方程 \(\frac{x}{5} = 12\)，把系数化为一后得到什么？",
        "zh-TW": "解方程 \(\frac{x}{5} = 12\)，把係數化為一後得到什麼？",
        en: "Solving x over 5 equals 12, what does normalising give?",
      },
      options: {
        "zh-CN": ["\(x = 60\)", "\(x = 2.4\)", "\(x = 17\)", "\(x = 12\)"],
        "zh-TW": ["\(x = 60\)", "\(x = 2.4\)", "\(x = 17\)", "\(x = 12\)"],
        en: ["x equals 60", "x equals 2.4", "x equals 17", "x equals 12"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(\frac{1}{5}\) 就是 0.2 这个系数。乘以 5 去掉分母，得 \(x = 60\)。",
        "zh-TW": "\(\frac{1}{5}\) 就是 0.2 這個係數。乘以 5 去掉分母，得 \(x = 60\)。",
        en: "One fifth is a coefficient of 0.2. Multiplying by 5 removes the denominator and gives x equals 60.",
      },
    },
    {
      id: "015-q6",
      stem: {
        "zh-CN": "在 \(ax + b = c\) 中把系数化为一，需要对两边做什么？",
        "zh-TW": "在 \(ax + b = c\) 中把係數化為一，需要對兩邊做什麼？",
        en: "When normalising in ax plus b equals c, what must be done to both sides?",
      },
      options: {
        "zh-CN": ["两边同时除以 \(a\)", "两边同时加 \(b\)", "两边同时乘以 \(a\)", "两边同时减 \(a\)"],
        "zh-TW": ["兩邊同時除以 \(a\)", "兩邊同時加 \(b\)", "兩邊同時乘以 \(a\)", "兩邊同時減 \(a\)"],
        en: ["Divide both sides by a", "Add b to both sides", "Multiply both sides by a", "Subtract a from both sides"],
      },
      answer: 0,
      explain: {
        "zh-CN": "除以 \(a\) 让 \(x\) 前面的系数变成 1。这一步要求 \(a \ne 0\)，否则系数已是一。",
        "zh-TW": "除以 \(a\) 讓 \(x\) 前面的係數變成 1。這一步要求 \(a \ne 0\)，否則係數已是一。",
        en: "Dividing by a makes the coefficient of x equal to one. The step requires a to be non-zero, since otherwise the coefficient is already one.",
      },
    },
    {
      id: "015-q7",
      stem: {
        "zh-CN": "视频认为「剥掉伪装」之后看到的是什么？",
        "zh-TW": "影片認為「剝掉偽裝」之後看到的是什麼？",
        en: "What does the video say becomes visible once the disguise is stripped away?",
      },
      options: {
        "zh-CN": ["更复杂的题型", "真实的消耗与关系", "更快的算法", "更多的符号"],
        "zh-TW": ["更複雜的題型", "真實的消耗與關係", "更快的演算法", "更多的符號"],
        en: ["A more elaborate problem type", "The true cost and the true relation", "A faster algorithm", "More symbols"],
      },
      answer: 1,
      explain: {
        "zh-CN": "系数常常是现实里真实存在的比例或倍数。看穿它，问题的真实结构才显出来。",
        "zh-TW": "係數常常是現實裡真實存在的比例或倍數。看穿它，問題的真實結構才顯出來。",
        en: "A coefficient is often a genuine ratio or multiple drawn from the situation. Seeing through it reveals the true structure of the problem.",
      },
    },
    {
      id: "015-q8",
      stem: {
        "zh-CN": "解方程 \(0.25x = 7\)，\(x\) 等于多少？",
        "zh-TW": "解方程 \(0.25x = 7\)，\(x\) 等於多少？",
        en: "Solving 0.25x equals 7, what is x?",
      },
      options: {
        "zh-CN": ["1.75", "28", "0.25", "7"],
        "zh-TW": ["1.75", "28", "0.25", "7"],
        en: ["1.75", "28", "0.25", "7"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两边同时除以 0.25，等价于乘以 4，得 \(x = 28\)。",
        "zh-TW": "兩邊同時除以 0.25，等價於乘以 4，得 \(x = 28\)。",
        en: "Dividing both sides by 0.25 is the same as multiplying by 4, giving x equals 28.",
      },
    },
    {
      id: "015-q9",
      stem: {
        "zh-CN": "如果方程中未知数的系数已经是 1，还需要做系数化为一吗？",
        "zh-TW": "如果方程中未知數的係數已經是 1，還需要做係數化為一嗎？",
        en: "If the coefficient of the unknown is already one, is normalising still called for?",
      },
      options: {
        "zh-CN": ["需要，因为这是固定步骤", "不需要，系数已经是一", "需要，但要换成加法", "需要，并且要额外检验"],
        "zh-TW": ["需要，因為這是固定步驟", "不需要，係數已經是一", "需要，但要換成加法", "需要，並且要額外檢驗"],
        en: ["Yes, since it is a fixed step", "No, the coefficient is already one", "Yes, but with addition instead", "Yes, and an extra check is required"],
      },
      answer: 1,
      explain: {
        "zh-CN": "目标已经达成，系数化为一描述的是一个状态，无需再当作动作执行。认出这一点可以省下一步。",
        "zh-TW": "目標已經達成，係數化為一描述的是一個狀態，無需再當作動作執行。認出這一點可以省下一步。",
        en: "The goal is already met, since normalising describes a state rather than an action. Recognising that saves a step.",
      },
    },
    {
      id: "015-q10",
      stem: {
        "zh-CN": "系数化为一在解题策略上有什么意义？",
        "zh-TW": "係數化為一在解題策略上有什麼意義？",
        en: "What does normalising contribute strategically to problem solving?",
      },
      options: {
        "zh-CN": ["让计算量变大", "把不同形式的方程归到同一结构，使后续步骤可预期", "让未知数变大", "让常数项消失"],
        "zh-TW": ["讓計算量變大", "把不同形式的方程歸到同一結構，使後續步驟可預期", "讓未知數變大", "讓常數項消失"],
        en: ["It increases the amount of arithmetic", "It brings equations of different forms into one structure, making the following steps predictable", "It enlarges the unknown", "It removes the constant term"],
      },
      answer: 1,
      explain: {
        "zh-CN": "结构统一之后，套路自然浮现。这是「先化归，再求解」这一思路的体现。",
        "zh-TW": "結構統一之後，套路自然浮現。這是「先化歸，再求解」這一思路的體現。",
        en: "Once the structure is uniform the method becomes apparent. This embodies the habit of reducing to a standard form before solving.",
      },
    }
];
