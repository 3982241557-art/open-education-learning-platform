module.exports = [
  {
    "id": "M049-q1",
    "stem": {
      "zh-CN": "(a + b)² 展开是？",
      "zh-TW": "(a + b)² 展開是？",
      "en": "What is (a + b)²?"
    },
    "options": {
      "zh-CN": [
        "a² + b²",
        "a² + 2ab + b²",
        "a² − 2ab + b²",
        "a² + ab + b²"
      ],
      "zh-TW": [
        "a² + b²",
        "a² + 2ab + b²",
        "a² − 2ab + b²",
        "a² + ab + b²"
      ],
      "en": [
        "a² + b²",
        "a² + 2ab + b²",
        "a² − 2ab + b²",
        "a² + ab + b²"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "两数和的平方，中间还有两块 ab，最容易漏掉的就是 2ab。",
      "zh-TW": "兩數和的平方，中間還有兩塊 ab，最容易漏掉的就是 2ab。",
      "en": "The square of a sum has two ab pieces in the middle; 2ab is the term people forget."
    }
  },
  {
    "id": "M049-q2",
    "stem": {
      "zh-CN": "为什么 (a + b)² 不等于 a² + b²？",
      "zh-TW": "為什麼 (a + b)² 不等於 a² + b²？",
      "en": "Why is (a + b)² not a² + b²?"
    },
    "options": {
      "zh-CN": [
        "因为中间还有 2ab",
        "因为平方不能展开",
        "因为 a、b 是负数",
        "因为它们相等"
      ],
      "zh-TW": [
        "因為中間還有 2ab",
        "因為平方不能展開",
        "因為 a、b 是負數",
        "因為它們相等"
      ],
      "en": [
        "Because of the 2ab in the middle",
        "Because squares don't expand",
        "Because a, b are negative",
        "Because they are equal"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "用面积图看，边长为 a+b 的正方形包含 a²、b² 和两块 ab。",
      "zh-TW": "用面積圖看，邊長為 a+b 的正方形包含 a²、b² 和兩塊 ab。",
      "en": "As an area picture, the (a+b) square holds a², b² and two ab rectangles."
    }
  },
  {
    "id": "M049-q3",
    "stem": {
      "zh-CN": "(a − b)² 展开是？",
      "zh-TW": "(a − b)² 展開是？",
      "en": "What is (a − b)²?"
    },
    "options": {
      "zh-CN": [
        "a² − b²",
        "a² − 2ab + b²",
        "a² + 2ab + b²",
        "a² − ab + b²"
      ],
      "zh-TW": [
        "a² − b²",
        "a² − 2ab + b²",
        "a² + 2ab + b²",
        "a² − ab + b²"
      ],
      "en": [
        "a² − b²",
        "a² − 2ab + b²",
        "a² + 2ab + b²",
        "a² − ab + b²"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "两数差的平方，中间项是减的 2ab，最后一项仍是加 b²。",
      "zh-TW": "兩數差的平方，中間項是減的 2ab，最後一項仍是加 b²。",
      "en": "For a difference the middle term is −2ab, but the last term is still +b²."
    }
  },
  {
    "id": "M049-q4",
    "stem": {
      "zh-CN": "a² − b² 可以分解为？",
      "zh-TW": "a² − b² 可以分解為？",
      "en": "a² − b² factors as?"
    },
    "options": {
      "zh-CN": [
        "(a − b)²",
        "(a + b)(a − b)",
        "(a + b)²",
        "a(a − b)"
      ],
      "zh-TW": [
        "(a − b)²",
        "(a + b)(a − b)",
        "(a + b)²",
        "a(a − b)"
      ],
      "en": [
        "(a − b)²",
        "(a + b)(a − b)",
        "(a + b)²",
        "a(a − b)"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "平方差公式：两个平方相减，等于和乘差。",
      "zh-TW": "平方差公式：兩個平方相減，等於和乘差。",
      "en": "Difference of squares: sum times difference."
    }
  },
  {
    "id": "M049-q5",
    "stem": {
      "zh-CN": "正方形菜地一边加长 2 米，另一边缩短 2 米，面积会？",
      "zh-TW": "正方形菜地一邊加長 2 米，另一邊縮短 2 米，面積會？",
      "en": "A square field, one side +2 m and the other −2 m, has area?"
    },
    "options": {
      "zh-CN": [
        "不变",
        "变小 4",
        "变大 4",
        "变为 0"
      ],
      "zh-TW": [
        "不變",
        "變小 4",
        "變大 4",
        "變為 0"
      ],
      "en": [
        "Unchanged",
        "Smaller by 4",
        "Larger by 4",
        "Zero"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "(x+2)(x−2) = x² − 4，比原来少 4。",
      "zh-TW": "(x+2)(x−2) = x² − 4，比原來少 4。",
      "en": "(x+2)(x−2) = x² − 4, four less than before."
    }
  },
  {
    "id": "M049-q6",
    "stem": {
      "zh-CN": "计算 (x + 3)² 时，最容易漏掉哪一项？",
      "zh-TW": "計算 (x + 3)² 時，最容易漏掉哪一項？",
      "en": "In (x + 3)², which term is most often missed?"
    },
    "options": {
      "zh-CN": [
        "x²",
        "9",
        "6x",
        "3x"
      ],
      "zh-TW": [
        "x²",
        "9",
        "6x",
        "3x"
      ],
      "en": [
        "x²",
        "9",
        "6x",
        "3x"
      ]
    },
    "answer": 2,
    "explain": {
      "zh-CN": "中间项 2·x·3 = 6x 最容易被忽略。",
      "zh-TW": "中間項 2·x·3 = 6x 最容易被忽略。",
      "en": "The middle term 2·x·3 = 6x is the usual victim."
    }
  },
  {
    "id": "M049-q7",
    "stem": {
      "zh-CN": "(x + 5)(x − 5) 等于？",
      "zh-TW": "(x + 5)(x − 5) 等於？",
      "en": "What is (x + 5)(x − 5)?"
    },
    "options": {
      "zh-CN": [
        "x² + 25",
        "x² − 25",
        "x² − 10x + 25",
        "x² + 10x − 25"
      ],
      "zh-TW": [
        "x² + 25",
        "x² − 25",
        "x² − 10x + 25",
        "x² + 10x − 25"
      ],
      "en": [
        "x² + 25",
        "x² − 25",
        "x² − 10x + 25",
        "x² + 10x − 25"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "和乘差就是平方差：x² − 5² = x² − 25。",
      "zh-TW": "和乘差就是平方差：x² − 5² = x² − 25。",
      "en": "Sum times difference gives the difference of squares: x² − 25."
    }
  },
  {
    "id": "M049-q8",
    "stem": {
      "zh-CN": "用面积图理解乘法公式，好处是？",
      "zh-TW": "用面積圖理解乘法公式，好處是？",
      "en": "Why use an area picture for these formulas?"
    },
    "options": {
      "zh-CN": [
        "能看见每一块，不容易漏项",
        "算得更慢",
        "不用公式",
        "只适合几何"
      ],
      "zh-TW": [
        "能看見每一塊，不容易漏項",
        "算得更慢",
        "不用公式",
        "只適合幾何"
      ],
      "en": [
        "You see every piece, so nothing is missed",
        "It is slower",
        "No formula needed",
        "Geometry only"
      ]
    },
    "answer": 0,
    "explain": {
      "zh-CN": "把每一项对应成一块面积，漏了哪块一眼就能看出来。",
      "zh-TW": "把每一項對應成一塊面積，漏了哪塊一眼就能看出來。",
      "en": "Mapping each term to a piece makes a missing one obvious."
    }
  },
  {
    "id": "M049-q9",
    "stem": {
      "zh-CN": "(2x + 1)² 展开是？",
      "zh-TW": "(2x + 1)² 展開是？",
      "en": "What is (2x + 1)²?"
    },
    "options": {
      "zh-CN": [
        "4x² + 1",
        "4x² + 4x + 1",
        "2x² + 4x + 1",
        "4x² + 2x + 1"
      ],
      "zh-TW": [
        "4x² + 1",
        "4x² + 4x + 1",
        "2x² + 4x + 1",
        "4x² + 2x + 1"
      ],
      "en": [
        "4x² + 1",
        "4x² + 4x + 1",
        "2x² + 4x + 1",
        "4x² + 2x + 1"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "(2x)² + 2·2x·1 + 1² = 4x² + 4x + 1。",
      "zh-TW": "(2x)² + 2·2x·1 + 1² = 4x² + 4x + 1。",
      "en": "(2x)² + 2·2x·1 + 1² = 4x² + 4x + 1."
    }
  },
  {
    "id": "M049-q10",
    "stem": {
      "zh-CN": "下列哪个是「完全平方」？",
      "zh-TW": "下列哪個是「完全平方」？",
      "en": "Which is a perfect square?"
    },
    "options": {
      "zh-CN": [
        "x² + 4",
        "x² + 4x + 4",
        "x² + 2x + 4",
        "x² − 4"
      ],
      "zh-TW": [
        "x² + 4",
        "x² + 4x + 4",
        "x² + 2x + 4",
        "x² − 4"
      ],
      "en": [
        "x² + 4",
        "x² + 4x + 4",
        "x² + 2x + 4",
        "x² − 4"
      ]
    },
    "answer": 1,
    "explain": {
      "zh-CN": "x² + 4x + 4 = (x + 2)²，正好是和的平方。",
      "zh-TW": "x² + 4x + 4 = (x + 2)²，正好是和的平方。",
      "en": "x² + 4x + 4 = (x + 2)², exactly a square of a sum."
    }
  }
];
