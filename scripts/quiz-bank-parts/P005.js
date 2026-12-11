/* P005 · 加减互逆：顺着拼，倒着拆 */
module.exports = [
  {
    "id": "P005-q1",
    "stem": {
      "zh-CN": "814 + 1142 = ?",
      "zh-TW": "814 + 1142 = ?",
      "en": "814 + 1142 = ?"
    },
    "options": {
      "zh-CN": [
        "1956",
        "1856",
        "2056",
        "1966"
      ],
      "zh-TW": [
        "1956",
        "1856",
        "2056",
        "1966"
      ],
      "en": [
        "1956",
        "1856",
        "2056",
        "1966"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "814 + 1142 = 1956。",
      "zh-TW": "814 + 1142 = 1956。",
      "en": "814 + 1142 = 1956."
    }
  },
  {
    "id": "P005-q2",
    "stem": {
      "zh-CN": "总长 1956，第一段 814，第二段是多少？",
      "zh-TW": "總長 1956，第一段 814，第二段是多少？",
      "en": "Total 1956, first leg 814: the second is?"
    },
    "options": {
      "zh-CN": [
        "1142",
        "814",
        "1956",
        "1042"
      ],
      "zh-TW": [
        "1142",
        "814",
        "1956",
        "1042"
      ],
      "en": [
        "1142",
        "814",
        "1956",
        "1042"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1956 − 814 = 1142。",
      "zh-TW": "1956 − 814 = 1142。",
      "en": "1956 − 814 = 1142."
    }
  },
  {
    "id": "P005-q3",
    "stem": {
      "zh-CN": "加法和减法是什么关系？",
      "zh-TW": "加法和減法是什麼關係？",
      "en": "How do addition and subtraction relate?"
    },
    "options": {
      "zh-CN": [
        "互为逆运算",
        "完全无关",
        "是一样的",
        "只能相加"
      ],
      "zh-TW": [
        "互為逆運算",
        "完全無關",
        "是一樣的",
        "只能相加"
      ],
      "en": [
        "Inverse operations",
        "Unrelated",
        "The same",
        "Only add"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "拼起来与拆回去，正好相反。",
      "zh-TW": "拼起來與拆回去，正好相反。",
      "en": "Joining and splitting are opposites."
    }
  },
  {
    "id": "P005-q4",
    "stem": {
      "zh-CN": "算完减法 1956 − 814 = 1142 后，怎样检查？",
      "zh-TW": "算完減法 1956 − 814 = 1142 後，怎樣檢查？",
      "en": "After 1956 − 814 = 1142, how do you check?"
    },
    "options": {
      "zh-CN": [
        "把 1142 + 814 加回 1956",
        "再减一次",
        "换成乘法",
        "不用检查"
      ],
      "zh-TW": [
        "把 1142 + 814 加回 1956",
        "再減一次",
        "換成乘法",
        "不用檢查"
      ],
      "en": [
        "Add 1142 + 814 back to 1956",
        "Subtract again",
        "Use multiplication",
        "No check needed"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "顺着拼回去，能严丝合缝就是对的。",
      "zh-TW": "順著拼回去，能嚴絲合縫就是對的。",
      "en": "If it re-joins exactly, it's right."
    }
  },
  {
    "id": "P005-q5",
    "stem": {
      "zh-CN": "20 − 7 = 13，那么 13 + 7 = ?",
      "zh-TW": "20 − 7 = 13，那麼 13 + 7 = ?",
      "en": "20 − 7 = 13, so 13 + 7 = ?"
    },
    "options": {
      "zh-CN": [
        "20",
        "13",
        "7",
        "27"
      ],
      "zh-TW": [
        "20",
        "13",
        "7",
        "27"
      ],
      "en": [
        "20",
        "13",
        "7",
        "27"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "逆运算拼回原来的总数 20。",
      "zh-TW": "逆運算拼回原來的總數 20。",
      "en": "The inverse rebuilds the original total, 20."
    }
  },
  {
    "id": "P005-q6",
    "stem": {
      "zh-CN": "为什么减法能用加法检查？",
      "zh-TW": "為什麼減法能用加法檢查？",
      "en": "Why can addition check subtraction?"
    },
    "options": {
      "zh-CN": [
        "因为没有凭空消失或增加",
        "因为数字小",
        "因为都一样",
        "因为更好看"
      ],
      "zh-TW": [
        "因為沒有憑空消失或增加",
        "因為數字小",
        "因為都一樣",
        "因為更好看"
      ],
      "en": [
        "Because nothing is lost or gained",
        "Numbers are small",
        "They're the same",
        "It looks nicer"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "总数守恒，拆开还能拼回原样。",
      "zh-TW": "總數守恆，拆開還能拼回原樣。",
      "en": "The total is conserved, so a split can be rejoined."
    }
  },
  {
    "id": "P005-q7",
    "stem": {
      "zh-CN": "100 − 45 = 55，检查式为？",
      "zh-TW": "100 − 45 = 55，檢查式為？",
      "en": "100 − 45 = 55: the check is?"
    },
    "options": {
      "zh-CN": [
        "55 + 45 = 100",
        "100 + 45 = 145",
        "55 − 45 = 10",
        "45 − 55 = −10"
      ],
      "zh-TW": [
        "55 + 45 = 100",
        "100 + 45 = 145",
        "55 − 45 = 10",
        "45 − 55 = −10"
      ],
      "en": [
        "55 + 45 = 100",
        "100 + 45 = 145",
        "55 − 45 = 10",
        "45 − 55 = −10"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "把差和被减数加回去，看是否等于总数。",
      "zh-TW": "把差和被減數加回去，看是否等於總數。",
      "en": "Add the difference and the subtrahend; it should equal the total."
    }
  },
  {
    "id": "P005-q8",
    "stem": {
      "zh-CN": "“倒放键”比喻的是？",
      "zh-TW": "「倒放鍵」比喻的是？",
      "en": "The “rewind button” stands for?"
    },
    "options": {
      "zh-CN": [
        "减法",
        "加法",
        "乘法",
        "除法"
      ],
      "zh-TW": [
        "減法",
        "加法",
        "乘法",
        "除法"
      ],
      "en": [
        "Subtraction",
        "Addition",
        "Multiplication",
        "Division"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "把拼好的轨道按原样拆开，就是减法。",
      "zh-TW": "把拼好的軌道按原樣拆開，就是減法。",
      "en": "Splitting the joined track apart is subtraction."
    }
  },
  {
    "id": "P005-q9",
    "stem": {
      "zh-CN": "如果一段铁路凭空消失了 100 千米，还能靠加减检查吗？",
      "zh-TW": "如果一段鐵路憑空消失了 100 千米，還能靠加減檢查嗎？",
      "en": "If 100 km vanished, could addition still check?"
    },
    "options": {
      "zh-CN": [
        "不能，总数不守恒了",
        "能，完全一样",
        "更好检查",
        "换成乘法"
      ],
      "zh-TW": [
        "不能，總數不守恆了",
        "能，完全一樣",
        "更好檢查",
        "換成乘法"
      ],
      "en": [
        "No, the total is no longer conserved",
        "Yes, identical",
        "Easier to check",
        "Use multiplication"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "守恒是互相校对的前提，消失了就拼不回去。",
      "zh-TW": "守恆是互相校對的前提，消失了就拼不回去。",
      "en": "Conservation is the premise; if something vanished it won't rejoin."
    }
  },
  {
    "id": "P005-q10",
    "stem": {
      "zh-CN": "下面哪个是逆运算关系？",
      "zh-TW": "下面哪個是逆運算關係？",
      "en": "Which pair is inverse?"
    },
    "options": {
      "zh-CN": [
        "加法与减法",
        "加法与加法",
        "减法与减法",
        "加数与和"
      ],
      "zh-TW": [
        "加法與減法",
        "加法與加法",
        "減法與減法",
        "加數與和"
      ],
      "en": [
        "Addition & subtraction",
        "Addition & addition",
        "Subtraction & subtraction",
        "Addend & sum"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "一个拼、一个拆，互为逆运算。",
      "zh-TW": "一個拼、一個拆，互為逆運算。",
      "en": "One joins, one splits: inverses."
    }
  }
];
