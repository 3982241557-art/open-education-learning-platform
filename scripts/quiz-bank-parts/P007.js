/* P007 · 找零：把大钱拆小的公平交换 */
module.exports = [
  {
    "id": "P007-q1",
    "stem": {
      "zh-CN": "1 元等于多少角？",
      "zh-TW": "1 元等於多少角？",
      "en": "How many jiao in one yuan?"
    },
    "options": {
      "zh-CN": [
        "10 角",
        "100 角",
        "1 角",
        "5 角"
      ],
      "zh-TW": [
        "10 角",
        "100 角",
        "1 角",
        "5 角"
      ],
      "en": [
        "10 jiao",
        "100 jiao",
        "1 jiao",
        "5 jiao"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1 元 = 10 角，这是人民币的换算关系。",
      "zh-TW": "1 元 = 10 角，這是人民幣的換算關係。",
      "en": "One yuan is ten jiao."
    }
  },
  {
    "id": "P007-q2",
    "stem": {
      "zh-CN": "买 6 元 5 角的玩具，付 10 元，找零多少？",
      "zh-TW": "買 6 元 5 角的玩具，付 10 元，找零多少？",
      "en": "A 6.5-yuan toy paid with 10 yuan gives change of?"
    },
    "options": {
      "zh-CN": [
        "3 元 5 角",
        "4 元 5 角",
        "3 元 15 角",
        "5 元 3 角"
      ],
      "zh-TW": [
        "3 元 5 角",
        "4 元 5 角",
        "3 元 15 角",
        "5 元 3 角"
      ],
      "en": [
        "3 yuan 5 jiao",
        "4 yuan 5 jiao",
        "3 yuan 15 jiao",
        "5 yuan 3 jiao"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "10 元 = 9 元 10 角，减去 6 元 5 角，得 3 元 5 角。",
      "zh-TW": "10 元 = 9 元 10 角，減去 6 元 5 角，得 3 元 5 角。",
      "en": "10 yuan is 9 yuan 10 jiao; minus 6 yuan 5 jiao leaves 3 yuan 5 jiao."
    }
  },
  {
    "id": "P007-q3",
    "stem": {
      "zh-CN": "为什么要把 10 元拆成 9 元 10 角？",
      "zh-TW": "為什麼要把 10 元拆成 9 元 10 角？",
      "en": "Why break 10 yuan into 9 yuan 10 jiao?"
    },
    "options": {
      "zh-CN": [
        "为了同单位相减",
        "为了变多",
        "为了好看",
        "没有原因"
      ],
      "zh-TW": [
        "為了同單位相減",
        "為了變多",
        "為了好看",
        "沒有原因"
      ],
      "en": [
        "To subtract in matching units",
        "To get more money",
        "To look nicer",
        "No reason"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "角位不够减，就向元位借 1 元当 10 角。",
      "zh-TW": "角位不夠減，就向元位借 1 元當 10 角。",
      "en": "The jiao place is too small, so borrow one yuan as ten jiao."
    }
  },
  {
    "id": "P007-q4",
    "stem": {
      "zh-CN": "9 元 10 角 一共是多少元？",
      "zh-TW": "9 元 10 角 一共是多少元？",
      "en": "9 yuan 10 jiao equals how many yuan?"
    },
    "options": {
      "zh-CN": [
        "10 元",
        "9 元",
        "19 元",
        "9.1 元"
      ],
      "zh-TW": [
        "10 元",
        "9 元",
        "19 元",
        "9.1 元"
      ],
      "en": [
        "10 yuan",
        "9 yuan",
        "19 yuan",
        "9.1 yuan"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "10 角就是 1 元，9 + 1 = 10 元，价值没变。",
      "zh-TW": "10 角就是 1 元，9 + 1 = 10 元，價值沒變。",
      "en": "10 jiao is 1 yuan, so 9 + 1 = 10 yuan: the value is unchanged."
    }
  },
  {
    "id": "P007-q5",
    "stem": {
      "zh-CN": "找零的本质是什么？",
      "zh-TW": "找零的本質是什麼？",
      "en": "What is making change, really?"
    },
    "options": {
      "zh-CN": [
        "多拿的退回去",
        "商家送钱",
        "你多付一些",
        "没有意义"
      ],
      "zh-TW": [
        "多拿的退回去",
        "商家送錢",
        "你多付一些",
        "沒有意義"
      ],
      "en": [
        "Returning what was over-taken",
        "The shop giving money",
        "Paying extra",
        "Meaningless"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "钱与货价值相等，天平才平衡。",
      "zh-TW": "錢與貨價值相等，天平才平衡。",
      "en": "Money and goods must balance for the trade to be fair."
    }
  },
  {
    "id": "P007-q6",
    "stem": {
      "zh-CN": "5 元 3 角加 2 元 8 角，一共多少？",
      "zh-TW": "5 元 3 角加 2 元 8 角，一共多少？",
      "en": "5 yuan 3 jiao plus 2 yuan 8 jiao is?"
    },
    "options": {
      "zh-CN": [
        "8 元 1 角",
        "7 元 11 角",
        "8 元 11 角",
        "7 元 1 角"
      ],
      "zh-TW": [
        "8 元 1 角",
        "7 元 11 角",
        "8 元 11 角",
        "7 元 1 角"
      ],
      "en": [
        "8 yuan 1 jiao",
        "7 yuan 11 jiao",
        "8 yuan 11 jiao",
        "7 yuan 1 jiao"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "3 角 + 8 角 = 11 角 = 1 元 1 角，5 + 2 + 1 = 8 元，合计 8 元 1 角。",
      "zh-TW": "3 角 + 8 角 = 11 角 = 1 元 1 角，5 + 2 + 1 = 8 元，合計 8 元 1 角。",
      "en": "3 + 8 = 11 jiao = 1 yuan 1 jiao; 5 + 2 + 1 = 8 yuan, giving 8 yuan 1 jiao."
    }
  },
  {
    "id": "P007-q7",
    "stem": {
      "zh-CN": "如果老板不找零，会发生什么？",
      "zh-TW": "如果老闆不找零，會發生什麼？",
      "en": "If the shop kept the change, what happens?"
    },
    "options": {
      "zh-CN": [
        "你多付了，不公平",
        "没有影响",
        "你赚了",
        "价格变低"
      ],
      "zh-TW": [
        "你多付了，不公平",
        "沒有影響",
        "你賺了",
        "價格變低"
      ],
      "en": [
        "You overpaid: unfair",
        "No effect",
        "You gained",
        "Prices drop"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "交易不等价，一方吃亏。",
      "zh-TW": "交易不等價，一方吃虧。",
      "en": "The trade stops being equal and one side loses."
    }
  },
  {
    "id": "P007-q8",
    "stem": {
      "zh-CN": "10 角可以换成几枚 5 角硬币？",
      "zh-TW": "10 角可以換成幾枚 5 角硬幣？",
      "en": "How many 5-jiao coins make 10 jiao?"
    },
    "options": {
      "zh-CN": [
        "2 枚",
        "5 枚",
        "10 枚",
        "1 枚"
      ],
      "zh-TW": [
        "2 枚",
        "5 枚",
        "10 枚",
        "1 枚"
      ],
      "en": [
        "2",
        "5",
        "10",
        "1"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "10 ÷ 5 = 2，两枚 5 角就是 10 角。",
      "zh-TW": "10 ÷ 5 = 2，兩枚 5 角就是 10 角。",
      "en": "10 ÷ 5 = 2, so two 5-jiao coins make 10 jiao."
    }
  },
  {
    "id": "P007-q9",
    "stem": {
      "zh-CN": "同单位相减的好处是？",
      "zh-TW": "同單位相減的好處是？",
      "en": "Why subtract in matching units?"
    },
    "options": {
      "zh-CN": [
        "不会算错单位",
        "数字更小",
        "更快",
        "更好看"
      ],
      "zh-TW": [
        "不會算錯單位",
        "數字更小",
        "更快",
        "更好看"
      ],
      "en": [
        "You can't mix up units",
        "Smaller numbers",
        "Faster",
        "Nicer looking"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "元对元、角对角，才不会把 1 元当成 1 角。",
      "zh-TW": "元對元、角對角，才不會把 1 元當成 1 角。",
      "en": "Yuan against yuan and jiao against jiao keeps you from mixing them."
    }
  },
  {
    "id": "P007-q10",
    "stem": {
      "zh-CN": "用 5 元买 3 元 2 角的铅笔，找零？",
      "zh-TW": "用 5 元買 3 元 2 角的鉛筆，找零？",
      "en": "5 yuan for a 3.2-yuan pencil gives change of?"
    },
    "options": {
      "zh-CN": [
        "1 元 8 角",
        "2 元 8 角",
        "1 元 2 角",
        "2 元 2 角"
      ],
      "zh-TW": [
        "1 元 8 角",
        "2 元 8 角",
        "1 元 2 角",
        "2 元 2 角"
      ],
      "en": [
        "1 yuan 8 jiao",
        "2 yuan 8 jiao",
        "1 yuan 2 jiao",
        "2 yuan 2 jiao"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "5 元 = 4 元 10 角，减 3 元 2 角得 1 元 8 角。",
      "zh-TW": "5 元 = 4 元 10 角，減 3 元 2 角得 1 元 8 角。",
      "en": "5 yuan is 4 yuan 10 jiao; minus 3 yuan 2 jiao leaves 1 yuan 8 jiao."
    }
  }
];
