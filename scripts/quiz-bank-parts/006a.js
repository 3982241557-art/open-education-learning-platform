module.exports = [
    {
      id: "006-q1",
      stem: {
        "zh-CN": "科学计数法的标准形式是什么？",
        "zh-TW": "科學計數法的標準形式是什麼？",
        en: "What is the standard form of scientific notation?",
      },
      options: {
        "zh-CN": ["\(a \times 10^n\)，其中 \(1 \le |a| < 10\)", "任何数都可以写成 \(a \times 10^n\)", "必须是整数", "只能是大于 1 的数"],
        "zh-TW": ["\(a \times 10^n\)，其中 \(1 \le |a| < 10\)", "任何數都可以寫成 \(a \times 10^n\)", "必須是整數", "只能是大於 1 的數"],
        en: ["a times ten to the n, where a lies between 1 and 10 in magnitude", "Any number may be written as a times ten to the n", "The mantissa must be an integer", "Only numbers greater than one qualify"],
      },
      answer: 0,
      explain: {
        "zh-CN": "系数部分限定在 \([1, 10)\)，指数部分才是数量级。这样表示才是唯一的，比较才有统一标准。",
        "zh-TW": "係數部分限定在 \([1, 10)\)，指數部分才是數量級。這樣表示才是唯一的，比較才有統一標準。",
        en: "The mantissa is confined to the interval from 1 to 10, leaving the exponent to carry the order of magnitude. Only then is the representation unique and comparison meaningful.",
      },
    },
    {
      id: "006-q2",
      stem: {
        "zh-CN": "把 150000 写成科学计数法，结果是什么？",
        "zh-TW": "把 150000 寫成科學計數法，結果是什麼？",
        en: "How is 150000 written in scientific notation?",
      },
      options: {
        "zh-CN": ["\(15 \times 10^4\)", "\(1.5 \times 10^5\)", "\(1.5 \times 10^6\)", "\(0.15 \times 10^6\)"],
        "zh-TW": ["\(15 \times 10^4\)", "\(1.5 \times 10^5\)", "\(1.5 \times 10^6\)", "\(0.15 \times 10^6\)"],
        en: ["15 times ten to the fourth", "1.5 times ten to the fifth", "1.5 times ten to the sixth", "0.15 times ten to the sixth"],
      },
      answer: 1,
      explain: {
        "zh-CN": "小数点左移五位得 1.5，指数记 5。移动小数点的位数就是指数的大小。",
        "zh-TW": "小數點左移五位得 1.5，指數記 5。移動小數點的位數就是指數的大小。",
        en: "Shifting the decimal point five places left gives 1.5, and the exponent records that five. The number of places moved is exactly the exponent.",
      },
    },
    {
      id: "006-q3",
      stem: {
        "zh-CN": "视频说「把庞大基数压成一个小指数」，这在计算上带来什么好处？",
        "zh-TW": "影片說「把龐大基數壓成一個小指數」，這在計算上帶來什麼好處？",
        en: "What computational benefit does compressing a huge base into a small exponent deliver?",
      },
      options: {
        "zh-CN": ["数值变得更精确", "数量级的比较变得直观，不必写出全部零", "可以直接读出每一位数字", "可以省掉乘法"],
        "zh-TW": ["數值變得更精確", "數量級的比較變得直觀，不必寫出全部零", "可以直接讀出每一位數字", "可以省掉乘法"],
        en: ["The values become more precise", "Comparing orders of magnitude becomes immediate, with no need to write out the zeros", "Each individual digit can be read off directly", "Multiplication can be skipped"],
      },
      answer: 1,
      explain: {
        "zh-CN": "写一百万个零毫无意义，写 \(10^6\) 却一眼看到量级。指数承担了规模信息。",
        "zh-TW": "寫一百萬個零毫無意義，寫 \(10^6\) 卻一眼看到量級。指數承擔了規模資訊。",
        en: "Writing a million zeros conveys nothing, whereas a single power of ten shows the scale at a glance. The exponent carries the information about size.",
      },
    },
    {
      id: "006-q4",
      stem: {
        "zh-CN": "在科学计数法中，指数相差 1 意味着数量级相差多少倍？",
        "zh-TW": "在科學計數法中，指數相差 1 意味著數量級相差多少倍？",
        en: "If two exponents in scientific notation differ by one, by what factor do the quantities differ?",
      },
      options: {
        "zh-CN": ["1 倍", "2 倍", "10 倍", "100 倍"],
        "zh-TW": ["1 倍", "2 倍", "10 倍", "100 倍"],
        en: ["A factor of 1", "A factor of 2", "A factor of 10", "A factor of 100"],
      },
      answer: 2,
      explain: {
        "zh-CN": "\(10^{n+1} = 10 \times 10^n\)，指数加一，数量级乘十。这正是十进制的基本结构。",
        "zh-TW": "\(10^{n+1} = 10 \times 10^n\)，指數加一，數量級乘十。這正是十進制的基本結構。",
        en: "Raising the exponent by one multiplies the magnitude by ten, which is the basic structure of the decimal system itself.",
      },
    },
    {
      id: "006-q5",
      stem: {
        "zh-CN": "把 0.00042 写成科学计数法，结果是什么？",
        "zh-TW": "把 0.00042 寫成科學計數法，結果是什麼？",
        en: "How is 0.00042 written in scientific notation?",
      },
      options: {
        "zh-CN": ["\(4.2 \times 10^{-4}\)", "\(4.2 \times 10^{4}\)", "\(42 \times 10^{-2}\)", "\(0.42 \times 10^{-3}\)"],
        "zh-TW": ["\(4.2 \times 10^{-4}\)", "\(4.2 \times 10^{4}\)", "\(42 \times 10^{-2}\)", "\(0.42 \times 10^{-3}\)"],
        en: ["4.2 times ten to the minus fourth", "4.2 times ten to the fourth", "42 times ten to the minus second", "0.42 times ten to the minus third"],
      },
      answer: 0,
      explain: {
        "zh-CN": "小数点右移四位得 4.2，指数记 −4。负指数表示比 1 小的数量级。",
        "zh-TW": "小數點右移四位得 4.2，指數記 −4。負指數表示比 1 小的數量級。",
        en: "Shifting the decimal point four places right gives 4.2, and the exponent is minus four. A negative exponent marks a magnitude below one.",
      },
    }
];
