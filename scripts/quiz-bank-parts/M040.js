module.exports = [
  {
    id: "M040-q1",
    stem: { "zh-CN": "测量中的「仰角」指什么？", "zh-TW": "測量中的「仰角」指什麼？", en: "What is an 'angle of elevation'?" },
    options: {
      "zh-CN": ["视线在水平线之上，与水平方向的夹角","水平线与地面夹角","影子的角度","两个物体的夹角"],
      "zh-TW": ["視線在水平線之上，與水平方向的夾角","水平線與地面夾角","影子的角度","兩個物體的夾角"],
      en: ["The angle above the horizontal between the sight line and horizontal","Angle between horizontal and ground","The shadow's angle","Angle between two objects"],
    },
    answer: 0,
    explain: { "zh-CN": "仰角是抬头看目标时，视线与水平方向的夹角，用于测量高处目标。", "zh-TW": "仰角是抬頭看目標時，視線與水平方向的夾角，用於測量高處目標。", en: "It is the upward sight-line angle above the horizontal, used for targets above you." },
  },
  {
    id: "M040-q2",
    stem: { "zh-CN": "坡度在工程上通常用什么量描述？", "zh-TW": "坡度在工程上通常用什麼量描述？", en: "How is slope usually described in engineering?" },
    options: {
      "zh-CN": ["sinθ","面积","tanθ（竖直升高/水平前进）","角度的一半"],
      "zh-TW": ["sinθ","面積","tanθ（豎直升高/水平前進）","角度的一半"],
      en: ["sinθ","Area","tanθ (rise over run)","Half the angle"],
    },
    answer: 2,
    explain: { "zh-CN": "坡度就是升高与水平距离之比，也就是正切值，是工程中描述倾斜最直接的方式。", "zh-TW": "坡度就是升高與水平距離之比，也就是正切值，是工程中描述傾斜最直接的方式。", en: "Slope is rise over run, i.e. tanθ, the most direct engineering measure of incline." },
  },
  {
    id: "M040-q3",
    stem: { "zh-CN": "「方位角」通常从哪个方向开始量？", "zh-TW": "「方位角」通常從哪個方向開始量？", en: "From which direction is a bearing usually measured?" },
    options: {
      "zh-CN": ["正北，顺时针","任意方向","正东","正南"],
      "zh-TW": ["正北，順時針","任意方向","正東","正南"],
      en: ["True north, clockwise","Any direction","East","South"],
    },
    answer: 0,
    explain: { "zh-CN": "方位角常以正北为 0°，顺时针量到目标方向，用于确定水平面内的方向。", "zh-TW": "方位角常以正北為 0°，順時針量到目標方向，用於確定水平面內的方向。", en: "Bearings often start at north, 0°, and run clockwise to the target, fixing direction in the horizontal plane." },
  },
  {
    id: "M040-q4",
    stem: { "zh-CN": "已知仰角 θ 与水平距离 d，目标的竖直高度怎么算？", "zh-TW": "已知仰角 θ 與水平距離 d，目標的豎直高度怎麼算？", en: "With elevation θ and distance d, the vertical height is?" },
    options: {
      "zh-CN": ["d·cosθ","d·sinθ","d·tanθ","d/cosθ"],
      "zh-TW": ["d·cosθ","d·sinθ","d·tanθ","d/cosθ"],
      en: ["d·cosθ","d·sinθ","d·tanθ","d/cosθ"],
    },
    answer: 2,
    explain: { "zh-CN": "竖直高与水平距离之比是 tanθ，所以高 = d·tanθ。", "zh-TW": "豎直高與水平距離之比是 tanθ，所以高 = d·tanθ。", en: "Height over distance is tanθ, so height = d·tanθ." },
  },
  {
    id: "M040-q5",
    stem: { "zh-CN": "为什么测绘题里要区分仰角与俯角？", "zh-TW": "為什麼測繪題裡要區分仰角與俯角？", en: "Why distinguish elevation from depression in surveying?" },
    options: {
      "zh-CN": ["只是名字不同","一个在水平线上方、一个在下方，视线方向与三角形位置不同","俯角更大","它们相等"],
      "zh-TW": ["只是名字不同","一個在水平線上方、一個在下方，視線方向與三角形位置不同","俯角更大","它們相等"],
      en: ["Only names differ","One is above the horizontal, one below, giving different sight directions and triangle placement","Depression is larger","They are equal"],
    },
    answer: 1,
    explain: { "zh-CN": "仰角朝上看、俯角朝下看，水平线与视线的相对位置不同，画图时三角形摆放也不同。", "zh-TW": "仰角朝上看、俯角朝下看，水平線與視線的相對位置不同，畫圖時三角形擺放也不同。", en: "Elevation looks up, depression looks down; the triangle is drawn differently for each." },
  },
  {
    id: "M040-q6",
    stem: { "zh-CN": "跨度较大的山坡上，「两点间直线距离」和「水平距离」有什么区别？", "zh-TW": "跨度較大的山坡上，「兩點間直線距離」和「水平距離」有什麼區別？", en: "On a long slope, how do straight-line and horizontal distances differ?" },
    options: {
      "zh-CN": ["水平距离更长","直线距离是斜边，水平距离是投影，坡角越大差别越大","两者相同","直线距离更短"],
      "zh-TW": ["水平距離更長","直線距離是斜邊，水平距離是投影，坡角越大差別越大","兩者相同","直線距離更短"],
      en: ["Horizontal is longer","Straight distance is the hypotenuse, horizontal is its projection; a steeper slope widens the gap","They are equal","Straight is shorter"],
    },
    answer: 1,
    explain: { "zh-CN": "实际走过的斜边总比水平投影长，坡越陡差得越多，计算时要选对用哪一个。", "zh-TW": "實際走過的斜邊總比水平投影長，坡越陡差得越多，計算時要選對用哪一個。", en: "The walked hypotenuse exceeds its horizontal projection, more so on steeper slopes, so choose the right one." },
  },
  {
    id: "M040-q7",
    stem: { "zh-CN": "方位角配合距离可以用来做什么？", "zh-TW": "方位角配合距離可以用來做什麼？", en: "What does a bearing plus distance let you do?" },
    options: {
      "zh-CN": ["确定目标在平面上的位置，做向量分解","测量高度","判断颜色","求面积"],
      "zh-TW": ["確定目標在平面上的位置，做向量分解","測量高度","判斷顏色","求面積"],
      en: ["Locate a target in the plane and decompose vectors","Measure height","Judge colour","Find area"],
    },
    answer: 0,
    explain: { "zh-CN": "方位角给出方向、距离给出长度，两者合一就是一个平面向量，可用来定位和分解。", "zh-TW": "方位角給出方向、距離給出長度，兩者合一就是一個平面向量，可用來定位和分解。", en: "Bearing gives direction and distance gives length, together a planar vector for location and decomposition." },
  },
  {
    id: "M040-q8",
    stem: { "zh-CN": "解一道测绘应用题的一般步骤是哪一组？", "zh-TW": "解一道測繪應用題的一般步驟是哪一組？", en: "What is the usual flow for a surveying problem?" },
    options: {
      "zh-CN": ["画图 → 标出已知角与边 → 找直角三角形 → 用三角关系求解","背答案","直接估计","只算面积"],
      "zh-TW": ["畫圖 → 標出已知角與邊 → 找直角三角形 → 用三角關係求解","背答案","直接估計","只算面積"],
      en: ["Draw → mark known angles and sides → find right triangles → solve with trig","Recite the answer","Guess","Only compute area"],
    },
    answer: 0,
    explain: { "zh-CN": "视频强调先把文字变成图，标清楚角和边，再构造直角三角形套三角函数，避免抽象数字直接套。", "zh-TW": "影片強調先把文字變成圖，標清楚角和邊，再構造直角三角形套三角函數，避免抽象數字直接套。", en: "Turn words into a figure, mark angles and sides, build right triangles, then apply trig rather than juggling abstract numbers." },
  },
  {
    id: "M040-q9",
    stem: { "zh-CN": "如果题目同时给坡度与高度，求水平长度应怎么做？", "zh-TW": "如果題目同時給坡度與高度，求水平長度應怎麼做？", en: "Given slope and height, how do you get horizontal length?" },
    options: {
      "zh-CN": ["无法求","水平 = 高度 × tanθ","水平 = 高度 + tanθ","水平长度 = 高度 / tanθ（即 高度 ÷ 坡度）"],
      "zh-TW": ["無法求","水平 = 高度 × tanθ","水平 = 高度 + tanθ","水平長度 = 高度 / tanθ（即 高度 ÷ 坡度）"],
      en: ["Impossible","Horizontal = height × tanθ","Horizontal = height + tanθ","Horizontal = height / tanθ (height ÷ slope)"],
    },
    answer: 3,
    explain: { "zh-CN": "坡度 = 高/水平，所以水平 = 高 / 坡度，反用 tan 关系即可。", "zh-TW": "坡度 = 高/水平，所以水平 = 高 / 坡度，反用 tan 關係即可。", en: "Slope = height/horizontal, so horizontal = height / slope, the inverse of the tan relation." },
  },
  {
    id: "M040-q10",
    stem: { "zh-CN": "这三大难题（仰角、坡度、方位角）共同的解题关键是什么？", "zh-TW": "這三大難題（仰角、坡度、方位角）共同的解題關鍵是什麼？", en: "What common key solves the three surveying problems?" },
    options: {
      "zh-CN": ["反复检查数字","使用计算器","记住更多公式","把实际情境正确画成含直角三角形的几何图"],
      "zh-TW": ["反覆檢查數字","使用計算器","記住更多公式","把實際情境正確畫成含直角三角形的幾何圖"],
      en: ["Rechecking numbers","Using a calculator","Memorizing more formulas","Correctly drawing the situation as a geometry figure with right triangles"],
    },
    answer: 3,
    explain: { "zh-CN": "三种场景的公式都是三角函数，真正的难点是把文字场景转成正确的直角三角形图形。", "zh-TW": "三種場景的公式都是三角函數，真正的難點是把文字場景轉成正確的直角三角形圖形。", en: "All three use the same trig; the real challenge is translating words into the right right-triangle picture." },
  },
];
