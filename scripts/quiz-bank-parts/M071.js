/* M071 · 平均数的陷阱与真实世界 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = t;

module.exports = [
  {
    id: "M071-q1",
    type: "single",
    stem: t(
      "数据 3、4、5、6、7 的平均数是？",
      "數據 3、4、5、6、7 的平均數是？",
      "The mean of 3, 4, 5, 6, 7 is?",
    ),
    options: o(["5", "6", "4", "25"], ["5", "6", "4", "25"], ["5", "6", "4", "25"]),
    optionExplains: o(
      ["(3+4+5+6+7)/5=5，正确。", "6 不是均值。", "4 不是均值。", "25 是总和。"],
      ["(3+4+5+6+7)/5=5，正確。", "6 不是均值。", "4 不是均值。", "25 是總和。"],
      ["(3+4+5+6+7)/5 = 5, correct.", "6 is not the mean.", "4 is not the mean.", "25 is the total."],
    ),
    answer: 0,
    explain: t("总和 25 除以 5 得 5。", "總和 25 除以 5 得 5。", "Total 25 over 5 gives 5."),
  },
  {
    id: "M071-q2",
    type: "single",
    stem: t(
      "数据 1、2、3、4、100 的平均数是？",
      "數據 1、2、3、4、100 的平均數是？",
      "The mean of 1, 2, 3, 4, 100 is?",
    ),
    options: o(["22", "3", "100", "110"], ["22", "3", "100", "110"], ["22", "3", "100", "110"]),
    optionExplains: o(
      ["110/5=22，正确。", "3 是中位数。", "100 是最大值。", "110 是总和。"],
      ["110/5=22，正確。", "3 是中位數。", "100 是最大值。", "110 是總和。"],
      ["110/5 = 22, correct.", "3 is the median.", "100 is the maximum.", "110 is the total."],
    ),
    answer: 0,
    explain: t("一个极端值就把均值拉高。", "一個極端值就把均值拉高。", "One extreme drags the mean up."),
  },
  {
    id: "M071-q3",
    type: "single",
    stem: t(
      "数据 1、2、3、4、100 的中位数是？",
      "數據 1、2、3、4、100 的中位數是？",
      "The median of 1, 2, 3, 4, 100 is?",
    ),
    options: o(["3", "22", "100", "2"], ["3", "22", "100", "2"], ["3", "22", "100", "2"]),
    optionExplains: o(
      ["排序后正中是 3，正确。", "22 是均值。", "100 是最大值。", "2 偏左。"],
      ["排序後正中是 3，正確。", "22 是均值。", "100 是最大值。", "2 偏左。"],
      ["Sorted, the middle is 3, correct.", "22 is the mean.", "100 is the maximum.", "2 is off-centre."],
    ),
    answer: 0,
    explain: t("中位数不受极端值影响。", "中位數不受極端值影響。", "The median ignores extremes."),
  },
  {
    id: "M071-q4",
    type: "single",
    stem: t(
      "数据 2、5、9 的极差是？",
      "數據 2、5、9 的極差是？",
      "The range of 2, 5, 9 is?",
    ),
    options: o(["7", "5", "9", "16"], ["7", "5", "9", "16"], ["7", "5", "9", "16"]),
    optionExplains: o(
      ["9−2=7，正确。", "5 是中位数。", "9 是最大值。", "16 是总和。"],
      ["9−2=7，正確。", "5 是中位數。", "9 是最大值。", "16 是總和。"],
      ["9 − 2 = 7, correct.", "5 is the median.", "9 is the maximum.", "16 is the total."],
    ),
    answer: 0,
    explain: t("极差=最大−最小=7。", "極差=最大−最小=7。", "Range = max − min = 7."),
  },
  {
    id: "M071-q5",
    type: "single",
    stem: t(
      "平均水深一米，为何一米五的人还会呛水？",
      "平均水深一米，為何一米五的人還會嗆水？",
      "Average depth one metre; why does a 1.5 m person still choke?",
    ),
    options: o(["深浅不均，局部可能远深于一米", "平均算错了", "水位会变", "人不会游泳"],
      ["深淺不均，局部可能遠深於一米", "平均算錯了", "水位會變", "人不會游泳"],
      ["Depth varies; some spots are far deeper", "The average is wrong", "The water level changes", "People cannot swim"]),
    optionExplains: o(
      ["均值掩盖了分布，正确。", "均值未必算错。", "变化不是关键。", "与技能无关。"],
      ["均值掩蓋了分布，正確。", "均值未必算錯。", "變化不是關鍵。", "與技能無關。"],
      ["The mean hides the spread, correct.", "The mean may be right.", "Change is not the point.", "It is not about skill."],
    ),
    answer: 0,
    explain: t("均值掩盖分布，极差揭示落差。", "均值掩蓋分布，極差揭示落差。", "The mean hides the spread; the range reveals it."),
  },
  {
    id: "M071-q6",
    type: "single",
    stem: t(
      "平均数像推土机，指的是？",
      "平均數像推土機，指的是？",
      "Calling the mean a bulldozer means?",
    ),
    options: o(["它把高低差距抹平", "它很重", "它很慢", "它会增加数据"],
      ["它把高低差距抹平", "它很重", "它很慢", "它會增加數據"],
      ["It flattens differences", "It is heavy", "It is slow", "It adds data"]),
    optionExplains: o(
      ["削高填低，正确。", "是比喻不是重量。", "与速度无关。", "它不增加数据。"],
      ["削高填低，正確。", "是比喻不是重量。", "與速度無關。", "它不增加數據。"],
      ["It shaves highs and fills lows, correct.", "It is a metaphor, not weight.", "Unrelated to speed.", "It does not add data."],
    ),
    answer: 0,
    explain: t("均值把差距平均掉。", "均值把差距平均掉。", "The mean averages the gaps away."),
  },
  {
    id: "M071-q7",
    type: "single",
    stem: t(
      "两组数据平均数都是 5，如何区分？",
      "兩組數據平均數都是 5，如何區分？",
      "Two sets both average 5; how to tell them apart?",
    ),
    options: o(["看中位数与极差", "看平均数", "看个数", "看单位"],
      ["看中位數與極差", "看平均數", "看個數", "看單位"],
      ["Use the median and range", "Use the mean", "Use the count", "Use the units"]),
    optionExplains: o(
      ["分布信息藏在两者里，正确。", "均值相同，区分不了。", "个数相同也分不出分布。", "单位相同更看不出。"],
      ["分布資訊藏在兩者裡，正確。", "均值相同，區分不了。", "個數相同也分不出分布。", "單位相同更看不出。"],
      ["The spread lives there, correct.", "The means are equal.", "Equal counts still hide the spread.", "Equal units tell even less."],
    ),
    answer: 0,
    explain: t("均值相同，靠中位数与极差分辨。", "均值相同，靠中位數與極差分辨。", "With equal means, median and range distinguish them."),
  },
  {
    id: "M071-q8",
    type: "single",
    stem: t(
      "发烧病人昼夜体温 41°C 与 33°C，平均 37°C，说明？",
      "發燒病人晝夜體溫 41°C 與 33°C，平均 37°C，說明？",
      "A patient swings 41 °C and 33 °C, averaging 37 °C: this shows?",
    ),
    options: o(["均值正常但极差极大，仍危险", "完全健康", "体温计坏了", "数据无意义"],
      ["均值正常但極差極大，仍危險", "完全健康", "體溫計壞了", "數據無意義"],
      ["The mean looks fine but the range is huge, still dangerous", "Perfectly healthy", "The thermometer is broken", "The data is meaningless"]),
    optionExplains: o(
      ["均值掩盖危险波动，正确。", "剧烈波动并不健康。", "不必假定坏了。", "数据恰恰有意义。"],
      ["均值掩蓋危險波動，正確。", "劇烈波動並不健康。", "不必假定壞了。", "數據恰恰有意義。"],
      ["The mean masks a dangerous swing, correct.", "A huge swing is not healthy.", "No need to assume that.", "The data is exactly meaningful."],
    ),
    answer: 0,
    explain: t("均值 37 却掩盖了 8°C 的巨幅波动。", "均值 37 卻掩蓋了 8°C 的巨幅波動。", "The mean of 37 hides an 8 °C swing."),
  },
  {
    id: "M071-q9",
    type: "multiple",
    stem: t(
      "关于平均数、中位数、极差，正确的是？",
      "關於平均數、中位數、極差，正確的是？",
      "On mean, median and range, which are correct?",
    ),
    options: o(
      ["平均数易受极端值影响", "中位数较稳健", "极差反映最大落差", "三者总是相等"],
      ["平均數易受極端值影響", "中位數較穩健", "極差反映最大落差", "三者總是相等"],
      ["The mean is sensitive to extremes", "The median is more robust", "The range captures the largest gap", "All three are always equal"],
    ),
    optionExplains: o(
      ["一个极端值即可拉高，正确。", "只看中间，正确。", "最大减最小，正确。", "通常不同。"],
      ["一個極端值即可拉高，正確。", "只看中間，正確。", "最大減最小，正確。", "通常不同。"],
      ["One extreme moves it, correct.", "It looks only at the middle, correct.", "Max minus min, correct.", "Usually they differ."],
    ),
    answer: [0, 1, 2],
    explain: t("三者各有侧重，合看才准。", "三者各有側重，合看才準。", "Each tells a different part; read them together."),
  },
  {
    id: "M071-q10",
    type: "fill",
    stem: t(
      "数据 10、20、30 的平均数是 ____。",
      "數據 10、20、30 的平均數是 ____。",
      "The mean of 10, 20, 30 is ____.",
    ),
    fillAnswer: "20",
    explain: t("60/3=20。", "60/3=20。", "60/3 = 20."),
  },
];
