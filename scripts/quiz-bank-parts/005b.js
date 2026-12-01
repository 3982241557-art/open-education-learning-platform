module.exports = [
{
      id: "005-q6",
      stem: {
        "zh-CN": "有理数和无理数相加，结果可能是什么？",
        "zh-TW": "有理數和無理數相加，結果可能是什麼？",
        en: "Adding a rational number to an irrational number can yield what?",
      },
      options: {
        "zh-CN": ["一定是无理数", "一定是有理数", "可能是有理数也可能无理数", "一定是整数"],
        "zh-TW": ["一定是無理數", "一定是有理數", "可能是有理數也可能無理數", "一定是整數"],
        en: ["Always an irrational number", "Always a rational number", "Either a rational or an irrational number", "Always an integer"],
      },
      answer: 2,
      explain: {
        "zh-CN": "有理数加无理数一定还是无理数，因为有理部分无法消掉那个无限不循环的小数尾巴。这是实数运算的一条硬结论。",
        "zh-TW": "有理數加無理數一定還是無理數，因為有理部分無法消掉那個無限不循環的小數尾巴。這是實數運算的一條硬結論。",
        en: "A rational added to an irrational stays irrational, since the rational part cannot cancel the non-repeating tail. This is a solid theorem about the reals.",
      },
    },
    {
      id: "005-q7",
      stem: {
        "zh-CN": "以下哪个数是无理数？",
        "zh-TW": "以下哪個數是無理數？",
        en: "Which of the following numbers is irrational?",
      },
      options: {
        "zh-CN": ["0.5", "3", "0", "\(\pi\)"],
        "zh-TW": ["0.5", "3", "0", "\(\pi\)"],
        en: ["0.5", "3", "0", "Pi"],
      },
      answer: 3,
      explain: {
        "zh-CN": "0.5 是分数、3 和 0 是整数，都是有理数。圆周率的小数展开无限不循环，是标准无理数。",
        "zh-TW": "0.5 是分數、3 和 0 是整數，都是有理數。圓周率的小數展開無限不循環，是標準無理數。",
        en: "Zero point five is a fraction, while 3 and 0 are integers, all of them rational. The expansion of pi never settles into a repeating block, making it a textbook irrational.",
      },
    },
    {
      id: "005-q8",
      stem: {
        "zh-CN": "已知 \(2 < \sqrt{x} < 3\)，那么 \(x\) 的取值范围是什么？",
        "zh-TW": "已知 \(2 < \sqrt{x} < 3\)，那麼 \(x\) 的取值範圍是什麼？",
        en: "Given that the square root of x lies between 2 and 3, what range does x occupy?",
      },
      options: {
        "zh-CN": ["\(2 < x < 3\)", "\(4 < x < 9\)", "\(x < 9\)", "\(x > 4\)"],
        "zh-TW": ["\(2 < x < 3\)", "\(4 < x < 9\)", "\(x < 9\)", "\(x > 4\)"],
        en: ["Between 2 and 3", "Between 4 and 9", "Below 9", "Above 4"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两边同时平方得 \(4 < x < 9\)。在正数范围内平方保持大小关系，这一步很关键。",
        "zh-TW": "兩邊同時平方得 \(4 < x < 9\)。在正數範圍內平方保持大小關係，這一步很關鍵。",
        en: "Squaring both sides gives between 4 and 9. Squaring preserves the order on positive numbers, and that proviso is essential here.",
      },
    }
];
