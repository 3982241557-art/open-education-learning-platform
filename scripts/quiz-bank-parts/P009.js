/* P009 · 小数点：往右跳一位，放大十倍 */
module.exports = [
  {
    "id": "P009-q1",
    "stem": {
      "zh-CN": "0.5 的小数点向右移一位是？",
      "zh-TW": "0.5 的小數點向右移一位是？",
      "en": "Move the point in 0.5 one place right:"
    },
    "options": {
      "zh-CN": [
        "5",
        "0.05",
        "50",
        "0.5"
      ],
      "zh-TW": [
        "5",
        "0.05",
        "50",
        "0.5"
      ],
      "en": [
        "5",
        "0.05",
        "50",
        "0.5"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "向右一位乘 10：0.5 × 10 = 5。",
      "zh-TW": "向右一位乘 10：0.5 × 10 = 5。",
      "en": "One place right multiplies by ten: 5."
    }
  },
  {
    "id": "P009-q2",
    "stem": {
      "zh-CN": "小数点向右移两位，数值变成几倍？",
      "zh-TW": "小數點向右移兩位，數值變成幾倍？",
      "en": "Two places right multiplies by?"
    },
    "options": {
      "zh-CN": [
        "10 倍",
        "100 倍",
        "20 倍",
        "2 倍"
      ],
      "zh-TW": [
        "10 倍",
        "100 倍",
        "20 倍",
        "2 倍"
      ],
      "en": [
        "10×",
        "100×",
        "20×",
        "2×"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "每移一位乘 10，两位就是 ×100。",
      "zh-TW": "每移一位乘 10，兩位就是 ×100。",
      "en": "Each place is ×10, so two places is ×100."
    }
  },
  {
    "id": "P009-q3",
    "stem": {
      "zh-CN": "0.009 米等于多少毫米？",
      "zh-TW": "0.009 米等於多少毫米？",
      "en": "0.009 m equals how many mm?"
    },
    "options": {
      "zh-CN": [
        "9",
        "0.9",
        "90",
        "900"
      ],
      "zh-TW": [
        "9",
        "0.9",
        "90",
        "900"
      ],
      "en": [
        "9",
        "0.9",
        "90",
        "900"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1 米 = 1000 毫米，0.009 × 1000 = 9。",
      "zh-TW": "1 米 = 1000 毫米，0.009 × 1000 = 9。",
      "en": "1 m = 1000 mm, so 0.009 × 1000 = 9."
    }
  },
  {
    "id": "P009-q4",
    "stem": {
      "zh-CN": "3.2 的小数点向左移一位是？",
      "zh-TW": "3.2 的小數點向左移一位是？",
      "en": "Move the point in 3.2 one place left:"
    },
    "options": {
      "zh-CN": [
        "0.32",
        "32",
        "0.032",
        "3.2"
      ],
      "zh-TW": [
        "0.32",
        "32",
        "0.032",
        "3.2"
      ],
      "en": [
        "0.32",
        "32",
        "0.032",
        "3.2"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "向左一位除以 10：3.2 ÷ 10 = 0.32。",
      "zh-TW": "向左一位除以 10：3.2 ÷ 10 = 0.32。",
      "en": "One place left divides by ten: 0.32."
    }
  },
  {
    "id": "P009-q5",
    "stem": {
      "zh-CN": "小数点和单位换算有什么关系？",
      "zh-TW": "小數點和單位換算有什麼關係？",
      "en": "How do decimals relate to units?"
    },
    "options": {
      "zh-CN": [
        "换单位就是移小数点",
        "没有关系",
        "只能相加",
        "只能相减"
      ],
      "zh-TW": [
        "換單位就是移小數點",
        "沒有關係",
        "只能相加",
        "只能相減"
      ],
      "en": [
        "Changing units shifts the point",
        "No relation",
        "Only add",
        "Only subtract"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "米→毫米乘 1000，就是小数点右移三位。",
      "zh-TW": "米→毫米乘 1000，就是小數點右移三位。",
      "en": "Metres to millimetres is ×1000, i.e. three places right."
    }
  },
  {
    "id": "P009-q6",
    "stem": {
      "zh-CN": "0.07 × 100 等于？",
      "zh-TW": "0.07 × 100 等於？",
      "en": "0.07 × 100 equals?"
    },
    "options": {
      "zh-CN": [
        "7",
        "0.7",
        "70",
        "0.007"
      ],
      "zh-TW": [
        "7",
        "0.7",
        "70",
        "0.007"
      ],
      "en": [
        "7",
        "0.7",
        "70",
        "0.007"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "乘 100 就是右移两位：0.07 → 7。",
      "zh-TW": "乘 100 就是右移兩位：0.07 → 7。",
      "en": "×100 shifts two places right: 0.07 → 7."
    }
  },
  {
    "id": "P009-q7",
    "stem": {
      "zh-CN": "0.009 米连跳三位小数点后是？",
      "zh-TW": "0.009 米連跳三位小數點後是？",
      "en": "Three hops right from 0.009 m gives?"
    },
    "options": {
      "zh-CN": [
        "9 米",
        "0.9 米",
        "90 米",
        "0.009 米"
      ],
      "zh-TW": [
        "9 米",
        "0.9 米",
        "90 米",
        "0.009 米"
      ],
      "en": [
        "9 m",
        "0.9 m",
        "90 m",
        "0.009 m"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "0.009 × 1000 = 9。",
      "zh-TW": "0.009 × 1000 = 9。",
      "en": "0.009 × 1000 = 9."
    }
  },
  {
    "id": "P009-q8",
    "stem": {
      "zh-CN": "小数点向左移三位，相当于除以多少？",
      "zh-TW": "小數點向左移三位，相當於除以多少？",
      "en": "Three places left divides by?"
    },
    "options": {
      "zh-CN": [
        "1000",
        "100",
        "10",
        "3"
      ],
      "zh-TW": [
        "1000",
        "100",
        "10",
        "3"
      ],
      "en": [
        "1000",
        "100",
        "10",
        "3"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "每左移一位除以 10，三位就是 ÷1000。",
      "zh-TW": "每左移一位除以 10，三位就是 ÷1000。",
      "en": "Each left place is ÷10, so three is ÷1000."
    }
  },
  {
    "id": "P009-q9",
    "stem": {
      "zh-CN": "2.5 米等于多少厘米？",
      "zh-TW": "2.5 米等於多少厘米？",
      "en": "2.5 m equals how many cm?"
    },
    "options": {
      "zh-CN": [
        "250",
        "25",
        "2500",
        "0.025"
      ],
      "zh-TW": [
        "250",
        "25",
        "2500",
        "0.025"
      ],
      "en": [
        "250",
        "25",
        "2500",
        "0.025"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1 米 = 100 厘米，2.5 × 100 = 250。",
      "zh-TW": "1 米 = 100 厘米，2.5 × 100 = 250。",
      "en": "1 m = 100 cm, so 2.5 × 100 = 250."
    }
  },
  {
    "id": "P009-q10",
    "stem": {
      "zh-CN": "移动小数点会改变长度本身吗？",
      "zh-TW": "移動小數點會改變長度本身嗎？",
      "en": "Does moving the point change the length itself?"
    },
    "options": {
      "zh-CN": [
        "不会，只是换单位表达",
        "会变长",
        "会变短",
        "无法确定"
      ],
      "zh-TW": [
        "不會，只是換單位表達",
        "會變長",
        "會變短",
        "無法確定"
      ],
      "en": [
        "No, only the unit changes",
        "It gets longer",
        "It gets shorter",
        "Uncertain"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "9 毫米和 0.009 米是同一长度，只是说法不同。",
      "zh-TW": "9 毫米和 0.009 米是同一長度，只是說法不同。",
      "en": "9 mm and 0.009 m are the same length described differently."
    }
  }
];
