module.exports = [
{
      id: "009-q1",
      stem: {
        "zh-CN": "最小公倍数的定义是什么？",
        "zh-TW": "最小公倍數的定義是什麼？",
        en: "What is the definition of the least common multiple?",
      },
      options: {
        "zh-CN": ["最小的那个能同时被两个数整除的数", "两个数的乘积", "两个数的最大公因数", "两个数之和"],
        "zh-TW": ["最小的那個能同時被兩個數整除的數", "兩個數的乘積", "兩個數的最大公因數", "兩個數之和"],
        en: ["The smallest number divisible by both", "The product of the two numbers", "The greatest common divisor of the two", "The sum of the two"],
      },
      answer: 0,
      explain: {
        "zh-CN": "最小公倍数是同时含有所需全部质因子的最小整数。两个周期的对齐点正是它。",
        "zh-TW": "最小公倍數是同時含有所需全部質因子的最小整數。兩個週期的對齊點正是它。",
        en: "The least common multiple is the smallest integer carrying every required prime factor. The alignment point of two cycles is exactly this number.",
      },
    },
    {
      id: "009-q2",
      stem: {
        "zh-CN": "4 和 6 的最小公倍数是多少？",
        "zh-TW": "4 和 6 的最小公倍數是多少？",
        en: "What is the least common multiple of 4 and 6?",
      },
      options: {
        "zh-CN": ["12", "24", "10", "2"],
        "zh-TW": ["12", "24", "10", "2"],
        en: ["12", "24", "10", "2"],
      },
      answer: 0,
      explain: {
        "zh-CN": "12 能被 4 和 6 同时整除，而比 12 小的正整数都不行，所以答案是 12。",
        "zh-TW": "12 能被 4 和 6 同時整除，而比 12 小的正整數都不行，所以答案是 12。",
        en: "Twelve is divisible by both 4 and 6, and no smaller positive integer is, so twelve is the answer.",
      },
    },
    {
      id: "009-q3",
      stem: {
        "zh-CN": "视频用什么现象来说明不同频率的系统会自发同步？",
        "zh-TW": "影片用什麼現象來說明不同頻率的系統會自發同步？",
        en: "What phenomenon does the video use to show systems of differing rates falling into step?",
      },
      options: {
        "zh-CN": ["路灯依次亮起", "两个人的脚步逐渐合拍", "钟摆逐渐停止", "水面波纹扩散"],
        "zh-TW": ["路燈依次亮起", "兩個人的腳步逐漸合拍", "鐘擺逐漸停止", "水面波紋擴散"],
        en: ["Street lamps lighting in turn", "Two people's footsteps gradually matching", "A pendulum slowly coming to rest", "Ripples spreading across water"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两个节奏不同的人在走动中会不自觉地趋同。视频用这个日常现象说明周期性系统的共振原理。",
        "zh-TW": "兩個節奏不同的人在走動中會不自覺地趨同。影片用這個日常現象說明週期性系統的共振原理。",
        en: "Two people with different rhythms drift into step without intending to. The video uses this everyday scene to explain the resonance of periodic systems.",
      },
    },
    {
      id: "009-q4",
      stem: {
        "zh-CN": "一个周期是 6 天的潮汐和一个周期是 4 天的潮汐，多少天后同时到达高潮？",
        "zh-TW": "一個週期是 6 天的潮汐和一個週期是 4 天的潮汐，多少天後同時到達高潮？",
        en: "One tide has a cycle of 6 days and another has a cycle of 4 days. After how many days do both reach high tide together?",
      },
      options: {
        "zh-CN": ["10 天", "12 天", "24 天", "20 天"],
        "zh-TW": ["10 天", "12 天", "24 天", "20 天"],
        en: ["10 days", "12 days", "24 days", "20 days"],
      },
      answer: 1,
      explain: {
        "zh-CN": "6 和 4 的最小公倍数是 12。12 天后两个潮汐恰好同时到达高潮。",
        "zh-TW": "6 和 4 的最小公倍數是 12。12 天後兩個潮汐恰好同時到達高潮。",
        en: "The least common multiple of 6 and 4 is 12. After twelve days both tides reach high water at the same moment.",
      },
    },
    {
      id: "009-q5",
      stem: {
        "zh-CN": "用质因数分解求 12 和 18 的最小公倍数，应该怎么组合质因数？",
        "zh-TW": "用質因數分解求 12 和 18 的最小公倍數，應該怎麼組合質因數？",
        en: "When finding the least common multiple of 12 and 18 by prime factorisation, how should the primes be combined?",
      },
      options: {
        "zh-CN": ["各取每个质因子的较小指数", "各取每个质因子的较大指数", "把两个分解直接相加", "只取公共的质因子"],
        "zh-TW": ["各取每個質因子的較小指數", "各取每個質因子的較大指數", "把兩個分解直接相加", "只取公共的質因子"],
        en: ["Take the smaller exponent for each prime", "Take the larger exponent for each prime", "Add the two factorisations together", "Take only the shared primes"],
      },
      answer: 1,
      explain: {
        "zh-CN": "12 = 2²×3，18 = 2×3²。各质因子取较大指数得 2²×3² = 36，它同时被两者整除。",
        "zh-TW": "12 = 2²×3，18 = 2×3²。各質因子取較大指數得 2²×3² = 36，它同時被兩者整除。",
        en: "Twelve is 2 squared times 3 and eighteen is 2 times 3 squared. Taking the larger exponent for each prime gives 2 squared times 3 squared, which is 36, and 36 divides by both.",
      },
    },
    {
      id: "009-q6",
      stem: {
        "zh-CN": "如果两个数互相整除，它们的最小公倍数是哪一个？",
        "zh-TW": "如果兩個數互相整除，它們的最小公倍數是哪一個？",
        en: "If one of two numbers divides the other, which of them is the least common multiple?",
      },
      options: {
        "zh-CN": ["较小的那个", "较大的那个", "两数的乘积", "两数的和"],
        "zh-TW": ["較小的那個", "較大的那個", "兩數的乘積", "兩數的和"],
        en: ["The smaller one", "The larger one", "Their product", "Their sum"],
      },
      answer: 1,
      explain: {
        "zh-CN": "较大的那个本身就能被较小的整除，因此它是最小的公共倍数。此时最小公倍数与最大公约数都等于较小者。",
        "zh-TW": "較大的那個本身就能被較小的整除，因此它是最小的公共倍數。此時最小公倍數與最大公因數都等於較小者。",
        en: "The larger number is itself divisible by the smaller, so it is the smallest common multiple. In this case both the least common multiple and the greatest common divisor equal the smaller number.",
      },
    },
    {
      id: "009-q7",
      stem: {
        "zh-CN": "两个齿轮分别有 12 个齿和 18 个齿，要多久它们会重新对齐一次？",
        "zh-TW": "兩個齒輪分別有 12 個齒和 18 個齒，要多久它們會重新對齊一次？",
        en: "Two gears have 12 and 18 teeth respectively. How long until they realign?",
      },
      options: {
        "zh-CN": ["1 圈", "6 圈", "36 圈", "12 圈"],
        "zh-TW": ["1 圈", "6 圈", "36 圈", "12 圈"],
        en: ["One revolution", "Six revolutions", "36 revolutions", "Twelve revolutions"],
      },
      answer: 2,
      explain: {
        "zh-CN": "12 和 18 的最小公倍数是 36。走过 36 圈后两个齿轮的齿才重新排到原来的相对位置。",
        "zh-TW": "12 和 18 的最小公倍數是 36。走過 36 圈後兩個齒輪的齒才重新排到原來的相對位置。",
        en: "The least common multiple of 12 and 18 is 36. Only after 36 revolutions do the teeth return to their original relative arrangement.",
      },
    },
    {
      id: "009-q8",
      stem: {
        "zh-CN": "视频强调「同步」的关键在于什么？",
        "zh-TW": "影片強調「同步」的關鍵在於什麼？",
        en: "What does the video identify as the key to synchronisation?",
      },
      options: {
        "zh-CN": ["两个系统的速度完全相同", "两个系统各自保持自己的节奏，但共享一个公共周期", "人为地让一个系统迁就另一个", "周期越长越容易同步"],
        "zh-TW": ["兩個系統的速度完全相同", "兩個系統各自保持自己的節奏，但共享一個公共週期", "人為地讓一個系統遷就另一個", "週期越長越容易同步"],
        en: ["Both systems run at identical speeds", "Each keeps its own rhythm while sharing a common period", "One system is deliberately slowed to match the other", "Longer cycles synchronise more easily"],
      },
      answer: 1,
      explain: {
        "zh-CN": "同步不要求彼此变速，只要求在公共周期的整数倍处相遇。各自的节奏得以保留。",
        "zh-TW": "同步不要求彼此變速，只要求在公共週期的整數倍處相遇。各自的節奏得以保留。",
        en: "Synchronisation asks no change of speed, only a meeting at an integer multiple of the shared period. Each side keeps its own rhythm.",
      },
    },
    {
      id: "009-q9",
      stem: {
        "zh-CN": "如果把 12 改成 15，最小公倍数会变大还是变小？",
        "zh-TW": "如果把 12 改成 15，最小公倍數會變大還是變小？",
        en: "If 12 is replaced by 15, does the least common multiple grow or shrink?",
      },
      options: {
        "zh-CN": ["变小，从 36 变为 30", "变大，从 36 变为 90", "不变，仍是 36", "变大，从 36 变为 45"],
        "zh-TW": ["變小，從 36 變為 30", "變大，從 36 變為 90", "不變，仍是 36", "變大，從 36 變為 45"],
        en: ["It shrinks, from 36 to 30", "It grows, from 36 to 90", "It stays at 36", "It grows, from 36 to 45"],
      },
      answer: 1,
      explain: {
        "zh-CN": "15 与 18 的最小公倍数是 90，数值确实变大。这里要留意选项给出的具体数字与实际计算是否吻合。",
        "zh-TW": "15 與 18 的最小公倍數是 90，數值確實變大。這裡要留意選項給出的具體數字與實際計算是否吻合。",
        en: "The least common multiple of 15 and 18 is 90, so the value does grow. It is worth checking the concrete figures in the options against the actual computation.",
      },
    },
    {
      id: "009-q10",
      stem: {
        "zh-CN": "最小公倍数与最大公约数之间有什么关系？",
        "zh-TW": "最小公倍數與最大公因數之間有什麼關係？",
        en: "What relation holds between the least common multiple and the greatest common divisor?",
      },
      options: {
        "zh-CN": ["两数之积等于最小公倍数乘最大公约数", "两者相等", "最小公倍数总是最大公约数的两倍", "两者互为倒数"],
        "zh-TW": ["兩數之積等於最小公倍數乘最大公因數", "兩者相等", "最小公倍數總是最大公因數的兩倍", "兩者互為倒數"],
        en: ["The product of the two numbers equals the least common multiple times the greatest common divisor", "They are always equal", "The least common multiple is always twice the greatest common divisor", "They are reciprocals"],
      },
      answer: 0,
      explain: {
        "zh-CN": "对任意两数 \(a, b\)，都有 \(a \times b = \mathrm{lcm}(a,b) \times \mathrm{gcd}(a,b)\)。这条恒等式把两个概念扣在一起。",
        "zh-TW": "對任意兩數 \(a, b\)，都有 \(a \times b = \mathrm{lcm}(a,b) \times \mathrm{gcd}(a,b)\)。這條恆等式把兩個概念扣在一起。",
        en: "For any two numbers, the product of the numbers equals the least common multiple times the greatest common divisor. This identity binds the two ideas together.",
      },
    }
];
