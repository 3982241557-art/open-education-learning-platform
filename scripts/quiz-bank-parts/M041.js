module.exports = [
  {
    id: "M041-q1",
    stem: { "zh-CN": "垂径定理的内容是什么？", "zh-TW": "垂徑定理的內容是什麼？", en: "What does the perpendicular-chord theorem state?" },
    options: {
      "zh-CN": ["弧长等于半径","圆内角等于圆心角","垂直于弦的直径平分弦，也平分弦所对的弧","弦相等则直径相等"],
      "zh-TW": ["弧長等於半徑","圓內角等於圓心角","垂直於弦的直徑平分弦，也平分弦所對的弧","弦相等則直徑相等"],
      en: ["Arc equals radius","Inscribed angle equals central","A diameter perpendicular to a chord bisects the chord and its arcs","Equal chords give equal diameters"],
    },
    answer: 2,
    explain: { "zh-CN": "视频说垂直于弦的直径会同时把弦和它所对的弧一分为二，这是圆形计算的核心。", "zh-TW": "影片說垂直於弦的直徑會同時把弦和它所對的弧一分為二，這是圓形計算的核心。", en: "A perpendicular diameter bisects both the chord and its arcs, the core of circle computation." },
  },
  {
    id: "M041-q2",
    stem: { "zh-CN": "已知圆的半径 r 和弦的一半 a，弦到圆心的距离 d 由什么公式给出？", "zh-TW": "已知圓的半徑 r 和弦的一半 a，弦到圓心的距離 d 由什麼公式給出？", en: "Given radius r and half-chord a, what gives the distance d to the centre?" },
    options: {
      "zh-CN": ["d = √(r² − a²)","d = √(r² + a²)","d = r − a","d = r + a"],
      "zh-TW": ["d = √(r² − a²)","d = √(r² + a²)","d = r − a","d = r + a"],
      en: ["d = √(r² − a²)","d = √(r² + a²)","d = r − a","d = r + a"],
    },
    answer: 0,
    explain: { "zh-CN": "半径、半弦和垂距构成直角三角形，斜边是 r、一直角边是 a，勾股定理给出 d = √(r² − a²)。", "zh-TW": "半徑、半弦和垂距構成直角三角形，斜邊是 r、一直角邊是 a，勾股定理給出 d = √(r² − a²)。", en: "Radius, half-chord and distance form a right triangle: hypotenuse r, leg a, so d = √(r² − a²)." },
  },
  {
    id: "M041-q3",
    stem: { "zh-CN": "为什么垂径定理能把「残缺圆弧」复原成整圆？", "zh-TW": "為什麼垂徑定理能把「殘缺圓弧」復原成整圓？", en: "Why can the theorem restore a whole circle from a broken arc?" },
    options: {
      "zh-CN": ["任取两段弦作中垂线，其交点就是圆心，半径也随之确定","因为弧是圆的","因为圆心总在弧上","因为弦最长"],
      "zh-TW": ["任取兩段弦作中垂線，其交點就是圓心，半徑也隨之確定","因為弧是圓的","因為圓心總在弧上","因為弦最長"],
      en: ["Perpendicular bisectors of two chords meet at the centre, fixing radius too","Because arcs are round","Because the centre lies on the arc","Because chords are longest"],
    },
    answer: 0,
    explain: { "zh-CN": "弦的中垂线必过圆心，两条中垂线交于一点即为圆心，圆心到弧上任一点就是半径。", "zh-TW": "弦的中垂線必過圓心，兩條中垂線交於一點即為圓心，圓心到弧上任一點就是半徑。", en: "Each chord's perpendicular bisector passes through the centre; two such lines intersect there, and the radius follows." },
  },
  {
    id: "M041-q4",
    stem: { "zh-CN": "在直角三角形中，斜边、直角边与垂距分别对应圆的哪些元素？", "zh-TW": "在直角三角形中，斜邊、直角邊與垂距分別對應圓的哪些元素？", en: "In the right triangle, what do hypotenuse, leg and distance correspond to?" },
    options: {
      "zh-CN": ["直径、弦、弧","圆心、半径、弦","弧、弦、半径","半径、半弦、弦心距"],
      "zh-TW": ["直徑、弦、弧","圓心、半徑、弦","弧、弦、半徑","半徑、半弦、弦心距"],
      en: ["Diameter, chord, arc","Centre, radius, chord","Arc, chord, radius","Radius, half-chord, distance from centre to chord"],
    },
    answer: 3,
    explain: { "zh-CN": "连圆心到弦端点是半径（斜边），垂足到端点是半弦，圆心到垂足是弦心距。", "zh-TW": "連圓心到弦端點是半徑（斜邊），垂足到端點是半弦，圓心到垂足是弦心距。", en: "Centre to endpoint is the radius (hypotenuse), midpoint to endpoint is half-chord, centre to midpoint is the distance." },
  },
  {
    id: "M041-q5",
    stem: { "zh-CN": "若弦正好是直径，弦心距是多少？", "zh-TW": "若弦正好是直徑，弦心距是多少？", en: "If the chord is a diameter, what is the distance from centre to chord?" },
    options: {
      "zh-CN": ["半径的一半","无穷大","0","等于半径"],
      "zh-TW": ["半徑的一半","無窮大","0","等於半徑"],
      en: ["Half the radius","Infinite","0","Equal to the radius"],
    },
    answer: 2,
    explain: { "zh-CN": "直径经过圆心，弦心距为 0，同时半弦等于半径，代入公式 d = √(r² − r²) = 0 验证。", "zh-TW": "直徑經過圓心，弦心距為 0，同時半弦等於半徑，代入公式 d = √(r² − r²) = 0 驗證。", en: "A diameter passes through the centre, so d = 0; with a = r the formula gives √(r² − r²) = 0." },
  },
  {
    id: "M041-q6",
    stem: { "zh-CN": "已知弦长 8、弦心距 3，半径是多少？", "zh-TW": "已知弦長 8、弦心距 3，半徑是多少？", en: "Chord 8, distance 3: what is the radius?" },
    options: {
      "zh-CN": ["5","11","√7","4"],
      "zh-TW": ["5","11","√7","4"],
      en: ["5","11","√7","4"],
    },
    answer: 0,
    explain: { "zh-CN": "半弦 4，半径 = √(3² + 4²) = √25 = 5，是经典 3-4-5 直角三角形。", "zh-TW": "半弦 4，半徑 = √(3² + 4²) = √25 = 5，是經典 3-4-5 直角三角形。", en: "Half-chord 4, so radius = √(3² + 4²) = 5, the classic 3-4-5 triangle." },
  },
  {
    id: "M041-q7",
    stem: { "zh-CN": "为什么圆心一定在弦的垂直平分线上？", "zh-TW": "為什麼圓心一定在弦的垂直平分線上？", en: "Why must the centre lie on a chord's perpendicular bisector?" },
    options: {
      "zh-CN": ["因为弦最长","因为弧对称","圆心到弦两端距离相等（都是半径），到两端等距的点就在中垂线上","因为圆心在弦上"],
      "zh-TW": ["因為弦最長","因為弧對稱","圓心到弦兩端距離相等（都是半徑），到兩端等距的點就在中垂線上","因為圓心在弦上"],
      en: ["The chord is longest","The arc is symmetric","The centre is equidistant from both endpoints (both radii), and equidistant points lie on the bisector","The centre is on the chord"],
    },
    answer: 2,
    explain: { "zh-CN": "到线段两端等距的点集正是它的中垂线，圆心到弦两端都是半径，所以必在中垂线上。", "zh-TW": "到線段兩端等距的點集正是它的中垂線，圓心到弦兩端都是半徑，所以必在中垂線上。", en: "Points equidistant from both ends form the perpendicular bisector, and the centre is at radius distance from each." },
  },
  {
    id: "M041-q8",
    stem: { "zh-CN": "垂径定理和勾股定理是怎样配合的？", "zh-TW": "垂徑定理和勾股定理是怎樣配合的？", en: "How do the perpendicular-chord and Pythagorean theorems cooperate?" },
    options: {
      "zh-CN": ["垂径定理造出直角三角形，勾股定理给出半径、半弦、弦心距的关系","互不使用","只是巧合","两者矛盾"],
      "zh-TW": ["垂徑定理造出直角三角形，勾股定理給出半徑、半弦、弦心距的關係","互不使用","只是巧合","兩者矛盾"],
      en: ["The first creates a right triangle; the second links radius, half-chord and distance","Never used together","Just coincidence","They conflict"],
    },
    answer: 0,
    explain: { "zh-CN": "垂径定理保证垂足平分弦形成直角，于是半径、半弦、弦心距成直角三角形，勾股定理给出三者关系式。", "zh-TW": "垂徑定理保證垂足平分弦形成直角，於是半徑、半弦、弦心距成直角三角形，勾股定理給出三者關係式。", en: "The theorem guarantees a right angle and a bisected chord, so radius, half-chord and distance satisfy Pythagoras." },
  },
  {
    id: "M041-q9",
    stem: { "zh-CN": "在日常中，哪里会用到垂径定理？", "zh-TW": "在日常中，哪裡會用到垂徑定理？", en: "Where is it used in daily life?" },
    options: {
      "zh-CN": ["测身高","计算利息","井盖、车轮、拱桥、管道截面等圆形测量","预测天气"],
      "zh-TW": ["測身高","計算利息","井蓋、車輪、拱橋、管道截面等圓形測量","預測天氣"],
      en: ["Height","Interest","Circular measurements: manholes, wheels, arch bridges, pipe cross-sections","Weather"],
    },
    answer: 2,
    explain: { "zh-CN": "凡是涉及圆的一小段弧推算整圆尺寸的场景，比如管道、拱桥、车轮，都离不开它。", "zh-TW": "凡是涉及圓的一小段弧推算整圓尺寸的場景，比如管道、拱橋、車輪，都離不開它。", en: "Anywhere a small arc must yield the full circle's size, such as pipes, arches and wheels, it is indispensable." },
  },
  {
    id: "M041-q10",
    stem: { "zh-CN": "为什么说它是「圆形计算的核心」？", "zh-TW": "為什麼說它是「圓形計算的核心」？", en: "Why is it called the core of circle computation?" },
    options: {
      "zh-CN": ["它把圆的问题转化为可解的直角三角形问题","它只适用于大圆","它最难背","它证明圆是正多边形"],
      "zh-TW": ["它把圓的問題轉化為可解的直角三角形問題","它只適用於大圓","它最難背","它證明圓是正多邊形"],
      en: ["It converts circle problems into solvable right-triangle problems","Only for big circles","Hardest to memorize","It proves a circle is a polygon"],
    },
    answer: 0,
    explain: { "zh-CN": "圆本身难算，但垂径定理把它拆成直角三角形，半径、弦、弦心距的关系就都可解了。", "zh-TW": "圓本身難算，但垂徑定理把它拆成直角三角形，半徑、弦、弦心距的關係就都可解了。", en: "Circles are hard, but the theorem reduces them to right triangles where radius, chord and distance are solvable." },
  },
];
