module.exports = [
  {
    id: "M036-q1",
    stem: { "zh-CN": "几何压轴题里，「A 字、X 字、一线三等角」本质都是什么？", "zh-TW": "幾何壓軸題裡，「A 字、X 字、一線三等角」本質都是什麼？", en: "In hard geometry problems, what are the A-shape, X-shape and three-equal-angles setups really?" },
    options: {
      "zh-CN": ["全等三角形","圆的切线","相似三角形的基本模型","面积公式"],
      "zh-TW": ["全等三角形","圓的切線","相似三角形的基本模型","面積公式"],
      en: ["Congruent triangles","Circle tangents","Basic similar-triangle models","Area formulas"],
    },
    answer: 2,
    explain: { "zh-CN": "视频说这些花样翻新的图形，剥掉伪装后都是相似三角形，掌握骨架就能从一团乱麻中拎出主线。", "zh-TW": "影片說這些花樣翻新的圖形，剝掉偽裝後都是相似三角形，掌握骨架就能從一團亂麻中拎出主線。", en: "Stripped of disguise they are all similar triangles; knowing the skeleton pulls the main line out of the mess." },
  },
  {
    id: "M036-q2",
    stem: { "zh-CN": "「A 字型」相似的特征是什么？", "zh-TW": "「A 字型」相似的特徵是什麼？", en: "What characterizes A-shape similarity?" },
    options: {
      "zh-CN": ["两条平行线截出一个小三角形套在大三角形里","是一个圆","有两个直角","三条边都相等"],
      "zh-TW": ["兩條平行線截出一個小三角形套在大三角形裡","是一個圓","有兩個直角","三條邊都相等"],
      en: ["Two parallel lines cut a small triangle nested inside a big one","It is a circle","Two right angles","All three sides equal"],
    },
    answer: 0,
    explain: { "zh-CN": "A 字型就是一横压下去，上面小三角形和外面大三角形共用顶角、底边平行，于是相似。", "zh-TW": "A 字型就是一橫壓下去，上面小三角形和外面大三角形共用頂角、底邊平行，於是相似。", en: "A bar across the top leaves a small triangle sharing the apex with the big one under a parallel base, hence similar." },
  },
  {
    id: "M036-q3",
    stem: { "zh-CN": "「X 字型」（沙漏型）相似靠什么条件？", "zh-TW": "「X 字型」（沙漏型）相似靠什麼條件？", en: "What makes the X-shape (hourglass) similar?" },
    options: {
      "zh-CN": ["所有边相等","两条竖线平行，对顶角相等","有一个直角","是等边三角形"],
      "zh-TW": ["所有邊相等","兩條豎線平行，對頂角相等","有一個直角","是等邊三角形"],
      en: ["All sides equal","Two parallel lines with equal vertical angles","One right angle","It is equilateral"],
    },
    answer: 1,
    explain: { "zh-CN": "上下两条线平行，交叉处的对顶角相等，于是左右两个三角形相似。", "zh-TW": "上下兩條線平行，交叉處的對頂角相等，於是左右兩個三角形相似。", en: "Parallel top and bottom lines give equal vertical angles at the crossing, so the two triangles are similar." },
  },
  {
    id: "M036-q4",
    stem: { "zh-CN": "「一线三等角」模型的抓手是什么？", "zh-TW": "「一線三等角」模型的抓手是什麼？", en: "What is the key to the three-equal-angles-on-one-line model?" },
    options: {
      "zh-CN": ["同一条直线上三个相等的角","三条垂直边","三个直角","三个圆"],
      "zh-TW": ["同一條直線上有三個相等的角","三條垂直邊","三個直角","三個圓"],
      en: ["Three equal angles on one straight line","Three perpendicular sides","Three right angles","Three circles"],
    },
    answer: 0,
    explain: { "zh-CN": "一条直线上出现三个相等的角，周边三角形的另两个角和自然相等，于是构成相似。", "zh-TW": "一條直線上出現三個相等的角，周邊三角形的另兩個角和自然相等，於是構成相似。", en: "Three equal angles on a line force the remaining angle sums to match, giving similarity." },
  },
  {
    id: "M036-q5",
    stem: { "zh-CN": "面对压轴题，视频建议的第一步是什么？", "zh-TW": "面對壓軸題，影片建議的第一步是什麼？", en: "For a final exam problem, what first step does the video suggest?" },
    options: {
      "zh-CN": ["先设未知数","先识别出相似骨架，而不是急着算","先背答案","先画圆"],
      "zh-TW": ["先設未知數","先識別出相似骨架，而不是急著算","先背答案","先畫圓"],
      en: ["Assign variables first","Spot the similar-triangle skeleton before calculating","Memorize the answer","Draw a circle"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说别急着列式，先从复杂图形里认出 A 字、X 字或一线三等角这些骨架。", "zh-TW": "影片說別急著列式，先從複雜圖形裡認出 A 字、X 字或一線三等角這些骨架。", en: "Rather than writing equations, first recognize the A, X or three-angle skeleton inside the figure." },
  },
  {
    id: "M036-q6",
    stem: { "zh-CN": "识别出相似三角形后，最大的好处是什么？", "zh-TW": "識別出相似三角形後，最大的好處是什麼？", en: "Once you spot similar triangles, what is the biggest benefit?" },
    options: {
      "zh-CN": ["可以画圆","可以证明全等","可以直接列出对应边成比例的方程","可以求面积最大值"],
      "zh-TW": ["可以畫圓","可以證明全等","可以直接列出對應邊成比例的方程","可以求面積最大值"],
      en: ["You can draw a circle","You can prove congruence","You can write proportional-side equations directly","You can maximize area"],
    },
    answer: 2,
    explain: { "zh-CN": "相似一旦成立，对应边成比例，未知量就能套进方程里解出来。", "zh-TW": "相似一旦成立，對應邊成比例，未知量就能套進方程裡解出來。", en: "Similarity gives proportional sides, so the unknown fits straight into an equation." },
  },
  {
    id: "M036-q7",
    stem: { "zh-CN": "练习册做满五本，遇到压轴题仍卡壳，视频认为原因是什么？", "zh-TW": "練習冊做滿五本，遇到壓軸題仍卡殼，影片認為原因是什麼？", en: "Why does the video say you can still stall despite finishing five workbooks?" },
    options: {
      "zh-CN": ["没有天赋","练习册太少","缺的是对模型骨架的识别，而不是题目数量","题目太难"],
      "zh-TW": ["沒有天賦","練習冊太少","缺的是對模型骨架的識別，而不是題目數量","題目太難"],
      en: ["No talent","Too few workbooks","You lack model-skeleton recognition, not problem quantity","The problems are too hard"],
    },
    answer: 2,
    explain: { "zh-CN": "视频说问题往往不在做的题不够，而在于没把图形抽象成可识别的相似骨架。", "zh-TW": "影片說問題往往不在做的題不夠，而在於沒把圖形抽象成可識別的相似骨架。", en: "The gap is usually abstraction into recognizable similar-triangle skeletons, not more problems." },
  },
  {
    id: "M036-q8",
    stem: { "zh-CN": "A 字型里，若平行线把大三角形分成上下两部分，上下面积比与小三角形面积有什么关系？", "zh-TW": "A 字型裡，若平行線把大三角形分成上下兩部分，上下面積比與小三角形面積有什麼關係？", en: "In the A-shape, how does the top small triangle's area relate to the whole?" },
    options: {
      "zh-CN": ["面积比等于相似比","没有关系","面积比等于相似比的平方","面积相等"],
      "zh-TW": ["面積比等於相似比","沒有關係","面積比等於相似比的平方","面積相等"],
      en: ["Area ratio equals similarity ratio","No relation","The area ratio is the square of the similarity ratio","Areas are equal"],
    },
    answer: 2,
    explain: { "zh-CN": "小三角形与大三角形相似，面积之比是边长相似比的平方，这正是与 M035 那节课的呼应。", "zh-TW": "小三角形與大三角形相似，面積之比是邊長相似比的平方，這正是與 M035 那節課的呼應。", en: "The small and big triangles are similar, so their area ratio is the square of the side ratio, echoing the area lesson." },
  },
  {
    id: "M036-q9",
    stem: { "zh-CN": "为什么说掌握骨架后「一题解得，百题皆通」？", "zh-TW": "為什麼說掌握骨架後「一題解得，百題皆通」？", en: "Why does mastering the skeleton mean one solved problem opens a hundred?" },
    options: {
      "zh-CN": ["题目会变简单","题目会重复出现原题","题型花样虽多，底层模型就那几种","背下答案即可"],
      "zh-TW": ["題目會變簡單","題目會重複出現原題","題型花樣雖多，底層模型就那幾種","背下答案即可"],
      en: ["Problems get easier","The same problem repeats verbatim","The surface variety is large but the underlying models are few","Memorize the answer"],
    },
    answer: 2,
    explain: { "zh-CN": "压轴题千变万化，但剥开都是那几种相似骨架，吃透一种就能迁移到同类。", "zh-TW": "壓軸題千變萬化，但剝開都是那幾種相似骨架，吃透一種就能遷移到同類。", en: "However varied the problems look, they reduce to a handful of similar-triangle skeletons you can transfer." },
  },
  {
    id: "M036-q10",
    stem: { "zh-CN": "识别骨架时，最常被忽略的信息是什么？", "zh-TW": "識別骨架時，最常被忽略的信息是什麼？", en: "When spotting a skeleton, what is most often overlooked?" },
    options: {
      "zh-CN": ["隐性的平行线与相等的角","题目给的数字","已知的边长","图形外的文字"],
      "zh-TW": ["隱性的平行線與相等的角","題目給的數字","已知的邊長","圖形外的文字"],
      en: ["Hidden parallel lines and equal angles","The numbers in the problem","Given side lengths","Text outside the figure"],
    },
    answer: 0,
    explain: { "zh-CN": "相似成立依赖平行与等角，而它们常藏在图形内部不易察觉，需要主动去找。", "zh-TW": "相似成立依賴平行與等角，而它們常藏在圖形內部不易察覺，需要主動去找。", en: "Similarity needs parallel lines and equal angles, which are often hidden inside the figure and must be sought." },
  },
];
