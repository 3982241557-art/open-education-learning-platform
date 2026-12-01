module.exports = [
{
      id: "004-q6",
      stem: {
        "zh-CN": "分数 \(\frac{3}{4}\) 与 \(\frac{6}{8}\) 的关系是什么？",
        "zh-TW": "分數 \(\frac{3}{4}\) 與 \(\frac{6}{8}\) 的關係是什麼？",
        en: "What is the relation between three quarters and six eighths?",
      },
      options: {
        "zh-CN": ["大小相等，单位一相同", "大小相等，单位一不同", "大小不同", "无法比较"],
        "zh-TW": ["大小相等，單位一相同", "大小相等，單位一不同", "大小不同", "無法比較"],
        en: ["They are equal with the same unit one", "They are equal with different units one", "They are unequal", "They cannot be compared"],
      },
      answer: 0,
      explain: {
        "zh-CN": "分母不同但分母所量的整体相同，单位一其实一致，所以数值相等。分子分母同时乘 2 不改变比值。",
        "zh-TW": "分母不同但分母所量的整體相同，單位一其實一致，所以數值相等。分子分母同時乘 2 不改變比值。",
        en: "The denominators differ but they measure the same whole, so the unit one is in fact identical and the values are equal. Multiplying numerator and denominator by 2 leaves the ratio untouched.",
      },
    },
    {
      id: "004-q7",
      stem: {
        "zh-CN": "一个班有 40 人，其中 25 人选了数学课。选数学课的人数占全班的几分之几？",
        "zh-TW": "一個班有 40 人，其中 25 人選了數學課。選數學課的人數占全班的幾分之幾？",
        en: "A class has 40 students and 25 of them take maths. What fraction of the class takes maths?",
      },
      options: {
        "zh-CN": ["五分之二", "五分之三", "八分之五", "二分之一"],
        "zh-TW": ["五分之二", "五分之三", "八分之五", "二分之一"],
        en: ["Two fifths", "Three fifths", "Five eighths", "One half"],
      },
      answer: 1,
      explain: {
        "zh-CN": "25 除以 40 约分得 \(\frac{5}{8}\)。单位一是全班 40 人，选课人数是其中的 5 份。",
        "zh-TW": "25 除以 40 約分得 \(\frac{5}{8}\)。單位一是全班 40 人，選課人數是其中的 5 份。",
        en: "Twenty-five over forty reduces to five eighths. The unit one is the class of 40, and the takers account for five of those parts.",
      },
    },
    {
      id: "004-q8",
      stem: {
        "zh-CN": "如果单位一从「全班 40 人」改成「选课的人 25 人」，那么 25 这个数量对应的分数变成多少？",
        "zh-TW": "如果單位一從「全班 40 人」改成「選課的人 25 人」，那麼 25 這個數量對應的分數變成多少？",
        en: "If the unit one changes from the class of 40 to the 25 who take maths, what fraction does the number 25 now represent?",
      },
      options: {
        "zh-CN": ["还是五分之八", "变成 1", "变成二分之一", "变成五分之三"],
        "zh-TW": ["還是五分之八", "變成 1", "變成二分之一", "變成五分之三"],
        en: ["Still five eighths", "It becomes 1", "It becomes one half", "It becomes three fifths"],
      },
      answer: 1,
      explain: {
        "zh-CN": "单位一被选人数本身时，25 份就是全部，分数是 \(\frac{25}{25} = 1\)。同一个数字，随单位一改变而改写。",
        "zh-TW": "單位一被選人數本身時，25 份就是全部，分數是 \(\frac{25}{25} = 1\)。同一個數字，隨單位一改變而改寫。",
        en: "When the unit one is the 25 takers themselves, 25 parts make up the whole, so the fraction is 25 over 25, which is 1. The same number rewrites itself as the unit one shifts.",
      },
    }
];
