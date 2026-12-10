module.exports = [
  {
    "id": "M050-q1",
    "stem": {
      "zh-CN": "x² + 5x + 6 分解为？",
      "zh-TW": "x² + 5x + 6 分解為？",
      "en": "x² + 5x + 6 factors as?"
    },
    "options": {
      "zh-CN": [
        "(x + 1)(x + 6)",
        "(x + 2)(x + 3)",
        "(x − 2)(x − 3)",
        "(x + 5)(x + 1)"
      ],
      "zh-TW": [
        "(x + 1)(x + 6)",
        "(x + 2)(x + 3)",
        "(x − 2)(x − 3)",
        "(x + 5)(x + 1)"
      ],
      "en": [
        "(x + 1)(x + 6)",
        "(x + 2)(x + 3)",
        "(x − 2)(x − 3)",
        "(x + 5)(x + 1)"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "2 + 3 = 5，2 × 3 = 6，正是十字相乘的结果。",
      "zh-TW": "2 + 3 = 5，2 × 3 = 6，正是十字相乘的結果。",
      "en": "2 + 3 = 5 and 2 × 3 = 6, exactly the cross-multiplication condition."
    }
  },
  {
    "id": "M050-q2",
    "stem": {
      "zh-CN": "因式分解的本质是？",
      "zh-TW": "因式分解的本質是？",
      "en": "Factoring is essentially?"
    },
    "options": {
      "zh-CN": [
        "把乘积拆成和",
        "把和拆成乘积",
        "求平方根",
        "通分"
      ],
      "zh-TW": [
        "把乘積拆成和",
        "把和拆成乘積",
        "求平方根",
        "通分"
      ],
      "en": [
        "Splitting a product into a sum",
        "Turning a sum into a product",
        "Taking square roots",
        "Common denominators"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "与展开相反：展开是乘成和，分解是和拆回乘。",
      "zh-TW": "與展開相反：展開是乘成和，分解是和拆回乘。",
      "en": "It reverses expansion: expansion turns products into sums, factoring turns sums back into products."
    }
  },
  {
    "id": "M050-q3",
    "stem": {
      "zh-CN": "分解 x² + bx + c 时，要找的两个数满足？",
      "zh-TW": "分解 x² + bx + c 時，要找的兩個數滿足？",
      "en": "To factor x² + bx + c, the two numbers must satisfy?"
    },
    "options": {
      "zh-CN": [
        "和为 c，积为 b",
        "和为 b，积为 c",
        "都为 b",
        "都为 c"
      ],
      "zh-TW": [
        "和為 c，積為 b",
        "和為 b，積為 c",
        "都為 b",
        "都為 c"
      ],
      "en": [
        "Sum c, product b",
        "Sum b, product c",
        "Both b",
        "Both c"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "(x + p)(x + q) = x² + (p+q)x + pq，所以和是 b、积是 c。",
      "zh-TW": "(x + p)(x + q) = x² + (p+q)x + pq，所以和是 b、積是 c。",
      "en": "(x+p)(x+q) = x² + (p+q)x + pq, so sum is b and product is c."
    }
  },
  {
    "id": "M050-q4",
    "stem": {
      "zh-CN": "x² − 9 分解为？",
      "zh-TW": "x² − 9 分解為？",
      "en": "x² − 9 factors as?"
    },
    "options": {
      "zh-CN": [
        "(x − 3)²",
        "(x + 3)(x − 3)",
        "(x + 9)(x − 1)",
        "无法分解"
      ],
      "zh-TW": [
        "(x − 3)²",
        "(x + 3)(x − 3)",
        "(x + 9)(x − 1)",
        "無法分解"
      ],
      "en": [
        "(x − 3)²",
        "(x + 3)(x − 3)",
        "(x + 9)(x − 1)",
        "Cannot factor"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "平方差：x² − 3² = (x + 3)(x − 3)。",
      "zh-TW": "平方差：x² − 3² = (x + 3)(x − 3)。",
      "en": "Difference of squares: x² − 3² = (x + 3)(x − 3)."
    }
  },
  {
    "id": "M050-q5",
    "stem": {
      "zh-CN": "为什么硬算长串加减法容易卡住？",
      "zh-TW": "為什麼硬算長串加減法容易卡住？",
      "en": "Why does expanding a long sum feel stuck?"
    },
    "options": {
      "zh-CN": [
        "项多、容易漏、看不出结构",
        "因为数字太大",
        "因为不能加",
        "因为一定算错"
      ],
      "zh-TW": [
        "項多、容易漏、看不出結構",
        "因為數字太大",
        "因為不能加",
        "因為一定算錯"
      ],
      "en": [
        "Too many terms, easy to miss, structure hidden",
        "The numbers are large",
        "They can't be added",
        "It is always wrong"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "分解能看出「哪几块相乘」，结构清楚就不必逐项硬算。",
      "zh-TW": "分解能看出「哪幾塊相乘」，結構清楚就不必逐項硬算。",
      "en": "Factoring reveals which pieces multiply, so you needn't grind term by term."
    }
  },
  {
    "id": "M050-q6",
    "stem": {
      "zh-CN": "x² + 2x + 1 分解为？",
      "zh-TW": "x² + 2x + 1 分解為？",
      "en": "x² + 2x + 1 factors as?"
    },
    "options": {
      "zh-CN": [
        "(x + 1)²",
        "(x − 1)²",
        "(x + 2)(x + 1)",
        "(x + 1)(x − 1)"
      ],
      "zh-TW": [
        "(x + 1)²",
        "(x − 1)²",
        "(x + 2)(x + 1)",
        "(x + 1)(x − 1)"
      ],
      "en": [
        "(x + 1)²",
        "(x − 1)²",
        "(x + 2)(x + 1)",
        "(x + 1)(x − 1)"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1 + 1 = 2，1 × 1 = 1，所以是 (x + 1)²。",
      "zh-TW": "1 + 1 = 2，1 × 1 = 1，所以是 (x + 1)²。",
      "en": "1 + 1 = 2 and 1 × 1 = 1, so (x + 1)²."
    }
  },
  {
    "id": "M050-q7",
    "stem": {
      "zh-CN": "x² + 5x + 6 = 0 的解是？",
      "zh-TW": "x² + 5x + 6 = 0 的解是？",
      "en": "Solutions of x² + 5x + 6 = 0?"
    },
    "options": {
      "zh-CN": [
        "x = 2, 3",
        "x = −2, −3",
        "x = 1, 6",
        "x = −5, −6"
      ],
      "zh-TW": [
        "x = 2, 3",
        "x = −2, −3",
        "x = 1, 6",
        "x = −5, −6"
      ],
      "en": [
        "x = 2, 3",
        "x = −2, −3",
        "x = 1, 6",
        "x = −5, −6"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "(x + 2)(x + 3) = 0，所以 x = −2 或 −3。",
      "zh-TW": "(x + 2)(x + 3) = 0，所以 x = −2 或 −3。",
      "en": "(x+2)(x+3) = 0 gives x = −2 or −3."
    }
  },
  {
    "id": "M050-q8",
    "stem": {
      "zh-CN": "十字相乘时，交叉相乘的两项要满足？",
      "zh-TW": "十字相乘時，交叉相乘的兩項要滿足？",
      "en": "In cross multiplication, the cross products must?"
    },
    "options": {
      "zh-CN": [
        "相加等于一次项系数",
        "相乘等于常数项",
        "相等",
        "都为零"
      ],
      "zh-TW": [
        "相加等於一次項係數",
        "相乘等於常數項",
        "相等",
        "都為零"
      ],
      "en": [
        "Add up to the linear coefficient",
        "Multiply to the constant",
        "Be equal",
        "Both be zero"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "交叉相乘后相加，正好得到中间的一次项。",
      "zh-TW": "交叉相乘後相加，正好得到中間的一次項。",
      "en": "The cross products sum to the middle, linear term."
    }
  },
  {
    "id": "M050-q9",
    "stem": {
      "zh-CN": "分解 x² − 4x + 4 为？",
      "zh-TW": "分解 x² − 4x + 4 為？",
      "en": "x² − 4x + 4 factors as?"
    },
    "options": {
      "zh-CN": [
        "(x − 2)²",
        "(x + 2)²",
        "(x − 4)(x − 1)",
        "(x − 2)(x + 2)"
      ],
      "zh-TW": [
        "(x − 2)²",
        "(x + 2)²",
        "(x − 4)(x − 1)",
        "(x − 2)(x + 2)"
      ],
      "en": [
        "(x − 2)²",
        "(x + 2)²",
        "(x − 4)(x − 1)",
        "(x − 2)(x + 2)"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "−2 + −2 = −4，(−2)(−2) = 4，所以是 (x − 2)²。",
      "zh-TW": "−2 + −2 = −4，(−2)(−2) = 4，所以是 (x − 2)²。",
      "en": "−2 + −2 = −4 and (−2)(−2) = 4, so (x − 2)²."
    }
  },
  {
    "id": "M050-q10",
    "stem": {
      "zh-CN": "因式分解后最适合做什么？",
      "zh-TW": "因式分解後最適合做什麼？",
      "en": "What is factoring best for afterwards?"
    },
    "options": {
      "zh-CN": [
        "解方程、化简、看零点",
        "求导",
        "画圆",
        "测量角度"
      ],
      "zh-TW": [
        "解方程、化簡、看零點",
        "求導",
        "畫圓",
        "測量角度"
      ],
      "en": [
        "Solving equations, simplifying, reading zeros",
        "Differentiating",
        "Drawing circles",
        "Measuring angles"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "乘积为 0 就能直接读出解，也便于约分与判断符号。",
      "zh-TW": "乘積為 0 就能直接讀出解，也便於約分與判斷符號。",
      "en": "A product equal to zero gives solutions directly, and helps cancelling and signs."
    }
  }
];
