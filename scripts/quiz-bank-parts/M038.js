module.exports = [
  {
    id: "M038-q1",
    stem: { "zh-CN": "锐角三角函数的本质是什么？", "zh-TW": "銳角三角函數的本質是什麼？", en: "What is the essence of acute-angle trigonometric functions?" },
    options: {
      "zh-CN": ["把边长相加","把一个角映射成边长的比值","计算面积","把一个角变成圆"],
      "zh-TW": ["把邊長相加","把一個角映射成邊長的比值","計算面積","把一個角變成圓"],
      en: ["Adding side lengths","Mapping an angle to a ratio of side lengths","Computing area","Turning an angle into a circle"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说三角函数能把角度翻译成边长，本质是角度与边长比值之间的对应关系。", "zh-TW": "影片說三角函數能把角度翻譯成邊長，本質是角度與邊長比值之間的對應關係。", en: "The video says trig translates angles into sides, a correspondence between angle and side ratios." },
  },
  {
    id: "M038-q2",
    stem: { "zh-CN": "直角三角形中，角 θ 的正弦等于什么？", "zh-TW": "直角三角形中，角 θ 的正弦等於什麼？", en: "In a right triangle, what is sin θ?" },
    options: {
      "zh-CN": ["对边 / 邻边","对边 / 斜边","斜边 / 对边","邻边 / 斜边"],
      "zh-TW": ["對邊 / 鄰邊","對邊 / 斜邊","斜邊 / 對邊","鄰邊 / 斜邊"],
      en: ["Opposite / adjacent","Opposite / hypotenuse","Hypotenuse / opposite","Adjacent / hypotenuse"],
    },
    answer: 1,
    explain: { "zh-CN": "正弦是对边比斜边，余弦是邻边比斜边，正切是对边比邻边。", "zh-TW": "正弦是對邊比斜邊，餘弦是鄰邊比斜邊，正切是對邊比鄰邊。", en: "sin is opposite over hypotenuse; cos is adjacent over hypotenuse; tan is opposite over adjacent." },
  },
  {
    id: "M038-q3",
    stem: { "zh-CN": "为什么同一个角的三角函数值不随三角形大小改变？", "zh-TW": "為什麼同一個角的三角函數值不隨三角形大小改變？", en: "Why is a trig value independent of triangle size?" },
    options: {
      "zh-CN": ["因为面积相同","因为所有含该角的直角三角形都相似，对应边之比相同","因为边长相等","因为角度会变"],
      "zh-TW": ["因為面積相同","因為所有含該角的直角三角形都相似，對應邊之比相同","因為邊長相等","因為角度會變"],
      en: ["Areas match","All right triangles with that angle are similar, so side ratios agree","Sides are equal","The angle changes"],
    },
    answer: 1,
    explain: { "zh-CN": "只要角相同，直角三角形就相似，边长按同一倍数缩放，比值不变，所以函数值只由角决定。", "zh-TW": "只要角相同，直角三角形就相似，邊長按同一倍數縮放，比值不變，所以函數值只由角決定。", en: "Same angle means similar right triangles, so ratios are invariant and the value depends only on the angle." },
  },
  {
    id: "M038-q4",
    stem: { "zh-CN": "已知一个角和一条边，三角函数能做什么？", "zh-TW": "已知一個角和一條邊，三角函數能做什麼？", en: "Given one angle and one side, what can trig do?" },
    options: {
      "zh-CN": ["证明全等","求出面积的最大值","画出圆","求出其余所有的边"],
      "zh-TW": ["證明全等","求出面積的最大值","畫出圓","求出其餘所有的邊"],
      en: ["Prove congruence","Maximize area","Draw a circle","Find all the remaining sides"],
    },
    answer: 3,
    explain: { "zh-CN": "一个角加一条边就足以锁定整个直角三角形的形状与大小，其余边都能算出。", "zh-TW": "一個角加一條邊就足以鎖定整個直角三角形的形狀與大小，其餘邊都能算出。", en: "One angle plus one side fixes the whole right triangle, so every other side follows." },
  },
  {
    id: "M038-q5",
    stem: { "zh-CN": "tan 45° 等于多少？", "zh-TW": "tan 45° 等於多少？", en: "What is tan 45°?" },
    options: {
      "zh-CN": ["1/2","√3","0","1"],
      "zh-TW": ["1/2","√3","0","1"],
      en: ["1/2","√3","0","1"],
    },
    answer: 3,
    explain: { "zh-CN": "45° 的直角三角形是等腰直角三角形，对边等于邻边，所以 tan 45° = 1。", "zh-TW": "45° 的直角三角形是等腰直角三角形，對邊等於鄰邊，所以 tan 45° = 1。", en: "A 45° right triangle is isosceles, so opposite equals adjacent and tan 45° = 1." },
  },
  {
    id: "M038-q6",
    stem: { "zh-CN": "sin 30° 等于多少？", "zh-TW": "sin 30° 等於多少？", en: "What is sin 30°?" },
    options: {
      "zh-CN": ["√2/2","1","√3/2","1/2"],
      "zh-TW": ["√2/2","1","√3/2","1/2"],
      en: ["√2/2","1","√3/2","1/2"],
    },
    answer: 3,
    explain: { "zh-CN": "30° 角所对的直角边是斜边的一半，所以 sin 30° = 1/2。", "zh-TW": "30° 角所對的直角邊是斜邊的一半，所以 sin 30° = 1/2。", en: "The side opposite 30° is half the hypotenuse, so sin 30° = 1/2." },
  },
  {
    id: "M038-q7",
    stem: { "zh-CN": "为什么角度越大，sin θ 越大（在 0°–90° 内）？", "zh-TW": "為什麼角度越大，sin θ 越大（在 0°–90° 內）？", en: "Why does sin θ increase with θ between 0° and 90°?" },
    options: {
      "zh-CN": ["没有规律","斜边固定时，角越大对边越长","因为邻边变长","因为斜边变短"],
      "zh-TW": ["沒有規律","斜邊固定時，角越大對邊越長","因為鄰邊變長","因為斜邊變短"],
      en: ["No pattern","With a fixed hypotenuse, a larger angle gives a longer opposite side","The adjacent side grows","The hypotenuse shrinks"],
    },
    answer: 1,
    explain: { "zh-CN": "在单位斜边里想象，角张开越大，对边越长，比值也就越大。", "zh-TW": "在單位斜邊裡想像，角張開越大，對邊越長，比值也就越大。", en: "On a fixed hypotenuse, opening the angle lengthens the opposite side, so the ratio grows." },
  },
  {
    id: "M038-q8",
    stem: { "zh-CN": "坡度（坡比）与 tan 有什么关系？", "zh-TW": "坡度（坡比）與 tan 有什麼關係？", en: "How does a slope relate to tan?" },
    options: {
      "zh-CN": ["坡度与 tan 无关","坡度等于 sinθ","坡度等于 cosθ","坡度就是竖直升高比水平前进，等于 tanθ"],
      "zh-TW": ["坡度與 tan 無關","坡度等於 sinθ","坡度等於 cosθ","坡度就是豎直升高比水平前進，等於 tanθ"],
      en: ["Slope is unrelated to tan","Slope equals sinθ","Slope equals cosθ","Slope is rise over run, which equals tanθ"],
    },
    answer: 3,
    explain: { "zh-CN": "坡面的竖直升高与水平距离之比正是 tan，所以工程上常用坡度来描述倾斜程度。", "zh-TW": "坡面的豎直升高與水平距離之比正是 tan，所以工程上常用坡度來描述傾斜程度。", en: "Rise over run is exactly tan, so engineers describe incline by slope." },
  },
  {
    id: "M038-q9",
    stem: { "zh-CN": "计算器给出 sin θ 后，如何反求角度？", "zh-TW": "計算器給出 sin θ 後，如何反求角度？", en: "After getting sin θ, how do you recover the angle?" },
    options: {
      "zh-CN": ["再乘一次 sin","取倒数","开平方","用反正弦函数 arcsin"],
      "zh-TW": ["再乘一次 sin","取倒數","開平方","用反正弦函數 arcsin"],
      en: ["Multiply by sin again","Take the reciprocal","Square root","Use the inverse sine, arcsin"],
    },
    answer: 3,
    explain: { "zh-CN": "三角函数把角映射成比值，反函数 arcsin 则把比值映射回角。", "zh-TW": "三角函數把角映射成比值，反函數 arcsin 則把比值映射回角。", en: "Trig maps angle to ratio; the inverse arcsin maps the ratio back to the angle." },
  },
  {
    id: "M038-q10",
    stem: { "zh-CN": "「一个角如何决定三边」这句话的含义是什么？", "zh-TW": "「一個角如何決定三邊」這句話的含義是什麼？", en: "What does 'one angle determines three sides' mean?" },
    options: {
      "zh-CN": ["角和一条边确定后，三边的比例关系就完全确定","一个角能直接定出边长","角越大边越短","三个边都相等"],
      "zh-TW": ["角和一條邊確定後，三邊的比例關係就完全確定","一個角能直接定出邊長","角越大邊越短","三個邊都相等"],
      en: ["An angle plus one side fixes the ratios among all three sides","An angle alone fixes lengths","A bigger angle means shorter sides","All three sides are equal"],
    },
    answer: 0,
    explain: { "zh-CN": "三角函数只决定三边之比，要得到实际长度还需一条已知边来定「尺度」。", "zh-TW": "三角函數只決定三邊之比，要得到實際長度還需一條已知邊來定「尺度」。", en: "Trig fixes only the ratios; one known side sets the scale for actual lengths." },
  },
];
