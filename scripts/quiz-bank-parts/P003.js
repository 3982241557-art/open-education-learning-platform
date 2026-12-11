/* P003 · 藏起来的鱼：整体减去已知 */
module.exports = [
  {
    "id": "P003-q1",
    "stem": {
      "zh-CN": "一共 7 条鱼，左手 3 条，右手几条？",
      "zh-TW": "一共 7 條魚，左手 3 條，右手幾條？",
      "en": "7 fish, 3 in the left hand: how many in the right?"
    },
    "options": {
      "zh-CN": [
        "4",
        "3",
        "7",
        "10"
      ],
      "zh-TW": [
        "4",
        "3",
        "7",
        "10"
      ],
      "en": [
        "4",
        "3",
        "7",
        "10"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "7 − 3 = 4。",
      "zh-TW": "7 − 3 = 4。",
      "en": "7 − 3 = 4."
    }
  },
  {
    "id": "P003-q2",
    "stem": {
      "zh-CN": "总数 10，已知 6，未知是多少？",
      "zh-TW": "總數 10，已知 6，未知是多少？",
      "en": "Total 10, known 6: unknown is?"
    },
    "options": {
      "zh-CN": [
        "4",
        "6",
        "16",
        "10"
      ],
      "zh-TW": [
        "4",
        "6",
        "16",
        "10"
      ],
      "en": [
        "4",
        "6",
        "16",
        "10"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "未知 = 整体 − 已知 = 10 − 6 = 4。",
      "zh-TW": "未知 = 整體 − 已知 = 10 − 6 = 4。",
      "en": "Unknown = 10 − 6 = 4."
    }
  },
  {
    "id": "P003-q3",
    "stem": {
      "zh-CN": "为什么不能直接打开拳头数？",
      "zh-TW": "為什麼不能直接打開拳頭數？",
      "en": "Why can't you just open the fist?"
    },
    "options": {
      "zh-CN": [
        "拳头是隐藏的未知，要靠推理",
        "拳头太小",
        "鱼会跑",
        "没有原因"
      ],
      "zh-TW": [
        "拳頭是隱藏的未知，要靠推理",
        "拳頭太小",
        "魚會跑",
        "沒有原因"
      ],
      "en": [
        "It hides the unknown, so you reason it out",
        "It's too small",
        "Fish escape",
        "No reason"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "看不见的部分要用总数推算，这正是未知数的意义。",
      "zh-TW": "看不見的部分要用總數推算，這正是未知數的意義。",
      "en": "The hidden part is deduced from the total, which is what an unknown is for."
    }
  },
  {
    "id": "P003-q4",
    "stem": {
      "zh-CN": "整体、已知、未知三者的关系是？",
      "zh-TW": "整體、已知、未知三者的關係是？",
      "en": "How do whole, known and unknown relate?"
    },
    "options": {
      "zh-CN": [
        "整体 = 已知 + 未知",
        "整体 = 已知 − 未知",
        "已知 = 整体 + 未知",
        "未知 = 整体 + 已知"
      ],
      "zh-TW": [
        "整體 = 已知 + 未知",
        "整體 = 已知 − 未知",
        "已知 = 整體 + 未知",
        "未知 = 整體 + 已知"
      ],
      "en": [
        "Whole = known + unknown",
        "Whole = known − unknown",
        "Known = whole + unknown",
        "Unknown = whole + known"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两部分合起来才是整体。",
      "zh-TW": "兩部分合起來才是整體。",
      "en": "The two parts together make the whole."
    }
  },
  {
    "id": "P003-q5",
    "stem": {
      "zh-CN": "一共有 12 颗糖，盘子里有 5 颗，袋子里几颗？",
      "zh-TW": "一共有 12 顆糖，盤子裡有 5 顆，袋子裡幾顆？",
      "en": "12 sweets, 5 on the plate: how many in the bag?"
    },
    "options": {
      "zh-CN": [
        "7",
        "5",
        "12",
        "17"
      ],
      "zh-TW": [
        "7",
        "5",
        "12",
        "17"
      ],
      "en": [
        "7",
        "5",
        "12",
        "17"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "12 − 5 = 7。",
      "zh-TW": "12 − 5 = 7。",
      "en": "12 − 5 = 7."
    }
  },
  {
    "id": "P003-q6",
    "stem": {
      "zh-CN": "如果总数变成 9，左手还是 3，右手会变成？",
      "zh-TW": "如果總數變成 9，左手還是 3，右手會變成？",
      "en": "If the total is 9 and the left hand still 3, the right becomes?"
    },
    "options": {
      "zh-CN": [
        "6",
        "4",
        "9",
        "3"
      ],
      "zh-TW": [
        "6",
        "4",
        "9",
        "3"
      ],
      "en": [
        "6",
        "4",
        "9",
        "3"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "9 − 3 = 6，总数变了，未知也跟着变。",
      "zh-TW": "9 − 3 = 6，總數變了，未知也跟著變。",
      "en": "9 − 3 = 6: changing the total changes the unknown."
    }
  },
  {
    "id": "P003-q7",
    "stem": {
      "zh-CN": "这种「用减法求未知」的方法叫？",
      "zh-TW": "這種「用減法求未知」的方法叫？",
      "en": "Using subtraction to find the unknown is called?"
    },
    "options": {
      "zh-CN": [
        "逆运算",
        "加法",
        "乘法",
        "估算"
      ],
      "zh-TW": [
        "逆運算",
        "加法",
        "乘法",
        "估算"
      ],
      "en": [
        "Inverse operation",
        "Addition",
        "Multiplication",
        "Estimation"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "加法拼起来，减法拆回去，互为逆运算。",
      "zh-TW": "加法拼起來，減法拆回去，互為逆運算。",
      "en": "Addition builds up and subtraction takes apart: they are inverses."
    }
  },
  {
    "id": "P003-q8",
    "stem": {
      "zh-CN": "总数 8，已知 8，未知是多少？",
      "zh-TW": "總數 8，已知 8，未知是多少？",
      "en": "Total 8, known 8: unknown is?"
    },
    "options": {
      "zh-CN": [
        "0",
        "8",
        "16",
        "1"
      ],
      "zh-TW": [
        "0",
        "8",
        "16",
        "1"
      ],
      "en": [
        "0",
        "8",
        "16",
        "1"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "8 − 8 = 0，全都已知，就没有未知了。",
      "zh-TW": "8 − 8 = 0，全都已知，就沒有未知了。",
      "en": "8 − 8 = 0: if all is known, nothing is unknown."
    }
  },
  {
    "id": "P003-q9",
    "stem": {
      "zh-CN": "算式 5 + ? = 11 中，? 是多少？",
      "zh-TW": "算式 5 + ? = 11 中，? 是多少？",
      "en": "In 5 + ? = 11, what is ?"
    },
    "options": {
      "zh-CN": [
        "6",
        "5",
        "11",
        "16"
      ],
      "zh-TW": [
        "6",
        "5",
        "11",
        "16"
      ],
      "en": [
        "6",
        "5",
        "11",
        "16"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "? = 11 − 5 = 6。",
      "zh-TW": "? = 11 − 5 = 6。",
      "en": "? = 11 − 5 = 6."
    }
  },
  {
    "id": "P003-q10",
    "stem": {
      "zh-CN": "为什么说这像「看穿底牌」？",
      "zh-TW": "為什麼說這像「看穿底牌」？",
      "en": "Why does this feel like seeing the hidden card?"
    },
    "options": {
      "zh-CN": [
        "用总数就能推出看不见的",
        "因为鱼会发光",
        "因为拳头透明",
        "靠运气猜"
      ],
      "zh-TW": [
        "用總數就能推出看不見的",
        "因為魚會發光",
        "因為拳頭透明",
        "靠運氣猜"
      ],
      "en": [
        "The total reveals what's hidden",
        "Fish glow",
        "Fists are clear",
        "Lucky guessing"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "不必看见，推理就能确定未知。",
      "zh-TW": "不必看見，推理就能確定未知。",
      "en": "You need not see it; reasoning pins it down."
    }
  }
];
