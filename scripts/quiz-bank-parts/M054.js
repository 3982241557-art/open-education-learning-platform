/* M054 · 一元二次方程：两个答案，现实只留一个 */
module.exports = [
  {
    "id": "M054-q1",
    "stem": {
      "zh-CN": "一块长方形菜地面积 48 平方米，宽 6 米，长是多少？",
      "zh-TW": "一塊長方形菜地面積 48 平方公尺，寬 6 米，長是多少？",
      "en": "A rectangular plot is 48 m² with width 6 m. Its length is?"
    },
    "options": {
      "zh-CN": [
        "8 米",
        "6 米",
        "42 米",
        "54 米"
      ],
      "zh-TW": [
        "8 米",
        "6 米",
        "42 米",
        "54 米"
      ],
      "en": [
        "8 m",
        "6 m",
        "42 m",
        "54 m"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "面积 = 长 × 宽，48 ÷ 6 = 8。",
      "zh-TW": "面積 = 長 × 寬，48 ÷ 6 = 8。",
      "en": "Area = length × width, so 48 ÷ 6 = 8."
    }
  },
  {
    "id": "M054-q2",
    "stem": {
      "zh-CN": "解一元二次方程常用的“降次”是指？",
      "zh-TW": "解一元二次方程常用的「降次」是指？",
      "en": "The usual “reducing degree” means?"
    },
    "options": {
      "zh-CN": [
        "把二次变回一次",
        "把数字变小",
        "去掉常数项",
        "把答案减半"
      ],
      "zh-TW": [
        "把二次變回一次",
        "把數字變小",
        "去掉常數項",
        "把答案減半"
      ],
      "en": [
        "Turning a quadratic into a linear",
        "Making numbers smaller",
        "Dropping the constant",
        "Halving the answer"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "配方或因式分解后，二次方程化为可解的一次关系。",
      "zh-TW": "配方或因式分解後，二次方程化為可解的一次關係。",
      "en": "After completing the square or factoring, the quadratic becomes a solvable linear relation."
    }
  },
  {
    "id": "M054-q3",
    "stem": {
      "zh-CN": "求根公式中的“±”表示什么？",
      "zh-TW": "求根公式中的「±」表示什麼？",
      "en": "What does the ± in the quadratic formula mean?"
    },
    "options": {
      "zh-CN": [
        "正负两种可能都要算",
        "只取正数",
        "只取负数",
        "随便选一个"
      ],
      "zh-TW": [
        "正負兩種可能都要算",
        "只取正數",
        "只取負數",
        "隨便選一個"
      ],
      "en": [
        "Both the plus and minus cases",
        "Only the positive",
        "Only the negative",
        "Pick either one"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "± 穷尽了两种理论解，最后再由现实条件取舍。",
      "zh-TW": "± 窮盡了兩種理論解，最後再由現實條件取捨。",
      "en": "The ± covers both theoretical roots; reality then decides."
    }
  },
  {
    "id": "M054-q4",
    "stem": {
      "zh-CN": "算出两个解后，为什么还要检验？",
      "zh-TW": "算出兩個解後，為什麼還要檢驗？",
      "en": "Why check after finding two roots?"
    },
    "options": {
      "zh-CN": [
        "现实条件可能排除一个",
        "公式一定算错",
        "必须多留一个",
        "没有原因"
      ],
      "zh-TW": [
        "現實條件可能排除一個",
        "公式一定算錯",
        "必須多留一個",
        "沒有原因"
      ],
      "en": [
        "Reality may exclude one",
        "The formula must be wrong",
        "You must keep both",
        "No reason"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "长宽不能为负，也可能超出院墙，荒谬解要划掉。",
      "zh-TW": "長寬不能為負，也可能超出院牆，荒謬解要劃掉。",
      "en": "A length can't be negative and may exceed the yard, so the absurd root is discarded."
    }
  },
  {
    "id": "M054-q5",
    "stem": {
      "zh-CN": "方程 x² = 49 的正数解是？",
      "zh-TW": "方程 x² = 49 的正數解是？",
      "en": "The positive root of x² = 49 is?"
    },
    "options": {
      "zh-CN": [
        "7",
        "14",
        "24.5",
        "49"
      ],
      "zh-TW": [
        "7",
        "14",
        "24.5",
        "49"
      ],
      "en": [
        "7",
        "14",
        "24.5",
        "49"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "7 × 7 = 49，所以正数解是 7（另有 -7）。",
      "zh-TW": "7 × 7 = 49，所以正數解是 7（另有 -7）。",
      "en": "7 × 7 = 49, so the positive root is 7 (the other is -7)."
    }
  },
  {
    "id": "M054-q6",
    "stem": {
      "zh-CN": "围成 48 平方米，长 12 米时宽是？",
      "zh-TW": "圍成 48 平方公尺，長 12 米時寬是？",
      "en": "For 48 m² with length 12 m, the width is?"
    },
    "options": {
      "zh-CN": [
        "4 米",
        "6 米",
        "36 米",
        "60 米"
      ],
      "zh-TW": [
        "4 米",
        "6 米",
        "36 米",
        "60 米"
      ],
      "en": [
        "4 m",
        "6 m",
        "36 m",
        "60 m"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "48 ÷ 12 = 4 米。",
      "zh-TW": "48 ÷ 12 = 4 米。",
      "en": "48 ÷ 12 = 4 m."
    }
  },
  {
    "id": "M054-q7",
    "stem": {
      "zh-CN": "理论解漂亮但穿破了院墙，该怎么办？",
      "zh-TW": "理論解漂亮但穿破了院牆，該怎麼辦？",
      "en": "A neat root breaks through the yard wall. What now?"
    },
    "options": {
      "zh-CN": [
        "划掉这个解",
        "加宽院墙",
        "保留两个解",
        "忽略院墙"
      ],
      "zh-TW": [
        "劃掉這個解",
        "加寬院牆",
        "保留兩個解",
        "忽略院牆"
      ],
      "en": [
        "Discard that root",
        "Widen the yard",
        "Keep both roots",
        "Ignore the wall"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "现实边界优先，荒谬解必须舍去。",
      "zh-TW": "現實邊界優先，荒謬解必須捨去。",
      "en": "Real limits win; the absurd root must go."
    }
  },
  {
    "id": "M054-q8",
    "stem": {
      "zh-CN": "方程 x² - 5x + 6 = 0 的两个解是？",
      "zh-TW": "方程 x² - 5x + 6 = 0 的兩個解是？",
      "en": "The two roots of x² - 5x + 6 = 0 are?"
    },
    "options": {
      "zh-CN": [
        "2 和 3",
        "1 和 6",
        "-2 和 -3",
        "5 和 6"
      ],
      "zh-TW": [
        "2 和 3",
        "1 和 6",
        "-2 和 -3",
        "5 和 6"
      ],
      "en": [
        "2 and 3",
        "1 and 6",
        "-2 and -3",
        "5 and 6"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "(x - 2)(x - 3) = 0，所以 x = 2 或 3。",
      "zh-TW": "(x - 2)(x - 3) = 0，所以 x = 2 或 3。",
      "en": "(x - 2)(x - 3) = 0, so x = 2 or 3."
    }
  },
  {
    "id": "M054-q9",
    "stem": {
      "zh-CN": "长和宽为什么不能取负数解？",
      "zh-TW": "長和寬為什麼不能取負數解？",
      "en": "Why can't length or width be negative?"
    },
    "options": {
      "zh-CN": [
        "长度本身没有负值",
        "负数算不出",
        "公式不允许",
        "院墙太小"
      ],
      "zh-TW": [
        "長度本身沒有負值",
        "負數算不出",
        "公式不允許",
        "院牆太小"
      ],
      "en": [
        "Length has no negative value",
        "Negatives can't be computed",
        "The formula forbids it",
        "The yard is too small"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "实际长度必须为正，负解没有现实意义。",
      "zh-TW": "實際長度必須為正，負解沒有現實意義。",
      "en": "A real length must be positive; a negative root is meaningless."
    }
  },
  {
    "id": "M054-q10",
    "stem": {
      "zh-CN": "“算出所有可能，靠现实筛出唯一”最贴切的总结是？",
      "zh-TW": "「算出所有可能，靠現實篩出唯一」最貼切的總結是？",
      "en": "The best summary of “compute all, let reality keep one” is?"
    },
    "options": {
      "zh-CN": [
        "先求全解，再用条件检验",
        "直接猜答案",
        "只算一个解",
        "跳过检验"
      ],
      "zh-TW": [
        "先求全解，再用條件檢驗",
        "直接猜答案",
        "只算一個解",
        "跳過檢驗"
      ],
      "en": [
        "Solve fully, then check conditions",
        "Just guess",
        "Compute one root only",
        "Skip the check"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "数学给出可能性，现实负责取舍。",
      "zh-TW": "數學給出可能性，現實負責取捨。",
      "en": "Math gives possibilities; reality chooses."
    }
  }
];
