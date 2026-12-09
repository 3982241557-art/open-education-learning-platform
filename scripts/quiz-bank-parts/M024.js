module.exports = [
{
      id: "M024-q1",
      stem: {
        "zh-CN": "「将军饮马」问题中，饮马的最短路径与哪个点有关？",
        "zh-TW": "「將軍飲馬」問題中，飲馬的最短路徑與哪個點有關？",
        en: "In the general drinks-his-horse problem, which point governs the shortest path to the water?",
      },
      options: {
        "zh-CN": ["起点", "终点", "河岸上的垂足", "中点"],
        "zh-TW": ["起點", "終點", "河岸上的垂足", "中點"],
        "en": ["The starting point", "The destination", "The foot of the perpendicular on the bank", "The midpoint"],
      },
      answer: 2,
      explain: {
        "zh-CN": "视频的解法是作垂线：垂足之处的路线最短，所以关键是找到河岸上的那个垂足。",
        "zh-TW": "影片的解法是作垂線：垂足之處的路線最短，所以關鍵是找到河岸上的那個垂足。",
        en: "The video draws a perpendicular: the route through the foot is shortest, so the key is locating that foot on the bank.",
      },
    },
{
      id: "M024-q2",
      stem: {
        "zh-CN": "视频用「对称」这个手法把折线变成了一条直线，这依赖于什么性质？",
        "zh-TW": "影片用「對稱」這個手法把折線變成了一條直線，這依賴於什麼性質？",
        en: "The video uses symmetry to turn a broken path into a straight one. What property does this rely on?",
      },
      options: {
        "zh-CN": ["垂直平分线上的点到两端点距离相等", "勾股定理", "角平分线的性质", "全等三角形"],
        "zh-TW": ["垂直平分線上的點到兩端點距離相等", "勾股定理", "角平分線的性質", "全等三角形"],
        "en": ["Points on the perpendicular bisector are equidistant from the two endpoints", "The Pythagorean theorem", "The angle bisector property", "Congruent triangles"],
      },
      answer: 0,
      explain: {
        "zh-CN": "把起点关于河岸作对称点，折线的长度就等于这条直线段的长度，而直线段最短。",
        "zh-TW": "把起點關於河岸作對稱點，折線的長度就等於這條直線段的長度，而直線段最短。",
        en: "Reflecting the start across the bank turns the broken path into a single segment, and a straight segment is shortest.",
      },
    },
{
      id: "M024-q3",
      stem: {
        "zh-CN": "当点 A 位于河岸的另一个方向时，视频建议怎么办？",
        "zh-TW": "當點 A 位於河岸的另一個方向時，影片建議怎麼辦？",
        en: "When point A lies on the other side of the bank, what does the video suggest?",
      },
      options: {
        "zh-CN": ["沿河岸走到 A 的正上方再出发", "利用对称，将 A 反射到河对岸", "放弃最短路径", "改走水路"],
        "zh-TW": ["沿岸走到 A 的正上方再出發", "利用對稱，將 A 反射到河對岸", "放棄最短路徑", "改走水路"],
        "en": ["Walk along the bank to directly above A and set off from there", "Use symmetry and reflect A across the river", "Give up on the shortest path", "Travel by water instead"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频说明无论 A 在哪一侧，都可以借助对称把它折到同一侧，于是同一条公式继续适用。",
        "zh-TW": "影片說明無論 A 在哪一側，都可以藉助對稱把它折到同一側，於是同一條公式繼續適用。",
        en: "The video explains that however A is placed, symmetry folds it onto the same side, so the same formula still applies.",
      },
    },
{
      id: "M024-q4",
      stem: {
        "zh-CN": "视频中「将军饮马」问题的实际背景是什么？",
        "zh-TW": "影片中「將軍飲馬」問題的實際背景是什麼？",
        en: "What is the practical setting of the drinks-his-horse problem in the video?",
      },
      options: {
        "zh-CN": ["古代行军途中到溪边饮马", "集市上的挑水比赛", "宫廷中的狩猎游戏", "渡河运粮"],
        "zh-TW": ["古代行軍途中到溪邊飲馬", "集市上的挑水比賽", "宮廷中的狩獵遊戲", "渡河運糧"],
        "en": ["A general watering his horse by a stream while on campaign", "A water-carrying contest at a market", "A hunting game at court", "Ferrying grain across a river"],
      },
      answer: 0,
      explain: {
        "zh-CN": "视频的叙述是古代将军骑马行军，途中到溪边饮马，要让马最快喝到水。",
        "zh-TW": "影片的敘述是古代將軍騎馬行軍，途中到溪邊飲馬，要讓馬最快喝到水。",
        en: "The video narrates an ancient general on campaign whose horse must reach a stream as quickly as possible.",
      },
    },
{
      id: "M024-q5",
      stem: {
        "zh-CN": "「两点之间线段最短」在这里起什么作用？",
        "zh-TW": "「兩點之間線段最短」在這裡起什麼作用？",
        en: "What role does the statement that a straight line is shortest play here?",
      },
      options: {
        "zh-CN": ["说明饮马点必须在河边", "说明对称后的直线段就是最短路径", "说明垂足唯一存在", "说明河水静止"],
        "zh-TW": ["說明飲馬點必須在河邊", "說明對稱後的直線段就是最短路徑", "說明垂足唯一存在", "說明河水靜止"],
        "en": ["It shows the watering point must lie on the bank", "It shows the reflected straight segment is the shortest route", "It shows the foot of the perpendicular is unique", "It shows the water is still"],
      },
      answer: 1,
      explain: {
        "zh-CN": "反射把折线变成直线段，而直线段最短，于是这条折线也是最短的。",
        "zh-TW": "反射把折線變成直線段，而直線段最短，於是這條折線也是最短的。",
        en: "Reflection turns the broken path into a segment, and since a segment is shortest, the broken path is shortest too.",
      },
    },
{
      id: "M024-q6",
      stem: {
        "zh-CN": "将军饮马问题里，点的顺序通常是怎样的？",
        "zh-TW": "將軍飲馬問題裡，點的順序通常是怎樣的？",
        en: "What is the usual order of the points in the drinks-his-horse problem?",
      },
      options: {
        "zh-CN": ["A 起点，B 终点，C 河岸垂足", "A 河岸垂足，B 起点，C 终点", "A 终点，B 垂足，C 起点", "顺序无关紧要"],
        "zh-TW": ["A 起點，B 終點，C 河岸垂足", "A 河岸垂足，B 起點，C 終點", "A 終點，B 垂足，C 起點", "順序無關緊要"],
        "en": ["A is the start, B the destination, C the foot on the bank", "A is the foot, B the start, C the destination", "A is the destination, B the foot, C the start", "The order does not matter"],
      },
      answer: 0,
      explain: {
        "zh-CN": "视频的记法是 A 为起点、B 为终点、C 为河岸上的垂足，最短路线是 AC 与 CB 的和。",
        "zh-TW": "影片的記法是 A 為起點、B 為終點、C 為河岸上的垂足，最短路線是 AC 與 CB 的和。",
        en: "The video labels A as the start, B the destination and C the foot on the bank; the shortest route is AC plus CB.",
      },
    },
{
      id: "M024-q7",
      stem: {
        "zh-CN": "如果把 C 点在河岸上左右移动，最短路线长度会怎么变？",
        "zh-TW": "如果把 C 點在河岸上左右移動，最短路線長度會怎麼變？",
        en: "If point C slides left and right along the bank, how does the length of the shortest route change?",
      },
      options: {
        "zh-CN": ["一直变短", "先变短再变长，在垂足处最短", "一直变长", "保持不变"],
        "zh-TW": ["一直變短", "先變短再變長，在垂足處最短", "一直變長", "保持不變"],
        "en": ["It keeps shrinking", "It shortens then lengthens, reaching its minimum at the foot", "It keeps growing", "It stays constant"],
      },
      answer: 1,
      explain: {
        "zh-CN": "在垂足处两条线段与河岸的夹角都是直角，此时 AC 与 CB 的和最小。",
        "zh-TW": "在垂足處兩條線段與河岸的夾角都是直角，此時 AC 與 CB 的和最小。",
        en: "At the foot both segments meet the bank at a right angle, and there the sum AC plus CB is minimal.",
      },
    },
{
      id: "M024-q8",
      stem: {
        "zh-CN": "视频把这种「借助对称把空间问题化简」的手法称作什么？",
        "zh-TW": "影片把這種「藉助對稱把空間問題化簡」的手法稱作什麼？",
        en: "What does the video call this technique of simplifying a spatial problem with symmetry?",
      },
      options: {
        "zh-CN": ["代数化", "几何化", "对称折叠", "等价替换"],
        "zh-TW": ["代數化", "幾何化", "對稱折疊", "等價替換"],
        "en": ["Algebraisation", "Geometrisation", "Symmetric folding", "Equivalent substitution"],
      },
      answer: 2,
      explain: {
        "zh-CN": "视频强调用对称折叠把「求最短」这类问题转化成一个熟悉的最短路径问题。",
        "zh-TW": "影片強調用對稱折疊把「求最短」這類問題轉化成一個熟悉的最短路徑問題。",
        en: "The video stresses using symmetric folding to turn a shortest-path problem into a familiar one.",
      },
    },
{
      id: "M024-q9",
      stem: {
        "zh-CN": "将军饮马问题中，若河岸两侧的点都在同一侧，会出现什么情况？",
        "zh-TW": "將軍飲馬問題中，若河岸兩側的點都在同一側，會出現什麼情況？",
        en: "In the drinks-his-horse problem, what happens if both points lie on the same side of the bank?",
      },
      options: {
        "zh-CN": ["无解", "此时不需要绕到对岸，直接连直线即可", "必须用勾股定理", "只能估算"],
        "zh-TW": ["無解", "此時不需要繞到對岸，直接連直線即可", "必須用勾股定理", "只能估算"],
        "en": ["There is no solution", "No detour across the bank is needed and the straight line works", "The Pythagorean theorem must be used", "Only an estimate is possible"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两点同侧时，绕到对岸反而更长，直接连直线才是最短路径。",
        "zh-TW": "兩點同側時，繞到對岸反而更長，直接連直線才是最短路徑。",
        en: "With both points on the same side, detouring across the bank is longer, and the straight line is the shortest route.",
      },
    },
{
      id: "M024-q10",
      stem: {
        "zh-CN": "这一课在几何之外，还提到了什么现实用途？",
        "zh-TW": "這一課在幾何之外，還提到了什麼現實用途？",
        en: "Beyond geometry, what real application does this lesson mention?",
      },
      options: {
        "zh-CN": ["军事布防与行军路线规划", "建筑设计", "医学影像", "天气预报"],
        "zh-TW": ["軍事布防與行軍路線規劃", "建築設計", "醫學影像", "天氣預報"],
        "en": ["Military deployment and route planning", "Architecture", "Medical imaging", "Weather forecasting"],
      },
      answer: 0,
      explain: {
        "zh-CN": "视频从古代行军饮马讲起，把古代的实用智慧一路推到现代的路线规划。",
        "zh-TW": "影片從古代行軍飲馬講起，把古代的實用智慧一路推到現代的路線規劃。",
        en: "The video starts from the ancient campaign and carries that practical wisdom forward into modern route planning.",
      },
    }
];
