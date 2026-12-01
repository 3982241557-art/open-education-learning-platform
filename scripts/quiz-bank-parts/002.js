module.exports = [
{
      id: "002-q1",
      stem: {
        "zh-CN": "绝对值衡量的是什么？",
        "zh-TW": "絕對值衡量的是什麼？",
        en: "What does the absolute value measure?",
      },
      options: {
        "zh-CN": ["从原点出发的距离", "从零点出发的方向", "两次读数之间的差", "一个数的正负属性"],
        "zh-TW": ["從原點出發的距離", "從零點出發的方向", "兩次讀數之間的差", "一個數的正負屬性"],
        en: ["The distance from the origin", "The direction away from the origin", "The difference between two readings", "Whether a number is positive or negative"],
      },
      answer: 0,
      explain: {
        "zh-CN": "绝对值是点到原点的距离，永远非负。它把方向信息抹掉，只保留远近。",
        "zh-TW": "絕對值是點到原點的距離，永遠非負。它把方向資訊抹掉，只保留遠近。",
        en: "Absolute value is the distance to the origin and is never negative. It discards direction and keeps only magnitude.",
      },
    },
    {
      id: "002-q2",
      stem: {
        "zh-CN": "\(|{-7}| + |{5}|\) 的值是多少？",
        "zh-TW": "\(|{-7}| + |{5}|\) 的值是多少？",
        en: "What is the value of the absolute value of minus seven plus the absolute value of five?",
      },
      options: {
        "zh-CN": ["-12", "-2", "2", "12"],
        "zh-TW": ["-12", "-2", "2", "12"],
        en: ["Minus twelve", "Minus two", "Two", "Twelve"],
      },
      answer: 3,
      explain: {
        "zh-CN": "两个绝对值分别是 7 和 5，相加得 12。绝对值必须在括号内先各自取完再运算。",
        "zh-TW": "兩個絕對值分別是 7 和 5，相加得 12。絕對值必須在括號內先各自取完再運算。",
        en: "The two absolute values are seven and five, and they sum to twelve. Each absolute value must be resolved inside its own bracket before any arithmetic.",
      },
    },
    {
      id: "002-q3",
      stem: {
        "zh-CN": "视频用「双向位移」区分了哪两个量？",
        "zh-TW": "影片用「雙向位移」區分了哪兩個量？",
        en: "Which two quantities does the video separate using the idea of two-way displacement?",
      },
      options: {
        "zh-CN": ["速度与加速度", "净位移与总路程", "位移与时间", "速度与位移"],
        "zh-TW": ["速度與加速度", "淨位移與總路程", "位移與時間", "速度與位移"],
        en: ["Speed and acceleration", "Net displacement and total distance travelled", "Displacement and time", "Speed and displacement"],
      },
      answer: 1,
      explain: {
        "zh-CN": "净位移只算首尾两端，带符号；总路程把所有来回都累加，非负。两者数值可以差别很大。",
        "zh-TW": "淨位移只算首尾兩端，帶符號；總路程把所有來回都累加，非負。兩者數值可以差別很大。",
        en: "Net displacement counts only the two endpoints and carries a sign; total distance sums every leg of the journey and never goes negative. The two can differ widely.",
      },
    },
    {
      id: "002-q4",
      stem: {
        "zh-CN": "某人先向右走 3 米，再向左走 5 米。他的净位移是多少？",
        "zh-TW": "某人先向右走 3 米，再向左走 5 米。他的淨位移是多少？",
        en: "Someone walks 3 metres right, then 5 metres left. What is the net displacement?",
      },
      options: {
        "zh-CN": ["8 米", "2 米", "-2 米", "0 米"],
        "zh-TW": ["8 米", "2 米", "-2 米", "0 米"],
        en: ["8 metres", "2 metres", "Minus 2 metres", "0 metres"],
      },
      answer: 2,
      explain: {
        "zh-CN": "净位移是 3 + (−5) = −2，即最终位置在起点左侧 2 米。",
        "zh-TW": "淨位移是 3 + (−5) = −2，即最終位置在起點左側 2 米。",
        en: "Net displacement is 3 plus minus five, which is minus two: the final position sits 2 metres to the left of the start.",
      },
    },
    {
      id: "002-q5",
      stem: {
        "zh-CN": "承上题，同一个人走过的总路程是多少？",
        "zh-TW": "承上題，同一個人走過的總路程是多少？",
        en: "Continuing the same example, how much ground did that person cover in total?",
      },
      options: {
        "zh-CN": ["2 米", "5 米", "8 米", "10 米"],
        "zh-TW": ["2 米", "5 米", "8 米", "10 米"],
        en: ["2 metres", "5 metres", "8 metres", "10 metres"],
      },
      answer: 2,
      explain: {
        "zh-CN": "总路程是 3 + 5 = 8 米。这一段来回正是净位移与总路程分道扬镳的经典场景。",
        "zh-TW": "總路程是 3 + 5 = 8 米。這一段來回正是淨位移與總路程分道揚鑣的經典場景。",
        en: "Total distance is 3 plus 5, which is 8 metres. A round trip like this is the classic case where net displacement and total distance part company.",
      },
    },
    {
      id: "002-q6",
      stem: {
        "zh-CN": "为什么说绝对值「从不看方向口号」？",
        "zh-TW": "為什麼說絕對值「從不看方向口號」？",
        en: "Why is the absolute value said to take no notice of directional slogans?",
      },
      options: {
        "zh-CN": ["因为它总是等于零", "因为左右两个方向的代价完全一样", "因为它只关心速度", "因为它必须先知道方向才能计算"],
        "zh-TW": ["因為它總是等於零", "因為左右兩個方向的代價完全一樣", "因為它只關心速度", "因為它必須先知道方向才能計算"],
        en: ["Because it is always zero", "Because a step left and a step right cost exactly the same", "Because it only tracks speed", "Because the direction must be known before it can be computed"],
      },
      answer: 1,
      explain: {
        "zh-CN": "绝对值把符号抹平，+3 与 −3 都算 3。在代价、路程、体力这类量上，左右真的等价。",
        "zh-TW": "絕對值把符號抹平，+3 與 −3 都算 3。在代價、路程、體力這類量上，左右真的等價。",
        en: "Absolute value flattens the sign, so plus three and minus three both count as three. For cost, distance or effort, left and right really are equivalent.",
      },
    },
    {
      id: "002-q7",
      stem: {
        "zh-CN": "\(|a - b| = 6\) 且 \(a > b\)，那么 \(a - b\) 等于多少？",
        "zh-TW": "\(|a - b| = 6\) 且 \(a > b\)，那麼 \(a - b\) 等於多少？",
        en: "Given the absolute value of a minus b equals six and a is greater than b, what is a minus b?",
      },
      options: {
        "zh-CN": ["6", "-6", "3", "无法确定"],
        "zh-TW": ["6", "-6", "3", "無法確定"],
        en: ["6", "Minus 6", "3", "Indeterminate"],
      },
      answer: 0,
      explain: {
        "zh-CN": "绝对值是 6，说明差的大小是 6。已知 \(a > b\)，差为正，所以 \(a - b = 6\)。",
        "zh-TW": "絕對值是 6，說明差的大小是 6。已知 \(a > b\)，差為正，所以 \(a - b = 6\)。",
        en: "An absolute value of six fixes the magnitude of the difference. Since a exceeds b, the difference is positive, so a minus b equals six.",
      },
    },
    {
      id: "002-q8",
      stem: {
        "zh-CN": "两个数 \(x\) 与 \(y\) 的绝对值相等，这能推出什么？",
        "zh-TW": "兩個數 \(x\) 與 \(y\) 的絕對值相等，這能推出什麼？",
        en: "Two numbers x and y have equal absolute values. What follows?",
      },
      options: {
        "zh-CN": ["x 等于 y", "x 等于 y 的相反数", "x 与 y 互为相反数且其中一个可能是零", "x 与 y 的乘积为零"],
        "zh-TW": ["x 等於 y", "x 等於 y 的相反數", "x 與 y 互為相反數且其中一個可能是零", "x 與 y 的乘積為零"],
        en: ["x equals y", "x equals the opposite of y", "x and y are opposites, with one of them possibly zero", "The product of x and y is zero"],
      },
      answer: 2,
      explain: {
        "zh-CN": "由 \(|x| = |y|\) 得 \(x = y\) 或 \(x = -y\)。两条路都成立，其中一条是同一个数。",
        "zh-TW": "由 \(|x| = |y|\) 得 \(x = y\) 或 \(x = -y\)。兩條路都成立，其中一條是同一個數。",
        en: "From the equality of absolute values it follows that x equals y or x equals minus y. Both branches hold, and one of them is the same number.",
      },
    },
    {
      id: "002-q9",
      stem: {
        "zh-CN": "在数轴上，点 P 到原点的距离是 7。点 P 的坐标可能是多少？",
        "zh-TW": "在數軸上，點 P 到原點的距離是 7。點 P 的座標可能是多少？",
        en: "On the number line, point P lies 7 units from the origin. What can P's coordinate be?",
      },
      options: {
        "zh-CN": ["只能是 7", "7 或 -7", "只能是 -7", "0 或 7"],
        "zh-TW": ["只能是 7", "7 或 -7", "只能是 -7", "0 或 7"],
        en: ["Only 7", "7 or minus 7", "Only minus 7", "0 or 7"],
      },
      answer: 1,
      explain: {
        "zh-CN": "距离只给大小，方向有两种可能，所以坐标是 7 或 −7。这正是绝对值作为距离的定义。",
        "zh-TW": "距離只給大小，方向有兩種可能，所以座標是 7 或 −7。這正是絕對值作為距離的定義。",
        en: "A distance fixes magnitude only, and there are two possible directions, so the coordinate is 7 or minus seven. That is exactly the definition of absolute value as a distance.",
      },
    },
    {
      id: "002-q10",
      stem: {
        "zh-CN": "为什么绝对值常被用来衡量「代价」这类概念？",
        "zh-TW": "為什麼絕對值常被用來衡量「代價」這類概念？",
        en: "Why is the absolute value so often used to measure quantities such as cost?",
      },
      options: {
        "zh-CN": ["因为代价在现实中总是非负的", "因为代价有正负之分", "因为代价可以无限小", "因为绝对值计算更快"],
        "zh-TW": ["因為代價在現實中總是非負的", "因為代價有正負之分", "因為代價可以無限小", "因為絕對值計算更快"],
        en: ["Because cost in the real world is never negative", "Because cost comes in positive and negative forms", "Because cost can be arbitrarily small", "Because absolute value is quicker to compute"],
      },
      answer: 0,
      explain: {
        "zh-CN": "付出了多少就是多少，不存在负的代价。绝对值的非负性质恰好刻画了这一点。",
        "zh-TW": "付出了多少就是多少，不存在負的代價。絕對值的非負性質恰好刻畫了這一點。",
        en: "What is paid out is simply what was paid out; there is no negative cost. The non-negativity of absolute value captures exactly that.",
      },
    }
];
