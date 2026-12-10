/**
 * 课程编辑文案 · 大学卷（U001–U004）
 * ==================================
 *
 * 本文件是 :mod:`scripts/course-editorial` 的**大学增量分卷**，
 * 三语文案完整。
 *
 * 内容依据
 * --------
 *
 * 每一份文案都**紧扣该视频的真实讲解内容**——由 Whisper 对桌面
 * 原始视频逐句听写得到（缓存见 ``scripts/.cache/transcripts/``），
 * 逐条核对后写成。**不写视频里没有的东西。**
 *
 * 单语纯净
 * --------
 *
 * 三列（简 / 繁 / EN）**各自完整**，任何一屏只可能出现一种语言。
 *
 * ⛔ 文案里**不出现**「不是……而是……」句式。
 */

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 大学课程（按站内编号索引）。 */
export const EDITORIAL_UNIVERSITY = {
  /* ══════════════ 初中 · 10–14岁 · M033 ══════════════ */
  M033: {
    title: t(
      "平行线分线段成比例：把 10 厘米木条三等分",
      "平行線分線段成比例：把 10 厘米木條三等分",
      "Parallel Lines Cut a Segment in Proportion: Trisecting a 10 cm Strip",
    ),
    summary: t(
      "10 厘米木条要三等分，普通直尺找不到 3.33 厘米的落点。斜着画一条辅助线量出三段 2 厘米，再用一组平行线把比例原封不动投射回木条。",
      "10 厘米木條要三等分，普通直尺找不到 3.33 厘米的落點。斜著畫一條輔助線量出三段 2 厘米，再用一組平行線把比例原封不動投射回木條。",
      "No ruler mark lands on 3.33 cm. Draw a slanted guide line, measure three 2 cm marks on it, then project that ratio back onto the strip with parallel lines.",
    ),
    tags: [
      t("平行线分线段成比例", "平行線分線段成比例", "Parallel-line proportion"),
      t("三等分", "三等分", "Trisection"),
      t("辅助线", "輔助線", "Auxiliary line"),
    ],
    concept: {
      topic: t(
        "平行线分线段成比例——一组平行线截两条直线，所得对应线段成比例。",
        "平行線分線段成比例——一組平行線截兩條直線，所得對應線段成比例。",
        "Parallel lines cutting two transversals produce proportional corresponding segments.",
      ),
      rule: t(
        "从木条一端斜画一条不受长度限制的辅助线，用直尺量出三段 2 厘米；把斜线终点与木条末端相连，再过前两个等分点推平行线。",
        "從木條一端斜畫一條不受長度限制的輔助線，用直尺量出三段 2 厘米；把斜線終點與木條末端相連，再過前兩個等分點推平行線。",
        "Draw a slanted guide from one end, mark three 2 cm steps, join its end to the strip's end, then push parallel lines through the first two marks.",
      ),
      insight: t(
        "只要线条绝对平行，斜线上的等距比例就会完美投射到木条上——找不到刻度的长度，被几何干净地切开了。",
        "只要線條絕對平行，斜線上的等距比例就會完美投射到木條上——找不到刻度的長度，被幾何乾淨地切開了。",
        "As long as the lines are truly parallel, equal spacing projects perfectly onto the strip; geometry splits a length no ruler could mark.",
      ),
    },
    blueprint: {
      variable: t(
        "斜线被分成的段数、每段长度，以及投射回木条后的实际刻度。",
        "斜線被分成的段數、每段長度，以及投射回木條後的實際刻度。",
        "The number and length of slanted steps, and the marks they project back onto the strip.",
      ),
      action: t(
        "在斜线上拖动等分点，观察平行线把同样的比例钉在木条上。",
        "在斜線上拖動等分點，觀察平行線把同樣的比例釘在木條上。",
        "Drag the division points along the slanted line and watch parallel lines pin the same ratio onto the strip.",
      ),
      feedback: t(
        "斜线上的段比与木条上的段比始终相等，木条总长不变。",
        "斜線上的段比與木條上的段比始終相等，木條總長不變。",
        "The ratio on the slanted line always equals the ratio on the strip, whose total length stays fixed.",
      ),
      epiphany: t(
        "比例可以被搬运：在容易测量的地方量好，再平行投影到难测量的地方。",
        "比例可以被搬運：在容易測量的地方量好，再平行投影到難測量的地方。",
        "A ratio can be carried: measure where it is easy, then project it in parallel to where it is hard.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "想把 10 厘米木条三等分，核心依据的定理是什么？",
          "想把 10 厘米木條三等分，核心依據的定理是什麼？",
          "Which theorem underpins trisecting the 10 cm strip?",
        ),
        options: l(
          ["三角形内角和", "平行线分线段成比例", "勾股定理", "垂径定理"],
          ["三角形內角和", "平行線分線段成比例", "勾股定理", "垂徑定理"],
          ["Triangle angle sum", "Parallel lines divide segments in proportion", "Pythagorean theorem", "Perpendicular chord"],
        ),
        answer: 1,
        explain: t(
          "视频说想绕开死胡同，得靠平行线分线段成比例，把斜线上的等距比例投射回木条。",
          "影片說想繞開死胡同，得靠平行線分線段成比例，把斜線上的等距比例投射回木條。",
          "The video says the way around the dead end is parallel lines dividing a segment in proportion, projecting equal spacing back onto the strip.",
        ),
      },
      {
        stem: t(
          "在斜线上量出的三段各是多少厘米？",
          "在斜線上量出的三段各是多少厘米？",
          "How long is each of the three steps marked on the slanted line?",
        ),
        options: l(
          ["2 厘米", "3.33 厘米", "5 厘米", "10 厘米"],
          ["2 厘米", "3.33 厘米", "5 厘米", "10 厘米"],
          ["2 cm", "3.33 cm", "5 cm", "10 cm"],
        ),
        answer: 0,
        explain: t(
          "视频说在斜线上用直尺轻松量出三段 2 厘米的刻度。",
          "影片說在斜線上用直尺輕鬆量出三段 2 厘米的刻度。",
          "The video measures three equal 2 cm steps on the slanted line.",
        ),
      },
      {
        stem: t(
          "为什么这组平行线能把比例原样投射到木条上？",
          "為什麼這組平行線能把比例原樣投射到木條上？",
          "Why can the parallel lines project the ratio onto the strip intact?",
        ),
        options: l(
          ["因为木条长度恰好是 10", "因为平行线分线段成比例，对应线段之比相等", "因为斜线更长", "因为用了三角板"],
          ["因為木條長度恰好是 10", "因為平行線分線段成比例，對應線段之比相等", "因為斜線更長", "因為用了三角板"],
          ["Because the strip is exactly 10", "Because parallel lines cut transversals in proportion, so the segment ratios match", "Because the slanted line is longer", "Because a set square was used"],
        ),
        answer: 1,
        explain: t(
          "平行线截两条直线所得对应线段成比例，所以斜线上的等距比例会原封不动地投射到木条上。",
          "平行線截兩條直線所得對應線段成比例，所以斜線上的等距比例會原封不動地投射到木條上。",
          "Parallel lines cut two transversals proportionally, so equal spacing projects unchanged onto the strip.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M034 ══════════════ */
  M034: {
    title: t(
      "相似三角形隔空测高：一根 1.5 米杆子量出大树",
      "相似三角形隔空測高：一根 1.5 米桿子量出大樹",
      "Similar Triangles Measure Height at a Distance: A 1.5 m Pole for a Big Tree",
    ),
    summary: t(
      "够不到树顶，却能靠 1.5 米的杆子和它的影子算出高度：两角相等，形状锁定，所有边长按同一倍数缩放。1 米影子对 8 米影子，就是放大 8 倍。",
      "夠不到樹頂，卻能靠 1.5 米的桿子和它的影子算出高度：兩角相等，形狀鎖定，所有邊長按同一倍數縮放。1 米影子對 8 米影子，就是放大 8 倍。",
      "You cannot reach the treetop, but a 1.5 m pole and its shadow suffice: two equal angles lock the shape and every side scales by one factor. 1 m shadow to 8 m is eight-fold.",
    ),
    tags: [
      t("相似三角形", "相似三角形", "Similar triangles"),
      t("影长测量", "影長測量", "Shadow measurement"),
      t("对应边比例", "對應邊比例", "Proportional sides"),
    ],
    concept: {
      topic: t(
        "相似三角形——两个角对应相等，形状便彻底锁定，所有边长按同一倍数同步缩放。",
        "相似三角形——兩個角對應相等，形狀便徹底鎖定，所有邊長按同一倍數同步縮放。",
        "Similar triangles: two corresponding angles equal lock the shape, and every side scales by the same factor.",
      ),
      rule: t(
        "树和杆都垂直于地面，各有一个直角；同一时刻的太阳光平行，又造出相同的倾斜角。影长 8 倍，高度也是 8 倍。",
        "樹和桿都垂直於地面，各有一個直角；同一時刻的太陽光平行，又造出相同的傾斜角。影長 8 倍，高度也是 8 倍。",
        "Tree and pole are both perpendicular to the ground, each giving a right angle; parallel sunlight gives the same slant angle. An 8-fold shadow means an 8-fold height.",
      ),
      insight: t(
        "陷阱是用「两边一角」判定相似：这个角必须死死卡在两条边的中间，否则形状就会彻底崩溃。",
        "陷阱是用「兩邊一角」判定相似：這個角必須死死卡在兩條邊的中間，否則形狀就會徹底崩潰。",
        "The trap is judging by two sides and one angle: that angle must sit between the given sides, or the shape collapses.",
      ),
    },
    blueprint: {
      variable: t(
        "杆高、杆影长、树影长，以及由此算出的树高。",
        "桿高、桿影長、樹影長，以及由此算出的樹高。",
        "Pole height, pole shadow, tree shadow, and the tree height they imply.",
      ),
      action: t(
        "拖动树影长度，观察树高如何按同一比例实时变化。",
        "拖動樹影長度，觀察樹高如何按同一比例實時變化。",
        "Drag the tree shadow and watch the tree height change by the same ratio in real time.",
      ),
      feedback: t(
        "树高与杆高之比恒等于树影与杆影之比，比例被两个角锁死。",
        "樹高與桿高之比恆等於樹影與桿影之比，比例被兩個角鎖死。",
        "The ratio of tree to pole height always equals the ratio of shadows; two angles lock it.",
      ),
      epiphany: t(
        "只要角度相等，够不到的高度也能用一把短尺算清。",
        "只要角度相等，夠不到的高度也能用一把短尺算清。",
        "Once the angles match, an unreachable height yields to one short ruler.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "杆影 1 米、树影 8 米，杆高 1.5 米，树高是多少？",
          "桿影 1 米、樹影 8 米，桿高 1.5 米，樹高是多少？",
          "Pole shadow 1 m, tree shadow 8 m, pole height 1.5 m. What is the tree height?",
        ),
        options: l(
          ["8 米", "9.5 米", "12 米", "24 米"],
          ["8 米", "9.5 米", "12 米", "24 米"],
          ["8 m", "9.5 m", "12 m", "24 m"],
        ),
        answer: 2,
        explain: t(
          "影子放大了 8 倍，高度也放大 8 倍：1.5 × 8 = 12 米。",
          "影子放大了 8 倍，高度也放大 8 倍：1.5 × 8 = 12 米。",
          "The shadow scales eight-fold, so the height does too: 1.5 × 8 = 12 m.",
        ),
      },
      {
        stem: t(
          "用「两边一角」判定相似时，这个角有什么要求？",
          "用「兩邊一角」判定相似時，這個角有什麼要求？",
          "When judging similarity by two sides and one angle, what must that angle satisfy?",
        ),
        options: l(
          ["可以是任意角", "必须卡在两条边的中间", "必须是直角", "必须是最小的角"],
          ["可以是任意角", "必須卡在兩條邊的中間", "必須是直角", "必須是最小的角"],
          ["Any angle works", "It must sit between the two sides", "It must be a right angle", "It must be the smallest angle"],
        ),
        answer: 1,
        explain: t(
          "视频说这个角必须死死卡在两条边的中间，一旦跑到边外侧，形状就会彻底变形崩溃。",
          "影片說這個角必須死死卡在兩條邊的中間，一旦跑到邊外側，形狀就會徹底變形崩潰。",
          "The video says it must sit between the two sides; outside them the shape deforms and collapses.",
        ),
      },
      {
        stem: t(
          "树和竹杆为什么各有直角、又共享相同倾斜角？",
          "樹和竹桿為什麼各有直角、又共享相同傾斜角？",
          "Why do the tree and pole each have a right angle and share a slant angle?",
        ),
        options: l(
          ["因为它们一样高", "因为都垂直地面，且同一时刻太阳光平行", "因为影子一样长", "因为都是圆形"],
          ["因為它們一樣高", "因為都垂直地面，且同一時刻太陽光平行", "因為影子一樣長", "因為都是圓形"],
          ["Because they are the same height", "Because both are perpendicular to the ground and parallel sunlight hits both", "Because their shadows match", "Because both are round"],
        ),
        answer: 1,
        explain: t(
          "视频说树和杆都垂直于地面各有一个直角，同一时刻平行的太阳光又造出相同的倾斜角，所以两角相等即相似。",
          "影片說樹和桿都垂直於地面各有一個直角，同一時刻平行的太陽光又造出相同的傾斜角，所以兩角相等即相似。",
          "Both are perpendicular to the ground giving a right angle, and parallel sunlight gives the same slant, so two equal angles mean similarity.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M035 ══════════════ */
  M035: {
    title: t(
      "相似三角形的面积：为什么按平方放大",
      "相似三角形的面積：為什麼按平方放大",
      "Area of Similar Triangles: Why It Grows by the Square",
    ),
    summary: t(
      "边长放大两倍，只买两罐漆却刷不满广告牌。周长翻两倍，可面积由底和高共同决定，双双翻倍就变成了四倍——面积放大倍数永远是相似比的平方。",
      "邊長放大兩倍，只買兩罐漆卻刷不滿廣告牌。周長翻兩倍，可面積由底和高共同決定，雙雙翻倍就變成了四倍——面積放大倍數永遠是相似比的平方。",
      "Double the side and two cans of paint will not cover the billboard. Perimeter doubles, but area depends on base and height, so doubling both gives four times: area scales as the square of the ratio.",
    ),
    tags: [
      t("相似三角形", "相似三角形", "Similar triangles"),
      t("面积比", "面積比", "Area ratio"),
      t("平方放大", "平方放大", "Quadratic scaling"),
    ],
    concept: {
      topic: t(
        "相似三角形面积之比等于相似比的平方——一维长度按 k 放大，二维面积就按 k² 放大。",
        "相似三角形面積之比等於相似比的平方——一維長度按 k 放大，二維面積就按 k² 放大。",
        "The areas of similar triangles are in the square of the similarity ratio: length scales by k, area by k².",
      ),
      rule: t(
        "遇到面积比 9 比 4，先开方得到 3 比 2，那才是真实的一维相似比；再推到三维，边长翻倍就是八倍体积。",
        "遇到面積比 9 比 4，先開方得到 3 比 2，那才是真實的一維相似比；再推到三維，邊長翻倍就是八倍體積。",
        "For an area ratio of 9 to 4, take the square root first: 3 to 2 is the real length ratio. In 3D, doubling a side gives eight times the volume.",
      ),
      insight: t(
        "大象必须长出粗壮的腿：体积按立方增长，而腿的截面只按平方增长，所以庞然大物需要不成比例的支撑。",
        "大象必須長出粗壯的腿：體積按立方增長，而腿的截面只按平方增長，所以龐然大物需要不成比例的支撐。",
        "Elephants need thick legs: volume grows cubically while a leg's cross-section grows only quadratically, so giants need disproportionate support.",
      ),
    },
    blueprint: {
      variable: t(
        "相似比 k、三角形的底与高，以及由此得到的周长与面积。",
        "相似比 k、三角形的底與高，以及由此得到的周長與面積。",
        "The similarity ratio k, the triangle's base and height, and the resulting perimeter and area.",
      ),
      action: t(
        "拖动相似比，同时观察周长（一次方）与面积（二次方）两条读数如何分道扬镳。",
        "拖動相似比，同時觀察周長（一次方）與面積（二次方）兩條讀數如何分道揚鑣。",
        "Drag the similarity ratio and watch the perimeter (linear) and area (quadratic) readings diverge.",
      ),
      feedback: t(
        "k 翻倍时周长翻 2 倍、面积翻 4 倍，k² 的曲线明显甩开 k。",
        "k 翻倍時周長翻 2 倍、面積翻 4 倍，k² 的曲線明顯甩開 k。",
        "When k doubles the perimeter doubles and the area quadruples; the k² curve pulls clearly ahead of k.",
      ),
      epiphany: t(
        "维度决定指数：一维看 k，二维看 k²，三维看 k³。",
        "維度決定指數：一維看 k，二維看 k²，三維看 k³。",
        "Dimension sets the exponent: k in one dimension, k² in two, k³ in three.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "两个相似三角形的面积比是 9 比 4，它们边长的相似比是多少？",
          "兩個相似三角形的面積比是 9 比 4，它們邊長的相似比是多少？",
          "Two similar triangles have an area ratio of 9 to 4. What is their side ratio?",
        ),
        options: l(
          ["9 比 4", "3 比 2", "81 比 16", "2 比 3"],
          ["9 比 4", "3 比 2", "81 比 16", "2 比 3"],
          ["9 to 4", "3 to 2", "81 to 16", "2 to 3"],
        ),
        answer: 1,
        explain: t(
          "面积比是相似比的平方，所以要先开平方：√9 比 √4 等于 3 比 2。",
          "面積比是相似比的平方，所以要先開平方：√9 比 √4 等於 3 比 2。",
          "Area goes as the square of the ratio, so take roots: √9 to √4 is 3 to 2.",
        ),
      },
      {
        stem: t(
          "边长放大两倍时，面积放大几倍？",
          "邊長放大兩倍時，面積放大幾倍？",
          "When the side doubles, by what factor does the area grow?",
        ),
        options: l(
          ["2 倍", "4 倍", "8 倍", "不变"],
          ["2 倍", "4 倍", "8 倍", "不變"],
          ["2×", "4×", "8×", "Unchanged"],
        ),
        answer: 1,
        explain: t(
          "底和高都翻倍，面积翻成 2 × 2 = 4 倍；面积比是相似比的平方。",
          "底和高都翻倍，面積翻成 2 × 2 = 4 倍；面積比是相似比的平方。",
          "Base and height both double, so the area becomes 2 × 2 = 4 times; area scales as the square of the ratio.",
        ),
      },
      {
        stem: t(
          "把相似结论推到三维，边长翻倍时体积放大几倍？",
          "把相似結論推到三維，邊長翻倍時體積放大幾倍？",
          "Extending to 3D, doubling a side multiplies the volume by how much?",
        ),
        options: l(
          ["2 倍", "4 倍", "8 倍", "6 倍"],
          ["2 倍", "4 倍", "8 倍", "6 倍"],
          ["2×", "4×", "8×", "6×"],
        ),
        answer: 2,
        explain: t(
          "三维体积按相似比的立方增长，2 的立方是 8；这也是大象必须长出粗壮腿的原因。",
          "三維體積按相似比的立方增長，2 的立方是 8；這也是大象必須長出粗壯腿的原因。",
          "Volume scales as the cube of the ratio: 2³ = 8; this is why elephants need thick legs.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M036 ══════════════ */
  M036: {
    title: t(
      "破解几何压轴题的相似骨架：A 字、X 字与一线三等角",
      "破解幾何壓軸題的相似骨架：A 字、X 字與一線三等角",
      "Cracking the Similarity Skeletons: A, X, and Three Equal Angles",
    ),
    summary: t(
      "刷了五本练习册，几何压轴题还是卡壳？满屏歪斜的辅助线背后，往往只藏着三副极简骨架：A 字型、X 字型、一线三等角。先描骨架、标等角，乱麻立刻降维。",
      "刷了五本練習冊，幾何壓軸題還是卡殼？滿屏歪斜的輔助線背後，往往只藏著三副極簡骨架：A 字型、X 字型、一線三等角。先描骨架、標等角，亂麻立刻降維。",
      "Five workbooks in and the hardest geometry still stalls you. Behind the crooked lines usually hide just three skeletons: A, X, and three equal angles on a line. Trace the skeleton first and the tangle collapses.",
    ),
    tags: [
      t("相似骨架", "相似骨架", "Similarity skeleton"),
      t("A 字 / X 字型", "A 字 / X 字型", "A and X shapes"),
      t("一线三等角", "一線三等角", "Three equal angles"),
    ],
    concept: {
      topic: t(
        "几何压轴题底层常只藏三副比例骨架：A 字型、X 字型、一线三等角（K 字型）。",
        "幾何壓軸題底層常只藏三副比例骨架：A 字型、X 字型、一線三等角（K 字型）。",
        "The hardest geometry problems usually hide three proportional skeletons: A, X, and three equal angles (the K shape).",
      ),
      rule: t(
        "图形一旦倾斜失去平行线，顺手「左边比左边」就会全盘算错；必须盯住相等的角，角斜着对应，边的交叉就跟着斜过去。",
        "圖形一旦傾斜失去平行線，順手「左邊比左邊」就會全盤算錯；必須盯住相等的角，角斜著對應，邊的交叉就跟著斜過去。",
        "Once a figure tilts and loses parallel lines, matching left to left ruins the calculation; lock onto the equal angles, and the crossed sides follow.",
      ),
      insight: t(
        "一线三等角本质是角度消消乐：三角形内角和 180°、直线上平角也 180°，两个等角像齿轮一咬，左右两组角就完全相等。",
        "一線三等角本質是角度消消樂：三角形內角和 180°、直線上平角也 180°，兩個等角像齒輪一咬，左右兩組角就完全相等。",
        "Three equal angles is an angle puzzle: a triangle's interior sums to 180° and a straight line is 180°, so two equal angles mesh like gears and leave the outer pairs equal.",
      ),
    },
    blueprint: {
      variable: t(
        "骨架类型（A / X / K）、倾斜角度，以及各对应边的比例。",
        "骨架類型（A / X / K）、傾斜角度，以及各對應邊的比例。",
        "The skeleton type (A, X, K), the tilt angle, and the ratio of each pair of corresponding sides.",
      ),
      action: t(
        "拖动图形倾斜，看着等角逐个点亮，并对比「随手左边比左边」与「按等角对齐」两种算法的结果。",
        "拖動圖形傾斜，看著等角逐個點亮，並對比「隨手左邊比左邊」與「按等角對齊」兩種算法的結果。",
        "Tilt the figure, watch the equal angles light up, and compare matching left-to-left against aligning by equal angles.",
      ),
      feedback: t(
        "按等角对齐时比例始终成立；随手对齐时一旦倾斜就立刻失配。",
        "按等角對齊時比例始終成立；隨手對齊時一旦傾斜就立刻失配。",
        "Aligning by equal angles keeps the proportion valid; casual matching breaks the moment the figure tilts.",
      ),
      epiphany: t(
        "先找骨架、再标等角，复杂线团也能降维成极简的分数。",
        "先找骨架、再標等角，複雜線團也能降維成極簡的分數。",
        "Find the skeleton, mark the equal angles, and a tangled web reduces to a simple fraction.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "一线三等角本质上是靠什么推出左右两组角相等的？",
          "一線三等角本質上是靠什麼推出左右兩組角相等的？",
          "What makes three equal angles on a line force the outer angle pairs to be equal?",
        ),
        options: l(
          ["圆的对称性", "三角形内角和与直线平角都是 180°", "勾股定理", "中垂线定理"],
          ["圓的對稱性", "三角形內角和與直線平角都是 180°", "勾股定理", "中垂線定理"],
          ["Circle symmetry", "Both the triangle sum and the straight angle are 180°", "Pythagorean theorem", "Perpendicular bisector"],
        ),
        answer: 1,
        explain: t(
          "视频说三角形内角和是 180°，直线上的平角也是 180°，两个等角像齿轮咬合抵消中间变量，左右两组角就完全相等。",
          "影片說三角形內角和是 180°，直線上的平角也是 180°，兩個等角像齒輪咬合抵消中間變量，左右兩組角就完全相等。",
          "The video shows the triangle sum is 180° and the straight angle is 180°; two equal angles cancel the middle term, leaving the outer pairs equal.",
        ),
      },
      {
        stem: t(
          "视频总结的几何压轴题三副相似骨架是什么？",
          "影片總結的幾何壓軸題三副相似骨架是什麼？",
          "What three similarity skeletons does the video distil?",
        ),
        options: l(
          ["圆、三角、方", "A 字型、X 字型、一线三等角", "正弦、余弦、正切", "仰角、坡度、方位角"],
          ["圓、三角、方", "A 字型、X 字型、一線三等角", "正弦、餘弦、正切", "仰角、坡度、方位角"],
          ["Circle, triangle, square", "A shape, X shape, three equal angles", "Sine, cosine, tangent", "Elevation, slope, bearing"],
        ),
        answer: 1,
        explain: t(
          "视频说满屏歪斜的辅助线背后往往只藏着三副极简骨架：A 字型、X 字型、一线三等角。",
          "影片說滿屏歪斜的輔助線背後往往只藏著三副極簡骨架：A 字型、X 字型、一線三等角。",
          "The video says the crooked lines usually hide just three skeletons: A, X, and three equal angles.",
        ),
      },
      {
        stem: t(
          "图形倾斜失去平行线后，最容易犯的错是什么？",
          "圖形傾斜失去平行線後，最容易犯的錯是什麼？",
          "Once the figure tilts and loses parallel lines, what is the easiest mistake?",
        ),
        options: l(
          ["忘记画虚线", "顺手「左边比左边」，而没按相等的角对齐", "量错颜色", "把角画得太小"],
          ["忘記畫虛線", "順手「左邊比左邊」，而沒按相等的角對齊", "量錯顏色", "把角畫得太小"],
          ["Forgetting dashed lines", "Matching left to left instead of aligning by equal angles", "Mismeasuring colours", "Drawing angles too small"],
        ),
        answer: 1,
        explain: t(
          "视频说图形一旦倾斜，顺手左边比左边就会全盘算错；必须盯住相等的角，角斜着对应，边的交叉就跟着斜过去。",
          "影片說圖形一旦傾斜，順手左邊比左邊就會全盤算錯；必須盯住相等的角，角斜著對應，邊的交叉就跟著斜過去。",
          "Once tilted, left-to-left ruins the calculation; lock onto the equal angles and the crossed sides follow.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M037 ══════════════ */
  M037: {
    title: t(
      "没影子怎么量古塔：视线、镜子与位似图形",
      "沒影子怎麼量古塔：視線、鏡子與位似圖形",
      "Measuring a Tower Without a Shadow: Sight Lines, Mirrors and Homothety",
    ),
    summary: t(
      "阴天没影子、前面还隔着围墙，古塔怎么测？改用视线：立标杆、退后对齐塔顶；嫌麻烦就把镜子平放地面，反射角相等照样构造相似。再进一步，所有对应点连线汇聚于一点，就是等比例缩放的位似图形。",
      "陰天沒影子、前面還隔著圍牆，古塔怎麼測？改用視線：立標桿、退後對齊塔頂；嫌麻煩就把鏡子平放地面，反射角相等照樣構造相似。再進一步，所有對應點連線匯聚於一點，就是等比例縮放的位似圖形。",
      "No shadow and a wall in the way? Use a sight line: stand a pole, step back until it aligns with the top. Or lay a mirror flat and equal reflection angles build a similar triangle. Generalise it and you get homothety.",
    ),
    tags: [
      t("相似三角形", "相似三角形", "Similar triangles"),
      t("位似图形", "位似圖形", "Homothety"),
      t("反射测距", "反射測距", "Reflection"),
    ],
    concept: {
      topic: t(
        "位似图形——所有对应点的连线都经过同一个中心点，图形实现完美的等比例缩放。",
        "位似圖形——所有對應點的連線都經過同一個中心點，圖形實現完美的等比例縮放。",
        "Homothety: every line joining corresponding points passes through one centre, scaling the figure perfectly.",
      ),
      rule: t(
        "放进坐标系里，所有坐标同时乘以 2，就在同侧放大两倍；若没规定必须同侧，图形还会穿过原点，在反向象限按 -2 倒着画出一份。",
        "放進座標系裡，所有座標同時乘以 2，就在同側放大兩倍；若沒規定必須同側，圖形還會穿過原點，在反向象限按 -2 倒著畫出一份。",
        "In coordinates, multiply every coordinate by 2 to double it on the same side; without that constraint the figure crosses the origin and reappears flipped by -2.",
      ),
      insight: t(
        "这个中心，就是画作里让铁轨收拢的透视消失点，也是 3D 引擎和投影仪把画面真实放大的底层基石。",
        "這個中心，就是畫作裡讓鐵軌收攏的透視消失點，也是 3D 引擎和投影儀把畫面真實放大的底層基石。",
        "That centre is the painter's vanishing point where rails converge, and the foundation of 3D engines and projectors enlarging an image.",
      ),
    },
    blueprint: {
      variable: t(
        "位似中心的坐标、缩放比 k（可为负），以及图形各顶点的坐标。",
        "位似中心的座標、縮放比 k（可為負），以及圖形各頂點的座標。",
        "The centre's coordinates, the scale factor k (possibly negative), and the vertices.",
      ),
      action: t(
        "拖动缩放比 k，观察图形如何围绕中心等比例缩放；把 k 设为负值看它翻到反向象限。",
        "拖動縮放比 k，觀察圖形如何圍繞中心等比例縮放；把 k 設為負值看它翻到反向象限。",
        "Drag the scale factor k and watch the figure scale about the centre; set k negative and see it flip to the opposite quadrant.",
      ),
      feedback: t(
        "每个顶点到中心的距离都按 |k| 同步变化，对应点的连线始终过中心。",
        "每個頂點到中心的距離都按 |k| 同步變化，對應點的連線始終過中心。",
        "Every vertex's distance to the centre changes by |k| in step, and corresponding points stay collinear with the centre.",
      ),
      epiphany: t(
        "没规定同侧时，k 为负还会画出倒立的第二份——漏掉它就丢分。",
        "沒規定同側時，k 為負還會畫出倒立的第二份——漏掉它就丟分。",
        "Without a same-side constraint, negative k adds a flipped second copy; missing it loses marks.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "用标杆测古塔时，最容易出错的地方是什么？",
          "用標桿測古塔時，最容易出錯的地方是什麼？",
          "What is the easiest mistake when measuring a tower with a pole?",
        ),
        options: l(
          ["忘记标杆要涂成白色", "比例只算了视线以上部分，忘了加回人眼高度", "没有用到影子", "站得太近"],
          ["忘記標桿要塗成白色", "比例只算了視線以上部分，忘了加回人眼高度", "沒有用到影子", "站得太近"],
          ["Forgetting to paint the pole white", "The ratio only covers above eye level; you must add eye height back", "Not using a shadow", "Standing too close"],
        ),
        answer: 1,
        explain: t(
          "视频提醒：比例算的仅是视线以上部分，最后务必加回人眼高度。",
          "影片提醒：比例算的僅是視線以上部分，最後務必加回人眼高度。",
          "The video warns the ratio covers only the part above eye level, so eye height must be added back.",
        ),
      },
      {
        stem: t(
          "用镜子测塔高，靠的是什么？",
          "用鏡子測塔高，靠的是什麼？",
          "When a mirror measures the tower, what makes it work?",
        ),
        options: l(
          ["镜子会放大", "反射角相等，仍能构造相似三角形", "塔影更长", "镜子能反射颜色"],
          ["鏡子會放大", "反射角相等，仍能構造相似三角形", "塔影更長", "鏡子能反射顏色"],
          ["Mirrors magnify", "Equal reflection angles still build similar triangles", "The shadow is longer", "Mirrors reflect colour"],
        ),
        answer: 1,
        explain: t(
          "视频说把镜子平放地面，入射角等于反射角，照样能构造出相似三角形。",
          "影片說把鏡子平放地面，入射角等於反射角，照樣能構造出相似三角形。",
          "Lay the mirror flat: the angle of incidence equals reflection, so similar triangles still form.",
        ),
      },
      {
        stem: t(
          "位似图形的定义特征是什么？",
          "位似圖形的定義特徵是什麼？",
          "What defines a homothety?",
        ),
        options: l(
          ["所有角都相等", "所有对应点的连线都经过同一个中心", "面积保持不变", "必须是正方形"],
          ["所有角都相等", "所有對應點的連線都經過同一個中心", "面積保持不變", "必須是正方形"],
          ["All angles equal", "Every line joining corresponding points passes through one centre", "Area stays constant", "It must be a square"],
        ),
        answer: 1,
        explain: t(
          "视频说对应点的连线汇聚于一点，就是等比例缩放的位似图形，那个点就是位似中心。",
          "影片說對應點的連線匯聚於一點，就是等比例縮放的位似圖形，那個點就是位似中心。",
          "The video defines homothety by corresponding points' lines meeting at one centre, the centre of homothety.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M038 ══════════════ */
  M038: {
    title: t(
      "锐角三角函数：一个角如何决定三边",
      "銳角三角函數：一個角如何決定三邊",
      "Acute Trigonometry: How One Angle Fixes Three Sides",
    ),
    summary: t(
      "修 1 米高的无障碍坡道，坡角 30°，钢板要多长？把大斜坡缩小成直角三角形，对应边比例被相似锁死：对边比斜边是正弦、邻边比斜边是余弦、对边比邻边是正切。",
      "修 1 米高的無障礙坡道，坡角 30°，鋼板要多長？把大斜坡縮小成直角三角形，對應邊比例被相似鎖死：對邊比斜邊是正弦、鄰邊比斜邊是餘弦、對邊比鄰邊是正切。",
      "For a 1 m ramp at 30°, how long is the plate? Shrink it to a right triangle and similarity locks the side ratios: opposite over hypotenuse is sine, adjacent over hypotenuse cosine, opposite over adjacent tangent.",
    ),
    tags: [
      t("正弦", "正弦", "Sine"),
      t("余弦", "餘弦", "Cosine"),
      t("正切", "正切", "Tangent"),
    ],
    concept: {
      topic: t(
        "锐角三角函数——在直角三角形中，一个锐角固定，三边之间的比值就固定：正弦是对边比斜边，余弦是邻边比斜边，正切是对边比邻边。",
        "銳角三角函數——在直角三角形中，一個銳角固定，三邊之間的比值就固定：正弦是對邊比斜邊，餘弦是鄰邊比斜邊，正切是對邊比鄰邊。",
        "Acute trigonometry: in a right triangle a fixed acute angle fixes the side ratios: sin, cos, tan are opposite/hypotenuse, adjacent/hypotenuse, opposite/adjacent.",
      ),
      rule: t(
        "sin A 是一个整体符号，绝不能拆成两个字母相乘；换到顶部的锐角 B，对边和邻边立刻互换位置。",
        "sin A 是一個整體符號，絕不能拆成兩個字母相乘；換到頂部的銳角 B，對邊和鄰邊立刻互換位置。",
        "sin A is one symbol, never letters multiplied; switch to the top angle B and opposite and adjacent swap at once.",
      ),
      insight: t(
        "角度定下比例，图纸上的一个角就能牵动整个工程的尺寸；换成重力分力也一样，坡越陡正弦越大，推车越吃力。",
        "角度定下比例，圖紙上的一個角就能牽動整個工程的尺寸；換成重力分力也一樣，坡越陡正弦越大，推車越吃力。",
        "An angle fixes the ratio, so one angle on a drawing drives every dimension; the gravity component follows too, a steeper slope raising sine and the effort to push.",
      ),
    },
    blueprint: {
      variable: t(
        "锐角的大小、直角三角形的三边，以及正弦、余弦、正切三个比值。",
        "銳角的大小、直角三角形的三邊，以及正弦、餘弦、正切三個比值。",
        "The acute angle, the triangle's three sides, and the three ratios sin, cos, tan.",
      ),
      action: t(
        "拖动角度滑块，同时观察对边、邻边、斜边与三个比值的变化。",
        "拖動角度滑塊，同時觀察對邊、鄰邊、斜邊與三個比值的變化。",
        "Drag the angle slider and watch the opposite, adjacent, hypotenuse and the three ratios change.",
      ),
      feedback: t(
        "角一变，三边同时伸缩，但正弦、余弦、正切只取决于角，不取决于三角形大小。",
        "角一變，三邊同時伸縮，但正弦、餘弦、正切只取決於角，不取決於三角形大小。",
        "The sides all resize with the angle, but sin, cos and tan depend only on the angle, not the size.",
      ),
      epiphany: t(
        "比例被角锁死，所以小图纸能决定大工程。",
        "比例被角鎖死，所以小圖紙能決定大工程。",
        "The angle locks the ratio, so a small drawing governs a large project.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "在直角三角形中，30° 角所对的直角边是 1 米，斜边约是多少？",
          "在直角三角形中，30° 角所對的直角邊是 1 米，斜邊約是多少？",
          "In a right triangle the side opposite 30° is 1 m. What is the hypotenuse?",
        ),
        options: l(
          ["约 0.87 米", "约 1.73 米", "2 米", "约 1.15 米"],
          ["約 0.87 米", "約 1.73 米", "2 米", "約 1.15 米"],
          ["About 0.87 m", "About 1.73 m", "2 m", "About 1.15 m"],
        ),
        answer: 2,
        explain: t(
          "sin 30° = 1/2，所以斜边 = 对边 ÷ sin 30° = 1 ÷ 0.5 = 2 米。",
          "sin 30° = 1/2，所以斜邊 = 對邊 ÷ sin 30° = 1 ÷ 0.5 = 2 米。",
          "sin 30° = 1/2, so hypotenuse = opposite ÷ sin 30° = 1 ÷ 0.5 = 2 m.",
        ),
      },
      {
        stem: t(
          "关于正弦符号，哪句话正确？",
          "關於正弦符號，哪句話正確？",
          "Which statement about sin A is correct?",
        ),
        options: l(
          ["它等于 s×i×n×A", "它是一个整体符号，不能拆成字母相乘", "它随三角形大小改变", "它等于 tan A"],
          ["它等於 s×i×n×A", "它是一個整體符號，不能拆成字母相乘", "它隨三角形大小改變", "它等於 tan A"],
          ["It equals s×i×n×A", "It is one symbol, not letters multiplied", "It changes with the triangle's size", "It equals tan A"],
        ),
        answer: 1,
        explain: t(
          "视频强调正弦符号是一个整体，绝不能拆成字母相乘，也不能把角单独抽出来。",
          "影片強調正弦符號是一個整體，絕不能拆成字母相乘，也不能把角單獨抽出來。",
          "The video stresses sin A is a single symbol, never letters multiplied, and A cannot be pulled out alone.",
        ),
      },
      {
        stem: t(
          "转到顶部的锐角 B，对边和邻边会怎样？",
          "轉到頂部的銳角 B，對邊和鄰邊會怎樣？",
          "Switching to the top angle B, what happens to opposite and adjacent?",
        ),
        options: l(
          ["保持不变", "立刻互换位置", "都变成斜边", "都消失"],
          ["保持不變", "立刻互換位置", "都變成斜邊", "都消失"],
          ["Stay the same", "Instantly swap", "Both become the hypotenuse", "Both vanish"],
        ),
        answer: 1,
        explain: t(
          "视频提醒角度换了，对边、邻边就立刻互换位置，斜边始终是最长的那条。",
          "影片提醒角度換了，對邊、鄰邊就立刻互換位置，斜邊始終是最長的那條。",
          "Change the angle and opposite and adjacent swap at once; the hypotenuse stays the longest side.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M039 ══════════════ */
  M039: {
    title: t(
      "作高法拆解普通三角形：把斜的变直的",
      "作高法拆解普通三角形：把斜的變直的",
      "Splitting Any Triangle with an Altitude: Turning Slant into Straight",
    ),
    summary: t(
      "现实中哪有那么多现成的直角？相距 100 米的两人以 45° 和 30° 仰角看气球，连起来是个毫无直角的死局。作一条高线，左边保住 45°、右边护住 30°，两段底边相加就是 100 米。",
      "現實中哪有那麼多現成的直角？相距 100 米的兩人以 45° 和 30° 仰角看氣球，連起來是個毫無直角的死局。作一條高線，左邊保住 45°、右邊護住 30°，兩段底邊相加就是 100 米。",
      "Where are all the ready-made right angles? Two people 100 m apart sight a balloon at 45° and 30°: no right angle at all. Drop one altitude, keep 45° on the left and 30° on the right, and the two bases add to 100 m.",
    ),
    tags: [
      t("作高法", "作高法", "Altitude method"),
      t("特殊角", "特殊角", "Special angles"),
      t("解斜三角形", "解斜三角形", "Oblique triangles"),
    ],
    concept: {
      topic: t(
        "作高法——从顶点向对边作垂线，把任意斜三角形拆成两个直角三角形，从而用上三角函数。",
        "作高法——從頂點向對邊作垂線，把任意斜三角形拆成兩個直角三角形，從而用上三角函數。",
        "The altitude method: drop a perpendicular from a vertex to split any oblique triangle into two right triangles usable with trigonometry.",
      ),
      rule: t(
        "绝不能劈开特殊角：高线必须从顶部那个「毫无线索」的顶点垂直向下画，左边保住 45°、右边护住 30°；左底边等于高度，右底边等于高度的根号三倍。",
        "絕不能劈開特殊角：高線必須從頂部那個「毫無線索」的頂點垂直向下畫，左邊保住 45°、右邊護住 30°；左底邊等於高度，右底邊等於高度的根號三倍。",
        "Never split a special angle: drop the altitude from the top vertex, keep 45° left and 30° right; the left base equals the height, the right is √3 times it.",
      ),
      insight: t(
        "做高、护住特殊角，再复杂的斜三角形也能拆回老朋友；测气球、定位森林火点都一样。",
        "做高、護住特殊角，再複雜的斜三角形也能拆回老朋友；測氣球、定位森林火點都一樣。",
        "Drop the altitude, protect the special angles, and even a complicated oblique triangle returns to old friends; a balloon or a forest fire is the same.",
      ),
    },
    blueprint: {
      variable: t(
        "两个仰角、两人间距，以及高线把底边分成的两段。",
        "兩個仰角、兩人間距，以及高線把底邊分成的兩段。",
        "The two elevation angles, the separation, and the two base segments split by the altitude.",
      ),
      action: t(
        "拖动气球高度，观察左右两段底边如何分别按 45° 与 30° 的比例变化，并始终满足两段之和为 100 米。",
        "拖動氣球高度，觀察左右兩段底邊如何分別按 45° 與 30° 的比例變化，並始終滿足兩段之和為 100 米。",
        "Drag the balloon height and watch the two base segments change by the 45° and 30° ratios while always summing to 100 m.",
      ),
      feedback: t(
        "一旦把高线从错误位置画出，某个特殊角就被破坏，读数立刻对不上。",
        "一旦把高線從錯誤位置畫出，某個特殊角就被破壞，讀數立刻對不上。",
        "Drop the altitude in the wrong place and a special angle is destroyed, so the readings instantly stop matching.",
      ),
      epiphany: t(
        "化斜为直：一条高线，就把没有直角的问题变回熟悉的直角三角形。",
        "化斜為直：一條高線，就把沒有直角的問題變回熟悉的直角三角形。",
        "Slant into straight: one altitude turns a right-angle-free problem back into familiar right triangles.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "作高法最关键的一条红线是什么？",
          "作高法最關鍵的一條紅線是什麼？",
          "What is the key red line of the altitude method?",
        ),
        options: l(
          ["高线越长越好", "绝不能劈开特殊角，要从顶部顶点作高", "必须从底边中点作高", "只用勾股定理"],
          ["高線越長越好", "絕不能劈開特殊角，要從頂部頂點作高", "必須從底邊中點作高", "只用勾股定理"],
          ["Make the altitude as long as possible", "Never split a special angle; drop it from the top vertex", "Always drop it from the base midpoint", "Use only Pythagoras"],
        ),
        answer: 1,
        explain: t(
          "视频说绝不能劈开特殊角，如果从左下角画高线，完美的 45° 角就直接报废；正确做法是从顶部顶点垂直向下。",
          "影片說絕不能劈開特殊角，如果從左下角畫高線，完美的 45° 角就直接報廢；正確做法是從頂部頂點垂直向下。",
          "The video says never split a special angle: dropping from the lower-left ruins the 45°; the correct move is straight down from the top vertex.",
        ),
      },
      {
        stem: t(
          "两人相距 100 米、仰角 45° 和 30°，作高后左底边与右底边分别等于多少（设高为 h）？",
          "兩人相距 100 米、仰角 45° 和 30°，作高後左底邊與右底邊分別等於多少（設高為 h）？",
          "Sighted at 45° and 30°, 100 m apart, after the altitude what are the left and right bases (height h)?",
        ),
        options: l(
          ["都是 h", "左边是 h，右边是 h 的根号三倍", "左边是 h 的根号三倍，右边是 h", "都是 h 的根号三倍"],
          ["都是 h", "左邊是 h，右邊是 h 的根號三倍", "左邊是 h 的根號三倍，右邊是 h", "都是 h 的根號三倍"],
          ["Both h", "Left is h, right is √3·h", "Left is √3·h, right is h", "Both √3·h"],
        ),
        answer: 1,
        explain: t(
          "45° 一半是等腰直角三角形，左底边等于高 h；30° 那边右侧底边是高度的根号三倍，两段相加等于 100 米。",
          "45° 一半是等腰直角三角形，左底邊等於高 h；30° 那邊右側底邊是高度的根號三倍，兩段相加等於 100 米。",
          "The 45° side is isosceles so the left base equals h; the 30° side gives √3·h on the right, and their sum is 100 m.",
        ),
      },
      {
        stem: t(
          "视频想传递的核心方法是什么？",
          "影片想傳遞的核心方法是什麼？",
          "What is the video's core method?",
        ),
        options: l(
          ["死记三个公式", "作高、护住特殊角，把斜三角形拆回直角三角形", "只用勾股定理", "放弃估算"],
          ["死記三個公式", "作高、護住特殊角，把斜三角形拆回直角三角形", "只用勾股定理", "放棄估算"],
          ["Memorise three formulas", "Drop an altitude, protect the special angles, split back into right triangles", "Use only Pythagoras", "Give up estimating"],
        ),
        answer: 1,
        explain: t(
          "视频说做高、护住特殊角，再复杂的斜三角形也能拆回老朋友，化斜为直。",
          "影片說做高、護住特殊角，再複雜的斜三角形也能拆回老朋友，化斜為直。",
          "Drop an altitude, protect the special angles, and any oblique triangle returns to old friends: slant into straight.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M040 ══════════════ */
  M040: {
    title: t(
      "测绘三大难题：仰角、坡度与方位角",
      "測繪三大難題：仰角、坡度與方位角",
      "Three Surveying Problems: Elevation, Slope and Bearing",
    ),
    summary: t(
      "高楼、大坝、轮船三张图纸，看似三套公式，其实只要找对三条隐藏的基准线：仰角贴水平线、坡度算正切、方位角找南北轴。找对基准线，全都是基础直角三角形。",
      "高樓、大壩、輪船三張圖紙，看似三套公式，其實只要找對三條隱藏的基準線：仰角貼水平線、坡度算正切、方位角找南北軸。找對基準線，全都是基礎直角三角形。",
      "A building, a dam and a ship look like three formulas, but you only need three hidden baselines: elevation hugs the horizontal, slope uses tangent, bearing finds the north-south axis. Then all are basic right triangles.",
    ),
    tags: [
      t("仰角与俯角", "仰角與俯角", "Elevation and depression"),
      t("坡度比", "坡度比", "Slope ratio"),
      t("方位角", "方位角", "Bearing"),
    ],
    concept: {
      topic: t(
        "测绘应用题的三个基准：仰角/俯角相对水平线、坡度是竖直高度与水平宽度之比、方位角相对南北轴。",
        "測繪應用題的三個基準：仰角/俯角相對水平線、坡度是豎直高度與水平寬度之比、方位角相對南北軸。",
        "Three references for surveying: elevation/depression against the horizontal, slope as vertical over horizontal, bearing against the north-south axis.",
      ),
      rule: t(
        "最容易丢分的坑是把竖直墙面当基准；记住仰俯角的边必须紧贴水平线。坡度 1 比 2 时，底边设为 2，再用勾股定理求斜坡。",
        "最容易丟分的坑是把豎直牆面當基準；記住仰俯角的邊必須緊貼水平線。坡度 1 比 2 時，底邊設為 2，再用勾股定理求斜坡。",
        "The classic trap is using the wall as the baseline; the angle must hug the horizontal. For slope 1 to 2, set the base to 2 and use Pythagoras for the slant.",
      ),
      insight: t(
        "退去高楼、大坝、轮船的现实外衣，三张图纸的辅助线各自闪烁：仰俯贴水平、坡比用正切、航向找南北——只要找对极软线，全都是基础直角三角形。",
        "退去高樓、大壩、輪船的現實外衣，三張圖紙的輔助線各自閃爍：仰俯貼水平、坡比用正切、航向找南北——只要找對基準線，全都是基礎直角三角形。",
        "Strip away the costumes and the auxiliary lines blink into place: elevation hugs the horizontal, slope uses tangent, bearing finds north-south. Get the baseline right and every case is a basic right triangle.",
      ),
    },
    blueprint: {
      variable: t(
        "观测角（仰角/俯角）、坡度比，以及方位角对应的南北-东西坐标。",
        "觀測角（仰角/俯角）、坡度比，以及方位角對應的南北-東西座標。",
        "The sight angle, the slope ratio, and the north-east coordinates behind a bearing.",
      ),
      action: t(
        "在三张图纸间切换，拖动参数，并尝试用错误的墙面当基准，观察结果如何偏离。",
        "在三張圖紙間切換，拖動參數，並嘗試用錯誤的牆面當基準，觀察結果如何偏離。",
        "Switch among the three diagrams, drag parameters, and try the wrong wall baseline to see the result drift.",
      ),
      feedback: t(
        "基准线选对时所有读数自洽；选错时角度与边长立刻矛盾。",
        "基準線選對時所有讀數自洽；選錯時角度與邊長立刻矛盾。",
        "With the right baseline every reading is consistent; with the wrong one angles and sides instantly contradict.",
      ),
      epiphany: t(
        "三张图纸本质是同一件事：找到基准线，剩下都是直角三角形。",
        "三張圖紙本質是同一件事：找到基準線，剩下都是直角三角形。",
        "All three diagrams are one thing: find the baseline, and the rest is right triangles.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "遇到坡度 1 比 2 时，正确的处理是什么？",
          "遇到坡度 1 比 2 時，正確的處理是什麼？",
          "For a slope of 1 to 2, what is the correct move?",
        ),
        options: l(
          ["把斜边当成 2", "底边设为 2，再用勾股定理求斜坡", "直接把角度当 2°", "忽略坡度"],
          ["把斜邊當成 2", "底邊設為 2，再用勾股定理求斜坡", "直接把角度當 2°", "忽略坡度"],
          ["Treat the slant side as 2", "Set the base to 2, then use Pythagoras for the slant", "Treat the angle as 2°", "Ignore the slope"],
        ),
        answer: 1,
        explain: t(
          "视频强调看到坡度 1 比 2，千万别把斜边当成 2，而要把底边设为 2，再用勾股定理求斜坡。",
          "影片強調看到坡度 1 比 2，千萬別把斜邊當成 2，而要把底邊設為 2，再用勾股定理求斜坡。",
          "The video stresses never taking the slant as 2: set the base to 2 and use Pythagoras for the slant.",
        ),
      },
      {
        stem: t(
          "仰角、俯角必须以哪条线为基准？",
          "仰角、俯角必須以哪條線為基準？",
          "What baseline must elevation and depression use?",
        ),
        options: l(
          ["竖直墙面", "水平线", "斜边", "南北轴"],
          ["豎直牆面", "水平線", "斜邊", "南北軸"],
          ["The vertical wall", "The horizontal", "The hypotenuse", "The north-south axis"],
        ),
        answer: 1,
        explain: t(
          "视频说最容易丢分的坑是把竖直墙面当基准；仰俯角的边必须紧贴水平线。",
          "影片說最容易丟分的坑是把豎直牆面當基準；仰俯角的邊必須緊貼水平線。",
          "The classic trap is using the wall; the angle must hug the horizontal line.",
        ),
      },
      {
        stem: t(
          "方位角以什么为基准？",
          "方位角以什麼為基準？",
          "What is a bearing measured against?",
        ),
        options: l(
          ["水平线", "南北轴", "坡面", "圆心"],
          ["水平線", "南北軸", "坡面", "圓心"],
          ["The horizontal", "The north-south axis", "The slope", "The circle's centre"],
        ),
        answer: 1,
        explain: t(
          "视频说方位角相对南北轴，只要找对三条基准线，三张图纸全是基础直角三角形。",
          "影片說方位角相對南北軸，只要找對三條基準線，三張圖紙全是基礎直角三角形。",
          "A bearing is measured against the north-south axis; get the three baselines right and all three diagrams are basic right triangles.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M041 ══════════════ */
  M041: {
    title: t(
      "垂径定理：用残缺圆弧复原整个圆",
      "垂徑定理：用殘缺圓弧復原整個圓",
      "The Perpendicular-Chord Theorem: Rebuilding a Circle from a Broken Arc",
    ),
    summary: t(
      "考古现场只剩一小截残弧，怎么还原它原本的大小？圆的绝对轴对称让一条垂直直径平分弦与弧，再连出直角三角形，半径的平方两边相消，答案瞬间浮现。",
      "考古現場只剩一小截殘弧，怎麼還原它原本的大小？圓的絕對軸對稱讓一條垂直直徑平分弦與弧，再連出直角三角形，半徑的平方兩邊相消，答案瞬間浮現。",
      "Only a fragment of arc survives at an excavation. The circle's perfect axial symmetry lets a perpendicular diameter bisect chord and arcs, and a right triangle cancels the radius squared on both sides.",
    ),
    tags: [
      t("垂径定理", "垂徑定理", "Perpendicular chord"),
      t("轴对称", "軸對稱", "Axial symmetry"),
      t("勾股定理", "勾股定理", "Pythagorean theorem"),
    ],
    concept: {
      topic: t(
        "垂径定理——垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。",
        "垂徑定理——垂直於弦的直徑平分這條弦，並且平分弦所對的兩條弧。",
        "The perpendicular-chord theorem: a diameter perpendicular to a chord bisects the chord and both arcs it subtends.",
      ),
      rule: t(
        "被平分的线绝对不能是直径；从圆心连向弦端点，得到由半径、半弦长、弦心距组成的直角三角形，代入勾股定理后半径平方两边相消。",
        "被平分的線絕對不能是直徑；從圓心連向弦端點，得到由半徑、半弦長、弦心距組成的直角三角形，代入勾股定理後半徑平方兩邊相消。",
        "The bisected line must not be a diameter; joining the centre to a chord endpoint gives a right triangle of radius, half-chord and apothem, and Pythagoras cancels the radius squared.",
      ),
      insight: t(
        "复原残缺圆弧根本不需要完整的圆：在残弧上画两条线段、作出它们的中垂线，交点就是那个消失的圆心。",
        "復原殘缺圓弧根本不需要完整的圓：在殘弧上畫兩條線段、作出它們的中垂線，交點就是那個消失的圓心。",
        "Restoring a broken arc needs no complete circle: draw two chords on the fragment, find their perpendicular bisectors, and the intersection is the vanished centre.",
      ),
    },
    blueprint: {
      variable: t(
        "残弧上的弦长、弦心距，以及由此推得的半径。",
        "殘弧上的弦長、弦心距，以及由此推得的半徑。",
        "The chord length on the fragment, the apothem, and the radius they imply.",
      ),
      action: t(
        "拖动弦的位置与长度，观察垂直直径始终平分弦与弧，并实时读出半弦长与弦心距。",
        "拖動弦的位置與長度，觀察垂直直徑始終平分弦與弧，並實時讀出半弦長與弦心距。",
        "Drag the chord's position and length and watch the perpendicular diameter always bisect chord and arc, reading half-chord and apothem live.",
      ),
      feedback: t(
        "半径、半弦长、弦心距始终满足勾股关系，残弧的曲率被一个数字锁定。",
        "半徑、半弦長、弦心距始終滿足勾股關係，殘弧的曲率被一個數字鎖定。",
        "Radius, half-chord and apothem always satisfy Pythagoras, pinning the arc's curvature to a single number.",
      ),
      epiphany: t(
        "两条中垂线的交点就是圆心——残缺的局部里，藏着完整的对称。",
        "兩條中垂線的交點就是圓心——殘缺的局部裡，藏著完整的對稱。",
        "The intersection of two perpendicular bisectors is the centre; a broken fragment still hides complete symmetry.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "复原残缺圆弧时，视频给出的最终方法是什么？",
          "復原殘缺圓弧時，影片給出的最終方法是什麼？",
          "What is the final method the video gives for restoring a broken arc?",
        ),
        options: l(
          ["量出残弧的最长距离即可", "在残弧上画两条线段，作中垂线，交点即圆心", "反复尝试不同半径", "必须找到完整的圆"],
          ["量出殘弧的最長距離即可", "在殘弧上畫兩條線段，作中垂線，交點即圓心", "反覆嘗試不同半徑", "必須找到完整的圓"],
          ["Just measure the longest span", "Draw two chords, bisect them perpendicularly, their intersection is the centre", "Try radii until one fits", "You must find a complete circle"],
        ),
        answer: 1,
        explain: t(
          "视频说根本不需要完整的圆，只要在残弧上画两条线段并找出中垂线，交汇点就是那个消失的圆心。",
          "影片說根本不需要完整的圓，只要在殘弧上畫兩條線段並找出中垂線，交匯點就是那個消失的圓心。",
          "The video says no complete circle is needed: two chords and their perpendicular bisectors intersect at the vanished centre.",
        ),
      },
      {
        stem: t(
          "垂径定理说的是什么？",
          "垂徑定理說的是什麼？",
          "What does the perpendicular-chord theorem state?",
        ),
        options: l(
          ["任意两条弦都平行", "垂直于弦的直径平分这条弦，并平分它所对的两条弧", "直径一定经过弦的中点但不一定垂直", "圆的所有弦都相等"],
          ["任意兩條弦都平行", "垂直於弦的直徑平分這條弦，並平分它所對的兩條弧", "直徑一定經過弦的中點但不一定垂直", "圓的所有弦都相等"],
          ["Any two chords are parallel", "A diameter perpendicular to a chord bisects it and both arcs", "A diameter through a midpoint is not necessarily perpendicular", "All chords are equal"],
        ),
        answer: 1,
        explain: t(
          "视频说当一条数值的直径垂直穿过水平线段时，它不仅保持垂直，还会把线段和上下圆弧完美劈成两半。",
          "影片說當一條數值的直徑垂直穿過水平線段時，它不僅保持垂直，還會把線段和上下圓弧完美劈成兩半。",
          "A diameter crossing a chord perpendicularly bisects both the chord and the arcs above and below.",
        ),
      },
      {
        stem: t(
          "视频提醒的「高频陷阱」是什么？",
          "影片提醒的「高頻陷阱」是什麼？",
          "What is the 'common trap' the video flags?",
        ),
        options: l(
          ["半径算错", "互相平分的线不一定垂直，被平分的水平线不能是直径", "圆心画错", "弧长无法测量"],
          ["半徑算錯", "互相平分的線不一定垂直，被平分的水平線不能是直徑", "圓心畫錯", "弧長無法測量"],
          ["Wrong radius", "Bisecting lines need not be perpendicular; the bisected chord must not be a diameter", "Wrong centre", "Arcs cannot be measured"],
        ),
        answer: 1,
        explain: t(
          "视频说斜着交叉的两条直径也互相平分却并不垂直，所以被平分的水平线绝对不能是直径。",
          "影片說斜著交叉的兩條直徑也互相平分卻並不垂直，所以被平分的水平線絕對不能是直徑。",
          "Two diameters crossing at a slant bisect each other yet are not perpendicular, so the bisected chord must not be a diameter.",
        ),
      },
    ],
  },

  /* ══════════════ 大学 · 18岁+ · U001 ══════════════ */
  U001: {
    title: t(
      "链式法则：把嵌套结构拆成齿轮传动",
      "鏈式法則：把嵌套結構拆成齒輪傳動",
      "The Chain Rule: Unwinding Nested Structure Like a Gear Train",
    ),
    summary: t(
      "复合函数的导数看着像一团混沌，其实只要拆成外层框架与内层核心，把各自的导数相乘，就能一行写出答案。",
      "複合函數的導數看著像一團混沌，其實只要拆成外層框架與內層核心，把各自的導數相乘，就能一行寫出答案。",
      "The derivative of a composite function looks like chaos, but split it into outer frame and inner core, multiply their derivatives, and the answer fits on one line.",
    ),
    tags: [
      t("链式法则", "鏈式法則", "Chain rule"),
      t("复合函数", "複合函數", "Composite functions"),
      t("降维拆解", "降維拆解", "Layered decomposition"),
    ],
    concept: {
      topic: t(
        "链式法则——复合函数的导数等于外层函数对中间变量的导数，乘以内层函数的导数。",
        "鏈式法則——複合函數的導數等於外層函數對中間變量的導數，乘以內層函數的導數。",
        "The chain rule: the derivative of a composite function is the outer derivative times the inner derivative.",
      ),
      rule: t(
        "先对外层套用求导公式，再乘以内层核心的导数；齿轮的传动比就是这样一层层乘起来的。",
        "先對外層套用求導公式，再乘以內層核心的導數；齒輪的傳動比就是這樣一層層乘起來的。",
        "Apply the derivative formula to the outer layer, then multiply by the inner core's derivative; gear ratios compound exactly this way.",
      ),
      insight: t(
        "数学是一场洞察事物嵌套结构的认知艺术，而非毫无反馈的体力活——看透传动链条，就能找到最省力的路径。",
        "數學是一場洞察事物嵌套結構的認知藝術，而非毫無反饋的體力活——看透傳動鏈條，就能找到最省力的路徑。",
        "Mathematics is never blind labour; it is the art of seeing nested structure, and once you see the transmission chain the least-effort path appears.",
      ),
    },
    blueprint: {
      variable: t(
        "复合函数的层数、每层的参数，以及外层与内层各自的瞬时变化率。",
        "複合函數的層數、每層的參數，以及外層與內層各自的瞬時變化率。",
        "The number of layers, each layer's parameter, and the instantaneous rate of the outer and inner functions.",
      ),
      action: t(
        "拖动输入的微小增量 Δx，观察内层输出先变、外层再跟着变的先后顺序。",
        "拖動輸入的微小增量 Δx，觀察內層輸出先變、外層再跟著變的先後順序。",
        "Drag a small input increment and watch the inner output change first, then the outer.",
      ),
      feedback: t(
        "外层的放大倍数与内层的放大倍数实时相乘，显示为总的变化率。",
        "外層的放大倍數與內層的放大倍數實時相乘，顯示為總的變化率。",
        "The outer and inner magnification factors multiply in real time into the total rate.",
      ),
      epiphany: t(
        "整体变化率等于各层变化率的乘积——链条上的每一环都只负责自己那一小段。",
        "整體變化率等於各層變化率的乘積——鏈條上的每一環都只負責自己那一小段。",
        "The total rate is the product of each layer's rate; every link in the chain handles only its own small stretch.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "链式法则的第一步是什么？",
          "鏈式法則的第一步是什麼？",
          "What is the first step of the chain rule?",
        ),
        options: l(
          ["暴力展开整个表达式", "把复合函数拆成外层框架与内层核心", "直接求平均值", "把指数相加"],
          ["暴力展開整個表達式", "把複合函數拆成外層框架與內層核心", "直接求平均值", "把指數相加"],
          ["Expand the whole expression by brute force", "Split the composite into outer frame and inner core", "Take the average directly", "Add the exponents"],
        ),
        answer: 1,
        explain: t(
          "视频说练试法则要做的第一步是降为拆解，把一团混沌的方程剥离成外部框架和内部核心。",
          "影片說鏈式法則要做的第一步是降維拆解，把一團混沌的方程剝離成外部框架和內部核心。",
          "The video says the chain rule first decomposes the tangled equation into an outer frame and an inner core.",
        ),
      },
      {
        stem: t(
          "视频用什么比喻链式法则？",
          "影片用什麼比喻鏈式法則？",
          "What does the video compare the chain rule to?",
        ),
        options: l(
          ["一张地图", "精密的齿轮传动", "一场比赛", "一片树叶"],
          ["一張地圖", "精密的齒輪傳動", "一場比賽", "一片樹葉"],
          ["A map", "A precision gear train", "A race", "A leaf"],
        ),
        answer: 1,
        explain: t(
          "视频说就像精密的齿轮传动，外层变化率乘以内层变化率等于整体变化率。",
          "影片說就像精密的齒輪傳動，外層變化率乘以內層變化率等於整體變化率。",
          "The video compares it to a precision gear train: outer rate times inner rate equals the total rate.",
        ),
      },
      {
        stem: t(
          "庄子「庖丁解牛」在视频里用来说明什么？",
          "莊子「庖丁解牛」在影片裡用來說明什麼？",
          "What does the cook-carving-an-ox story illustrate?",
        ),
        options: l(
          ["数学需要更多练习册", "顺着事物天然的纹理与嵌套结构下手", "应该避免使用工具", "速度比方向更重要"],
          ["數學需要更多練習冊", "順著事物天然的紋理與嵌套結構下手", "應該避免使用工具", "速度比方向更重要"],
          ["Math needs more workbooks", "Work along the natural grain and nested structure", "Avoid tools", "Speed matters more than direction"],
        ),
        answer: 1,
        explain: t(
          "视频借此说明数学是洞察嵌套结构的认知艺术，看透传动链条就能找到最省力的路径。",
          "影片藉此說明數學是洞察嵌套結構的認知藝術，看透傳動鏈條就能找到最省力的路徑。",
          "It shows mathematics as the art of seeing nested structure; once you see the chain, the least-effort path appears.",
        ),
      },
    ],
  },

  /* ══════════════ 大学 · 18岁+ · U002 ══════════════ */
  U002: {
    title: t(
      "洛必达法则：0/0 的速度淘汰赛",
      "洛必達法則：0/0 的速度淘汰賽",
      "L'Hôpital's Rule: A Race of Speeds at 0/0",
    ),
    summary: t(
      "0 除以 0 在普通算术里被禁止，但在极限里，它比较的是两辆车归零前谁消失得更快——谁的导数更陡，谁就先出局。",
      "0 除以 0 在普通算術裡被禁止，但在極限裡，它比較的是兩輛車歸零前誰消失得更快——誰的導數更陡，誰就先出局。",
      "Zero over zero is banned in arithmetic, but in a limit it compares who vanishes faster before hitting zero: the steeper derivative wins.",
    ),
    tags: [
      t("洛必达法则", "洛必達法則", "L'Hôpital's rule"),
      t("极限", "極限", "Limits"),
      t("导数", "導數", "Derivatives"),
    ],
    concept: {
      topic: t(
        "洛必达法则——当分子分母同时趋于 0 或无穷时，极限等于它们导数的比值的极限。",
        "洛必達法則——當分子分母同時趨於 0 或無窮時，極限等於它們導數的比值的極限。",
        "L'Hôpital's rule: when numerator and denominator both tend to zero or infinity, the limit equals the limit of the ratio of their derivatives.",
      ),
      rule: t(
        "放弃比较最终位置，把镜头放大，去比较在逼近零的最后一刻，各自的瞬时变化率（导数）。",
        "放棄比較最終位置，把鏡頭放大，去比較在逼近零的最後一刻，各自的瞬時變化率（導數）。",
        "Stop comparing final positions; zoom in and compare each instantaneous rate, the derivative, at the last moment before zero.",
      ),
      insight: t(
        "静态的 0/0 死局，被转化为一场动态的速度淘汰赛——答案取决于谁在归零前一秒衰退得更慢。",
        "靜態的 0/0 死局，被轉化為一場動態的速度淘汰賽——答案取決於誰在歸零前一秒衰退得更慢。",
        "The static 0/0 deadlock becomes a dynamic race; the answer depends on who fades more slowly in the last second.",
      ),
    },
    blueprint: {
      variable: t(
        "两条曲线各自逼近零时的值与斜率（剩余距离与瞬时速度）。",
        "兩條曲線各自逼近零時的值與斜率（剩餘距離與瞬時速度）。",
        "Each curve's value and slope as it approaches zero: remaining distance and instantaneous speed.",
      ),
      action: t(
        "拖动时间滑块接近归零点，同时观察红车与蓝车的剩余距离和刹车斜率。",
        "拖動時間滑塊接近歸零點，同時觀察紅車與藍車的剩餘距離和剎車斜率。",
        "Drag the time slider toward zero and watch both cars' remaining distance and braking slope.",
      ),
      feedback: t(
        "剩余距离之比实时收敛到斜率之比，不再停在 0/0。",
        "剩餘距離之比實時收斂到斜率之比，不再停在 0/0。",
        "The ratio of distances converges live to the ratio of slopes instead of stalling at 0/0.",
      ),
      epiphany: t(
        "当两个量同时归零，比较它们的导数而非它们本身，极限就有了确定的值。",
        "當兩個量同時歸零，比較它們的導數而非它們本身，極限就有了確定的值。",
        "When two quantities vanish together, compare their derivatives rather than themselves, and the limit becomes well defined.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "洛必达法则让你放弃比较什么？",
          "洛必達法則讓你放棄比較什麼？",
          "What does L'Hôpital's rule make you stop comparing?",
        ),
        options: l(
          ["最终的极限值", "函数的颜色", "时间的先后", "分母的大小"],
          ["最終的極限值", "函數的顏色", "時間的先後", "分母的大小"],
          ["The final positions", "The colours of the functions", "The order of time", "The size of the denominator"],
        ),
        answer: 0,
        explain: t(
          "视频说它让你放弃比较最终位置，转而把镜头放大，比较两车消失的动态速度。",
          "影片說它讓你放棄比較最終位置，轉而把鏡頭放大，比較兩車消失的動態速度。",
          "The video says it stops you comparing final positions and instead zooms in on the dynamic speeds at which they vanish.",
        ),
      },
      {
        stem: t(
          "在 0/0 的极限里，洛必达法则比较的是什么？",
          "在 0/0 的極限裡，洛必達法則比較的是什麼？",
          "In a 0/0 limit, what does L'Hôpital's rule compare?",
        ),
        options: l(
          ["最终的函数值", "分子分母各自的导数", "时间的先后", "两辆车的颜色"],
          ["最終的函數值", "分子分母各自的導數", "時間的先後", "兩輛車的顏色"],
          ["The final values", "The derivatives of numerator and denominator", "The order in time", "The cars' colours"],
        ),
        answer: 1,
        explain: t(
          "视频说它让你放弃比较最终位置，转而去比较两车消失的动态速度，也就是导数。",
          "影片說它讓你放棄比較最終位置，轉而去比較兩車消失的動態速度，也就是導數。",
          "The video says it abandons final positions and compares the dynamic speeds, that is, the derivatives.",
        ),
      },
      {
        stem: t(
          "视频中红车刹得比蓝车快得多，逼近零时会发生什么？",
          "影片中紅車剎得比藍車快得多，逼近零時會發生什麼？",
          "If the red car brakes far faster than the blue, what happens as they approach zero?",
        ),
        options: l(
          ["红车剩余距离相对蓝车变得微乎其微", "蓝车先消失", "两车距离保持不变", "比值等于 1"],
          ["紅車剩餘距離相對藍車變得微乎其微", "藍車先消失", "兩車距離保持不變", "比值等於 1"],
          ["The red car's remaining distance becomes negligible beside the blue's", "The blue car vanishes first", "Their distance stays constant", "The ratio equals one"],
        ),
        answer: 0,
        explain: t(
          "视频说在逼近零的最后一刻，刹得更快的红车剩余距离对蓝车来说就变得微乎其微。",
          "影片說在逼近零的最後一刻，剎得更快的紅車剩餘距離對藍車來說就變得微乎其微。",
          "The video says at the last moment the faster-braking red car's remaining distance becomes negligible beside the blue's.",
        ),
      },
    ],
  },

  /* ══════════════ 大学 · 18岁+ · U003 ══════════════ */
  U003: {
    title: t(
      "负数与时间：跨期消费是一张时间契约",
      "負數與時間：跨期消費是一張時間契約",
      "Negative Numbers and Time: Intertemporal Spending as a Time Contract",
    ),
    summary: t(
      "账单上带负号的金额，衡量的从来不是钱。空间里不能比无更少，于是负数指向了全新的维度——时间：花呗透支，是把未来的自己提前卖掉。",
      "帳單上帶負號的金額，衡量的從來不是錢。空間裡不能比無更少，於是負數指向了全新的維度——時間：提前透支，是把未來的自己提前賣掉。",
      "The negative amount on a bill measures no money at all. Space can hold no less than nothing, so negative numbers point to a new dimension, time: overdrawing sells your future self in advance.",
    ),
    tags: [
      t("负数", "負數", "Negative numbers"),
      t("时间维度", "時間維度", "Time dimension"),
      t("跨期消费", "跨期消費", "Intertemporal consumption"),
    ],
    concept: {
      topic: t(
        "负数在逻辑上要成立，必须脱离空间，指向一个新维度：时间——它赋予数字方向性，把未来的资源平移到现在。",
        "負數在邏輯上要成立，必須脫離空間，指向一個新維度：時間——它賦予數字方向性，把未來的資源平移到現在。",
        "For negatives to be logically sound they must leave space and point to a new dimension, time, which gives numbers direction and drags future resources into the present.",
      ),
      rule: t(
        "红黑算筹：红是收入，黑是亏欠；按能量守恒，此刻透支的每一件商品，都在未来时间线上挖出一个要用劳动填平的空洞。",
        "紅黑算籌：紅是收入，黑是虧欠；按能量守恆，此刻透支的每一件商品，都在未來時間線上挖出一個要用勞動填平的空洞。",
        "Red and black rods: red for income, black for debt; by conservation of energy, every item overdrawn now digs a hole in your future timeline that labour must fill.",
      ),
      insight: t(
        "那张负 1000 元的账单，不只是金钱的转移，更是把未来的自己提前折价卖掉的时间契约。",
        "那張負 1000 元的帳單，不只是金錢的轉移，更是把未來的自己提前折價賣掉的時間契約。",
        "That minus-1,000 bill is not merely a transfer of money; it is a time contract that sells your future self at a discount.",
      ),
    },
    blueprint: {
      variable: t(
        "透支金额、未来需要偿还的时间，以及红黑两色的收支算筹。",
        "透支金額、未來需要償還的時間，以及紅黑兩色的收支算籌。",
        "The overdrawn amount, the future time needed to repay it, and the red-black income rods.",
      ),
      action: t(
        "拖动透支滑块，看时间轴上的「负号」如何把未来的一段劳动拖回现在。",
        "拖動透支滑塊，看時間軸上的「負號」如何把未來的一段勞動拖回現在。",
        "Drag the overdraft slider and watch the minus sign pull a stretch of future labour into the present.",
      ),
      feedback: t(
        "透支越多，未来时间线上被挖出的空洞越深，需要填平的时间越长。",
        "透支越多，未來時間線上被挖出的空洞越深，需要填平的時間越長。",
        "The more you overdraw, the deeper the hole in your future timeline and the longer it takes to fill.",
      ),
      epiphany: t(
        "负数意味着「向未来借」，而非「比没有还少」——时间让亏欠可以被看见、被计量、被偿还。",
        "負數意味著「向未來借」，而非「比沒有還少」——時間讓虧欠可以被看見、被計量、被償還。",
        "A negative is not less than nothing; it is borrowing from the future, and time makes the debt visible, measurable and repayable.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "视频认为负数要在逻辑上成立，必须指向哪个维度？",
          "影片認為負數要在邏輯上成立，必須指向哪個維度？",
          "Which dimension must negatives point to in order to be logically sound?",
        ),
        options: l(
          ["颜色", "温度", "时间", "重量"],
          ["顏色", "溫度", "時間", "重量"],
          ["Colour", "Temperature", "Time", "Weight"],
        ),
        answer: 2,
        explain: t(
          "视频说它必须脱离空间，指向一个全新的维度：时间，从而赋予数字方向性。",
          "影片說它必須脫離空間，指向一個全新的維度：時間，從而賦予數字方向性。",
          "The video says it must leave space and point to a brand-new dimension, time, giving numbers direction.",
        ),
      },
      {
        stem: t(
          "红黑算筹里，红色和黑色分别代表什么？",
          "紅黑算籌裡，紅色和黑色分別代表什麼？",
          "In the red-black counting rods, what do red and black represent?",
        ),
        options: l(
          ["红是亏欠，黑是收入", "红是收入，黑是亏欠", "都代表零", "都代表时间"],
          ["紅是虧欠，黑是收入", "紅是收入，黑是虧欠", "都代表零", "都代表時間"],
          ["Red is debt, black is income", "Red is income, black is debt", "Both mean zero", "Both mean time"],
        ),
        answer: 1,
        explain: t(
          "视频说红是收入、黑是亏欠，这正是负数在逻辑上成立并指向时间维度的起点。",
          "影片說紅是收入、黑是虧欠，這正是負數在邏輯上成立並指向時間維度的起點。",
          "The video says red is income and black is debt, the starting point for negatives and the time dimension.",
        ),
      },
      {
        stem: t(
          "视频如何理解那张负 1000 元的账单？",
          "影片如何理解那張負 1000 元的帳單？",
          "How does the video interpret the minus-1,000 bill?",
        ),
        options: l(
          ["只是金钱的转移", "是一张把未来的自己提前折价卖掉的时间契约", "毫无意义", "是一次银行错误"],
          ["只是金錢的轉移", "是一張把未來的自己提前折價賣掉的時間契約", "毫無意義", "是一次銀行錯誤"],
          ["Merely a transfer of money", "A time contract that sells your future self at a discount", "Meaningless", "A bank error"],
        ),
        answer: 1,
        explain: t(
          "视频说那不只是金钱的转移，更是把未来的自己提前折价卖掉的时间契约。",
          "影片說那不只是金錢的轉移，更是把未來的自己提前折價賣掉的時間契約。",
          "The video says it is more than a transfer of money: a time contract selling your future self at a discount.",
        ),
      },
    ],
  },

  /* ══════════════ 大学 · 18岁+ · U004 ══════════════ */
  U004: {
    title: t(
      "等价无穷小：人生也是一个分数",
      "等價無窮小：人生也是一個分數",
      "Equivalent Infinitesimals: Life Is a Fraction Too",
    ),
    summary: t(
      "刷到同龄人年薪百万就自我怀疑？高数里的等价无穷小告诉我们：衡量价值从不看绝对数量，而看内部比例。人生的分子是能力，分母是欲望。",
      "刷到同齡人年薪百萬就自我懷疑？高數裡的等價無窮小告訴我們：衡量價值從不看絕對數量，而看內部比例。人生的分子是能力，分母是慾望。",
      "Self-doubt at a peer's huge salary? Equivalent infinitesimals say value is measured by internal ratio, never absolute size. In life the numerator is ability, the denominator desire.",
    ),
    tags: [
      t("等价无穷小", "等價無窮小", "Equivalent infinitesimals"),
      t("极限", "極限", "Limits"),
      t("比例与和谐", "比例與和諧", "Ratio and harmony"),
    ],
    concept: {
      topic: t(
        "等价无穷小——当两个变量以相同比例衰减并同时趋于零时，它们的比值在极限下等于 1。",
        "等價無窮小——當兩個變量以相同比例衰減並同時趨於零時，它們的比值在極限下等於 1。",
        "Equivalent infinitesimals: when two variables decay in the same proportion toward zero, their ratio tends to one in the limit.",
      ),
      rule: t(
        "把两个趋于零的量放进分母式里求极限；只要衰减比例保持一致，微小的量并不会失去价值。",
        "把兩個趨於零的量放進分母式裡求極限；只要衰減比例保持一致，微小的量並不會失去價值。",
        "Put two vanishing quantities into a fraction and take the limit; as long as they decay in the same proportion, small need not mean worthless.",
      ),
      insight: t(
        "数学和乐理都在证明：和谐只关乎比例。把人生的内部比例调到最简，你就是一首名曲。",
        "數學和樂理都在證明：和諧只關乎比例。把人生的內部比例調到最簡，你就是一首名曲。",
        "Mathematics and music both prove harmony is only about proportion; simplify your inner ratio and your life becomes a melody.",
      ),
    },
    blueprint: {
      variable: t(
        "两个趋于零的变量的衰减速度，以及它们构成的分数（分子、分母）。",
        "兩個趨於零的變量的衰減速度，以及它們構成的分數（分子、分母）。",
        "The decay rates of two vanishing variables and the fraction they form (numerator, denominator).",
      ),
      action: t(
        "拖动衰减比例，让两个量同时缩小，观察它们的比值是否保持在 1 附近。",
        "拖動衰減比例，讓兩個量同時縮小，觀察它們的比值是否保持在 1 附近。",
        "Drag the decay ratio, shrink both quantities together, and watch whether their ratio stays near one.",
      ),
      feedback: t(
        "比例一致时比值稳定趋向 1；比例一旦错开，极限立刻偏离。",
        "比例一致時比值穩定趨向 1；比例一旦錯開，極限立刻偏離。",
        "Matching proportions drive the ratio steadily to one; mismatched ones pull the limit away at once.",
      ),
      epiphany: t(
        "微小的量不会失去价值，只要它与同伴以同样的方式缩小——这就是等价无穷小的温柔。",
        "微小的量不會失去價值，只要它與同伴以同樣的方式縮小——這就是等價無窮小的溫柔。",
        "A tiny quantity keeps its value as long as it shrinks the same way as its partner; that is the quiet kindness of equivalent infinitesimals.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "等价无穷小要求两个变量满足什么条件？",
          "等價無窮小要求兩個變量滿足什麼條件？",
          "What condition do two variables need for equivalence as infinitesimals?",
        ),
        options: l(
          ["绝对值完全相等", "衰减的比例保持一致", "一个为正一个为负", "都等于零且不再变化"],
          ["絕對值完全相等", "衰減的比例保持一致", "一個為正一個為負", "都等於零且不再變化"],
          ["Their absolute values are equal", "They decay in the same proportion", "One is positive and one negative", "Both are zero and never change"],
        ),
        answer: 1,
        explain: t(
          "视频说只要两个变量衰减的比例保持一致，把他们放在分市里求极限，就能碰达出等价于一的完美价值。",
          "影片說只要兩個變量衰減的比例保持一致，把他們放在分式裡求極限，就能得到等價於一的完美價值。",
          "The video says that when both decay in the same proportion, their fraction's limit yields a perfect value equivalent to one.",
        ),
      },
      {
        stem: t(
          "视频把人生比作分数时，分子和分母分别是什么？",
          "影片把人生比作分數時，分子和分母分別是什麼？",
          "When the video treats life as a fraction, what are the numerator and denominator?",
        ),
        options: l(
          ["分子是欲望，分母是能力", "分子是能力，分母是欲望", "分子是金钱，分母是时间", "两者都是运气"],
          ["分子是慾望，分母是能力", "分子是能力，分母是慾望", "分子是金錢，分母是時間", "兩者都是運氣"],
          ["Numerator desire, denominator ability", "Numerator ability, denominator desire", "Numerator money, denominator time", "Both are luck"],
        ),
        answer: 1,
        explain: t(
          "视频说人生的本质也是一个分数，分子是能力，分母是欲望；把内部比例调到最简，人生就是一首名曲。",
          "影片說人生的本質也是一個分數，分子是能力，分母是慾望；把內部比例調到最簡，人生就是一首名曲。",
          "The video says life is a fraction: ability over desire; simplify the inner ratio and life becomes a melody.",
        ),
      },
      {
        stem: t(
          "两千多年前的音律方法叫什么？",
          "兩千多年前的音律方法叫什麼？",
          "What was the ancient tuning method called?",
        ),
        options: l(
          ["三分损一法", "勾股定理", "垂径定理", "洛必达法则"],
          ["三分損一法", "勾股定理", "垂徑定理", "洛必達法則"],
          ["The three-part-tone method", "The Pythagorean theorem", "The perpendicular-chord theorem", "L'Hôpital's rule"],
        ),
        answer: 0,
        explain: t(
          "视频说两千多年前古人发明了三分损一法，只要卡在三分之二的阶段点，就能激发出最和谐的音阶。",
          "影片說兩千多年前古人發明了三分損一法，只要卡在三分之二的階段點，就能激發出最和諧的音階。",
          "The video credits the three-part-tone method: pin the string at two-thirds and the most harmonious note emerges.",
        ),
      },
    ],
  },
};
