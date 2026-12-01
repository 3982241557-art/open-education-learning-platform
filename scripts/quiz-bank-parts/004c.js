module.exports = [
{
      id: "004-q9",
      stem: {
        "zh-CN": "视频用「换基准」来解释什么现象？",
        "zh-TW": "影片用「換基準」來解釋什麼現象？",
        en: "What phenomenon does the video explain by changing the baseline?",
      },
      options: {
        "zh-CN": ["分数加减的运算法则", "同一件事在不同参照下的评价差异", "分母如何约分", "分子分母的互质判断"],
        "zh-TW": ["分數加減的運算法則", "同一件事在不同參照下的評價差異", "分母如何約分", "分子分母的互質判斷"],
        en: ["The rules for adding and subtracting fractions", "How the same event is judged differently under different references", "How a denominator is cancelled", "How to test coprimality"],
      },
      answer: 1,
      explain: {
        "zh-CN": "同一份贡献，放在不同的整体里占比不同，评价随之不同。视频借此说明「公平」依赖于参照系。",
        "zh-TW": "同一份貢獻，放在不同的整體裡占比不同，評價隨之不同。影片藉此說明「公平」依賴於參照系。",
        en: "The same contribution occupies a different share of a different whole, and judgement shifts with it. The video uses this to show that fairness depends on the frame of reference.",
      },
    },
    {
      id: "004-q10",
      stem: {
        "zh-CN": "计算 \(\frac{2}{3} + \frac{1}{6}\) 时，第一步应该做什么？",
        "zh-TW": "計算 \(\frac{2}{3} + \frac{1}{6}\) 時，第一步應該做什麼？",
        en: "When computing two thirds plus one sixth, what is the first step?",
      },
      options: {
        "zh-CN": ["把分子相加", "通分成同分母，使单位一一致", "化成小数再相加", "把分母相乘"],
        "zh-TW": ["把分子相加", "通分成同分母，使單位一一致", "化成小數再相加", "把分母相乘"],
        en: ["Add the numerators", "Bring them to a common denominator so the unit one agrees", "Convert both to decimals and add", "Multiply the denominators"],
      },
      answer: 1,
      explain: {
        "zh-CN": "分母不同意味着单位一不同，直接加分子没有意义。先通分到 6，得到 \(\frac{4}{6} + \frac{1}{6}\)。",
        "zh-TW": "分母不同意味著單位一不同，直接加分子沒有意義。先通分到 6，得到 \(\frac{4}{6} + \frac{1}{6}\)。",
        en: "Differing denominators mean differing units one, so adding numerators directly would carry no meaning. Bring both to sixths first, giving four sixths plus one sixth.",
      },
    },
];
