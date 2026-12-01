module.exports = [
{
      id: "006-q9",
      stem: {
        "zh-CN": "在科学计数法里做乘法，指数应该怎么运算？",
        "zh-TW": "在科學計數法裡做乘法，指數應該怎麼運算？",
        en: "When multiplying in scientific notation, how do the exponents combine?",
      },
      options: {
        "zh-CN": ["指数相加", "指数相减", "指数相乘", "指数不变"],
        "zh-TW": ["指數相加", "指數相減", "指數相乘", "指數不變"],
        en: ["The exponents are added", "The exponents are subtracted", "The exponents are multiplied", "The exponents stay the same"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(10^m \times 10^n = 10^{m+n}\)，指数相加。数指数本身也在做加法运算。",
        "zh-TW": "\(10^m \times 10^n = 10^{m+n}\)，指數相加。數指數本身也在做加法運算。",
        en: "Ten to the m times ten to the n equals ten to the sum, so exponents add. Working with powers of ten is itself an act of addition.",
      },
    },
    {
      id: "006-q10",
      stem: {
        "zh-CN": "为什么视频认为「看清数量级」比「记住每一位数字」更有价值？",
        "zh-TW": "為什麼影片認為「看清數量級」比「記住每一位數字」更有價值？",
        en: "Why does the video hold that seeing the order of magnitude matters more than memorising every digit?",
      },
      options: {
        "zh-CN": ["因为精确计算的成本太高", "因为数量级决定了判断的方向，而精确位只在最后一步才重要", "因为小数点会移动", "因为科学计数法只能用于大数"],
        "zh-TW": ["因為精確計算的成本太高", "因為數量級決定了判斷的方向，而精確位只在最後一步才重要", "因為小數點會移動", "因為科學計數法只能用於大數"],
        en: ["Because exact computation costs too much", "Because the order of magnitude settles the direction of a judgement, while the precise digits matter only at the final step", "Because the decimal point shifts", "Because scientific notation only handles large numbers"],
      },
      answer: 1,
      explain: {
        "zh-CN": "多数判断在量级层面就已经确定。把注意力放在数量级上，等级感和判断力同时被训练。",
        "zh-TW": "多數判斷在量級層面就已經確定。把注意力放在數量級上，等級感和判斷力同時被訓練。",
        en: "Most judgements are already settled at the level of magnitude. Attending to the order of magnitude trains both a sense of scale and a capacity for judgement.",
      },
    },
];
