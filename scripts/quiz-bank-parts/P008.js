/* P008 · 割补平移：把怪图形变成长方形 */
module.exports = [
  {
    "id": "P008-q1",
    "stem": {
      "zh-CN": "平移之后，图形的大小和形状会怎样？",
      "zh-TW": "平移之後，圖形的大小和形狀會怎樣？",
      "en": "After a translation, size and shape?"
    },
    "options": {
      "zh-CN": [
        "都不变",
        "变大",
        "变小",
        "变形"
      ],
      "zh-TW": [
        "都不變",
        "變大",
        "變小",
        "變形"
      ],
      "en": [
        "Both unchanged",
        "Bigger",
        "Smaller",
        "Distorted"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "平移只挪位置，大小与形状一字不动。",
      "zh-TW": "平移只挪位置，大小與形狀一字不動。",
      "en": "Translation only moves it; size and shape stay."
    }
  },
  {
    "id": "P008-q2",
    "stem": {
      "zh-CN": "割补前后，面积有什么关系？",
      "zh-TW": "割補前後，面積有什麼關係？",
      "en": "Before and after cut-and-fill, the area is?"
    },
    "options": {
      "zh-CN": [
        "相等",
        "变大",
        "变小",
        "不确定"
      ],
      "zh-TW": [
        "相等",
        "變大",
        "變小",
        "不確定"
      ],
      "en": [
        "Equal",
        "Larger",
        "Smaller",
        "Uncertain"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "切下的块正好填入缺口，总面积不变。",
      "zh-TW": "切下的塊正好填入缺口，總面積不變。",
      "en": "The cut piece exactly fills the gap, so the total is unchanged."
    }
  },
  {
    "id": "P008-q3",
    "stem": {
      "zh-CN": "拼成长 6、宽 4 的长方形，面积是多少？",
      "zh-TW": "拼成長 6、寬 4 的長方形，面積是多少？",
      "en": "A 6-by-4 rectangle has area?"
    },
    "options": {
      "zh-CN": [
        "10",
        "20",
        "24",
        "12"
      ],
      "zh-TW": [
        "10",
        "20",
        "24",
        "12"
      ],
      "en": [
        "10",
        "20",
        "24",
        "12"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "长方形面积 = 长 × 宽 = 6 × 4 = 24。",
      "zh-TW": "長方形面積 = 長 × 寬 = 6 × 4 = 24。",
      "en": "Area = length × width = 6 × 4 = 24."
    }
  },
  {
    "id": "P008-q4",
    "stem": {
      "zh-CN": "为什么要沿网格线切？",
      "zh-TW": "為什麼要沿網格線切？",
      "en": "Why cut along grid lines?"
    },
    "options": {
      "zh-CN": [
        "好对齐、好拼合",
        "更好看",
        "更有挑战",
        "没有原因"
      ],
      "zh-TW": [
        "好對齊、好拼合",
        "更好看",
        "更有挑戰",
        "沒有原因"
      ],
      "en": [
        "Easy to align and fit",
        "Looks nicer",
        "More challenging",
        "No reason"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "网格线让切下的块与缺口边对边吻合。",
      "zh-TW": "網格線讓切下的塊與缺口邊對邊吻合。",
      "en": "Grid lines make the cut piece match the gap edge to edge."
    }
  },
  {
    "id": "P008-q5",
    "stem": {
      "zh-CN": "不规则图形的面积，最聪明的思路是？",
      "zh-TW": "不規則圖形的面積，最聰明的思路是？",
      "en": "The smartest route for an irregular area?"
    },
    "options": {
      "zh-CN": [
        "转化成规则图形",
        "硬数格子",
        "猜一个数",
        "放弃"
      ],
      "zh-TW": [
        "轉化成規則圖形",
        "硬數格子",
        "猜一個數",
        "放棄"
      ],
      "en": [
        "Convert to a regular shape",
        "Count every square",
        "Guess",
        "Give up"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "转化后直接用公式，又快又准。",
      "zh-TW": "轉化後直接用公式，又快又準。",
      "en": "After conversion a formula gives it quickly and exactly."
    }
  },
  {
    "id": "P008-q6",
    "stem": {
      "zh-CN": "拼合时长方形长 8、宽 5，面积是？",
      "zh-TW": "拼合時長方形長 8、寬 5，面積是？",
      "en": "If the rectangle is 8 by 5, its area is?"
    },
    "options": {
      "zh-CN": [
        "13",
        "40",
        "26",
        "16"
      ],
      "zh-TW": [
        "13",
        "40",
        "26",
        "16"
      ],
      "en": [
        "13",
        "40",
        "26",
        "16"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "8 × 5 = 40。",
      "zh-TW": "8 × 5 = 40。",
      "en": "8 × 5 = 40."
    }
  },
  {
    "id": "P008-q7",
    "stem": {
      "zh-CN": "平移时把图形翻转了，行不行？",
      "zh-TW": "平移時把圖形翻轉了，行不行？",
      "en": "Is flipping during a slide allowed?"
    },
    "options": {
      "zh-CN": [
        "不行，要保持不翻转",
        "可以",
        "必须翻转",
        "都可以"
      ],
      "zh-TW": [
        "不行，要保持不翻轉",
        "可以",
        "必須翻轉",
        "都可以"
      ],
      "en": [
        "No, keep it unflipped",
        "Yes",
        "Must flip",
        "Either"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "平移保持原样，翻转是另一种变换。",
      "zh-TW": "平移保持原樣，翻轉是另一種變換。",
      "en": "Translation keeps it as is; flipping is a different move."
    }
  },
  {
    "id": "P008-q8",
    "stem": {
      "zh-CN": "一个 24 平方厘米的图形，割补后还是多少？",
      "zh-TW": "一個 24 平方厘米的圖形，割補後還是多少？",
      "en": "A 24 cm² shape after cut-and-fill is?"
    },
    "options": {
      "zh-CN": [
        "24",
        "12",
        "48",
        "不确定"
      ],
      "zh-TW": [
        "24",
        "12",
        "48",
        "不確定"
      ],
      "en": [
        "24",
        "12",
        "48",
        "Uncertain"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "面积守恒，仍是 24 平方厘米。",
      "zh-TW": "面積守恆，仍是 24 平方厘米。",
      "en": "Area is conserved: still 24 cm²."
    }
  },
  {
    "id": "P008-q9",
    "stem": {
      "zh-CN": "数格子估算曲线图形，问题在哪？",
      "zh-TW": "數格子估算曲線圖形，問題在哪？",
      "en": "What is wrong with counting squares on a curved shape?"
    },
    "options": {
      "zh-CN": [
        "边界残缺难数清",
        "格子太小",
        "颜色不对",
        "没有格子"
      ],
      "zh-TW": [
        "邊界殘缺難數清",
        "格子太小",
        "顏色不對",
        "沒有格子"
      ],
      "en": [
        "Broken edges are hard to count",
        "Squares too small",
        "Wrong colour",
        "No squares"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "边缘的半格、残格很难数准，容易出错。",
      "zh-TW": "邊緣的半格、殘格很難數準，容易出錯。",
      "en": "Half and partial squares at the edge are easy to miscount."
    }
  },
  {
    "id": "P008-q10",
    "stem": {
      "zh-CN": "转化的核心思想是？",
      "zh-TW": "轉化的核心思想是？",
      "en": "The core idea of conversion?"
    },
    "options": {
      "zh-CN": [
        "把不会的变成会的",
        "把会的变难",
        "多算几遍",
        "换一道题"
      ],
      "zh-TW": [
        "把不會的變成會的",
        "把會的變難",
        "多算幾遍",
        "換一道題"
      ],
      "en": [
        "Turn the unknown into the known",
        "Make easy things hard",
        "Compute more times",
        "Switch problems"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "把陌生问题变形成熟悉的形状。",
      "zh-TW": "把陌生問題變形成熟悉的形狀。",
      "en": "Reshape an unfamiliar problem into a familiar one."
    }
  }
];
