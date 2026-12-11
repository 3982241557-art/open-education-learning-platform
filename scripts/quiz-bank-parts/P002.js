/* P002 · 零的两层魔法：占位与放大 */
module.exports = [
  {
    "id": "P002-q1",
    "stem": {
      "zh-CN": "在 1 后面加一个 0，变成多少？",
      "zh-TW": "在 1 後面加一個 0，變成多少？",
      "en": "Add one 0 after 1:"
    },
    "options": {
      "zh-CN": [
        "10",
        "1",
        "2",
        "100"
      ],
      "zh-TW": [
        "10",
        "1",
        "2",
        "100"
      ],
      "en": [
        "10",
        "1",
        "2",
        "100"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "0 占住个位，把 1 推到十位，变成 10。",
      "zh-TW": "0 占住個位，把 1 推到十位，變成 10。",
      "en": "The 0 holds the ones place and pushes 1 to tens, making 10."
    }
  },
  {
    "id": "P002-q2",
    "stem": {
      "zh-CN": "在 1 后面加两个 0，变成多少？",
      "zh-TW": "在 1 後面加兩個 0，變成多少？",
      "en": "Add two 0s after 1:"
    },
    "options": {
      "zh-CN": [
        "100",
        "10",
        "110",
        "20"
      ],
      "zh-TW": [
        "100",
        "10",
        "110",
        "20"
      ],
      "en": [
        "100",
        "10",
        "110",
        "20"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "1 被推到百位，就是 100。",
      "zh-TW": "1 被推到百位，就是 100。",
      "en": "1 moves to hundreds, giving 100."
    }
  },
  {
    "id": "P002-q3",
    "stem": {
      "zh-CN": "零自己有没有数值？",
      "zh-TW": "零自己有沒有數值？",
      "en": "Does zero itself carry a value?"
    },
    "options": {
      "zh-CN": [
        "没有，它只占位",
        "有，等于 1",
        "有，等于 10",
        "有时有有时没有"
      ],
      "zh-TW": [
        "沒有，它只占位",
        "有，等於 1",
        "有，等於 10",
        "有時有有時沒有"
      ],
      "en": [
        "No, it only holds a place",
        "Yes, it's 1",
        "Yes, it's 10",
        "Sometimes"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "零是空，但空出一个位置给别的数字。",
      "zh-TW": "零是空，但空出一個位置給別的數字。",
      "en": "Zero is empty, but it reserves a place for others."
    }
  },
  {
    "id": "P002-q4",
    "stem": {
      "zh-CN": "价签上的 500 元，后面的两个 0 表示什么？",
      "zh-TW": "價籤上的 500 元，後面的兩個 0 表示什麼？",
      "en": "On a 500-yuan tag, what do the two 0s do?"
    },
    "options": {
      "zh-CN": [
        "把 5 推到百位，放大价值",
        "表示不要钱",
        "表示打折",
        "没有作用"
      ],
      "zh-TW": [
        "把 5 推到百位，放大價值",
        "表示不要錢",
        "表示打折",
        "沒有作用"
      ],
      "en": [
        "Push 5 to hundreds, magnifying value",
        "It's free",
        "A discount",
        "Nothing"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "两个 0 让 5 站到了百位，价值被放大。",
      "zh-TW": "兩個 0 讓 5 站到了百位，價值被放大。",
      "en": "Two zeros put 5 in the hundreds, magnifying the value."
    }
  },
  {
    "id": "P002-q5",
    "stem": {
      "zh-CN": "为什么说零是「绝对起点」？",
      "zh-TW": "為什麼說零是「絕對起點」？",
      "en": "Why is zero the absolute starting point?"
    },
    "options": {
      "zh-CN": [
        "数从零开始往上数",
        "零最大",
        "零最美",
        "零没有意义"
      ],
      "zh-TW": [
        "數從零開始往上數",
        "零最大",
        "零最美",
        "零沒有意義"
      ],
      "en": [
        "Counting starts from zero",
        "Zero is largest",
        "Zero is prettiest",
        "Zero is meaningless"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "零是所有计数的起点，像空空的果篮。",
      "zh-TW": "零是所有計數的起點，像空空的果籃。",
      "en": "Zero is where counting begins, like an empty basket."
    }
  },
  {
    "id": "P002-q6",
    "stem": {
      "zh-CN": "30 里的 0 有什么作用？",
      "zh-TW": "30 裡的 0 有什麼作用？",
      "en": "What is the 0 doing in 30?"
    },
    "options": {
      "zh-CN": [
        "占住个位，让 3 表示 3 个十",
        "让数变 0",
        "没有作用",
        "表示 3"
      ],
      "zh-TW": [
        "占住個位，讓 3 表示 3 個十",
        "讓數變 0",
        "沒有作用",
        "表示 3"
      ],
      "en": [
        "Holding ones so 3 means three tens",
        "Making it zero",
        "Nothing",
        "Meaning 3"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "0 占住个位，3 就稳稳站在十位。",
      "zh-TW": "0 占住個位，3 就穩穩站在十位。",
      "en": "The 0 holds the ones place so 3 sits in tens."
    }
  },
  {
    "id": "P002-q7",
    "stem": {
      "zh-CN": "100 和 10 相比，多出来的 0 做了什么？",
      "zh-TW": "100 和 10 相比，多出來的 0 做了什麼？",
      "en": "Compared with 10, what does the extra 0 in 100 do?"
    },
    "options": {
      "zh-CN": [
        "把 1 再往左推一位",
        "让数变小",
        "没有作用",
        "变成 0"
      ],
      "zh-TW": [
        "把 1 再往左推一位",
        "讓數變小",
        "沒有作用",
        "變成 0"
      ],
      "en": [
        "Pushes 1 one more place left",
        "Makes it smaller",
        "Nothing",
        "Turns it to 0"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "多一个 0，1 就从十位到了百位。",
      "zh-TW": "多一個 0，1 就從十位到了百位。",
      "en": "One more 0 moves 1 from tens to hundreds."
    }
  },
  {
    "id": "P002-q8",
    "stem": {
      "zh-CN": "哪个数最大？",
      "zh-TW": "哪個數最大？",
      "en": "Which is largest?"
    },
    "options": {
      "zh-CN": [
        "1000",
        "100",
        "10",
        "1"
      ],
      "zh-TW": [
        "1000",
        "100",
        "10",
        "1"
      ],
      "en": [
        "1000",
        "100",
        "10",
        "1"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "0 越多，1 站得越靠左，数值越大。",
      "zh-TW": "0 越多，1 站得越靠左，數值越大。",
      "en": "More zeros push 1 further left, so the value is larger."
    }
  },
  {
    "id": "P002-q9",
    "stem": {
      "zh-CN": "零放在一个数的最前面（如 05），会怎样？",
      "zh-TW": "零放在一個數的最前面（如 05），會怎樣？",
      "en": "A leading zero like 05 does what?"
    },
    "options": {
      "zh-CN": [
        "不改变数值",
        "变成 50",
        "变成 0",
        "变大十倍"
      ],
      "zh-TW": [
        "不改變數值",
        "變成 50",
        "變成 0",
        "變大十倍"
      ],
      "en": [
        "Doesn't change the value",
        "Becomes 50",
        "Becomes 0",
        "Ten times bigger"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "最前面的 0 没有把谁推到更高位，数值不变。",
      "zh-TW": "最前面的 0 沒有把誰推到更高位，數值不變。",
      "en": "A leading 0 pushes nothing higher, so the value is unchanged."
    }
  },
  {
    "id": "P002-q10",
    "stem": {
      "zh-CN": "下面哪个说法对？",
      "zh-TW": "下面哪個說法對？",
      "en": "Which statement is correct?"
    },
    "options": {
      "zh-CN": [
        "零既表示空，也能占位放大",
        "零只是空",
        "零只是占位",
        "零不能写在数里"
      ],
      "zh-TW": [
        "零既表示空，也能占位放大",
        "零只是空",
        "零只是占位",
        "零不能寫在數裡"
      ],
      "en": [
        "Zero means empty and amplifies by placeholding",
        "Zero is only empty",
        "Zero only holds a place",
        "Zero can't appear in numbers"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "空与占位是零的两层魔法。",
      "zh-TW": "空與占位是零的兩層魔法。",
      "en": "Empty and placeholder are zero's two powers."
    }
  }
];
