module.exports = [
  {
    id: "M039-q1",
    stem: { "zh-CN": "「作高法」的核心操作是什么？", "zh-TW": "「作高法」的核心操作是什麼？", en: "What is the core move of the 'drop an altitude' method?" },
    options: {
      "zh-CN": ["旋转图形","把边延长","画一个圆","从顶点向对边作垂线，把斜三角形分成两个直角三角形"],
      "zh-TW": ["旋轉圖形","把邊延長","畫一個圓","從頂點向對邊作垂線，把斜三角形分成兩個直角三角形"],
      en: ["Rotate the figure","Extend a side","Draw a circle","Drop a perpendicular from a vertex, splitting an oblique triangle into two right ones"],
    },
    answer: 3,
    explain: { "zh-CN": "视频说把斜的变直的关键，就是作高，把一个普通三角形拆成两个可计算的直角三角形。", "zh-TW": "影片說把斜的變直的關鍵，就是作高，把一個普通三角形拆成兩個可計算的直角三角形。", en: "The altitude turns an oblique triangle into two computable right triangles." },
  },
  {
    id: "M039-q2",
    stem: { "zh-CN": "为什么作高能把「斜的变直的」？", "zh-TW": "為什麼作高能把「斜的變直的」？", en: "Why does an altitude 'straighten' the triangle?" },
    options: {
      "zh-CN": ["因为角变小了","因为面积不变","因为高最长","因为垂线制造了直角，直角三角形才能用勾股与三角函数"],
      "zh-TW": ["因為角變小了","因為面積不變","因為高最長","因為垂線製造了直角，直角三角形才能用勾股與三角函數"],
      en: ["The angle shrinks","Area is unchanged","The altitude is longest","The perpendicular creates right angles, enabling Pythagoras and trig"],
    },
    answer: 3,
    explain: { "zh-CN": "直角是勾股定理和三角函数的前提，作高正好在三角形内部造出直角。", "zh-TW": "直角是勾股定理和三角函數的前提，作高正好在三角形內部造出直角。", en: "Right angles are the premise for Pythagoras and trig, and the altitude creates them inside." },
  },
  {
    id: "M039-q3",
    stem: { "zh-CN": "作高后，高线把底边分成几段，通常如何计算？", "zh-TW": "作高後，高線把底邊分成幾段，通常如何計算？", en: "After the altitude, how is the split base handled?" },
    options: {
      "zh-CN": ["忽略","直接相加","取平均值","用两段直角边分别套勾股或三角函数"],
      "zh-TW": ["忽略","直接相加","取平均值","用兩段直角邊分別套勾股或三角函數"],
      en: ["Ignore","Just add","Average them","Apply Pythagoras or trig to the two right segments separately"],
    },
    answer: 3,
    explain: { "zh-CN": "设其中一段为 x，另一段为底边减 x，用两个直角三角形共用高线列方程，解出 x。", "zh-TW": "設其中一段為 x，另一段為底邊減 x，用兩個直角三角形共用高線列方程，解出 x。", en: "Let one part be x and the other base minus x; the shared height gives equations to solve for x." },
  },
  {
    id: "M039-q4",
    stem: { "zh-CN": "作高法最常用于哪类三角形？", "zh-TW": "作高法最常用於哪類三角形？", en: "Which triangles is the altitude method most used on?" },
    options: {
      "zh-CN": ["等边三角形","直角三角形","圆内接四边形","已知两边及夹角的普通三角形"],
      "zh-TW": ["等邊三角形","直角三角形","圓內接四邊形","已知兩邊及夾角的普通三角形"],
      en: ["Equilateral","Right triangles","Cyclic quadrilaterals","General triangles with two sides and the included angle"],
    },
    answer: 3,
    explain: { "zh-CN": "普通三角形没有现成直角，两边形角已知时作高就能拆出可用勾股或三角的部分。", "zh-TW": "普通三角形沒有現成直角，兩邊形角已知時作高就能拆出可用勾股或三角的部分。", en: "A general triangle lacks a right angle; with two sides and the included angle, the altitude makes usable pieces." },
  },
  {
    id: "M039-q5",
    stem: { "zh-CN": "若高落在三角形外部（钝角三角形），要注意什么？", "zh-TW": "若高落在三角形外部（鈍角三角形），要注意什麼？", en: "If the altitude lands outside (obtuse triangle), what must you watch?" },
    options: {
      "zh-CN": ["不能作高","方法失效","面积为零","底边分段变为「x 减去」的关系，符号要小心"],
      "zh-TW": ["不能作高","方法失效","面積為零","底邊分段變為「x 減去」的關係，符號要小心"],
      en: ["No altitude exists","The method fails","Area is zero","The base split becomes a difference, so signs matter"],
    },
    answer: 3,
    explain: { "zh-CN": "钝角时垂足在延长线上，某段底边成了两段之差，方程里的符号处理不当就会出错。", "zh-TW": "鈍角時垂足在延長線上，某段底邊成了兩段之差，方程裡的符號處理不當就會出錯。", en: "For an obtuse angle the foot lies on the extension, so one part is a difference and signs must be handled." },
  },
  {
    id: "M039-q6",
    stem: { "zh-CN": "作高法求面积的优势是什么？", "zh-TW": "作高法求面積的優勢是什麼？", en: "What is the advantage of altitudes for area?" },
    options: {
      "zh-CN": ["只能用于圆","面积一定最大","不用底","面积 = 底 × 高 / 2，作高后高即可求出"],
      "zh-TW": ["只能用於圓","面積一定最大","不用底","面積 = 底 × 高 / 2，作高後高即可求出"],
      en: ["Only for circles","Area is maximal","No base needed","Area = base × height / 2, and the altitude gives the height"],
    },
    answer: 3,
    explain: { "zh-CN": "三角形面积公式只需要底和高，作高正好补上了「高」这一未知量。", "zh-TW": "三角形面積公式只需要底和高，作高正好補上了「高」這一未知量。", en: "The area formula needs base and height, and the altitude supplies the missing height." },
  },
  {
    id: "M039-q7",
    stem: { "zh-CN": "在坐标平面上，作高法等价于什么？", "zh-TW": "在坐標平面上，作高法等價於什麼？", en: "On a coordinate plane, what is the altitude method equivalent to?" },
    options: {
      "zh-CN": ["求周长","求原点","求点到直线的距离","求斜率"],
      "zh-TW": ["求周長","求原點","求點到直線的距離","求斜率"],
      en: ["Finding perimeter","Finding the origin","Finding the distance from a point to a line","Finding a slope"],
    },
    answer: 2,
    explain: { "zh-CN": "高就是顶点到对边所在直线的垂距，所以作高就是算点到线的距离。", "zh-TW": "高就是頂點到對邊所在直線的垂距，所以作高就是算點到線的距離。", en: "The altitude is the perpendicular distance from a vertex to the opposite line, i.e. point-to-line distance." },
  },
  {
    id: "M039-q8",
    stem: { "zh-CN": "作高法和 M035 的面积平方律可以怎么配合？", "zh-TW": "作高法和 M035 的面積平方律可以怎麼配合？", en: "How can the altitude method combine with the area-square law from M035?" },
    options: {
      "zh-CN": ["高与面积无关","两者冲突","相似三角形中高的比等于边长比，面积比则是其平方","只能用一次"],
      "zh-TW": ["高與面積無關","兩者衝突","相似三角形中高的比等於邊長比，面積比則是其平方","只能用一次"],
      en: ["Height is unrelated to area","They conflict","In similar triangles height ratios equal side ratios, and area ratios are their square","Only once"],
    },
    answer: 2,
    explain: { "zh-CN": "把高看作长度量，它在相似下与边同比例缩放，于是面积（含高）自然按平方缩放。", "zh-TW": "把高看作長度量，它在相似下與邊同比例縮放，於是面積（含高）自然按平方縮放。", en: "Treating height as a length, it scales like the sides, so area scales by the square." },
  },
  {
    id: "M039-q9",
    stem: { "zh-CN": "作高时选哪个顶点有讲究吗？", "zh-TW": "作高時選哪個頂點有講究嗎？", en: "Does it matter which vertex you drop from?" },
    options: {
      "zh-CN": ["必须选最短边","必须选直角","选能让已知信息集中在一个直角三角形里的顶点","随便"],
      "zh-TW": ["必須選最短邊","必須選直角","選能讓已知信息集中在一個直角三角形裡的頂點","隨便"],
      en: ["Must be the shortest side","Must be the right angle","Pick the vertex that puts the known data into one right triangle","Any is fine"],
    },
    answer: 2,
    explain: { "zh-CN": "不同顶点作高得到的分段不同，选得好能让方程更简单，甚至一段已知。", "zh-TW": "不同頂點作高得到的分段不同，選得好能讓方程更簡單，甚至一段已知。", en: "Different vertices give different splits; a good choice simplifies the equations, sometimes making a part known." },
  },
  {
    id: "M039-q10",
    stem: { "zh-CN": "这节课的主旨是哪一句？", "zh-TW": "這節課的主旨是哪一句？", en: "What is the lesson's main idea?" },
    options: {
      "zh-CN": ["只能背公式","三角形不可计算","把斜的三角形化作可算的直角三角形","几何没有方法"],
      "zh-TW": ["只能背公式","三角形不可計算","把斜的三角形化作可算的直角三角形","幾何沒有方法"],
      en: ["Only memorize formulas","Triangles cannot be computed","Turn an oblique triangle into computable right triangles","Geometry has no method"],
    },
    answer: 2,
    explain: { "zh-CN": "作高法的全部意义就是把没有直角的图形，转化成有直角、能套公式的图形。", "zh-TW": "作高法的全部意義就是把沒有直角的圖形，轉化成有直角、能套公式的圖形。", en: "The whole point is converting a figure without right angles into one where formulas apply." },
  },
];
