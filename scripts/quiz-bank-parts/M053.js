module.exports = [
  {
    id: "M053-q1",
    stem: { "zh-CN": "√a 表示什么？", "zh-TW": "√a 表示什麼？", en: "What does √a mean?" },
    options: {
      "zh-CN": ["平方等于 a 的非负数", "a 的一半", "a 的平方", "a 的倒数"],
      "zh-TW": ["平方等於 a 的非負數", "a 的一半", "a 的平方", "a 的倒數"],
      en: ["The non-negative number whose square is a", "Half of a", "a squared", "The reciprocal of a"],
    },
    answer: 0,
    explain: { "zh-CN": "√a 是「平方后得到 a」的那个非负数，比如 √9 = 3。", "zh-TW": "√a 是「平方後得到 a」的那個非負數，比如 √9 = 3。", en: "√a is the non-negative number that squares to a, e.g. √9 = 3." },
  },
  {
    id: "M053-q2",
    stem: { "zh-CN": "面积 49 的正方形，边长是多少？", "zh-TW": "面積 49 的正方形，邊長是多少？", en: "A square of area 49 has side?" },
    options: {
      "zh-CN": ["7", "24.5", "49", "14"],
      "zh-TW": ["7", "24.5", "49", "14"],
      en: ["7", "24.5", "49", "14"],
    },
    answer: 0,
    explain: { "zh-CN": "边长² = 面积，所以边长 = √49 = 7。", "zh-TW": "邊長² = 面積，所以邊長 = √49 = 7。", en: "Side² = area, so side = √49 = 7." },
  },
  {
    id: "M053-q3",
    stem: { "zh-CN": "√12 最简形式是？", "zh-TW": "√12 最簡形式是？", en: "Simplify √12." },
    options: {
      "zh-CN": ["2√3", "3√2", "6√2", "√6"],
      "zh-TW": ["2√3", "3√2", "6√2", "√6"],
      en: ["2√3", "3√2", "6√2", "√6"],
    },
    answer: 0,
    explain: { "zh-CN": "12 = 4 × 3，所以 √12 = √4 × √3 = 2√3。", "zh-TW": "12 = 4 × 3，所以 √12 = √4 × √3 = 2√3。", en: "12 = 4 × 3, so √12 = √4 · √3 = 2√3." },
  },
  {
    id: "M053-q4",
    stem: { "zh-CN": "√2 大约等于多少？", "zh-TW": "√2 大約等於多少？", en: "√2 is approximately?" },
    options: {
      "zh-CN": ["1.41", "2", "0.71", "4"],
      "zh-TW": ["1.41", "2", "0.71", "4"],
      en: ["1.41", "2", "0.71", "4"],
    },
    answer: 0,
    explain: { "zh-CN": "1.4² = 1.96，1.5² = 2.25，所以 √2 ≈ 1.41。", "zh-TW": "1.4² = 1.96，1.5² = 2.25，所以 √2 ≈ 1.41。", en: "1.4² = 1.96 and 1.5² = 2.25, so √2 ≈ 1.41." },
  },
  {
    id: "M053-q5",
    stem: { "zh-CN": "√8 夹在哪两个相邻整数之间？", "zh-TW": "√8 夾在哪兩個相鄰整數之間？", en: "√8 lies between which consecutive integers?" },
    options: {
      "zh-CN": ["2 和 3", "3 和 4", "1 和 2", "4 和 5"],
      "zh-TW": ["2 和 3", "3 和 4", "1 和 2", "4 和 5"],
      en: ["2 and 3", "3 and 4", "1 and 2", "4 and 5"],
    },
    answer: 0,
    explain: { "zh-CN": "2² = 4 < 8 < 9 = 3²，所以 2 < √8 < 3。", "zh-TW": "2² = 4 < 8 < 9 = 3²，所以 2 < √8 < 3。", en: "2² = 4 < 8 < 9 = 3², so 2 < √8 < 3." },
  },
  {
    id: "M053-q6",
    stem: { "zh-CN": "√a 在什么情况下有意义？", "zh-TW": "√a 在什麼情況下有意義？", en: "When is √a defined?" },
    options: {
      "zh-CN": ["a ≥ 0", "a > 0", "a 为任意数", "a 为整数"],
      "zh-TW": ["a ≥ 0", "a > 0", "a 為任意數", "a 為整數"],
      en: ["a ≥ 0", "a > 0", "Any a", "Integer a"],
    },
    answer: 0,
    explain: { "zh-CN": "任何数的平方都不为负，所以 a 不能小于 0；a = 0 时 √0 = 0 是可以的。", "zh-TW": "任何數的平方都不為負，所以 a 不能小於 0；a = 0 時 √0 = 0 是可以的。", en: "No square is negative, so a cannot be below 0; a = 0 is fine because √0 = 0." },
  },
  {
    id: "M053-q7",
    stem: { "zh-CN": "(√5)² 等于多少？", "zh-TW": "(√5)² 等於多少？", en: "What is (√5)²?" },
    options: {
      "zh-CN": ["5", "√5", "25", "10"],
      "zh-TW": ["5", "√5", "25", "10"],
      en: ["5", "√5", "25", "10"],
    },
    answer: 0,
    explain: { "zh-CN": "√5 的平方按定义就是 5。", "zh-TW": "√5 的平方按定義就是 5。", en: "By definition the square of √5 is 5." },
  },
  {
    id: "M053-q8",
    stem: { "zh-CN": "√4 + √9 等于？", "zh-TW": "√4 + √9 等於？", en: "What is √4 + √9?" },
    options: {
      "zh-CN": ["5", "√13", "13", "6"],
      "zh-TW": ["5", "√13", "13", "6"],
      en: ["5", "√13", "13", "6"],
    },
    answer: 0,
    explain: { "zh-CN": "√4 = 2，√9 = 3，相加得 5；注意 √4 + √9 ≠ √13。", "zh-TW": "√4 = 2，√9 = 3，相加得 5；注意 √4 + √9 ≠ √13。", en: "√4 = 2 and √9 = 3, giving 5; note √4 + √9 ≠ √13." },
  },
  {
    id: "M053-q9",
    stem: { "zh-CN": "面积变为 4 倍，边长变为几倍？", "zh-TW": "面積變為 4 倍，邊長變為幾倍？", en: "If the area quadruples, the side becomes?" },
    options: {
      "zh-CN": ["2 倍", "4 倍", "16 倍", "不变"],
      "zh-TW": ["2 倍", "4 倍", "16 倍", "不變"],
      en: ["2×", "4×", "16×", "Unchanged"],
    },
    answer: 0,
    explain: { "zh-CN": "边长是面积的平方根，面积 ×4 时边长 ×√4 = ×2。", "zh-TW": "邊長是面積的平方根，面積 ×4 時邊長 ×√4 = ×2。", en: "Side is the square root of area, so ×4 area gives ×√4 = ×2 side." },
  },
  {
    id: "M053-q10",
    stem: { "zh-CN": "为什么说 √ 像「随身尺」？", "zh-TW": "為什麼說 √ 像「隨身尺」？", en: "Why call the square root a portable ruler?" },
    options: {
      "zh-CN": ["知道面积就能倒推出长度", "因为它很长", "因为可以画直线", "因为一定得整数"],
      "zh-TW": ["知道面積就能倒推出長度", "因為它很長", "因為可以畫直線", "因為一定得整數"],
      en: ["From an area you can recover a length", "Because it is long", "Because it draws lines", "Because it is always whole"],
    },
    answer: 0,
    explain: { "zh-CN": "面积好量、长度难量时，用平方根从面积倒推长度，随手就能估算。", "zh-TW": "面積好量、長度難量時，用平方根從面積倒推長度，隨手就能估算。", en: "When area is easy to measure but length is not, the square root recovers length from area for a quick estimate." },
  },
];
