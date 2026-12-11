/* P006 · 十进制：位置一变，大小十倍 */
module.exports = [
  {
    "id": "P006-q1",
    "stem": {
      "zh-CN": "在 235 中，数字 3 表示多少？",
      "zh-TW": "在 235 中，數字 3 表示多少？",
      "en": "In 235, what does the digit 3 stand for?"
    },
    "options": {
      "zh-CN": [
        "3",
        "30",
        "300",
        "0.3"
      ],
      "zh-TW": [
        "3",
        "30",
        "300",
        "0.3"
      ],
      "en": [
        "3",
        "30",
        "300",
        "0.3"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "3 在十位，表示 3 个十，也就是 30。",
      "zh-TW": "3 在十位，表示 3 個十，也就是 30。",
      "en": "The 3 sits in the tens place, so it means 30."
    }
  },
  {
    "id": "P006-q2",
    "stem": {
      "zh-CN": "10 个「1」可以打包成什么？",
      "zh-TW": "10 個「1」可以打包成什麼？",
      "en": "Ten ones pack into what?"
    },
    "options": {
      "zh-CN": [
        "1 个十",
        "1 个百",
        "10 个百",
        "100 个十"
      ],
      "zh-TW": [
        "1 個十",
        "1 個百",
        "10 個百",
        "100 個十"
      ],
      "en": [
        "One ten",
        "One hundred",
        "Ten hundreds",
        "A hundred tens"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "满十进一：10 个一正好是 1 个十。",
      "zh-TW": "滿十進一：10 個一正好是 1 個十。",
      "en": "Ten ones make exactly one ten."
    }
  },
  {
    "id": "P006-q3",
    "stem": {
      "zh-CN": "同样的数字往左挪一位，代表的数量变成几倍？",
      "zh-TW": "同樣的數字往左挪一位，代表的數量變成幾倍？",
      "en": "Moving a digit one place left multiplies its value by?"
    },
    "options": {
      "zh-CN": [
        "2 倍",
        "10 倍",
        "100 倍",
        "不变"
      ],
      "zh-TW": [
        "2 倍",
        "10 倍",
        "100 倍",
        "不變"
      ],
      "en": [
        "2×",
        "10×",
        "100×",
        "Unchanged"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "十进制每挪一位差 10 倍。",
      "zh-TW": "十進制每挪一位差 10 倍。",
      "en": "In base ten each place is ten times the last."
    }
  },
  {
    "id": "P006-q4",
    "stem": {
      "zh-CN": "2 个百加 3 个十加 5 个一是多少？",
      "zh-TW": "2 個百加 3 個十加 5 個一是多少？",
      "en": "Two hundreds + three tens + five ones equals?"
    },
    "options": {
      "zh-CN": [
        "235",
        "253",
        "325",
        "523"
      ],
      "zh-TW": [
        "235",
        "253",
        "325",
        "523"
      ],
      "en": [
        "235",
        "253",
        "325",
        "523"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "200 + 30 + 5 = 235。",
      "zh-TW": "200 + 30 + 5 = 235。",
      "en": "200 + 30 + 5 = 235."
    }
  },
  {
    "id": "P006-q5",
    "stem": {
      "zh-CN": "为什么只需要 10 个数字符号？",
      "zh-TW": "為什麼只需要 10 個數字符號？",
      "en": "Why are ten digit symbols enough?"
    },
    "options": {
      "zh-CN": [
        "因为位置可以区分大小",
        "因为手指有十根",
        "因为数字很小",
        "因为只能数到十"
      ],
      "zh-TW": [
        "因為位置可以區分大小",
        "因為手指有十根",
        "因為數字很小",
        "因為只能數到十"
      ],
      "en": [
        "Because position distinguishes values",
        "Because we have ten fingers",
        "Because numbers are small",
        "Because we can only count to ten"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "符号加上位置，就能组合出任意大的数，手指只是巧合的来历。",
      "zh-TW": "符號加上位置，就能組合出任意大的數，手指只是巧合的來歷。",
      "en": "Symbols plus position give any number; fingers are just the origin story."
    }
  },
  {
    "id": "P006-q6",
    "stem": {
      "zh-CN": "在 808 中，两个 8 表示的一样多吗？",
      "zh-TW": "在 808 中，兩個 8 表示的一樣多嗎？",
      "en": "In 808, do the two 8s mean the same?"
    },
    "options": {
      "zh-CN": [
        "一样",
        "不一样，左边的更大",
        "不一样，右边的更大",
        "都是 0"
      ],
      "zh-TW": [
        "一樣",
        "不一樣，左邊的更大",
        "不一樣，右邊的更大",
        "都是 0"
      ],
      "en": [
        "Same",
        "No, the left one is bigger",
        "No, the right one is bigger",
        "Both zero"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "左边的 8 在百位是 800，右边的 8 在个位只是 8。",
      "zh-TW": "左邊的 8 在百位是 800，右邊的 8 在個位只是 8。",
      "en": "The left 8 is 800, the right 8 is only 8."
    }
  },
  {
    "id": "P006-q7",
    "stem": {
      "zh-CN": "个位上的「盒子」里最多放几颗？",
      "zh-TW": "個位上的「盒子」裡最多放幾顆？",
      "en": "How many fit in the ones box before packing?"
    },
    "options": {
      "zh-CN": [
        "9",
        "10",
        "1",
        "100"
      ],
      "zh-TW": [
        "9",
        "10",
        "1",
        "100"
      ],
      "en": [
        "9",
        "10",
        "1",
        "100"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "满 10 就要打包进十位，所以个位最多留 9。",
      "zh-TW": "滿 10 就要打包進十位，所以個位最多留 9。",
      "en": "At ten you regroup, so the ones place keeps at most 9."
    }
  },
  {
    "id": "P006-q8",
    "stem": {
      "zh-CN": "1000 里有几个百？",
      "zh-TW": "1000 裡有幾個百？",
      "en": "How many hundreds are in 1000?"
    },
    "options": {
      "zh-CN": [
        "10",
        "100",
        "1",
        "1000"
      ],
      "zh-TW": [
        "10",
        "100",
        "1",
        "1000"
      ],
      "en": [
        "10",
        "100",
        "1",
        "1000"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1000 ÷ 100 = 10，即 10 个百。",
      "zh-TW": "1000 ÷ 100 = 10，即 10 個百。",
      "en": "1000 ÷ 100 = 10 hundreds."
    }
  },
  {
    "id": "P006-q9",
    "stem": {
      "zh-CN": "位置制最大的好处是？",
      "zh-TW": "位置制最大的好處是？",
      "en": "The biggest benefit of place value?"
    },
    "options": {
      "zh-CN": [
        "符号少也能写大数",
        "数起来更快",
        "数字更好看",
        "没有好处"
      ],
      "zh-TW": [
        "符號少也能寫大數",
        "數起來更快",
        "數字更好看",
        "沒有好處"
      ],
      "en": [
        "Few symbols write huge numbers",
        "Counting is faster",
        "Numbers look nicer",
        "No benefit"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "重复使用 10 个符号，靠位置表达大小。",
      "zh-TW": "重複使用 10 個符號，靠位置表達大小。",
      "en": "Ten symbols are reused and position carries the size."
    }
  },
  {
    "id": "P006-q10",
    "stem": {
      "zh-CN": "50 是 5 个什么？",
      "zh-TW": "50 是 5 個什麼？",
      "en": "50 is five of what?"
    },
    "options": {
      "zh-CN": [
        "5 个十",
        "5 个百",
        "5 个一",
        "5 个千"
      ],
      "zh-TW": [
        "5 個十",
        "5 個百",
        "5 個一",
        "5 個千"
      ],
      "en": [
        "Five tens",
        "Five hundreds",
        "Five ones",
        "Five thousands"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "5 在十位，就是 5 个十，等于 50。",
      "zh-TW": "5 在十位，就是 5 個十，等於 50。",
      "en": "The 5 in the tens place is five tens, which is 50."
    }
  }
];
