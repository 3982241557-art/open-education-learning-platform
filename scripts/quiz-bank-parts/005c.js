module.exports = [
{
      id: "005-q9",
      stem: {
        "zh-CN": "视频如何描述无理数在现实中的存在方式？",
        "zh-TW": "影片如何描述無理數在現實中的存在方式？",
        en: "How does the video describe how irrational numbers exist in the real world?",
      },
      options: {
        "zh-CN": ["它们只存在于纸上", "它们精确地存在于几何图形的长度里", "它们是近似的替代品", "它们只能通过计算得到"],
        "zh-TW": ["它們只存在於紙上", "它們精確地存在於幾何圖形的長度裡", "它們是近似的替代品", "它們只能透過計算得到"],
        en: ["They exist only on paper", "They exist exactly as lengths within geometric figures", "They are substitutes for approximations", "They can only be reached by computation"],
      },
      answer: 1,
      explain: {
        "zh-CN": "对角线长为 \(\sqrt{2}\) 的正方形真实存在，这个长度精确而不循环。理性与体验在这里相遇。",
        "zh-TW": "對角線長為 \(\sqrt{2}\) 的正方形真實存在，這個長度精確而不循環。理性與體驗在這裡相遇。",
        en: "A square whose diagonal is the square root of two genuinely exists, and that length is exact without repeating. Rationality and experience meet on this ground.",
      },
    },
    {
      id: "005-q10",
      stem: {
        "zh-CN": "把 \(\sqrt{50}\) 化到最简二次根形式，结果是什么？",
        "zh-TW": "把 \(\sqrt{50}\) 化到最簡二次根形式，結果是什麼？",
        en: "What is the simplest radical form of the square root of 50?",
      },
      options: {
        "zh-CN": ["\(5\sqrt{2}\)", "\(25\sqrt{2}\)", "\(\sqrt{25}\cdot\sqrt{2}\)", "无法化简"],
        "zh-TW": ["\(5\sqrt{2}\)", "\(25\sqrt{2}\)", "\(\sqrt{25}\cdot\sqrt{2}\)", "無法化簡"],
        en: ["Five times the square root of two", "Twenty-five times the square root of two", "Five times the square root of two, left unmultiplied", "It cannot be simplified"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25}\cdot\sqrt{2} = 5\sqrt{2}\)。把完全平方因子提出来，是化简的标准动作。",
        "zh-TW": "\(\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25}\cdot\sqrt{2} = 5\sqrt{2}\)。把完全平方因子提出來，是化簡的標準動作。",
        en: "The square root of 50 is the square root of 25 times two, which is 5 times the square root of two. Extracting the perfect square factor is the standard move.",
      },
    },
];
