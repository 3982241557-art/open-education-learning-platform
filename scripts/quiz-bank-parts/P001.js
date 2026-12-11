/* P001 · 一一对应：不用数数也能比多少 */
module.exports = [
  {
    "id": "P001-q1",
    "stem": {
      "zh-CN": "每个人坐一把椅子后，多出 2 把椅子，说明什么？",
      "zh-TW": "每個人坐一把椅子後，多出 2 把椅子，說明什麼？",
      "en": "After each kid sits, 2 chairs remain. What does that mean?"
    },
    "options": {
      "zh-CN": [
        "椅子比人多",
        "人比椅子多",
        "一样多",
        "无法判断"
      ],
      "zh-TW": [
        "椅子比人多",
        "人比椅子多",
        "一樣多",
        "無法判斷"
      ],
      "en": [
        "More chairs than kids",
        "More kids than chairs",
        "Equal",
        "Cannot tell"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "椅子还有剩余，说明椅子更多。",
      "zh-TW": "椅子還有剩餘，說明椅子更多。",
      "en": "Chairs are left over, so there are more chairs."
    }
  },
  {
    "id": "P001-q2",
    "stem": {
      "zh-CN": "一一对应的最大好处是？",
      "zh-TW": "一一對應的最大好處是？",
      "en": "The biggest benefit of one-to-one matching?"
    },
    "options": {
      "zh-CN": [
        "不用数数也能比多少",
        "算得更快",
        "更整齐",
        "更容易记"
      ],
      "zh-TW": [
        "不用數數也能比多少",
        "算得更快",
        "更整齊",
        "更容易記"
      ],
      "en": [
        "Compare without counting",
        "Faster arithmetic",
        "Neater",
        "Easier to remember"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "直接把两样东西配对，绕开抽象的计算。",
      "zh-TW": "直接把兩樣東西配對，繞開抽象的計算。",
      "en": "Pairing directly skips abstract calculation."
    }
  },
  {
    "id": "P001-q3",
    "stem": {
      "zh-CN": "5 个小朋友、5 把椅子，配对后会怎样？",
      "zh-TW": "5 個小朋友、5 把椅子，配對後會怎樣？",
      "en": "5 kids and 5 chairs: what happens after pairing?"
    },
    "options": {
      "zh-CN": [
        "刚好配完，一样多",
        "剩椅子",
        "剩人",
        "配不上"
      ],
      "zh-TW": [
        "剛好配完，一樣多",
        "剩椅子",
        "剩人",
        "配不上"
      ],
      "en": [
        "All matched, equal",
        "Chairs left",
        "Kids left",
        "Nothing matches"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "一个对一个正好配完，说明一样多。",
      "zh-TW": "一個對一個正好配完，說明一樣多。",
      "en": "They pair exactly, so the counts are equal."
    }
  },
  {
    "id": "P001-q4",
    "stem": {
      "zh-CN": "3 个小朋友、5 把椅子，谁更多？",
      "zh-TW": "3 個小朋友、5 把椅子，誰更多？",
      "en": "3 kids and 5 chairs: which is more?"
    },
    "options": {
      "zh-CN": [
        "椅子",
        "小朋友",
        "一样多",
        "说不清"
      ],
      "zh-TW": [
        "椅子",
        "小朋友",
        "一樣多",
        "說不清"
      ],
      "en": [
        "Chairs",
        "Kids",
        "Equal",
        "Unclear"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "每人一把后还多 2 把椅子，椅子更多。",
      "zh-TW": "每人一把後還多 2 把椅子，椅子更多。",
      "en": "Two chairs remain, so there are more chairs."
    }
  },
  {
    "id": "P001-q5",
    "stem": {
      "zh-CN": "配对过程中，什么时候说明有一方更多？",
      "zh-TW": "配對過程中，什麼時候說明有一方更多？",
      "en": "During pairing, when do you know one side is bigger?"
    },
    "options": {
      "zh-CN": [
        "有一方先没得配时",
        "数完以后",
        "颜色不同时",
        "一直都不知道"
      ],
      "zh-TW": [
        "有一方先沒得配時",
        "數完以後",
        "顏色不同時",
        "一直都不知道"
      ],
      "en": [
        "When one side runs out",
        "After counting",
        "When colours differ",
        "Never"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "先被消耗完的一方更少，另一方就更多。",
      "zh-TW": "先被消耗完的一方更少，另一方就更多。",
      "en": "The side that runs out is smaller; the other is bigger."
    }
  },
  {
    "id": "P001-q6",
    "stem": {
      "zh-CN": "4 个小朋友、4 把椅子，再加 1 个小朋友，谁多？",
      "zh-TW": "4 個小朋友、4 把椅子，再加 1 個小朋友，誰多？",
      "en": "4 kids, 4 chairs, then 1 more kid: which is more?"
    },
    "options": {
      "zh-CN": [
        "小朋友",
        "椅子",
        "一样多",
        "无法判断"
      ],
      "zh-TW": [
        "小朋友",
        "椅子",
        "一樣多",
        "無法判斷"
      ],
      "en": [
        "Kids",
        "Chairs",
        "Equal",
        "Cannot tell"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "5 人 4 椅，椅子不够，小朋友更多。",
      "zh-TW": "5 人 4 椅，椅子不夠，小朋友更多。",
      "en": "5 kids, 4 chairs: kids are left over."
    }
  },
  {
    "id": "P001-q7",
    "stem": {
      "zh-CN": "为什么一一对应能避免出错？",
      "zh-TW": "為什麼一一對應能避免出錯？",
      "en": "Why does one-to-one matching avoid mistakes?"
    },
    "options": {
      "zh-CN": [
        "不用一次记住两个数",
        "因为很快",
        "因为好看",
        "因为没有数字"
      ],
      "zh-TW": [
        "不用一次記住兩個數",
        "因為很快",
        "因為好看",
        "因為沒有數字"
      ],
      "en": [
        "You don't juggle two counts at once",
        "Because it's fast",
        "Because it looks nice",
        "Because there are no numbers"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "大脑只需处理一对一的配对，不必同时点数两组。",
      "zh-TW": "大腦只需處理一對一的配對，不必同時點數兩組。",
      "en": "The brain handles one pair at a time instead of two counts at once."
    }
  },
  {
    "id": "P001-q8",
    "stem": {
      "zh-CN": "6 本书、4 个书架，一本书占一格，会剩下什么？",
      "zh-TW": "6 本書、4 個書架，一本書占一格，會剩下什麼？",
      "en": "6 books into 4 shelves, one book per slot: what remains?"
    },
    "options": {
      "zh-CN": [
        "2 本书",
        "2 个书架",
        "没有剩",
        "4 本书"
      ],
      "zh-TW": [
        "2 本書",
        "2 個書架",
        "沒有剩",
        "4 本書"
      ],
      "en": [
        "2 books",
        "2 shelves",
        "Nothing",
        "4 books"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "6 − 4 = 2，还剩 2 本书没处放。",
      "zh-TW": "6 − 4 = 2，還剩 2 本書沒處放。",
      "en": "6 − 4 = 2, so 2 books have no slot."
    }
  },
  {
    "id": "P001-q9",
    "stem": {
      "zh-CN": "一一对应时，如果两边都不剩，说明？",
      "zh-TW": "一一對應時，如果兩邊都不剩，說明？",
      "en": "If nothing is left on either side, then?"
    },
    "options": {
      "zh-CN": [
        "两边一样多",
        "左边多",
        "右边多",
        "配错了"
      ],
      "zh-TW": [
        "兩邊一樣多",
        "左邊多",
        "右邊多",
        "配錯了"
      ],
      "en": [
        "Both are equal",
        "Left is more",
        "Right is more",
        "Mismatched"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "全部成对，数量相等。",
      "zh-TW": "全部成對，數量相等。",
      "en": "All paired up means equal counts."
    }
  },
  {
    "id": "P001-q10",
    "stem": {
      "zh-CN": "下面哪种情况最适合用一一对应？",
      "zh-TW": "下面哪種情況最適合用一一對應？",
      "en": "Which case suits one-to-one matching best?"
    },
    "options": {
      "zh-CN": [
        "比较一筐苹果和一筐梨谁多",
        "算 23 + 45",
        "画一个三角形",
        "背乘法口诀"
      ],
      "zh-TW": [
        "比較一筐蘋果和一筐梨誰多",
        "算 23 + 45",
        "畫一個三角形",
        "背乘法口訣"
      ],
      "en": [
        "Comparing apples and pears",
        "Computing 23 + 45",
        "Drawing a triangle",
        "Reciting times tables"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "比多少正是配对最擅长的场景。",
      "zh-TW": "比多少正是配對最擅長的場景。",
      "en": "Comparing counts is exactly what pairing does best."
    }
  }
];
