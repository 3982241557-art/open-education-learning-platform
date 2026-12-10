module.exports = [
  {
    id: "M033-q1",
    stem: { "zh-CN": "要把一条线段三等分却找不到刻度，视频借助的是什么定理？", "zh-TW": "要把一條線段三等分卻找不到刻度，影片借助的是什麼定理？", en: "To trisect a segment with no mark to use, which theorem does the video rely on?" },
    options: {
      "zh-CN": ["勾股定理","平行线分线段成比例","三角形内角和定理","相似三角形面积比"],
      "zh-TW": ["勾股定理","平行線分線段成比例","三角形內角和定理","相似三角形面積比"],
      en: ["Pythagorean theorem","Parallel lines cutting a segment in proportion","Triangle angle sum","Similar-triangle area ratio"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说想绕开死胡同，得靠平行线分线段成比例，把斜线上的等距比例投射回木条。", "zh-TW": "影片說想繞開死胡同，得靠平行線分線段成比例，把斜線上的等距比例投射回木條。", en: "The video says the way out is parallel lines cutting a segment in proportion, projecting the equal spacing back onto the strip." },
  },
  {
    id: "M033-q2",
    stem: { "zh-CN": "在斜向辅助线上，视频用直尺量出了几段等长刻度？", "zh-TW": "在斜向輔助線上，影片用直尺量出了幾段等長刻度？", en: "How many equal marks does the video measure on the slanted auxiliary line?" },
    options: {
      "zh-CN": ["两段 3 厘米","四段 1 厘米","五段等长","三段 2 厘米"],
      "zh-TW": ["兩段 3 厘米","四段 1 厘米","五段等長","三段 2 厘米"],
      en: ["Two 3 cm marks","Four 1 cm marks","Five equal marks","Three 2 cm marks"],
    },
    answer: 3,
    explain: { "zh-CN": "视频说在斜线上用直尺轻松量出三段 2 厘米的刻度，再把这些点平移回木条。", "zh-TW": "影片說在斜線上用直尺輕鬆量出三段 2 厘米的刻度，再把這些點平移回木條。", en: "The video measures three 2-centimetre marks on the slanted line, then projects those points back to the strip." },
  },
  {
    id: "M033-q3",
    stem: { "zh-CN": "为什么普通直尺在 10 厘米木条上找不到 10/3 的落点？", "zh-TW": "為什麼普通直尺在 10 厘米木條上找不到 10/3 的落點？", en: "Why can an ordinary ruler not mark 10/3 on a 10-centimetre strip?" },
    options: {
      "zh-CN": ["因为木条太短","因为直尺是斜的","因为 10/3 是循环小数，刻度上没有精确对应","因为 10/3 不存在"],
      "zh-TW": ["因為木條太短","因為直尺是斜的","因為 10/3 是循環小數，刻度上沒有精確對應","因為 10/3 不存在"],
      en: ["Because the strip is too short","Because the ruler is slanted","Because 10/3 is a repeating decimal with no exact mark","Because 10/3 does not exist"],
    },
    answer: 2,
    explain: { "zh-CN": "每段 3.33 厘米是循环小数，直尺刻度无法精确落点，所以要用几何方法绕开。", "zh-TW": "每段 3.33 厘米是循環小數，直尺刻度無法精確落點，所以要用幾何方法繞開。", en: "Each piece is 3.33 cm, a repeating decimal with no exact ruler mark, so a geometric construction bypasses it." },
  },
  {
    id: "M033-q4",
    stem: { "zh-CN": "把斜线的等分点平移回木条时，关键要求是什么？", "zh-TW": "把斜線的等分點平移回木條時，關鍵要求是什麼？", en: "When projecting the marks back, what is the key requirement?" },
    options: {
      "zh-CN": ["线条必须绝对平行","每段必须大于 2 厘米","斜线必须是水平的","木条必须换一根"],
      "zh-TW": ["線條必須絕對平行","每段必須大於 2 厘米","斜線必須是水平的","木條必須換一根"],
      en: ["The lines must be truly parallel","Each part must exceed 2 cm","The slanted line must be horizontal","The strip must be swapped"],
    },
    answer: 0,
    explain: { "zh-CN": "视频强调只要线条绝对平行，斜线上的等距比例就会原样投射到木条上。", "zh-TW": "影片強調只要線條絕對平行，斜線上的等距比例就會原樣投射到木條上。", en: "The video stresses that only truly parallel lines project the equal spacing intact." },
  },
  {
    id: "M033-q5",
    stem: { "zh-CN": "把斜线终点与木条末端相连的作用是什么？", "zh-TW": "把斜線終點與木條末端相連的作用是什麼？", en: "What is the point of joining the slanted line's end to the strip's far end?" },
    options: {
      "zh-CN": ["测量斜线长度","形成一条闭合的参考线，用来定出平行方向","让木条变长","画一个圆"],
      "zh-TW": ["測量斜線長度","形成一條閉合的參考線，用來定出平行方向","讓木條變長","畫一個圓"],
      en: ["It measures the slanted line","It forms a closing reference line that fixes the parallel direction","It lengthens the strip","It draws a circle"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说核心是封闭平移，将斜线终点与木条末端相连，再顺着这条连线推平行线。", "zh-TW": "影片說核心是封閉平移，將斜線終點與木條末端相連，再順著這條連線推平行線。", en: "The video calls it a closing translation: join the ends, then push parallels along that joining line." },
  },
  {
    id: "M033-q6",
    stem: { "zh-CN": "平行线分线段成比例的核心结论是什么？", "zh-TW": "平行線分線段成比例的核心結論是什麼？", en: "What is the core result of parallel lines cutting a segment in proportion?" },
    options: {
      "zh-CN": ["一组平行线截两条直线，所得对应线段成比例","平行线一定等长","平行线会把线段加倍","平行线的夹角是 360 度"],
      "zh-TW": ["一組平行線截兩條直線，所得對應線段成比例","平行線一定等長","平行線會把線段加倍","平行線的夾角是 360 度"],
      en: ["Parallel lines cutting two lines produce proportional segments","Parallel lines are always equal in length","Parallel lines double the segment","Parallel lines meet at 360 degrees"],
    },
    answer: 0,
    explain: { "zh-CN": "这是定理本身：一组平行线截两条直线，所得对应线段的比相等，所以斜线的等距比例能被完整投射。", "zh-TW": "這是定理本身：一組平行線截兩條直線，所得對應線段的比相等，所以斜線的等距比例能被完整投射。", en: "That is the theorem: parallel lines cut proportional segments, so the equal spacing projects completely." },
  },
  {
    id: "M033-q7",
    stem: { "zh-CN": "视频里木条总共长多少？被分成几等份？", "zh-TW": "影片裡木條總共長多少？被分成幾等份？", en: "How long is the strip, and into how many equal parts is it cut?" },
    options: {
      "zh-CN": ["10 厘米，五等份","10 厘米，三等份","12 厘米，四等份","9 厘米，三等份"],
      "zh-TW": ["10 厘米，五等份","10 厘米，三等份","12 厘米，四等份","9 厘米，三等份"],
      en: ["10 cm, five parts","10 cm, three parts","12 cm, four parts","9 cm, three parts"],
    },
    answer: 1,
    explain: { "zh-CN": "视频开头说手里有根 10 厘米的木条，想严丝合缝地分成三等份，每份 3.33 厘米。", "zh-TW": "影片開頭說手裡有根 10 厘米的木條，想嚴絲合縫地分成三等份，每份 3.33 厘米。", en: "It opens with a 10-centimetre strip to be split into three seamless 3.33-centimetre parts." },
  },
  {
    id: "M033-q8",
    stem: { "zh-CN": "这个方法的本质是把哪里的比例「转移」到哪里？", "zh-TW": "這個方法的本質是把哪裡的比例「轉移」到哪裡？", en: "What ratio does the method transfer, and from where to where?" },
    options: {
      "zh-CN": ["从斜线转移到木条","从角度转移到面积","从木条转移到直尺","从圆转移到三角形"],
      "zh-TW": ["從斜線轉移到木條","從角度轉移到面積","從木條轉移到直尺","從圓轉移到三角形"],
      en: ["From the slanted line to the strip","From angle to area","From the strip to the ruler","From a circle to a triangle"],
    },
    answer: 0,
    explain: { "zh-CN": "斜线虽然分好了，核心是怎么把完美比例转移到木条上，平行线就是那个「转移器」。", "zh-TW": "斜線雖然分好了，核心是怎麼把完美比例轉移到木條上，平行線就是那個「轉移器」。", en: "The core is moving the perfect ratio from the slanted line onto the strip, and parallel lines do the transfer." },
  },
  {
    id: "M033-q9",
    stem: { "zh-CN": "如果推平行线时方向歪了，会发生什么？", "zh-TW": "如果推平行線時方向歪了，會發生什麼？", en: "What happens if the pushed lines are not parallel?" },
    options: {
      "zh-CN": ["斜线会消失","木条会自动伸长","等距比例被扭曲，三等分变得不等","结果仍然精确"],
      "zh-TW": ["斜線會消失","木條會自動伸長","等距比例被扭曲，三等分變得不等","結果仍然精確"],
      en: ["The slanted line disappears","The strip stretches itself","The equal spacing distorts and the parts become unequal","The result stays exact"],
    },
    answer: 2,
    explain: { "zh-CN": "比例投射依赖线条绝对平行，一旦不平，对应线段的比就变了，等分也就不再相等。", "zh-TW": "比例投射依賴線條絕對平行，一旦不平，對應線段的比就變了，等分也就不再相等。", en: "The projection depends on parallelism; once broken, the segment ratios change and the parts differ." },
  },
  {
    id: "M033-q10",
    stem: { "zh-CN": "这个方法最能体现下面哪种数学思想？", "zh-TW": "這個方法最能體現下面哪種數學思想？", en: "Which mathematical idea does this method best illustrate?" },
    options: {
      "zh-CN": ["随机尝试","对称图形","把难测的量转化到容易测的位置","无限逼近"],
      "zh-TW": ["隨機嘗試","對稱圖形","把難測的量轉化到容易測的位置","無限逼近"],
      en: ["Random trial","Symmetry","Transforming a hard-to-measure quantity into an easy-to-measure position","Infinite approximation"],
    },
    answer: 2,
    explain: { "zh-CN": "在斜线上量、再投影回木条，正是把「不好量的」转化为「好量的」，这是几何构造的典型思路。", "zh-TW": "在斜線上量、再投影回木條，正是把「不好量的」轉化為「好量的」，這是幾何構造的典型思路。", en: "Measuring on the slanted line then projecting back turns the hard case into an easy one, a classic construction insight." },
  },
];
