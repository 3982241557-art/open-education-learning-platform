module.exports = [
    {
      id: "004-q1",
      stem: {
        "zh-CN": "视频认为分数比较的前提是什么？",
        "zh-TW": "影片認為分數比較的前提是什麼？",
        en: "What does the video say must hold before two fractions can be compared?",
      },
      options: {
        "zh-CN": ["分子相同", "分母相同，也就是单位一相同", "都是真分数", "化简到最简"],
        "zh-TW": ["分子相同", "分母相同，也就是單位一相同", "都是真分數", "化簡到最簡"],
        en: ["The numerators are the same", "The denominators are the same, so the unit one is the same", "Both are proper fractions", "Both are in lowest terms"],
      },
      answer: 1,
      explain: {
        "zh-CN": "分母就是「单位一」的份数。分母不同，单位一不同，两个分数量的对象就换了，比较失去意义。",
        "zh-TW": "分母就是「單位一」的份數。分母不同，單位一不同，兩個分數量的對象就換了，比較失去意義。",
        en: "The denominator counts the parts of the unit one. Different denominators mean a different unit one, so the two fractions measure different objects and comparison loses its footing.",
      },
    },
    {
      id: "004-q2",
      stem: {
        "zh-CN": "比较 \(\frac{1}{3}\) 与 \(\frac{1}{5}\)，正确的做法是什么？",
        "zh-TW": "比較 \(\frac{1}{3}\) 與 \(\frac{1}{5}\)，正確的做法是什麼？",
        en: "How should a third and a fifth be compared?",
      },
      options: {
        "zh-CN": ["直接看分子", "通分成同分母，单位一相同后再比较", "化成小数", "看小数位数"],
        "zh-TW": ["直接看分子", "通分成同分母，單位一相同後再比較", "化成小數", "看小數位數"],
        en: ["Compare the numerators directly", "Bring them to a common denominator so the unit one matches, then compare", "Convert to decimals", "Count the decimal places"],
      },
      answer: 1,
      explain: {
        "zh-CN": "先统一单位一再比大小。通分到分母 15 后得 \(\frac{5}{15}\) 与 \(\frac{3}{15}\)，结论就清楚了。",
        "zh-TW": "先統一單位一再比大小。通分到分母 15 後得 \(\frac{5}{15}\) 與 \(\frac{3}{15}\)，結論就清楚了。",
        en: "Equalise the unit one before comparing sizes. With a common denominator of 15 they become five fifteenths and three fifteenths, and the conclusion follows.",
      },
    },
    {
      id: "004-q3",
      stem: {
        "zh-CN": "「重新定义单位一」在视频中解决了什么问题？",
        "zh-TW": "「重新定義單位一」在影片中解決了什麼問題？",
        en: "What problem does redefining the unit one solve in the video?",
      },
      options: {
        "zh-CN": ["让分数更容易计算", "让分工显得公平", "让分子变大", "让分母变小"],
        "zh-TW": ["讓分數更容易計算", "讓分工顯得公平", "讓分子變大", "讓分母變小"],
        en: ["It makes fractions easier to compute", "It makes the division of labour look fair", "It enlarges the numerators", "It shrinks the denominators"],
      },
      answer: 1,
      explain: {
        "zh-CN": "分工是否公平，取决于每份相对于整体的比例。选定合适的单位一，比例才如实呈现。",
        "zh-TW": "分工是否公平，取決於每份相對於整體的比例。選定合適的單位一，比例才如實呈現。",
        en: "Whether a division of labour is fair depends on each share's ratio to the whole. Only a well-chosen unit one renders that ratio honestly.",
      },
    },
    {
      id: "004-q4",
      stem: {
        "zh-CN": "把一根绳子对折三次后，每段是全长的几分之几？",
        "zh-TW": "把一根繩子對折三次後，每段是全長的幾分之幾？",
        en: "A rope is folded in half three times. Each segment is what fraction of the whole?",
      },
      options: {
        "zh-CN": ["六分之一", "八分之一", "三分之一", "九分之一"],
        "zh-TW": ["六分之一", "八分之一", "三分之一", "九分之一"],
        en: ["One sixth", "One eighth", "One third", "One ninth"],
      },
      answer: 1,
      explain: {
        "zh-CN": "每次对折份数翻倍，三次之后是 \(2^3 = 8\) 份，每段占全长的八分之一。",
        "zh-TW": "每次對折份數翻倍，三次之後是 \(2^3 = 8\) 份，每段占全長的八分之一。",
        en: "Each halving doubles the number of parts, so three halvings give 2 cubed, which is 8 parts, and each segment is one eighth of the whole.",
      },
    },
    {
      id: "004-q5",
      stem: {
        "zh-CN": "已知 \(\frac{a}{b}\) 是最简分数，下列哪一项一定成立？",
        "zh-TW": "已知 \(\frac{a}{b}\) 是最簡分數，下列哪一項一定成立？",
        en: "Given that a over b is in lowest terms, which statement must hold?",
      },
      options: {
        "zh-CN": ["a 和 b 都是偶数", "a 和 b 互质", "a 比 b 大", "b 可以任意约去"],
        "zh-TW": ["a 和 b 都是偶數", "a 和 b 互質", "a 比 b 大", "b 可以任意約去"],
        en: ["a and b are both even", "a and b are coprime", "a is greater than b", "b may be cancelled freely"],
      },
      answer: 1,
      explain: {
        "zh-CN": "最简分数的定义就是分子分母互质，没有公因数可约。互质是最简性的充要条件。",
        "zh-TW": "最簡分數的定義就是分子分母互質，沒有公因數可約。互質是最簡性的充要條件。",
        en: "Being in lowest terms means precisely that numerator and denominator are coprime, with no common factor left to cancel. Coprimality is exactly what lowest terms means.",
      },
    }
];
