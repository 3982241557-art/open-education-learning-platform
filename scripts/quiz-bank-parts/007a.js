module.exports = [
    {
      id: "007-q1",
      stem: {
        "zh-CN": "质因数分解的目标是什么？",
        "zh-TW": "質因數分解的目標是什麼？",
        en: "What is the goal of prime factorisation?",
      },
      options: {
        "zh-CN": ["把数分解成若干质数的乘积", "把数变成最大的数", "求出所有因数", "把数除以二"],
        "zh-TW": ["把數分解成若干質數的乘積", "把數變成最大的數", "求出所有因數", "把數除以二"],
        en: ["To break a number into a product of primes", "To make a number as large as possible", "To list every factor", "To divide the number by two"],
      },
      answer: 0,
      explain: {
        "zh-CN": "质因数分解把合数一路拆到不可再分的质数原子为止，每个数都有唯一的分解结果。",
        "zh-TW": "質因數分解把合數一路拆到不可再分的質數原子為止，每個數都有唯一的分解結果。",
        en: "Prime factorisation splits a composite all the way down to indivisible prime atoms, and every number has a unique such decomposition.",
      },
    },
    {
      id: "007-q2",
      stem: {
        "zh-CN": "把 60 分解成质因数的乘积，结果是什么？",
        "zh-TW": "把 60 分解成質因數的乘積，結果是什麼？",
        en: "What is the prime factorisation of 60?",
      },
      options: {
        "zh-CN": ["\(2 \times 2 \times 3 \times 5\)", "\(3 \times 4 \times 5\)", "\(2 \times 30\)", "\(6 \times 10\)"],
        "zh-TW": ["\(2 \times 2 \times 3 \times 5\)", "\(3 \times 4 \times 5\)", "\(2 \times 30\)", "\(6 \times 10\)"],
        en: ["2 times 2 times 3 times 5", "3 times 4 times 5", "2 times 30", "6 times 10"],
      },
      answer: 0,
      explain: {
        "zh-CN": "60 除以 2 得 30，再除以 2 得 15，15 拆成 3 与 5。全部因子都是质数，分解完成。",
        "zh-TW": "60 除以 2 得 30，再除以 2 得 15，15 拆成 3 與 5。全部因子都是質數，分解完成。",
        en: "Sixty divided by two gives thirty, divided by two again gives fifteen, and fifteen splits into three and five. Every factor is prime, so the decomposition is complete.",
      },
    },
    {
      id: "007-q3",
      stem: {
        "zh-CN": "为什么质数被称为「不可再分的原子」？",
        "zh-TW": "為什麼質數被稱為「不可再分的原子」？",
        en: "Why are primes called indivisible atoms?",
      },
      options: {
        "zh-CN": ["因为它们是最大的数", "因为它们只有 1 和自身两个因数，无法再拆", "因为它们都是偶数", "因为它们不能相加"],
        "zh-TW": ["因為它們是最大的數", "因為它們只有 1 和自身兩個因數，無法再拆", "因為它們都是偶數", "因為它們不能相加"],
        en: ["Because they are the largest numbers", "Because they have only two factors, one and themselves, and cannot be split further", "Because they are all even", "Because they cannot be added"],
      },
      answer: 1,
      explain: {
        "zh-CN": "质数无法写成两个大于 1 的整数之积。分解到此为止，所以它像拆解的终点。",
        "zh-TW": "質數無法寫成兩個大於 1 的整數之積。分解到此為止，所以它像拆解的終點。",
        en: "A prime cannot be written as a product of two integers above one. Decomposition stops there, which makes a prime the terminus of the process.",
      },
    },
    {
      id: "007-q4",
      stem: {
        "zh-CN": "12 是质数吗？",
        "zh-TW": "12 是質數嗎？",
        en: "Is 12 a prime number?",
      },
      options: {
        "zh-CN": ["是", "否，因为它能分解成 3 与 4", "否，因为它大于 10", "是，因为它是偶数"],
        "zh-TW": ["是", "否，因為它能分解成 3 與 4", "否，因為它大於 10", "是，因為它是偶數"],
        en: ["Yes", "No, because it factors into 3 and 4", "No, because it exceeds 10", "Yes, because it is even"],
      },
      answer: 1,
      explain: {
        "zh-CN": "12 = 3 × 4，两个因子都大于 1，所以 12 是合数。偶数除了 2 以外都不是质数。",
        "zh-TW": "12 = 3 × 4，兩個因子都大於 1，所以 12 是合數。偶數除了 2 以外都不是質數。",
        en: "Twelve is 3 times 4 with both factors above one, so it is composite. No even number other than 2 is prime.",
      },
    },
    {
      id: "007-q5",
      stem: {
        "zh-CN": "视频把质因数分解类比成什么日常活动？",
        "zh-TW": "影片把質因數分解類比成什麼日常活動？",
        en: "What everyday activity does the video compare prime factorisation to?",
      },
      options: {
        "zh-CN": ["搭建积木", "把大山拆成碎石", "整理书架", "洗衣服"],
        "zh-TW": ["搭建積木", "把大山拆成碎石", "整理書架", "洗衣服"],
        en: ["Stacking blocks", "Breaking a mountain into rubble", "Organising a bookshelf", "Doing laundry"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频把一个复杂整体拆成不可再分的碎片。结构一旦拆到原子层，规律就容易比较了。",
        "zh-TW": "影片把一個複雜整體拆成不可再分的碎片。結構一旦拆到原子層，規律就容易比較了。",
        en: "The video dismantles a complex whole into indivisible fragments. Once a structure reaches its atomic level, its patterns become easy to compare.",
      },
    }
];
