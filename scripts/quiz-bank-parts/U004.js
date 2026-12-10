module.exports = [
  {
    id: "U004-q1",
    stem: { "zh-CN": "「刷到同龄人年薪百万」时，最容易出现什么认知偏差？", "zh-TW": "「刷到同齡人年薪百萬」時，最容易出現什麼認知偏差？", en: "Seeing a peer earn a million, what bias hits hardest?" },
    options: {
      "zh-CN": ["幸存者偏差：只看到成功的少数，忽略了沉默的大多数","锚定偏差","没有偏差","确认偏差"],
      "zh-TW": ["倖存者偏差：只看到成功的少數，忽略了沉默的大多數","錨定偏差","沒有偏差","確認偏差"],
      en: ["Survivor bias: you see the few who made it, not the silent majority","Anchoring","No bias","Confirmation bias"],
    },
    answer: 0,
    explain: { "zh-CN": "能被刷到的往往是成功的极少数，失败或普通的大多数不会出现在信息流里，于是误判了平均水平。", "zh-TW": "能被刷到的往往是成功的極少數，失敗或普通的大多數不會出現在信息流裡，於是誤判了平均水平。", en: "The feed shows the rare winners, never the average majority, so you misjudge what normal looks like." },
  },
  {
    id: "U004-q2",
    stem: { "zh-CN": "「年薪百万」这类网络数字为���么不可轻信？", "zh-TW": "「年薪百萬」這類網路數字為什麼不可輕信？", en: "Why distrust a headline like 'a million a year'?" },
    options: {
      "zh-CN": ["因为一定造假","因为太常见","样本经过筛选，且可能存在夸大、税前口径等差异","因为有具体数字"],
      "zh-TW": ["因為一定造假","因為太常見","樣本經過篩選，且可能存在誇大、稅前口徑等差異","因為有具體數字"],
      en: ["It is surely fake","It is too common","The sample is filtered and may be inflated or pre-tax","It has a specific number"],
    },
    answer: 2,
    explain: { "zh-CN": "个别案例被放大展示，还可能有口径（税前/含期权）与夸大，不能当作整体分布。", "zh-TW": "個別案例被放大展示，還可能有口徑（稅前/含期權）與誇大，不能當作整體分布。", en: "Individual cases are amplified, with differing definitions (pre-tax, equity) and exaggeration, so they are not the distribution." },
  },
  {
    id: "U004-q3",
    stem: { "zh-CN": "用分数与比例看「年薪百万」，它其实是？", "zh-TW": "用分數與比例看「年薪百萬」，它其實是？", en: "In fraction terms, 'a million a year' is really?" },
    options: {
      "zh-CN": ["中位数","整体中的一个很小的比例，并不是普遍水平","最小值","所有人的平均水平"],
      "zh-TW": ["中位數","整體中一個很小的比例，並不是普遍水平","最小值","所有人的平均水平"],
      en: ["The median","A tiny fraction of the whole, not the norm","The minimum","The average"],
    },
    answer: 1,
    explain: { "zh-CN": "把百万收入放到整体人群中是一小撮，比例极低，看到它并不代表自己该对标它。", "zh-TW": "把百萬收入放到整體人群中是一小撮，比例極低，看到它並不代表自己該對標它。", en: "As a share of the whole it is a sliver; seeing it does not mean it is the benchmark." },
  },
  {
    id: "U004-q4",
    stem: { "zh-CN": "中位数比平均数更能反映典型水平吗？为什么？", "zh-TW": "中位數比平均數更能反映典型水平嗎？為什麼？", en: "Is the median a better typical value than the mean? Why?" },
    options: {
      "zh-CN": ["是，平均数会被极端高值拉高，中位数不易受影响","否，平均数总是更好","两者完全一样","中位数不可计算"],
      "zh-TW": ["是，平均數會被極端高值拉高，中位數不易受影響","否，平均數總是更好","兩者完全一樣","中位數不可計算"],
      en: ["Yes: the mean is pulled up by extremes, the median is robust","No, the mean is always better","They are identical","Median is uncomputable"],
    },
    answer: 0,
    explain: { "zh-CN": "收入分布严重右偏，少数极高收入会把平均数拉高，多数人的真实位置更接近中位数。", "zh-TW": "收入分布嚴重右偏，少數極高收入會把平均數拉高，多數人的真實位置更接近中位數。", en: "Income is heavily right-skewed; a few outliers inflate the mean, while most people sit near the median." },
  },
  {
    id: "U004-q5",
    stem: { "zh-CN": "「比例」和「比例尺」在理解这类信息时的作用是什么？", "zh-TW": "「比例」和「比例尺」在理解這類信息時的作用是什麼？", en: "What role do ratios play in reading such info?" },
    options: {
      "zh-CN": ["让计算变难","让数字变大","没有作用","把绝对数字放进整体，判断它是多大的一份"],
      "zh-TW": ["讓計算變難","讓數字變大","沒有作用","把絕對數字放進整體，判斷它是多大的一份"],
      en: ["They complicate","They enlarge numbers","No role","They place an absolute number in the whole to judge its share"],
    },
    answer: 3,
    explain: { "zh-CN": "单看「百万」很震撼，但用比例衡量，才能知道它在整体中是多么小的一部分。", "zh-TW": "單看「百萬」很震撼，但用比例衡量，才能知道它在整體中是多麼小的一部分。", en: "A million shocks alone, but as a share it reveals how small a piece it is." },
  },
  {
    id: "U004-q6",
    stem: { "zh-CN": "如果得出结论「同龄人都年薪百万」，问题出在哪？", "zh-TW": "如果得出結論「同齡人都年薪百萬」，問題出在哪？", en: "If you conclude 'all my peers earn a million', what went wrong?" },
    options: {
      "zh-CN": ["计算错误","没有问题","单位错误","把被展示的少数当成了全体，低估了分母"],
      "zh-TW": ["計算錯誤","沒有問題","單位錯誤","把被展示的少數當成了全體，低估了分母"],
      en: ["Arithmetic error","Nothing","Unit error","You took the displayed few for everyone, underestimating the denominator"],
    },
    answer: 3,
    explain: { "zh-CN": "错误在于分母：你只数了被看到的成功者，忘了庞大的、没被展示的普通人。", "zh-TW": "錯誤在於分母：你只數了被看到的成功者，忘了龐大的、沒被展示的普通人。", en: "The error is the denominator: you counted only visible winners and forgot the huge unseen ordinary population." },
  },
  {
    id: "U004-q7",
    stem: { "zh-CN": "用分数思想，面对「年薪百万」最理性的态度是？", "zh-TW": "用分數思想，面對「年薪百萬」最理性的態度是？", en: "Using fractions, what is the most rational stance?" },
    options: {
      "zh-CN": ["把它看作整体里的一个小比例，当作参考，不必当标准","完全无视","照抄他人路径","立刻焦虑"],
      "zh-TW": ["把它看作整體裡的一個小比例，當作參考，不必當標準","完全無視","照抄他人路徑","立刻焦慮"],
      en: ["Treat it as a small fraction to reference, not a standard","Ignore entirely","Copy their path","Panic"],
    },
    answer: 0,
    explain: { "zh-CN": "既不盲目对标也不完全无视，把它当作分布中的一个小概率样本，再判断是否与自己相关。", "zh-TW": "既不盲目對標也不完全無視，把它當作分布中的一個小概率樣本，再判斷是否與自己相關。", en: "Neither benchmark blindly nor ignore it: treat it as a rare sample and assess its relevance." },
  },
  {
    id: "U004-q8",
    stem: { "zh-CN": "为什么「平均数」容易被极端值绑架？", "zh-TW": "為什麼「平均數」容易被極端值綁架？", en: "Why is the mean hostage to extremes?" },
    options: {
      "zh-CN": ["因为它不计算","因为它是中位数","因为分母为零","平均是求和后相除，一个极大值就能显著抬高结果"],
      "zh-TW": ["因為它不計算","因為它是中位數","因為分母為零","平均是求和後相除，一個極大值就能顯著抬高結果"],
      en: ["It does not compute","It is the median","The denominator is zero","It sums then divides, so one huge value raises it markedly"],
    },
    answer: 3,
    explain: { "zh-CN": "求和时每个极端值都按全额进入分子，但分母（人数）不变，于是均值被拉高。", "zh-TW": "求和時每個極端值都按全額進入分子，但分母（人數）不變，於是均值被拉高。", en: "Each extreme enters the numerator at full weight while the denominator stays fixed, inflating the average." },
  },
  {
    id: "U004-q9",
    stem: { "zh-CN": "「比例尺」的思想还能用在哪些日常判断？", "zh-TW": "「比例尺」的思想還能用在哪些日常判斷？", en: "Where else does the ratio-scale idea apply?" },
    options: {
      "zh-CN": ["只能用于地图","只能用于几何","看统计数据、评估风险概率、比较人群规模","无法用于生活"],
      "zh-TW": ["只能用於地圖","只能用於幾何","看統計數據、評估風險概率、比較人群規模","無法用於生活"],
      en: ["Only maps","Only geometry","Reading statistics, estimating risk, comparing group sizes","Not in life"],
    },
    answer: 2,
    explain: { "zh-CN": "凡是「绝对数字很吓人」的地方，用比例和分母重新衡量，往往能得到更真实的判断。", "zh-TW": "凡是「絕對數字很嚇人」的地方，用比例和分母重新衡量，往往能得到更真實的判斷。", en: "Wherever an absolute number alarms, re-measuring with ratios and denominators usually yields a truer picture." },
  },
  {
    id: "U004-q10",
    stem: { "zh-CN": "这节课的落脚点是什么？", "zh-TW": "這節課的落腳點是什麼？", en: "What is the lesson's landing point?" },
    options: {
      "zh-CN": ["远离所有信息","相信平均数","用分数与比例的思维，抵御被个别案例放大的焦虑","赚够一百万"],
      "zh-TW": ["遠離所有信息","相信平均數","用分數與比例的思維，抵禦被個別案例放大的焦慮","賺夠一百萬"],
      en: ["Avoid all information","Trust the mean","Use fractions and ratios to resist anxiety amplified by isolated cases","Earn a million"],
    },
    answer: 2,
    explain: { "zh-CN": "真正要练的是分辨「一个被展示的样本」和「整体分布」，用比例眼光看待被放大的个别数字。", "zh-TW": "真正要練的是分辨「一個被展示的樣本」和「整體分布」，用比例眼光看待被放大的個別數字。", en: "The skill is telling a displayed sample from the distribution and reading amplified numbers through a ratio lens." },
  },
];
