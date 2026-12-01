module.exports = [
{
      id: "007-q6",
      stem: {
        "zh-CN": "若两个数的质因数分解完全相同，这两个数有什么关系？",
        "zh-TW": "若兩個數的質因數分解完全相同，這兩個數有什麼關係？",
        en: "If two numbers have exactly the same prime factorisation, what is their relation?",
      },
      options: {
        "zh-CN": ["它们相等", "它们互为倍数", "它们相差 1", "无法判断"],
        "zh-TW": ["它們相等", "它們互為倍數", "它們相差 1", "無法判斷"],
        en: ["They are equal", "One is a multiple of the other", "They differ by one", "It cannot be determined"],
      },
      answer: 0,
      explain: {
        "zh-CN": "由算术基本定理，每个数都有唯一的质因数分解。分解相同即数相同，这是因数分解最有力的性质。",
        "zh-TW": "由算術基本定理，每個數都有唯一的質因數分解。分解相同即數相同，這是因數分解最有力的性質。",
        en: "By the fundamental theorem of arithmetic every number has a unique prime factorisation, so identical decompositions mean identical numbers. This is the most powerful property of factorisation.",
      },
    },
    {
      id: "007-q7",
      stem: {
        "zh-CN": "36 的所有质因数（按重数计）是什么？",
        "zh-TW": "36 的所有質因數（按重數計）是什麼？",
        en: "What are the prime factors of 36, counted with multiplicity?",
      },
      options: {
        "zh-CN": ["2 和 6", "2 和 3", "2、2、3、3", "3 和 12"],
        "zh-TW": ["2 和 6", "2 和 3", "2、2、3、3", "3 和 12"],
        en: ["2 and 6", "2 and 3", "2, 2, 3, 3", "3 and 12"],
      },
      answer: 2,
      explain: {
        "zh-CN": "\(36 = 2^2 \times 3^2\)，质因数是 2、2、3、3。重复出现的因数必须重复计数。",
        "zh-TW": "\(36 = 2^2 \times 3^2\)，質因數是 2、2、3、3。重複出現的因數必須重複計數。",
        en: "Thirty-six is 2 squared times 3 squared, giving the prime factors 2, 2, 3, 3. A factor that repeats must be counted repeatedly.",
      },
    },
    {
      id: "007-q8",
      stem: {
        "zh-CN": "如何判断 91 是不是质数？",
        "zh-TW": "如何判斷 91 是不是質數？",
        en: "How would you decide whether 91 is prime?",
      },
      options: {
        "zh-CN": ["试除以所有不超过 9.5 的质数，发现能被 7 整除", "看它是不是偶数", "看它的位数", "除以 91 本身"],
        "zh-TW": ["試除以所有不超過 9.5 的質數，發現能被 7 整除", "看它是不是偶數", "看它的位數", "除以 91 本身"],
        en: ["Try dividing by primes up to 9.5 and find that 7 divides it", "Check whether it is even", "Count its digits", "Divide it by 91 itself"],
      },
      answer: 0,
      explain: {
        "zh-CN": "试除到平方根即可。91 能被 7 整除得 13，所以 91 = 7 × 13 是合数。",
        "zh-TW": "試除到平方根即可。91 能被 7 整除得 13，所以 91 = 7 × 13 是合數。",
        en: "Trial division only needs to reach the square root. Since 91 divides by 7 to give 13, we have 91 = 7 times 13, a composite.",
      },
    }
];
