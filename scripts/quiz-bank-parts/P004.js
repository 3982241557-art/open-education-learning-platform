/* P004 · 传递性：借中间人比大小 */
module.exports = [
  {
    "id": "P004-q1",
    "stem": {
      "zh-CN": "8 块 > 6 块，6 块 > 3 块，所以？",
      "zh-TW": "8 塊 > 6 塊，6 塊 > 3 塊，所以？",
      "en": "8 > 6 and 6 > 3, so?"
    },
    "options": {
      "zh-CN": [
        "8 > 3",
        "8 < 3",
        "8 = 3",
        "无法判断"
      ],
      "zh-TW": [
        "8 > 3",
        "8 < 3",
        "8 = 3",
        "無法判斷"
      ],
      "en": [
        "8 > 3",
        "8 < 3",
        "8 = 3",
        "Cannot tell"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "借中间的 6 传递：8 > 3。",
      "zh-TW": "借中間的 6 傳遞：8 > 3。",
      "en": "Through the middle 6: 8 > 3."
    }
  },
  {
    "id": "P004-q2",
    "stem": {
      "zh-CN": "传递性需要的两个条件是？",
      "zh-TW": "傳遞性需要的兩個條件是？",
      "en": "What two conditions does transitivity need?"
    },
    "options": {
      "zh-CN": [
        "a > b 且 b > c",
        "a = b 且 b = c",
        "a > b 且 a > c",
        "a < b 且 b > c"
      ],
      "zh-TW": [
        "a > b 且 b > c",
        "a = b 且 b = c",
        "a > b 且 a > c",
        "a < b 且 b > c"
      ],
      "en": [
        "a > b and b > c",
        "a = b and b = c",
        "a > b and a > c",
        "a < b and b > c"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两段首尾相扣，才能传递。",
      "zh-TW": "兩段首尾相扣，才能傳遞。",
      "en": "The two links must chain: end to start."
    }
  },
  {
    "id": "P004-q3",
    "stem": {
      "zh-CN": "哥哥 > 你，你 > 弟弟，那么哥哥和弟弟？",
      "zh-TW": "哥哥 > 你，你 > 弟弟，那麼哥哥和弟弟？",
      "en": "Brother > you > little brother, so brother vs little brother?"
    },
    "options": {
      "zh-CN": [
        "哥哥 > 弟弟",
        "哥哥 < 弟弟",
        "一样高",
        "不知道"
      ],
      "zh-TW": [
        "哥哥 > 弟弟",
        "哥哥 < 弟弟",
        "一樣高",
        "不知道"
      ],
      "en": [
        "Brother > little brother",
        "Brother < little brother",
        "Equal",
        "Unknown"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "你是桥梁，中间的你不比了，哥哥一定更高。",
      "zh-TW": "你是橋樑，中間的你不比了，哥哥一定更高。",
      "en": "You are the bridge; removing you, the elder is taller."
    }
  },
  {
    "id": "P004-q4",
    "stem": {
      "zh-CN": "a > b 且 b > c 且 c > d，能推出 a > d 吗？",
      "zh-TW": "a > b 且 b > c 且 c > d，能推出 a > d 嗎？",
      "en": "a > b, b > c, c > d: can we conclude a > d?"
    },
    "options": {
      "zh-CN": [
        "能",
        "不能",
        "只能推出 a = d",
        "只能推出 a < d"
      ],
      "zh-TW": [
        "能",
        "不能",
        "只能推出 a = d",
        "只能推出 a < d"
      ],
      "en": [
        "Yes",
        "No",
        "Only a = d",
        "Only a < d"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "一段一段传下去，链条不断就能得出结论。",
      "zh-TW": "一段一段傳下去，鏈條不斷就能得出結論。",
      "en": "Chain the links and the conclusion follows."
    }
  },
  {
    "id": "P004-q5",
    "stem": {
      "zh-CN": "下面哪种关系不能传递？",
      "zh-TW": "下面哪種關係不能傳遞？",
      "en": "Which relation does NOT carry over?"
    },
    "options": {
      "zh-CN": [
        "是朋友",
        "大于",
        "小于",
        "高于"
      ],
      "zh-TW": [
        "是朋友",
        "大於",
        "小於",
        "高於"
      ],
      "en": [
        "Is a friend of",
        "Greater than",
        "Less than",
        "Taller than"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "你俩都是朋友，不代表他们的朋友也彼此是朋友。",
      "zh-TW": "你倆都是朋友，不代表他們的朋友也彼此是朋友。",
      "en": "Two friends of yours need not be friends with each other."
    }
  },
  {
    "id": "P004-q6",
    "stem": {
      "zh-CN": "50 > 40，40 > 30，中间人是谁？",
      "zh-TW": "50 > 40，40 > 30，中間人是誰？",
      "en": "50 > 40 and 40 > 30: who is the middle?"
    },
    "options": {
      "zh-CN": [
        "40",
        "50",
        "30",
        "没有"
      ],
      "zh-TW": [
        "40",
        "50",
        "30",
        "沒有"
      ],
      "en": [
        "40",
        "50",
        "30",
        "None"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两段共用的那个数就是中间人。",
      "zh-TW": "兩段共用的那個數就是中間人。",
      "en": "The number shared by both links is the middle."
    }
  },
  {
    "id": "P004-q7",
    "stem": {
      "zh-CN": "小明比小红跑得快，小红比小刚快，谁最快？",
      "zh-TW": "小明比小紅跑得快，小紅比小剛快，誰最快？",
      "en": "Ming beats Hong, Hong beats Gang: who is fastest?"
    },
    "options": {
      "zh-CN": [
        "小明",
        "小红",
        "小刚",
        "一样快"
      ],
      "zh-TW": [
        "小明",
        "小紅",
        "小剛",
        "一樣快"
      ],
      "en": [
        "Ming",
        "Hong",
        "Gang",
        "Equal"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "小明 > 小红 > 小刚，小明最快。",
      "zh-TW": "小明 > 小紅 > 小剛，小明最快。",
      "en": "Ming > Hong > Gang, so Ming is fastest."
    }
  },
  {
    "id": "P004-q8",
    "stem": {
      "zh-CN": "传递性最大的用处是？",
      "zh-TW": "傳遞性最大的用處是？",
      "en": "The biggest use of transitivity?"
    },
    "options": {
      "zh-CN": [
        "靠间接比较得出结论",
        "直接测量",
        "数数",
        "画图"
      ],
      "zh-TW": [
        "靠間接比較得出結論",
        "直接測量",
        "數數",
        "畫圖"
      ],
      "en": [
        "Concluding from indirect comparisons",
        "Direct measuring",
        "Counting",
        "Drawing"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两样东西放不到一起时，仍能靠中间物比较。",
      "zh-TW": "兩樣東西放不到一起時，仍能靠中間物比較。",
      "en": "When two things can't be compared directly, a middle object still works."
    }
  },
  {
    "id": "P004-q9",
    "stem": {
      "zh-CN": "如果 a > b 但 b < c，能推出 a 与 c 的大小吗？",
      "zh-TW": "如果 a > b 但 b < c，能推出 a 與 c 的大小嗎？",
      "en": "If a > b but b < c, can you tell a vs c?"
    },
    "options": {
      "zh-CN": [
        "不能确定",
        "一定 a > c",
        "一定 a < c",
        "一定 a = c"
      ],
      "zh-TW": [
        "不能確定",
        "一定 a > c",
        "一定 a < c",
        "一定 a = c"
      ],
      "en": [
        "Not determined",
        "Definitely a > c",
        "Definitely a < c",
        "Definitely a = c"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两段没有首尾相接，传递不起来。",
      "zh-TW": "兩段沒有首尾相接，傳遞不起來。",
      "en": "The links don't chain, so nothing carries over."
    }
  },
  {
    "id": "P004-q10",
    "stem": {
      "zh-CN": "排队时，8 块 > 6 块 > 3 块，中间人 6 的作用是？",
      "zh-TW": "排隊時，8 塊 > 6 塊 > 3 塊，中間人 6 的作用是？",
      "en": "In 8 > 6 > 3, what role does 6 play?"
    },
    "options": {
      "zh-CN": [
        "桥梁，连接两端",
        "最大的数",
        "最小的数",
        "没有作用"
      ],
      "zh-TW": [
        "橋樑，連接兩端",
        "最大的數",
        "最小的數",
        "沒有作用"
      ],
      "en": [
        "A bridge linking the ends",
        "The largest",
        "The smallest",
        "No role"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "6 一头连着 8、一头连着 3，把关系串起来。",
      "zh-TW": "6 一頭連著 8、一頭連著 3，把關係串起來。",
      "en": "6 links 8 on one side and 3 on the other."
    }
  }
];
