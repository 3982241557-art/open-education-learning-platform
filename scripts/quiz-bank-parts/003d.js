module.exports = [
{
      id: "003-q7",
      stem: {
        "zh-CN": "视频建议把一项大任务如何拆解？",
        "zh-TW": "影片建議把一項大任務如何拆解？",
        en: "How does the video suggest breaking down a large task?",
      },
      options: {
        "zh-CN": ["按性质分类", "切成等长的最小刻度逐格完成", "同时并行推进", "只做最有价值的部分"],
        "zh-TW": ["按性質分類", "切成等長的最小刻度逐格完成", "同時並行推進", "只做最有價值的部分"],
        en: ["By grouping by category", "Into equal minimal notches completed one at a time", "By running several strands in parallel", "By doing only the most valuable part"],
      },
      answer: 1,
      explain: {
        "zh-CN": "拆成等长刻度，每格都能独立完成并独立验收，进度变得可见，拖延的空间随之缩小。",
        "zh-TW": "拆成等長刻度，每格都能獨立完成並獨立驗收，進度變得可見，拖延的空間隨之縮小。",
        en: "Split into equal notches, each independently completable and verifiable, progress becomes visible and the room for procrastination shrinks.",
      },
    },
    {
      id: "003-q8",
      stem: {
        "zh-CN": "数轴上从 2 走到 7，一共跨过多少个刻度间隔？",
        "zh-TW": "數軸上從 2 走到 7，一共跨過多少個刻度間隔？",
        en: "Moving from 2 to 7 along the number line, how many notch intervals are crossed?",
      },
      options: {
        "zh-CN": ["5", "7", "9", "14"],
        "zh-TW": ["5", "7", "9", "14"],
        en: ["5", "7", "9", "14"],
      },
      answer: 0,
      explain: {
        "zh-CN": "间隔数等于终点坐标减起点坐标，即 7 − 2 = 5。数轴上量出来的永远是间隔，不是刻度的总数。",
        "zh-TW": "間隔數等於終點座標減起點座標，即 7 − 2 = 5。數軸上量出來的永遠是間隔，不是刻度的總數。",
        en: "The number of intervals is the final coordinate minus the initial one, so 7 minus 2 equals 5. What the line measures is intervals, never the total count of notches.",
      },
    }
];
