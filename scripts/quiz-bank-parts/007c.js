module.exports = [
{
      id: "007-q9",
      stem: {
        "zh-CN": "为什么质因数分解在约分和通分中如此关键？",
        "zh-TW": "為什麼質因數分解在約分和通分中如此關鍵？",
        en: "Why is prime factorisation so central to cancelling and to finding common denominators?",
      },
      options: {
        "zh-CN": ["因为它能快速算出结果", "因为它把数拆成了可直接比较和配对的最小单位", "因为它减少了数字的位数", "因为它只能用于小整数"],
        "zh-TW": ["因為它能快速算出結果", "因為它把數拆成了可直接比較和配對的最小單位", "因為它減少了數字的位數", "因為它只能用於小整數"],
        en: ["Because it produces results quickly", "Because it splits a number into the smallest units that can be directly compared and paired", "Because it shortens the digits", "Because it works only on small integers"],
      },
      answer: 1,
      explain: {
        "zh-CN": "约分要消去公共质因子，通分要找公共的质因子集合。只有拆到原子层，配对才有依据。",
        "zh-TW": "約分要消去公共質因子，通分要找公共的質因子集合。只有拆到原子層，配對才有依據。",
        en: "Cancelling demands the shared prime factors, and a common denominator demands the shared prime set. Pairing only has a footing once the numbers are split to their atomic level.",
      },
    },
    {
      id: "007-q10",
      stem: {
        "zh-CN": "100 是质数吗？",
        "zh-TW": "100 是質數嗎？",
        en: "Is 100 a prime number?",
      },
      options: {
        "zh-CN": ["是", "否，100 = 2² × 5²", "是，因为它以零结尾", "否，因为 1 不是质数"],
        "zh-TW": ["是", "否，100 = 2² × 5²", "是，因為它以零結尾", "否，因為 1 不是質數"],
        en: ["Yes", "No, because 100 equals 2 squared times 5 squared", "Yes, because it ends in zero", "No, because 1 is not prime"],
      },
      answer: 1,
      explain: {
        "zh-CN": "\(100 = 2 \times 2 \times 5 \times 5\)，它有两个以上的质因数。尾零只说明含因子 10，本身不说明性质。",
        "zh-TW": "\(100 = 2 \times 2 \times 5 \times 5\)，它有兩個以上的質因數。尾零只說明含因子 10，本身不說明性質。",
        en: "A hundred is 2 times 2 times 5 times 5, so it has more than one prime factor. A trailing zero signals a factor of ten and nothing more about the number's nature.",
      },
    },
];
