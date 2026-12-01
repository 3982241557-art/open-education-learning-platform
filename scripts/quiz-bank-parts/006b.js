module.exports = [
{
      id: "006-q6",
      stem: {
        "zh-CN": "两个数的科学计数法系数相同，指数相差 2，它们的比值是多少？",
        "zh-TW": "兩個數的科學計數法係數相同，指數相差 2，它們的比值是多少？",
        en: "Two numbers share the same mantissa and their exponents differ by two. What is their ratio?",
      },
      options: {
        "zh-CN": ["2", "10", "100", "不确定"],
        "zh-TW": ["2", "10", "100", "不確定"],
        en: ["2", "10", "100", "Indeterminate"],
      },
      answer: 2,
      explain: {
        "zh-CN": "系数约去后比值是 \(10^2 = 100\)。这就是数量级标尺可以直接读数的原理。",
        "zh-TW": "係數約去後比值是 \(10^2 = 100\)。這就是數量級標尺可以直接讀數的原理。",
        en: "Cancelling the common mantissa leaves a ratio of 10 squared, which is 100. That is the principle behind reading a magnitude scale directly.",
      },
    },
    {
      id: "006-q7",
      stem: {
        "zh-CN": "地球到太阳的距离约为 150000000 公里，用科学计数法表示接近哪个值？",
        "zh-TW": "地球到太陽的距離約為 150000000 公里，用科學計數法表示接近哪個值？",
        en: "The distance from the Earth to the Sun is about 150000000 kilometres. Which scientific notation comes closest?",
      },
      options: {
        "zh-CN": ["\(1.5 \times 10^7\)", "\(1.5 \times 10^8\)", "\(15 \times 10^7\)", "\(1.5 \times 10^9\)"],
        "zh-TW": ["\(1.5 \times 10^7\)", "\(1.5 \times 10^8\)", "\(15 \times 10^7\)", "\(1.5 \times 10^9\)"],
        en: ["1.5 times ten to the seventh", "1.5 times ten to the eighth", "15 times ten to the seventh", "1.5 times ten to the ninth"],
      },
      answer: 1,
      explain: {
        "zh-CN": "小数点左移八位得 1.5，指数是 8，量级为一亿。压平之后数量级一目了然。",
        "zh-TW": "小數點左移八位得 1.5，指數是 8，量級為一億。壓平之後數量級一目了然。",
        en: "Shifting the decimal point eight places left gives 1.5 with an exponent of 8, placing the magnitude at a hundred million. Compressed this way the scale is immediately legible.",
      },
    },
    {
      id: "006-q8",
      stem: {
        "zh-CN": "视频用什么比喻来说明数量级之间的差距？",
        "zh-TW": "影片用什麼比喻來說明數量級之間的差距？",
        en: "What image does the video use to convey the gap between orders of magnitude?",
      },
      options: {
        "zh-CN": ["用梯子", "用珠峰与一粒沙", "用时钟", "用温度计"],
        "zh-TW": ["用梯子", "用珠峰與一粒沙", "用時鐘", "用溫度計"],
        en: ["A ladder", "An Everest and a grain of sand", "A clock", "A thermometer"],
      },
      answer: 1,
      explain: {
        "zh-CN": "数量级差十倍，在感知上已经是完全不同的尺度。视频用珠峰与沙粒的对比，让抽象差距落地。",
        "zh-TW": "數量級差十倍，在感知上已經是完全不同的尺度。影片用珠峰與沙粒的對比，讓抽象差距落地。",
        en: "A tenfold gap in magnitude is already a wholly different scale to the senses. The video's image of an Everest and a grain of sand brings the abstract gap down to earth.",
      },
    }
];
