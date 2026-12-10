module.exports = [
  {
    "id": "P002-q1",
    "stem": {
      "zh-CN": "|−7| 等于多少？",
      "zh-TW": "|−7| 等於多少？",
      "en": "What is |−7|?"
    },
    "options": {
      "zh-CN": [
        "−7",
        "0",
        "7",
        "±7"
      ],
      "zh-TW": [
        "−7",
        "0",
        "7",
        "±7"
      ],
      "en": [
        "−7",
        "0",
        "7",
        "±7"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "−7 离 0 有 7 格，距离不带符号，所以是 7。",
      "zh-TW": "−7 離 0 有 7 格，距離不帶符號，所以是 7。",
      "en": "−7 is 7 steps from 0, and distance has no sign, so 7."
    }
  },
  {
    "id": "P002-q2",
    "stem": {
      "zh-CN": "|3 − 8| 等于多少？",
      "zh-TW": "|3 − 8| 等於多少？",
      "en": "What is |3 − 8|?"
    },
    "options": {
      "zh-CN": [
        "11",
        "−5",
        "5",
        "3"
      ],
      "zh-TW": [
        "11",
        "−5",
        "5",
        "3"
      ],
      "en": [
        "11",
        "−5",
        "5",
        "3"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "先算括号里：3 − 8 = −5，再取绝对值 |−5| = 5。",
      "zh-TW": "先算括號裡：3 − 8 = −5，再取絕對值 |−5| = 5。",
      "en": "First 3 − 8 = −5, then |−5| = 5."
    }
  },
  {
    "id": "P002-q3",
    "stem": {
      "zh-CN": "下面哪个说法正确？",
      "zh-TW": "下面哪個說法正確？",
      "en": "Which statement is correct?"
    },
    "options": {
      "zh-CN": [
        "绝对值可以是负数",
        "绝对值一定不是负数",
        "只有正数有绝对值",
        "绝对值等于原数"
      ],
      "zh-TW": [
        "絕對值可以是負數",
        "絕對值一定不是負數",
        "只有正數有絕對值",
        "絕對值等於原數"
      ],
      "en": [
        "Absolute value can be negative",
        "Absolute value is never negative",
        "Only positive numbers have it",
        "It always equals the number"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "绝对值是距离，距离最小是 0，不会是负数。",
      "zh-TW": "絕對值是距離，距離最小是 0，不會是負數。",
      "en": "Absolute value is a distance, at least 0, never negative."
    }
  },
  {
    "id": "P002-q4",
    "stem": {
      "zh-CN": "小红向东走 4 米，再向西走 6 米。她一共走了多少米？",
      "zh-TW": "小紅向東走 4 米，再向西走 6 米。她一共走了多少米？",
      "en": "Xiaohong walks 4 m east, then 6 m west. How far did she walk in total?"
    },
    "options": {
      "zh-CN": [
        "2 米",
        "10 米",
        "−2 米",
        "6 米"
      ],
      "zh-TW": [
        "2 米",
        "10 米",
        "−2 米",
        "6 米"
      ],
      "en": [
        "2 m",
        "10 m",
        "−2 m",
        "6 m"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "总路程看绝对值：|4| + |−6| = 10 米；净位置才是 4 − 6 = −2。",
      "zh-TW": "總路程看絕對值：|4| + |−6| = 10 米；淨位置才是 4 − 6 = −2。",
      "en": "Total distance uses absolute values: |4| + |−6| = 10 m; the net position is 4 − 6 = −2."
    }
  },
  {
    "id": "P002-q5",
    "stem": {
      "zh-CN": "如果 |x| = 5，x 可能是几？",
      "zh-TW": "如果 |x| = 5，x 可能是幾？",
      "en": "If |x| = 5, what can x be?"
    },
    "options": {
      "zh-CN": [
        "只有 5",
        "只有 −5",
        "5 或 −5",
        "0"
      ],
      "zh-TW": [
        "只有 5",
        "只有 −5",
        "5 或 −5",
        "0"
      ],
      "en": [
        "Only 5",
        "Only −5",
        "5 or −5",
        "0"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "离 0 有 5 格的数有两个：5 和 −5。",
      "zh-TW": "離 0 有 5 格的數有兩個：5 和 −5。",
      "en": "Two numbers are 5 steps from 0: 5 and −5."
    }
  },
  {
    "id": "P002-q6",
    "stem": {
      "zh-CN": "温度 −4°C 和 −9°C，哪个更冷？",
      "zh-TW": "溫度 −4°C 和 −9°C，哪個更冷？",
      "en": "Which is colder, −4°C or −9°C?"
    },
    "options": {
      "zh-CN": [
        "−4°C",
        "−9°C",
        "一样冷",
        "无法判断"
      ],
      "zh-TW": [
        "−4°C",
        "−9°C",
        "一樣冷",
        "無法判斷"
      ],
      "en": [
        "−4°C",
        "−9°C",
        "Equally cold",
        "Cannot tell"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "−9 比 −4 更小，温度更低就更冷。绝对值更大，离 0 更远。",
      "zh-TW": "−9 比 −4 更小，溫度更低就更冷。絕對值更大，離 0 更遠。",
      "en": "−9 is smaller than −4, so colder. Its absolute value is larger, farther from 0."
    }
  },
  {
    "id": "P002-q7",
    "stem": {
      "zh-CN": "|−2| + |−3| 等于多少？",
      "zh-TW": "|−2| + |−3| 等於多少？",
      "en": "What is |−2| + |−3|?"
    },
    "options": {
      "zh-CN": [
        "−5",
        "5",
        "1",
        "−1"
      ],
      "zh-TW": [
        "−5",
        "5",
        "1",
        "−1"
      ],
      "en": [
        "−5",
        "5",
        "1",
        "−1"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "先各自取绝对值：2 + 3 = 5。",
      "zh-TW": "先各自取絕對值：2 + 3 = 5。",
      "en": "Take absolute values first: 2 + 3 = 5."
    }
  },
  {
    "id": "P002-q8",
    "stem": {
      "zh-CN": "哪两个数的绝对值相等？",
      "zh-TW": "哪兩個數的絕對值相等？",
      "en": "Which two numbers have equal absolute values?"
    },
    "options": {
      "zh-CN": [
        "3 和 6",
        "−3 和 3",
        "0 和 3",
        "−6 和 3"
      ],
      "zh-TW": [
        "3 和 6",
        "−3 和 3",
        "0 和 3",
        "−6 和 3"
      ],
      "en": [
        "3 and 6",
        "−3 and 3",
        "0 and 3",
        "−6 and 3"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "−3 和 3 都离 0 有 3 格，绝对值相等。",
      "zh-TW": "−3 和 3 都離 0 有 3 格，絕對值相等。",
      "en": "Both −3 and 3 are 3 steps from 0, so their absolute values are equal."
    }
  },
  {
    "id": "P002-q9",
    "stem": {
      "zh-CN": "「净位置」和「总路程」的区别，最贴切的是？",
      "zh-TW": "「淨位置」和「總路程」的區別，最貼切的是？",
      "en": "What best distinguishes net position from total distance?"
    },
    "options": {
      "zh-CN": [
        "没有区别",
        "净位置带方向，总路程只看大小",
        "总路程一定更小",
        "净位置一定为正"
      ],
      "zh-TW": [
        "沒有區別",
        "淨位置帶方向，總路程只看大小",
        "總路程一定更小",
        "淨位置一定為正"
      ],
      "en": [
        "No difference",
        "Net position has direction; total distance is just size",
        "Total distance is always smaller",
        "Net position is always positive"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "净位置是带符号的和，总路程是绝对值之和。",
      "zh-TW": "淨位置是帶符號的和，總路程是絕對值之和。",
      "en": "Net position is the signed sum; total distance is the sum of absolute values."
    }
  },
  {
    "id": "P002-q10",
    "stem": {
      "zh-CN": "在数轴上，一个数到 −1 的距离可以写成？",
      "zh-TW": "在數軸上，一個數到 −1 的距離可以寫成？",
      "en": "On the number line, the distance from x to −1 can be written as?"
    },
    "options": {
      "zh-CN": [
        "x − 1",
        "x + 1",
        "|x + 1|",
        "|x − 1|"
      ],
      "zh-TW": [
        "x − 1",
        "x + 1",
        "|x + 1|",
        "|x − 1|"
      ],
      "en": [
        "x − 1",
        "x + 1",
        "|x + 1|",
        "|x − 1|"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "两点距离是差的绝对值：|x − (−1)| = |x + 1|。",
      "zh-TW": "兩點距離是差的絕對值：|x − (−1)| = |x + 1|。",
      "en": "Distance is the absolute value of the difference: |x − (−1)| = |x + 1|."
    }
  }
];
