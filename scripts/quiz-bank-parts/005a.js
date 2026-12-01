module.exports = [
    {
      id: "005-q1",
      stem: {
        "zh-CN": "视频认为无理数与无限不循环小数的关系是什么？",
        "zh-TW": "影片認為無理數與無限不循環小數的關係是什麼？",
        en: "How does the video relate irrational numbers to non-repeating infinite decimals?",
      },
      options: {
        "zh-CN": ["无理数就是无限不循环小数", "无理数包含无限不循环小数", "无限不循环小数都是有理数", "两者互不相干"],
        "zh-TW": ["無理數就是無限不循環小數", "無理數包含無限不循環小數", "無限不循環小數都是有理數", "兩者互不相干"],
        en: ["Irrational numbers are exactly the non-repeating infinite decimals", "Irrational numbers contain the non-repeating infinite decimals", "Every non-repeating infinite decimal is rational", "The two are unrelated"],
      },
      answer: 1,
      explain: {
        "zh-CN": "实数分成有理数与无理数两类，无理数就是无限不循环小数。根号是无理数的典型代表。",
        "zh-TW": "實數分成有理數與無理數兩類，無理數就是無限不循環小數。根號是無理數的典型代表。",
        en: "The reals divide into rationals and irrationals, and the irrationals are precisely the non-repeating infinite decimals. Square roots are the archetypal case.",
      },
    },
    {
      id: "005-q2",
      stem: {
        "zh-CN": "\(\sqrt{2}\) 的小数展开的第一个数字是几？",
        "zh-TW": "\(\sqrt{2}\) 的小數展開的第一個數字是幾？",
        en: "What is the first digit in the decimal expansion of the square root of two?",
      },
      options: {
        "zh-CN": ["1", "2", "4", "6"],
        "zh-TW": ["1", "2", "4", "6"],
        en: ["1", "2", "4", "6"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(\sqrt{2} \approx 1.41421356\ldots\)，第一位是 1。这个小数永远写不完，也找不到循环节。",
        "zh-TW": "\(\sqrt{2} \approx 1.41421356\ldots\)，第一位是 1。這個小數永遠寫不完，也找不到循環節。",
        en: "The square root of two is approximately 1.41421356 and so on, opening with a 1. The expansion never ends and no repeating block ever appears.",
      },
    },
    {
      id: "005-q3",
      stem: {
        "zh-CN": "为什么说根号给「不可避免的毛刺」一个确定的名字？",
        "zh-TW": "為什麼說根號給「不可避免的毛刺」一個確定的名字？",
        en: "Why does the video say square roots give a definite name to an unavoidable rough edge?",
      },
      options: {
        "zh-CN": ["因为它把无理数变成有理数", "因为它给出了一个精确的符号，让我们可以指着它讨论", "因为它让计算变快", "因为它证明了这类数存在"],
        "zh-TW": ["因為它把無理數變成有理數", "因為它給出了一個精確的符號，讓我們可以指著它討論", "因為它讓計算變快", "因為它證明了這類數存在"],
        en: ["Because it turns irrationals into rationals", "Because it supplies an exact symbol we can point at and discuss", "Because it makes computation faster", "Because it proves such numbers exist"],
      },
      answer: 1,
      explain: {
        "zh-CN": "「毛刺」本来就存在，命名让它变得可以推理、可以传递、可以争论。名字本身就是工具。",
        "zh-TW": "「毛刺」本來就存在，命名讓它變得可以推理、可以傳遞、可以爭論。名字本身就是工具。",
        en: "The rough edge was there all along; naming it makes it available for reasoning, for transmission and for argument. A name is itself an instrument.",
      },
    },
    {
      id: "005-q4",
      stem: {
        "zh-CN": "一个正方形的面积是 9，它的边长是多少？",
        "zh-TW": "一個正方形的面積是 9，它的邊長是多少？",
        en: "A square has an area of 9. What is its side length?",
      },
      options: {
        "zh-CN": ["3", "9", "27", "81"],
        "zh-TW": ["3", "9", "27", "81"],
        en: ["3", "9", "27", "81"],
      },
      answer: 0,
      explain: {
        "zh-CN": "边长是面积的算术平方根，\(\sqrt{9} = 3\)。几何长度与代数符号在这里对接。",
        "zh-TW": "邊長是面積的算術平方根，\(\sqrt{9} = 3\)。幾何長度與代數符號在這裡對接。",
        en: "The side is the arithmetic square root of the area, so the square root of 9 is 3. Geometric length and algebraic sign meet here.",
      },
    },
    {
      id: "005-q5",
      stem: {
        "zh-CN": "为什么根号符号 \(\sqrt{\phantom{x}}\) 上面的横线很重要？",
        "zh-TW": "為什麼根號符號 \(\sqrt{\phantom{x}}\) 上面的橫線很重要？",
        en: "Why does the bar above the radical sign matter?",
      },
      options: {
        "zh-CN": ["它表示开平方", "它圈定了被开方的范围，防止歧义", "它表示这个数是负的", "它表示结果取整"],
        "zh-TW": ["它表示開平方", "它圈定了被開方的範圍，防止歧義", "它表示這個數是負的", "它表示結果取整"],
        en: ["It marks the operation as a square root", "It fences off the extent of the radicand and removes ambiguity", "It shows the number is negative", "It means the result is rounded"],
      },
      answer: 1,
      explain: {
        "zh-CN": "横线界定被开方的部分。\(\sqrt{2+3}\) 与 \(\sqrt{2}+3\) 是不同的数，横线正是区分它们的唯一凭据。",
        "zh-TW": "橫線界定被開方的部分。\(\sqrt{2+3}\) 與 \(\sqrt{2}+3\) 是不同的數，橫線正是區分它們的唯一憑據。",
        en: "The bar delimits what is being rooted. The square root of two plus three and the square root of two plus three are different numbers, and the bar is the only thing that tells them apart.",
      },
    }
];
