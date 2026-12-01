module.exports = [
{
      id: "013-q1",
      stem: {
        "zh-CN": "在乘方运算中，底数和指数分别指什么？",
        "zh-TW": "在乘方運算中，底數和指數分別指什麼？",
        en: "In a power, what do the base and the exponent represent?",
      },
      options: {
        "zh-CN": ["底数是被乘的数，指数是乘的次数", "底数是乘的次数，指数是被乘的数", "两者可以互换", "两者含义相同"],
        "zh-TW": ["底數是被乘的數，指數是乘的次數", "底數是乘的次數，指數是被乘的數", "兩者可以互換", "兩者含義相同"],
        en: ["The base is the number being multiplied and the exponent counts the multiplications", "The base counts the multiplications and the exponent is the number being multiplied", "They can be swapped freely", "They mean the same thing"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(a^n\) 读作 a 的 n 次方，就是把 a 连乘 n 次。位置决定角色。",
        "zh-TW": "\(a^n\) 讀作 a 的 n 次方，就是把 a 連乘 n 次。位置決定角色。",
        en: "The power of a to the n reads as a to the n, meaning a multiplied by itself n times. Position determines the role.",
      },
    },
    {
      id: "013-q2",
      stem: {
        "zh-CN": "\((-2)^3\) 的值是多少？",
        "zh-TW": "\((-2)^3\) 的值是多少？",
        en: "What is the value of the cube of minus two?",
      },
      options: {
        "zh-CN": ["-8", "8", "-6", "6"],
        "zh-TW": ["-8", "8", "-6", "6"],
        en: ["Minus 8", "8", "Minus 6", "6"],
      },
      answer: 0,
      explain: {
        "zh-CN": "负号在括号内，作用于整个底数，所以是 \((-2)(-2)(-2) = -8\)。奇次幂保留底数的符号。",
        "zh-TW": "負號在括號內，作用於整個底數，所以是 \((-2)(-2)(-2) = -8\)。奇次冪保留底數的符號。",
        en: "The minus sign sits inside the bracket and acts on the whole base, giving minus 2 times minus 2 times minus 2, which is minus 8. An odd power keeps the sign of the base.",
      },
    },
    {
      id: "013-q3",
      stem: {
        "zh-CN": "视频说的「二选一、四次判断」对应乘方的哪种结构？",
        "zh-TW": "影片說的「二選一、四次判斷」對應乘方的哪種結構？",
        en: "What structure of powers does the phrase two choices and four judgments describe?",
      },
      options: {
        "zh-CN": ["\((a^2)^4\) 这种嵌套形式", "\((a \times 4)^2\) 这种形式", "四个不同的底数相乘", "四个不同的指数相加"],
        "zh-TW": ["\((a^2)^4\) 這種巢狀形式", "\((a \times 4)^2\) 這種形式", "四個不同的底數相乘", "四個不同的指數相加"],
        en: ["The nested form such as the power of a squared to the fourth", "The form such as the square of a times four", "Four distinct bases multiplied together", "Four distinct exponents added together"],
      },
      answer: 0,
      explain: {
        "zh-CN": "每一层乘方都要做一次判断：底数是正是负，指数是奇是偶。层层嵌套，判断层层相乘。",
        "zh-TW": "每一層乘方都要做一次判斷：底數是正是負，指數是奇是偶。層層巢狀，判斷層層相乘。",
        en: "Each layer of powers demands one judgment: is the base positive or negative, is the exponent odd or even. Nest the layers and the judgments multiply along with them.",
      },
    },
    {
      id: "013-q4",
      stem: {
        "zh-CN": "负数的偶次幂结果是什么？",
        "zh-TW": "負數的偶次冪結果是什麼？",
        en: "What is the result of raising a negative number to an even power?",
      },
      options: {
        "zh-CN": ["负数", "正数", "零", "无法确定"],
        "zh-TW": ["負數", "正數", "零", "無法確定"],
        en: ["A negative number", "A positive number", "Zero", "Indeterminate"],
      },
      answer: 1,
      explain: {
        "zh-CN": "偶数次相乘，负号成对出现互相抵消，结果恒为正。这是偶次幂最稳定的性质。",
        "zh-TW": "偶數次相乘，負號成對出現互相抵消，結果恆為正。這是偶次冪最穩定的性質。",
        en: "An even number of multiplications pairs the negative signs off, and the result is always positive. This is the most dependable property of an even power.",
      },
    },
    {
      id: "013-q5",
      stem: {
        "zh-CN": "为什么括号在乘方运算中至关重要？",
        "zh-TW": "為什麼括號在乘方運算中至關重要？",
        en: "Why are brackets so consequential in power operations?",
      },
      options: {
        "zh-CN": ["为了书写美观", "因为它决定负号作用的对象，而对象的改变会让结果整体翻转符号", "因为括号可以省略", "因为没有括号乘法就无法进行"],
        "zh-TW": ["為了書寫美觀", "因為它決定負號作用的對象，而對象的改變會讓結果整體翻轉符號", "因為括號可以省略", "因為沒有括號乘法就無法進行"],
        en: ["For tidiness of presentation", "Because they fix what the minus sign acts on, and changing that object flips the sign of the whole result", "Because brackets are optional", "Because multiplication cannot proceed without them"],
      },
      answer: 1,
      explain: {
        "zh-CN": "\((-3)^2 = 9\) 而 \(-3^2 = -9\)。同一个数字，括号位置不同，结论相反。",
        "zh-TW": "\((-3)^2 = 9\) 而 \(-3^2 = -9\)。同一個數字，括號位置不同，結論相反。",
        en: "The square of minus three is 9, while minus 3 squared is minus 9. The same digits give opposite conclusions depending on where the bracket falls.",
      },
    },
    {
      id: "013-q6",
      stem: {
        "zh-CN": "计算 \((a^m)^n\) 的结果是什么？",
        "zh-TW": "計算 \((a^m)^n\) 的結果是什麼？",
        en: "What is the result of the power of a to the m raised to the n?",
      },
      options: {
        "zh-CN": ["\(a^{m+n}\)", "\(a^{mn}\)", "\(a^{m-n}\)", "\((a^m) \cdot n\)"],
        "zh-TW": ["\(a^{m+n}\)", "\(a^{mn}\)", "\(a^{m-n}\)", "\((a^m) \cdot n\)"],
        en: ["a to the sum of m and n", "a to the product of m and n", "a to the difference of m and n", "The power of a to the m, multiplied by n"],
      },
      answer: 1,
      explain: {
        "zh-CN": "底数被乘了 \(m\) 次，每次又做 \(n\) 次乘法，总共 \(m \times n\) 次。这就是幂的乘方法则。",
        "zh-TW": "底數被乘了 \(m\) 次，每次又做 \(n\) 次乘法，總共 \(m \times n\) 次。這就是冪的冪乘法則。",
        en: "The base is multiplied m times, and each of those multiplications is itself n multiplications, giving m times n in total. This is the power-of-a-power rule.",
      },
    },
    {
      id: "013-q7",
      stem: {
        "zh-CN": "\(0\) 的正整数次幂是多少？",
        "zh-TW": "\(0\) 的正整數次冪是多少？",
        en: "What is a positive integer power of zero?",
      },
      options: {
        "zh-CN": ["0", "1", "无定义", "取决于指数"],
        "zh-TW": ["0", "1", "無定義", "取決於指數"],
        en: ["Zero", "One", "Undefined", "It depends on the exponent"],
      },
      answer: 0,
      explain: {
        "zh-CN": "任何数乘 0 都得 0，所以 0 的任何正整数次幂都是 0。指数是 0 的情况是另一个话题。",
        "zh-TW": "任何數乘 0 都得 0，所以 0 的任何正整數次冪都是 0。指數是 0 的情況是另一個話題。",
        en: "Anything multiplied by zero gives zero, so every positive integer power of zero is zero. The case of a zero exponent is a separate matter.",
      },
    },
    {
      id: "013-q8",
      stem: {
        "zh-CN": "若 \(2^a = 8\)，那么 \(a\) 等于多少？",
        "zh-TW": "若 \(2^a = 8\)，那麼 \(a\) 等於多少？",
        en: "If 2 to the a equals 8, what is a?",
      },
      options: {
        "zh-CN": ["2", "3", "4", "8"],
        "zh-TW": ["2", "3", "4", "8"],
        en: ["2", "3", "4", "8"],
      },
      answer: 1,
      explain: {
        "zh-CN": "因为 \(2^3 = 8\)，所以 \(a = 3\)。乘方与开方互为逆运算。",
        "zh-TW": "因為 \(2^3 = 8\)，所以 \(a = 3\)。乘方與開方互為逆運算。",
        en: "Since 2 cubed is 8, a equals 3. Raising to a power and taking the root are inverse operations.",
      },
    },
    {
      id: "013-q9",
      stem: {
        "zh-CN": "视频认为判断幂的符号需要看什么？",
        "zh-TW": "影片認為判斷冪的符號需要看什麼？",
        en: "What does the video say one must examine to determine the sign of a power?",
      },
      options: {
        "zh-CN": ["只看底数", "只看指数", "底数的符号与指数的奇偶性", "结果的位数"],
        "zh-TW": ["只看底數", "只看指數", "底數的符號與指數的奇偶性", "結果的位數"],
        en: ["The base alone", "The exponent alone", "The sign of the base together with the parity of the exponent", "The number of digits in the result"],
      },
      answer: 2,
      explain: {
        "zh-CN": "底数为正，幂恒为正；底数为负，指数为偶则正、为奇则负。两个条件合起来才说得清。",
        "zh-TW": "底數為正，冪恆為正；底數為負，指數為偶則正、為奇則負。兩個條件合起來才說得清。",
        en: "A positive base always yields a positive power; a negative base yields a positive power with an even exponent and a negative one with an odd exponent. Both conditions are needed.",
      },
    },
    {
      id: "013-q10",
      stem: {
        "zh-CN": "计算 \(a^m \times a^n\) 的结果是什么？",
        "zh-TW": "計算 \(a^m \times a^n\) 的結果是什麼？",
        en: "What is the product of a to the m and a to the n?",
      },
      options: {
        "zh-CN": ["\(a^{m+n}\)", "\(a^{mn}\)", "\(a^{m-n}\)", "\((a \times a)^{m+n}\)"],
        "zh-TW": ["\(a^{m+n}\)", "\(a^{mn}\)", "\(a^{m-n}\)", "\((a \times a)^{m+n}\)"],
        en: ["a to the sum of m and n", "a to the product of m and n", "a to the difference of m and n", "The base a times a, all raised to the sum"],
      },
      answer: 0,
      explain: {
        "zh-CN": "同底数相乘指数相加，因为一共做了 \(m + n\) 次乘法。这条法则与幂的乘方相互配合。",
        "zh-TW": "同底數相乘指數相加，因為一共做了 \(m + n\) 次乘法。這條法則與冪的乘方相互配合。",
        en: "Powers with the same base multiply by adding exponents, since altogether m plus n multiplications are performed. This rule works hand in hand with the power of a power.",
      },
    }
];
