module.exports = [
  {
    "id": "M051-q1",
    "stem": {
      "zh-CN": "分式的分母为什么不能为零？",
      "zh-TW": "分式的分母為什麼不能為零？",
      "en": "Why can a fraction's denominator not be zero?"
    },
    "options": {
      "zh-CN": [
        "因为除以零没有意义",
        "因为会变负数",
        "因为分子也会为零",
        "因为不好看"
      ],
      "zh-TW": [
        "因為除以零沒有意義",
        "因為會變負數",
        "因為分子也會為零",
        "因為不好看"
      ],
      "en": [
        "Because division by zero is undefined",
        "It turns negative",
        "The numerator becomes zero too",
        "It looks bad"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "没有任何数乘以 0 能得到非零的分子，所以除数为零无解。",
      "zh-TW": "沒有任何數乘以 0 能得到非零的分子，所以除數為零無解。",
      "en": "No number times 0 gives a non-zero numerator, so dividing by zero has no answer."
    }
  },
  {
    "id": "M051-q2",
    "stem": {
      "zh-CN": "(x² − 1)/(x − 1) 约分后是？",
      "zh-TW": "(x² − 1)/(x − 1) 約分後是？",
      "en": "(x² − 1)/(x − 1) simplifies to?"
    },
    "options": {
      "zh-CN": [
        "x + 1（x ≠ 1）",
        "x − 1",
        "x + 1（对所有 x）",
        "1"
      ],
      "zh-TW": [
        "x + 1（x ≠ 1）",
        "x − 1",
        "x + 1（對所有 x）",
        "1"
      ],
      "en": [
        "x + 1 (for x ≠ 1)",
        "x − 1",
        "x + 1 (for all x)",
        "1"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "约掉 (x − 1) 得 x + 1，但原式在 x = 1 处无意义，必须保留限制。",
      "zh-TW": "約掉 (x − 1) 得 x + 1，但原式在 x = 1 處無意義，必須保留限制。",
      "en": "Cancelling gives x + 1, but the original is undefined at x = 1, so the restriction stays."
    }
  },
  {
    "id": "M051-q3",
    "stem": {
      "zh-CN": "分式的基本性质是？",
      "zh-TW": "分式的基本性質是？",
      "en": "The basic property of fractions is?"
    },
    "options": {
      "zh-CN": [
        "分子分母同乘或同除同一个非零式子，值不变",
        "分子加 1，分母也加 1",
        "分子分母互换",
        "只乘分母"
      ],
      "zh-TW": [
        "分子分母同乘或同除同一個非零式子，值不變",
        "分子加 1，分母也加 1",
        "分子分母互換",
        "只乘分母"
      ],
      "en": [
        "Multiply or divide both by the same non-zero expression",
        "Add 1 to both",
        "Swap them",
        "Multiply only the denominator"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "上下同乘同除一个非零式子，整体比值保持不变。",
      "zh-TW": "上下同乘同除一個非零式子，整體比值保持不變。",
      "en": "Scaling both by the same non-zero expression leaves the value unchanged."
    }
  },
  {
    "id": "M051-q4",
    "stem": {
      "zh-CN": "1/x + 1/(2x) 等于？",
      "zh-TW": "1/x + 1/(2x) 等於？",
      "en": "What is 1/x + 1/(2x)?"
    },
    "options": {
      "zh-CN": [
        "2/(3x)",
        "3/(2x)",
        "2/x",
        "1/(3x)"
      ],
      "zh-TW": [
        "2/(3x)",
        "3/(2x)",
        "2/x",
        "1/(3x)"
      ],
      "en": [
        "2/(3x)",
        "3/(2x)",
        "2/x",
        "1/(3x)"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "通分为 2/(2x) + 1/(2x) = 3/(2x)。",
      "zh-TW": "通分為 2/(2x) + 1/(2x) = 3/(2x)。",
      "en": "Common denominator: 2/(2x) + 1/(2x) = 3/(2x)."
    }
  },
  {
    "id": "M051-q5",
    "stem": {
      "zh-CN": "解方程时「只盯分子」最容易犯什么错？",
      "zh-TW": "解方程時「只盯分子」最容易犯什麼錯？",
      "en": "What error comes from watching only the numerator?"
    },
    "options": {
      "zh-CN": [
        "忽略分母为零的增根",
        "算得太快",
        "符号写错",
        "没有错误"
      ],
      "zh-TW": [
        "忽略分母為零的增根",
        "算得太快",
        "符號寫錯",
        "沒有錯誤"
      ],
      "en": [
        "Ignoring extraneous roots where the denominator is zero",
        "Computing too fast",
        "Wrong signs",
        "No error"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "分子为零但分母也为零时，那个「解」其实不成立，必须回代检查。",
      "zh-TW": "分子為零但分母也為零時，那個「解」其實不成立，必須回代檢查。",
      "en": "If numerator and denominator vanish together the root is invalid; always substitute back."
    }
  },
  {
    "id": "M051-q6",
    "stem": {
      "zh-CN": "分式 (2x)/(4x²) 约分后是？",
      "zh-TW": "分式 (2x)/(4x²) 約分後是？",
      "en": "(2x)/(4x²) simplifies to?"
    },
    "options": {
      "zh-CN": [
        "1/(2x)（x ≠ 0）",
        "1/2",
        "2x",
        "x/2"
      ],
      "zh-TW": [
        "1/(2x)（x ≠ 0）",
        "1/2",
        "2x",
        "x/2"
      ],
      "en": [
        "1/(2x) (x ≠ 0)",
        "1/2",
        "2x",
        "x/2"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "同约去 2x，得 1/(2x)，并要求 x ≠ 0。",
      "zh-TW": "同約去 2x，得 1/(2x)，並要求 x ≠ 0。",
      "en": "Cancel 2x to get 1/(2x), with x ≠ 0."
    }
  },
  {
    "id": "M051-q7",
    "stem": {
      "zh-CN": "x/(x − 3) 在 x = 3 时？",
      "zh-TW": "x/(x − 3) 在 x = 3 時？",
      "en": "x/(x − 3) at x = 3 is?"
    },
    "options": {
      "zh-CN": [
        "等于 1",
        "等于 0",
        "无意义",
        "等于 3"
      ],
      "zh-TW": [
        "等於 1",
        "等於 0",
        "無意義",
        "等於 3"
      ],
      "en": [
        "1",
        "0",
        "Undefined",
        "3"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "分母 x − 3 = 0，除以零无意义。",
      "zh-TW": "分母 x − 3 = 0，除以零無意義。",
      "en": "The denominator is zero, so it is undefined."
    }
  },
  {
    "id": "M051-q8",
    "stem": {
      "zh-CN": "分式方程解完为什么一定要检验？",
      "zh-TW": "分式方程解完為什麼一定要檢驗？",
      "en": "Why must you check solutions of fractional equations?"
    },
    "options": {
      "zh-CN": [
        "可能出现分母为零的增根",
        "因为算得不准",
        "因为题目会错",
        "没有必要"
      ],
      "zh-TW": [
        "可能出現分母為零的增根",
        "因為算得不準",
        "因為題目會錯",
        "沒有必要"
      ],
      "en": [
        "Extraneous roots with zero denominator may appear",
        "Because arithmetic is unreliable",
        "Because the question is wrong",
        "No need"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两边同乘含 x 的式子可能引入原方程不成立的解。",
      "zh-TW": "兩邊同乘含 x 的式子可能引入原方程不成立的解。",
      "en": "Multiplying both sides by an expression in x can introduce roots invalid for the original."
    }
  },
  {
    "id": "M051-q9",
    "stem": {
      "zh-CN": "(x + 2)/(x + 2)（x ≠ −2）等于？",
      "zh-TW": "(x + 2)/(x + 2)（x ≠ −2）等於？",
      "en": "(x + 2)/(x + 2), x ≠ −2, equals?"
    },
    "options": {
      "zh-CN": [
        "0",
        "1",
        "x + 2",
        "无意义"
      ],
      "zh-TW": [
        "0",
        "1",
        "x + 2",
        "無意義"
      ],
      "en": [
        "0",
        "1",
        "x + 2",
        "Undefined"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "非零式子除以自己是 1，但 x = −2 时无意义。",
      "zh-TW": "非零式子除以自己是 1，但 x = −2 時無意義。",
      "en": "A non-zero expression over itself is 1, though x = −2 is excluded."
    }
  },
  {
    "id": "M051-q10",
    "stem": {
      "zh-CN": "约分前后式子的定义域会怎样？",
      "zh-TW": "約分前後式子的定義域會怎樣？",
      "en": "How does the domain change after cancelling?"
    },
    "options": {
      "zh-CN": [
        "不变",
        "约分后变大，但原式的限制仍要保留",
        "约分后变小",
        "不再有定义域"
      ],
      "zh-TW": [
        "不變",
        "約分後變大，但原式的限制仍要保留",
        "約分後變小",
        "不再有定義域"
      ],
      "en": [
        "Unchanged",
        "It grows, but the original restriction must stay",
        "It shrinks",
        "No domain remains"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "约分后表达式看起来定义更广，原式中分母为零的点仍然是禁区。",
      "zh-TW": "約分後表達式看起來定義更廣，原式中分母為零的點仍然是禁區。",
      "en": "The simplified form looks wider, but points where the original denominator vanished remain excluded."
    }
  }
];
