module.exports = [
  {
    id: "M035-q1",
    stem: { "zh-CN": "相似三角形面积放大倍数与边长放大倍数是什么关系？", "zh-TW": "相似三角形面積放大倍數與邊長放大倍數是什麼關係？", en: "How does area scaling relate to side scaling in similar triangles?" },
    options: {
      "zh-CN": ["没有关系","相等","面积倍数是边长倍数的平方","面积倍数是边长倍数的一半"],
      "zh-TW": ["沒有關係","相等","面積倍數是邊長倍數的平方","面積倍數是邊長倍數的一半"],
      en: ["No relation","Equal","Area factor is the square of the side factor","Area factor is half the side factor"],
    },
    answer: 2,
    explain: { "zh-CN": "视频说面积的放大倍数永远是相似比的平方，因为面积由底和高共同决定。", "zh-TW": "影片說面積的放大倍數永遠是相似比的平方，因為面積由底和高共同決定。", en: "The video says the area multiplier is always the square of the similarity ratio, since area depends on base and height." },
  },
  {
    id: "M035-q2",
    stem: { "zh-CN": "广告牌边长放大两倍，买两罐漆为什么不够？", "zh-TW": "廣告牌邊長放大兩倍，買兩罐漆為什麼不夠？", en: "Why are two cans of paint not enough when the billboard sides double?" },
    options: {
      "zh-CN": ["因为三角形没有面积","因为油漆会挥发","因为边长变成三倍","因为面积变成原来的四倍"],
      "zh-TW": ["因為三角形沒有面積","因為油漆會揮發","因為邊長變成三倍","因為面積變成原來的四倍"],
      en: ["Triangles have no area","Paint evaporates","Sides triple","Area becomes four times the original"],
    },
    answer: 3,
    explain: { "zh-CN": "边长翻两倍，面积按平方放大为四倍，两罐漆只够一半，所以刷到一半就见底。", "zh-TW": "邊長翻兩倍，面積按平方放大為四倍，兩罐漆只夠一半，所以刷到一半就見底。", en: "Doubling sides quadruples area, so two cans cover only half and run out midway." },
  },
  {
    id: "M035-q3",
    stem: { "zh-CN": "题目给出面积比为 9:4，真实的边长比是多少？", "zh-TW": "題目給出面積比為 9:4，真實的邊長比是多少？", en: "Given an area ratio of 9:4, what is the true side ratio?" },
    options: {
      "zh-CN": ["3:2","9:4","4:9","81:16"],
      "zh-TW": ["3:2","9:4","4:9","81:16"],
      en: ["3:2","9:4","4:9","81:16"],
    },
    answer: 0,
    explain: { "zh-CN": "视频提醒千万别直接拿 9:4 当边长比，必须先开方得到 3:2，才是一维相似比。", "zh-TW": "影片提醒千萬別直接拿 9:4 當邊長比，必須先開方得到 3:2，才是一維相似比。", en: "The video warns not to use 9:4 directly; take the square root first to get 3:2, the true 1-D ratio." },
  },
  {
    id: "M035-q4",
    stem: { "zh-CN": "周长和对应高线随边长如何变化？", "zh-TW": "周長和對應高線隨邊長如何變化？", en: "How do perimeter and matching height change with the sides?" },
    options: {
      "zh-CN": ["都减半","都变成四倍","保持不变","都翻两倍"],
      "zh-TW": ["都減半","都變成四倍","保持不變","都翻兩倍"],
      en: ["Both halve","Both quadruple","Stay the same","Both double"],
    },
    answer: 3,
    explain: { "zh-CN": "视频说一倍长度的对应高线和周长确实跟着边长同步翻两倍，因为它们都是一维长度。", "zh-TW": "影片說一倍長度的對應高線和周長確實跟著邊長同步翻兩倍，因為它們都是一維長度。", en: "Height and perimeter are 1-D lengths, so they double with the sides, as the video shows." },
  },
  {
    id: "M035-q5",
    stem: { "zh-CN": "用四个全等的小三角形拼大三角形，说明了什么？", "zh-TW": "用四個全等的小三角形拼大三角形，說明了什麼？", en: "Assembling four congruent small triangles into the big one shows what?" },
    options: {
      "zh-CN": ["所有三角形全等","大三角形面积是小三角形的四倍","面积不变","边长之比是四"],
      "zh-TW": ["所有三角形全等","大三角形面積是小三角形的四倍","面積不變","邊長之比是四"],
      en: ["All triangles are congruent","The big triangle's area is four times a small one's","Area is unchanged","The side ratio is four"],
    },
    answer: 1,
    explain: { "zh-CN": "把各边中点相连，内部整整齐齐切成四个全等小三角形，所以边长为 2 倍时面积为 4 倍。", "zh-TW": "把各邊中點相連，內部整整齊齊切成四個全等小三角形，所以邊長為 2 倍時面積為 4 倍。", en: "Joining midpoints splits the interior into four congruent copies, so double the side gives four times the area." },
  },
  {
    id: "M035-q6",
    stem: { "zh-CN": "为什么「面积按平方放大」直观上合理？", "zh-TW": "為什麼「面積按平方放大」直觀上合理？", en: "Why is 'area scales as the square' intuitively reasonable?" },
    options: {
      "zh-CN": ["因为三角形有三角","面积是二维的，长和宽都放大同一倍数，就要乘两次","因为面积是圆的","因为数字是平方数"],
      "zh-TW": ["因為三角形有三角","面積是二維的，長和寬都放大同一倍數，就要乘兩次","因為面積是圓的","因為數字是平方數"],
      en: ["Because triangles have three angles","Area is two-dimensional, so scaling both dimensions multiplies the factor twice","Because area is round","Because the number is a square"],
    },
    answer: 1,
    explain: { "zh-CN": "二维量需要两个方向的长度相乘，每个方向都乘同一个倍数，于是整体的倍数是平方。", "zh-TW": "二維量需要兩個方向的長度相乘，每個方向都乘同一個倍數，於是整體的倍數是平方。", en: "A 2-D quantity multiplies two lengths, each scaled by the same factor, so the total factor is squared." },
  },
  {
    id: "M035-q7",
    stem: { "zh-CN": "推广到三维，边长翻两倍时体积怎样？", "zh-TW": "推廣到三維，邊長翻兩倍時體積怎樣？", en: "In three dimensions, what happens to volume when sides double?" },
    options: {
      "zh-CN": ["两倍","四倍","不变","八倍"],
      "zh-TW": ["兩倍","四倍","不變","八倍"],
      en: ["Two times","Four times","Unchanged","Eight times"],
    },
    answer: 3,
    explain: { "zh-CN": "视频说推到三维，模型边长翻两倍就会有八倍体积，这就是大象为什么需要粗壮腿的力学背景。", "zh-TW": "影片說推到三維，模型邊長翻兩倍就會有八倍體積，這就是大象為什麼需要粗壯腿的力學背景。", en: "In 3-D, doubling sides gives eight times the volume, which underpins why a heavy elephant needs sturdy legs." },
  },
  {
    id: "M035-q8",
    stem: { "zh-CN": "相似比为 k 时，面积比为多少？", "zh-TW": "相似比為 k 時，面積比為多少？", en: "With similarity ratio k, what is the area ratio?" },
    options: {
      "zh-CN": ["2k","k","k²","k/2"],
      "zh-TW": ["2k","k","k²","k/2"],
      en: ["2k","k","k²","k/2"],
    },
    answer: 2,
    explain: { "zh-CN": "面积放大倍数是相似比的平方，即 k²。", "zh-TW": "面積放大倍數是相似比的平方，即 k²。", en: "The area multiplier is the square of the ratio, k²." },
  },
  {
    id: "M035-q9",
    stem: { "zh-CN": "遇到面积比时，最常见的错误是什么？", "zh-TW": "遇到面積比時，最常見的錯誤是什麼？", en: "What is the most common mistake with area ratios?" },
    options: {
      "zh-CN": ["忘记开方","把三角形当正方形","把面积相加","直接把它当边长比"],
      "zh-TW": ["忘記開方","把三角形當正方形","把面積相加","直接把它當邊長比"],
      en: ["Forgetting to square root","Treating a triangle as a square","Adding areas","Using it directly as a side ratio"],
    },
    answer: 3,
    explain: { "zh-CN": "视频明确说千万别直接去算，必须先开方，才是一维相似比。", "zh-TW": "影片明確說千萬別直接去算，必須先開方，才是一維相似比。", en: "The video says never to use it directly; take the square root first for the 1-D ratio." },
  },
  {
    id: "M035-q10",
    stem: { "zh-CN": "这节课最能说明相似形的哪条性质？", "zh-TW": "這節課最能說明相似形的哪條性質？", en: "Which property of similar figures does this lesson best illustrate?" },
    options: {
      "zh-CN": ["相似形周长相等","所有量都按 k 放大","一维量按 k 放大，二维量按 k² 放大，三维量按 k³ 放大","相似形面积相等"],
      "zh-TW": ["相似形周長相等","所有量都按 k 放大","一維量按 k 放大，二維量按 k² 放大，三維量按 k³ 放大","相似形面積相等"],
      en: ["Similar figures have equal perimeter","Every quantity scales as k","Lengths scale as k, areas as k², volumes as k³","Similar figures have equal area"],
    },
    answer: 2,
    explain: { "zh-CN": "这正是视频贯穿的主线：长度、面积、体积分别按 k、k²、k³ 放大。", "zh-TW": "這正是影片貫穿的主線：長度、面積、體積分別按 k、k²、k³ 放大。", en: "This is the through-line: length, area and volume scale as k, k² and k³." },
  },
];
