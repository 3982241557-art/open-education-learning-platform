/**
 * 课程编辑文案 · 小学卷续（P011–P020 · 6–10岁）
 * ==============================================
 *
 * 收录小学学段 P011–P020 共 10 课的三语文案：标题、一句话简介、
 * 3 个标签、概念卡（主题 / 规律 / 洞察）、互动蓝图与内嵌测验。
 *
 * 内容依据
 * --------
 *
 * 每份文案都紧扣该视频的真实讲解内容——由 Whisper 对桌面原始
 * 视频逐句听写得到（缓存见 ``scripts/.cache/transcripts/``），核对后写成。
 *
 * 语言风格
 * --------
 *
 * 6–10 岁的孩子：短句、生活画面、少术语。English 同样简单好读。
 *
 * ⛔ 文案里不出现「不是……而是……」「并非……而是……」句式。
 */

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 互动蓝图模板。 */
function blueprint(variable, action, feedback, epiphany) {
  return {
    variable,
    action,
    feedback,
    epiphany,
    status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
  };
}

/** 小学卷续文案（按站内编号索引）。 */
export const EDITORIAL_PRIMARY_CONT = {
  /* ══════════════ P011 · 十进制位置制 ══════════════ */
  P011: {
    title: t("十进制：位置一变，大小十倍", "十進位：位置一變，大小十倍", "Place Value: Move One Place, Grow Ten Times"),
    summary: t(
      "只有 10 个符号，怎么能写出无限多的数？把 10 颗蓝莓装进一个盒子，数字 2 从个位挪到十位，管的就从 2 颗变成 2 盒、也就是 20 颗。",
      "只有 10 個符號，怎麼能寫出無限多的數？把 10 顆藍莓裝進一個盒子，數字 2 從個位挪到十位，管的就從 2 顆變成 2 盒、也就是 20 顆。",
      "Ten symbols can write endless numbers. Pack ten berries into a box, and the digit 2 moving from ones to tens now means two boxes, that is twenty.",
    ),
    tags: [l("十进制", "十進位", "Base ten"), l("位置制", "位置制", "Place value"), l("满十进一", "滿十進一", "Carry at ten")],
    concept: {
      topic: t(
        "同一个数字写在不同位置，代表的数量完全不同。",
        "同一個數字寫在不同位置，代表的數量完全不同。",
        "The same digit written in a different place stands for a different amount.",
      ),
      rule: t(
        "满十进一：个位满 10 就打包成 1 个十位，每向左一位放大 10 倍。",
        "滿十進一：個位滿 10 就打包成 1 個十位，每向左一位放大 10 倍。",
        "Carry at ten: ten ones pack into one ten, and each place to the left is ten times bigger.",
      ),
      insight: t(
        "数字没变，位置变了，数量就放大十倍。",
        "數字沒變，位置變了，數量就放大十倍。",
        "The digit is the same; the place changed, so the amount grew tenfold.",
      ),
    },
    blueprint: blueprint(
      t("数字与它所在的位（个、十、百）。", "數字與它所在的位（個、十、百）。", "A digit and its place (ones, tens, hundreds)."),
      t("拖动数字 2 在个位、十位、百位之间移动。", "拖動數字 2 在個位、十位、百位之間移動。", "Drag the digit 2 between ones, tens and hundreds."),
      t("画面把 2 颗、2 盒、2 箱蓝莓同时画出来，数量同步。", "畫面把 2 顆、2 盒、2 箱藍莓同時畫出來，數量同步。", "The canvas shows 2 berries, 2 boxes or 2 crates, with the count in step."),
      t("只要 10 个符号，就能装下再大的数量。", "只要 10 個符號，就能裝下再大的數量。", "Ten symbols alone can hold any amount."),
    ),
    quiz: [
      {
        stem: t("个位上有 10 颗珠子，该怎么做？", "個位上有 10 顆珠子，該怎麼做？", "Ten beads sit in the ones place. What do you do?"),
        options: l(["打包成 1 颗十位珠子", "直接丢掉", "再放 10 颗", "改成 11"], ["打包成 1 顆十位珠子", "直接丟掉", "再放 10 顆", "改成 11"], ["Pack them into one tens bead", "Throw them away", "Add ten more", "Write 11"]),
        answer: 0,
        explain: t("满十进一：10 个一就是 1 个十。", "滿十進一：10 個一就是 1 個十。", "Carry at ten: ten ones make one ten."),
      },
      {
        stem: t("数字 2 从个位移到百位，它代表多少？", "數字 2 從個位移到百位，它代表多少？", "The digit 2 moves from ones to hundreds. What does it mean?"),
        options: l(["2", "20", "200", "2000"], ["2", "20", "200", "2000"], ["2", "20", "200", "2000"]),
        answer: 2,
        explain: t("百位是 100 倍：2 个百就是 200。", "百位是 100 倍：2 個百就是 200。", "Hundreds are 100 times: two hundreds is 200."),
      },
      {
        stem: t("十进制一共用几个数字符号？", "十進位一共用幾個數字符號？", "How many digit symbols does base ten use?"),
        options: l(["10", "9", "100", "无数个"], ["10", "9", "100", "無數個"], ["10", "9", "100", "Endless"]),
        answer: 0,
        explain: t("0 到 9，共 10 个符号。", "0 到 9，共 10 個符號。", "From 0 to 9, ten symbols."),
      },
    ],
  },

  /* ══════════════ P012 · 找零与等价交换 ══════════════ */
  P012: {
    title: t("找零：把大钱拆小的公平交换", "找零：把大錢拆小的公平交換", "Making Change: Splitting Big Money Fairly"),
    summary: t(
      "买 6 元 5 角的玩具，递上一张 10 元，老板得把整张钱拆成 9 元和 10 角，再一一对齐减去，才算清该退你多少。",
      "買 6 元 5 角的玩具，遞上一張 10 元，老闆得把整張錢拆成 9 元和 10 角，再一一對齊減去，才算清該退你多少。",
      "A 6.5 yuan toy paid with a 10 yuan note: the shopkeeper splits it into 9 yuan and 10 jiao, then subtracts unit by unit to work out your change.",
    ),
    tags: [l("找零", "找零", "Making change"), l("等价交换", "等價交換", "Fair exchange"), l("单位换算", "單位換算", "Unit conversion")],
    concept: {
      topic: t(
        "找零就是把大钱拆成小单位，再让相同单位对齐相减。",
        "找零就是把大錢拆成小單位，再讓相同單位對齊相減。",
        "Making change means splitting big money into small units, then subtracting like units.",
      ),
      rule: t(
        "1 元 = 10 角：10 元可拆成 9 元 10 角，再减去 6 元 5 角，剩 3 元 5 角。",
        "1 元 = 10 角：10 元可拆成 9 元 10 角，再減去 6 元 5 角，剩 3 元 5 角。",
        "1 yuan = 10 jiao: 10 yuan becomes 9 yuan 10 jiao, minus 6 yuan 5 jiao leaves 3 yuan 5 jiao.",
      ),
      insight: t(
        "只有相同单位的数才能相减，单位对齐了账才不糊涂。",
        "只有相同單位的數才能相減，單位對齊了賬才不糊塗。",
        "Only like units can be subtracted; line them up and the sum is clear.",
      ),
    },
    blueprint: blueprint(
      t("付出的钱与商品价格。", "付出的錢與商品價格。", "The money paid and the price."),
      t("拖动价格，观察 10 元如何被拆成元和角。", "拖動價格，觀察 10 元如何被拆成元和角。", "Drag the price and watch 10 yuan split into yuan and jiao."),
      t("元减元、角减角，找零实时显示。", "元減元、角減角，找零實時顯示。", "Yuan from yuan, jiao from jiao: the change updates live."),
      t("拆钱、对齐、相减，天平才重新平衡。", "拆錢、對齊、相減，天平才重新平衡。", "Split, align, subtract: then the balance evens out."),
    ),
    quiz: [
      {
        stem: t("10 元可以拆成？", "10 元可以拆成？", "10 yuan can be split into?"),
        options: l(["9 元 10 角", "10 元 10 角", "9 元 9 角", "8 元 10 角"], ["9 元 10 角", "10 元 10 角", "9 元 9 角", "8 元 10 角"], ["9 yuan 10 jiao", "10 yuan 10 jiao", "9 yuan 9 jiao", "8 yuan 10 jiao"]),
        answer: 0,
        explain: t("借 1 元当 10 角：10 元 = 9 元 10 角。", "借 1 元當 10 角：10 元 = 9 元 10 角。", "Borrow 1 yuan as 10 jiao: 10 yuan = 9 yuan 10 jiao."),
      },
      {
        stem: t("买 6 元 5 角，付 10 元，找零多少？", "買 6 元 5 角，付 10 元，找零多少？", "Pay 10 for a 6.5 yuan item. Change?"),
        options: l(["3 元 5 角", "4 元 5 角", "3 元 4 角", "4 元"], ["3 元 5 角", "4 元 5 角", "3 元 4 角", "4 元"], ["3 yuan 5 jiao", "4 yuan 5 jiao", "3 yuan 4 jiao", "4 yuan"]),
        answer: 0,
        explain: t("9−6=3 元，10−5=5 角，即 3 元 5 角。", "9−6=3 元，10−5=5 角，即 3 元 5 角。", "9 − 6 = 3 yuan, 10 − 5 = 5 jiao, so 3 yuan 5 jiao."),
      },
      {
        stem: t("为什么不能直接拿整张钱不找零？", "為什麼不能直接拿整張錢不找零？", "Why not just keep the whole note without change?"),
        options: l(["一张钱无法撕开，价值又大于商品", "老板不喜欢", "钱太旧了", "这样更快"], ["一張錢無法撕開，價值又大於商品", "老闆不喜歡", "錢太舊了", "這樣更快"], ["A note cannot be torn, and it is worth more than the item", "The shopkeeper dislikes it", "The note is old", "It is faster"]),
        answer: 0,
        explain: t("整张钱不可分割，必须找零才能公平交换。", "整張錢不可分割，必須找零才能公平交換。", "A note is indivisible, so change keeps the exchange fair."),
      },
    ],
  },

  /* ══════════════ P013 · 割补平移 ══════════════ */
  P013: {
    title: t("割补平移：把怪图形变成长方形", "割補平移：把怪圖形變成長方形", "Cut and Slide: Turning Odd Shapes into Rectangles"),
    summary: t(
      "两边都是曲线的怪图形，怎么算面积？沿网格把左边突出的圆弧切下来，笔直平移到右边的缺口里，弯曲边界消失，就变成长 6 宽 4 的长方形。",
      "兩邊都是曲線的怪圖形，怎麼算面積？沿網格把左邊突出的圓弧切下來，筆直平移到右邊的缺口裡，彎曲邊界消失，就變成長 6 寬 4 的長方形。",
      "An odd shape with curved sides: cut the bulge on the left along the grid, slide it straight into the dent on the right, and it becomes a 6-by-4 rectangle.",
    ),
    tags: [l("割补平移", "割補平移", "Cut and slide"), l("面积守恒", "面積守恆", "Area preserved"), l("转化思想", "轉化思想", "Transformation")],
    concept: {
      topic: t(
        "图形平移时，大小和形状绝对不变，只有位置在变。",
        "圖形平移時，大小和形狀絕對不變，只有位置在變。",
        "When a shape slides, its size and shape stay identical; only its position moves.",
      ),
      rule: t(
        "切下的部分平移补进缺口，面积不增不减；长方形面积 = 长 × 宽。",
        "切下的部分平移補進缺口，面積不增不減；長方形面積 = 長 × 寬。",
        "The cut piece fills the gap with area unchanged; rectangle area = length × width.",
      ),
      insight: t(
        "变幻形状而不改面积，难题就能转化成熟悉的简单题。",
        "變換形狀而不改面積，難題就能轉化成熟悉的簡單題。",
        "Reshape without changing area, and a hard problem becomes an easy one you know.",
      ),
    },
    blueprint: blueprint(
      t("图形的形状与切下的位置。", "圖形的形狀與切下的位置。", "The shape and where you cut."),
      t("拖动切下的圆弧，观察它能否正好补进缺口。", "拖動切下的圓弧，觀察它能否正好補進缺口。", "Drag the cut piece and see whether it exactly fills the gap."),
      t("拼合后变成标准长方形，面积读数实时显示。", "拼合後變成標準長方形，面積讀數即時顯示。", "Once joined it becomes a rectangle, with the area shown live."),
      t("边缘弯曲与否，并不影响它的真实面积。", "邊緣彎曲與否，並不影響它的真實面積。", "Whether the edge is curved does not change the real area."),
    ),
    quiz: [
      {
        stem: t("图形平移后，什么会改变？", "圖形平移後，什麼會改變？", "After a shape slides, what changes?"),
        options: l(["位置", "大小", "形状", "面积"], ["位置", "大小", "形狀", "面積"], ["Position", "Size", "Shape", "Area"]),
        answer: 0,
        explain: t("平移的铁律：只有位置变，大小形状面积都不变。", "平移的鐵律：只有位置變，大小形狀面積都不變。", "The rule of sliding: only position moves; size, shape and area stay."),
      },
      {
        stem: t("拼成的长方形长 6、宽 4，面积是？", "拼成的長方形長 6、寬 4，面積是？", "The rectangle is 6 by 4. Its area?"),
        options: l(["24", "10", "20", "12"], ["24", "10", "20", "12"], ["24", "10", "20", "12"]),
        answer: 0,
        explain: t("面积 = 长 × 宽 = 6 × 4 = 24。", "面積 = 長 × 寬 = 6 × 4 = 24。", "Area = 6 × 4 = 24."),
      },
      {
        stem: t("为什么割补后面积不变？", "為什麼割補後面積不變？", "Why is the area unchanged after cutting and filling?"),
        options: l(["切下的部分正好补进缺口，不增不减", "因为变成长方形了", "因为颜色没变", "因为数格子更快"], ["切下的部分正好補進缺口，不增不減", "因為變成長方形了", "因為顏色沒變", "因為數格子更快"], ["The piece exactly fills the gap, adding and removing nothing", "Because it is a rectangle now", "Because the colour did not change", "Because counting squares is faster"]),
        answer: 0,
        explain: t("图形只是搬家，占据的真实空间没有变。", "圖形只是搬家，佔據的真實空間沒有變。", "The shape only moved; the space it occupies is the same."),
      },
    ],
  },

  /* ══════════════ P014 · 小数点移动 ══════════════ */
  P014: {
    title: t("小数点：往右跳一位，放大十倍", "小數點：往右跳一位，放大十倍", "The Decimal Point: One Jump Right, Ten Times Bigger"),
    summary: t(
      "0.009 米细得像绣花针，小数点向右跳一位变 0.09 米，跳三位变 9 米，一口气放大一千倍，成了能搅动东海的神兵。",
      "0.009 米細得像繡花針，小數點向右跳一位變 0.09 米，跳三位變 9 米，一口氣放大一千倍，成了能攪動東海的神兵。",
      "0.009 m is needle-thin. Jump the point right once and it is 0.09 m; three jumps make 9 m, a thousand times bigger.",
    ),
    tags: [l("小数点", "小數點", "Decimal point"), l("十倍关系", "十倍關係", "Powers of ten"), l("单位换算", "單位換算", "Unit conversion")],
    concept: {
      topic: t(
        "小数点每向右移动一位，数值就放大 10 倍。",
        "小數點每向右移動一位，數值就放大 10 倍。",
        "Each move of the decimal point one place right multiplies the value by ten.",
      ),
      rule: t(
        "右移 n 位 = 乘以 10 的 n 次方；左移 n 位 = 除以 10 的 n 次方。0.009 → 0.09 → 0.9 → 9。",
        "右移 n 位 = 乘以 10 的 n 次方；左移 n 位 = 除以 10 的 n 次方。0.009 → 0.09 → 0.9 → 9。",
        "Right n places multiplies by 10ⁿ; left divides by 10ⁿ. 0.009 → 0.09 → 0.9 → 9.",
      ),
      insight: t(
        "表面上只是少了个 0，实际是整个数放大了一个数量级。",
        "表面上只是少了個 0，實際是整個數放大了一個數量級。",
        "It looks like dropping a zero, but the whole number grew by an order of magnitude.",
      ),
    },
    blueprint: blueprint(
      t("小数点所在的位置。", "小數點所在的位置。", "Where the decimal point sits."),
      t("拖动小数点向左或向右跳。", "拖動小數點向左或向右跳。", "Drag the decimal point left or right."),
      t("尺子刻度与数值同步，显示毫米和米。", "尺子刻度與數值同步，顯示毫米和米。", "A ruler shows millimetres and metres as the value changes."),
      t("跳一位就十倍，跳三位就一千倍。", "跳一位就十倍，跳三位就一千倍。", "One jump is tenfold; three jumps is a thousandfold."),
    ),
    quiz: [
      {
        stem: t("0.009 的小数点向右移一位是？", "0.009 的小數點向右移一位是？", "Move the point of 0.009 one place right:"),
        options: l(["0.09", "0.9", "9", "0.0009"], ["0.09", "0.9", "9", "0.0009"], ["0.09", "0.9", "9", "0.0009"]),
        answer: 0,
        explain: t("右移一位即放大 10 倍：0.09。", "右移一位即放大 10 倍：0.09。", "One place right is tenfold: 0.09."),
      },
      {
        stem: t("0.009 右移三位后变成？", "0.009 右移三位後變成？", "0.009 after three places right?"),
        options: l(["9", "0.9", "90", "0.09"], ["9", "0.9", "90", "0.09"], ["9", "0.9", "90", "0.09"]),
        answer: 0,
        explain: t("三位即 1000 倍：0.009 乘 1000 等于 9。", "三位即 1000 倍：0.009 乘 1000 等於 9。", "Three places is a thousandfold: 0.009 × 1000 = 9."),
      },
      {
        stem: t("小数点向左移两位，数值？", "小數點向左移兩位，數值？", "Two places left makes the value?"),
        options: l(["缩小到百分之一", "放大 100 倍", "不变", "缩小一半"], ["縮小到百分之一", "放大 100 倍", "不變", "縮小一半"], ["One hundredth as big", "One hundred times bigger", "Unchanged", "Halved"]),
        answer: 0,
        explain: t("左移是除以 10 的幂，两位即除以 100。", "左移是除以 10 的冪，兩位即除以 100。", "Left means dividing by powers of ten; two places divides by 100."),
      },
    ],
  },

  /* ══════════════ P015 · 分数的单位一 ══════════════ */
  P015: {
    title: t("分数：先看清楚「一」是谁", "分數：先看清楚「一」是誰", "Fractions: First See What “One” Is"),
    summary: t(
      "大象切走了整个大蛋糕的一半，河马切走剩下的一半，两人都拿一半，可大象的那块大得多。分数只讲局部与整体的比例，整体是谁最关键。",
      "大象切走了整個大蛋糕的一半，河馬切走剩下的一半，兩人都拿一半，可大象的那塊大得多。分數只講局部與整體的比例，整體是誰最關鍵。",
      "The elephant takes half the cake; the hippo takes half of what is left. Both take half, yet the elephant's piece is far bigger. A fraction is a ratio to a whole, so the whole matters.",
    ),
    tags: [l("分数", "分數", "Fractions"), l("单位一", "單位一", "The whole"), l("整体与部分", "整體與部分", "Part and whole")],
    concept: {
      topic: t(
        "分数表示局部与整体的比例，整体变了，同一个分数代表的大小也变。",
        "分數表示局部與整體的比例，整體變了，同一個分數代表的大小也變。",
        "A fraction is a part-to-whole ratio; when the whole changes, the same fraction means a different size.",
      ),
      rule: t(
        "分母是把整体分成几份，分子是取了几份；先找对整体，再算分数。",
        "分母是把整體分成幾份，分子是取了幾份；先找對整體，再算分數。",
        "The denominator splits the whole; the numerator counts the parts. Find the whole first.",
      ),
      insight: t(
        "1/2 不等于固定的重量，它永远取决于「一」有多大。",
        "1/2 不等於固定的重量，它永遠取決於「一」有多大。",
        "1/2 is no fixed weight; it always depends on how big “one” is.",
      ),
    },
    blueprint: blueprint(
      t("整体的大小与分成几份。", "整體的大小與分成幾份。", "The whole and how many parts."),
      t("拖动整体的大小，观察同一个 1/2 如何变化。", "拖動整體的大小，觀察同一個 1/2 如何變化。", "Drag the whole and watch the same 1/2 change."),
      t("披萨、蛋糕被切分，阴影部分实时显示。", "披薩、蛋糕被切分，陰影部分即時顯示。", "Pizza and cake split, with the shaded part shown live."),
      t("先问「一是谁」，再谈几分之几。", "先問「一是誰」，再談幾分之幾。", "Ask “what is one” before “how many parts”."),
    ),
    quiz: [
      {
        stem: t("1/2 的蛋糕和 1/2 的饼，哪个更大？", "1/2 的蛋糕和 1/2 的餅，哪個更大？", "Half a cake or half a pancake: which is bigger?"),
        options: l(["要看整体谁更大", "一样大", "饼更大", "蛋糕一定小"], ["要看整體誰更大", "一樣大", "餅更大", "蛋糕一定小"], ["Depends on which whole is bigger", "They are equal", "The pancake", "The cake is smaller"]),
        answer: 0,
        explain: t("分数只讲比例，大小看整体。", "分數只講比例，大小看整體。", "A fraction is a ratio; the size comes from the whole."),
      },
      {
        stem: t("披萨分给 4 个人，每人几分之几？", "披薩分給 4 個人，每人幾分之幾？", "A pizza split among four: each gets?"),
        options: l(["1/4", "1/2", "4", "1/8"], ["1/4", "1/2", "4", "1/8"], ["1/4", "1/2", "4", "1/8"]),
        answer: 0,
        explain: t("整体分成 4 份，每份是 1/4。", "整體分成 4 份，每份是 1/4。", "The whole into four parts gives 1/4 each."),
      },
      {
        stem: t("分母表示什么？", "分母表示什麼？", "What does the denominator show?"),
        options: l(["整体被分成几份", "取了几份", "整体有多大", "分子的大小"], ["整體被分成幾份", "取了幾份", "整體有多大", "分子的大小"], ["How many parts the whole splits into", "How many parts taken", "How big the whole is", "The size of the numerator"]),
        answer: 0,
        explain: t("分母是分成的份数，分子是取了几份。", "分母是分成的份數，分子是取了幾份。", "The denominator splits; the numerator counts."),
      },
    ],
  },

  /* ══════════════ P016 · 面积守恒 ══════════════ */
  P016: {
    title: t("面积守恒：形状怎么变，大小都不变", "面積守恆：形狀怎麼變，大小都不變", "Area Is Conserved: Reshape Without Changing Size"),
    summary: t(
      "外圈椅子来回变、周长一直在变，可八张桌子的桌面始终不变。把左侧突出的弯曲部分割下来平移补进缺口，怪图形就变成长方形，面积永远守恒。",
      "外圈椅子來回變、周長一直在變，可八張桌子的桌面始終不變。把左側突出的彎曲部分割下來平移補進缺口，怪圖形就變成長方形，面積永遠守恆。",
      "Chairs around the edge change and the perimeter shifts, yet the eight tables' surface stays the same. Cut the left bulge, slide it into the gap, and the odd shape becomes a rectangle: area is conserved.",
    ),
    tags: [l("面积守恒", "面積守恆", "Area conserved"), l("周长与面积", "周長與面積", "Perimeter and area"), l("等级变形", "等級變形", "Equal-area reshape")],
    concept: {
      topic: t(
        "周长和面积是两回事：轮廓可以变，占据的真实空间可以不变。",
        "周長和面積是兩回事：輪廓可以變，佔據的真實空間可以不變。",
        "Perimeter and area differ: the outline can change while the space inside stays the same.",
      ),
      rule: t(
        "只要不增不减地重排图形，面积守恒；割补平移后按长方形算。",
        "只要不增不減地重排圖形，面積守恆；割補平移後按長方形算。",
        "Rearrange without adding or removing, and area is conserved; after cut-and-slide, use the rectangle.",
      ),
      insight: t(
        "外圈椅子（周长）骗人，里面能用的桌面（面积）才是真的。",
        "外圈椅子（周長）騙人，裡面能用的桌面（面積）才是真的。",
        "The chairs (perimeter) mislead; the usable surface (area) is the truth.",
      ),
    },
    blueprint: blueprint(
      t("外圈轮廓与内部面积。", "外圈輪廓與內部面積。", "The outline and the inside area."),
      t("拖动椅子改变轮廓，观察内部桌面是否变化。", "拖動椅子改變輪廓，觀察內部桌面是否變化。", "Drag the chairs to change the outline and watch the surface inside."),
      t("周长读数上下跳动，面积读数保持不动。", "周長讀數上下跳動，面積讀數保持不動。", "The perimeter jumps while the area holds."),
      t("轮廓只是伪装，面积才守恒。", "輪廓只是偽裝，面積才守恆。", "The outline is a costume; the area is conserved."),
    ),
    quiz: [
      {
        stem: t("椅子数量变化时，什么不变？", "椅子數量變化時，什麼不變？", "As chairs change, what stays the same?"),
        options: l(["桌子的总面积", "周长", "轮廓形状", "椅子个数"], ["桌子的總面積", "周長", "輪廓形狀", "椅子個數"], ["The total table area", "The perimeter", "The outline", "The number of chairs"]),
        answer: 0,
        explain: t("桌子还是那八张，总面积不变。", "桌子還是那八張，總面積不變。", "Still the same eight tables, so the area is unchanged."),
      },
      {
        stem: t("割补平移后，为什么可以直接按长方形算面积？", "割補平移後，為什麼可以直接按長方形算面積？", "Why can you use the rectangle's area after cut-and-slide?"),
        options: l(["因为面积守恒，形状变了但大小没变", "因为长方形好数", "因为弯曲消失了", "因为周长变了"], ["因為面積守恆，形狀變了但大小沒變", "因為長方形好數", "因為彎曲消失了", "因為周長變了"], ["Because area is conserved: shape changed, size did not", "Because rectangles are easy to count", "Because the curve vanished", "Because the perimeter changed"]),
        answer: 0,
        explain: t("重排不增不减，面积自然相同。", "重排不增不減，面積自然相同。", "Rearranging adds and removes nothing, so the area is the same."),
      },
      {
        stem: t("周长和面积的关系是？", "周長和面積的關係是？", "How do perimeter and area relate?"),
        options: l(["是两回事，可以一个变另一个不变", "一定同时变大", "总是相等", "没有任何关系"], ["是兩回事，可以一個變另一個不變", "一定同時變大", "總是相等", "沒有任何關係"], ["They differ: one can change while the other holds", "They always grow together", "They are always equal", "No relation at all"]),
        answer: 0,
        explain: t("轮廓变了面积可以不变，两者不是一回事。", "輪廓變了面積可以不變，兩者不是一回事。", "The outline can change without the area changing."),
      },
    ],
  },

  /* ══════════════ P017 · 角的度量与分类 ══════════════ */
  P017: {
    title: t("角的大小：只看张开，与边长无关", "角的大小：只看張開，與邊長無關", "Angles: Only the Opening Counts, Not the Sides"),
    summary: t(
      "纸扇的扇骨锯掉一半，张开的幅度一点没变。角只看两条边旋转张开的程度：窄是锐角、方正是直角、平展是 180°、绕一圈回到 360°。",
      "紙扇的扇骨鋸掉一半，張開的幅度一點沒變。角只看兩條邊旋轉張開的程度：窄是銳角、方正是直角、平展是 180°、繞一圈回到 360°。",
      "Saw half the fan's ribs away and the opening is unchanged. An angle measures only how far two sides turn apart: narrow acute, square right, flat 180°, full turn 360°.",
    ),
    tags: [l("角", "角", "Angle"), l("锐角直角钝角", "銳角直角鈍角", "Acute, right, obtuse"), l("360°", "360°", "360°")],
    concept: {
      topic: t(
        "角是两条边从同一点旋转张开的程度，和边画得多长无关。",
        "角是兩條邊從同一點旋轉張開的程度，和邊畫得多長無關。",
        "An angle is how far two sides turn apart from a shared point, independent of side length.",
      ),
      rule: t(
        "小于 90° 为锐角、等于 90° 为直角、90° 到 180° 为钝角、一圈为 360°。",
        "小於 90° 為銳角、等於 90° 為直角、90° 到 180° 為鈍角、一圈為 360°。",
        "Under 90° is acute, 90° is right, 90°–180° is obtuse, and a full turn is 360°.",
      ),
      insight: t(
        "眼睛会被长边骗，真正决定角大小的是张开的幅度。",
        "眼睛會被長邊騙，真正決定角大小的是張開的幅度。",
        "Long sides fool the eye; the opening decides the angle.",
      ),
    },
    blueprint: blueprint(
      t("两条边张开的幅度。", "兩條邊張開的幅度。", "How far the two sides open."),
      t("拖动扇子张开，观察角度读数。", "拖動扇子張開，觀察角度讀數。", "Drag the fan open and watch the degree reading."),
      t("同时拉长边，角度读数保持不变。", "同時拉長邊，角度讀數保持不變。", "Lengthen the sides at once: the angle reading stays put."),
      t("边再长，角也不变；只看张开的幅度。", "邊再長，角也不變；只看張開的幅度。", "However long the sides, the angle depends only on the opening."),
    ),
    quiz: [
      {
        stem: t("把角的两条边画得更长，角会？", "把角的兩條邊畫得更長，角會？", "Draw an angle's sides longer: the angle?"),
        options: l(["不变", "变大", "变小", "变成 90°"], ["不變", "變大", "變小", "變成 90°"], ["Unchanged", "Bigger", "Smaller", "Becomes 90°"]),
        answer: 0,
        explain: t("角只看张开的幅度，与边长无关。", "角只看張開的幅度，與邊長無關。", "The angle depends on the opening, not the side length."),
      },
      {
        stem: t("刚好形成方正的十字拐角，是多少度？", "剛好形成方正的十字拐角，是多少度？", "A perfectly square corner is?"),
        options: l(["90°", "45°", "180°", "360°"], ["90°", "45°", "180°", "360°"], ["90°", "45°", "180°", "360°"]),
        answer: 0,
        explain: t("方正的拐角就是 90° 直角。", "方正的拐角就是 90° 直角。", "A square corner is the 90° right angle."),
      },
      {
        stem: t("两条边完全重合、绕了一整圈，是多少度？", "兩條邊完全重合、繞了一整圈，是多少度？", "Two sides overlap after a full turn: how many degrees?"),
        options: l(["360°", "180°", "90°", "0°"], ["360°", "180°", "90°", "0°"], ["360°", "180°", "90°", "0°"]),
        answer: 0,
        explain: t("扫过一整个圆就是 360°。", "掃過一整個圓就是 360°。", "Sweeping a whole circle is 360°."),
      },
    ],
  },

  /* ══════════════ P018 · 三角形的稳定性 ══════════════ */
  P018: {
    title: t("三角形：为什么怎么拉都不变形", "三角形：為什麼怎麼拉都不變形", "Triangles: Why They Never Bend"),
    summary: t(
      "四根木棒拼成四边形，轻轻一拉就塌成斜的平行四边形；中间加第五根、劈成两个三角形，整个结构瞬间定型。三条边一定，三个角就锁死了。",
      "四根木棒拼成四邊形，輕輕一拉就塌成斜的平行四邊形；中間加第五根、劈成兩個三角形，整個結構瞬間定型。三條邊一定，三個角就鎖死了。",
      "Four sticks make a quadrilateral that collapses at a tug; add a fifth and split it into two triangles and the structure locks. Fix three sides and the three angles are fixed.",
    ),
    tags: [l("三角形", "三角形", "Triangle"), l("稳定性", "穩定性", "Stability"), l("边长决定形状", "邊長決定形狀", "Sides determine shape")],
    concept: {
      topic: t(
        "三角形是唯一由三条边长就完全确定形状的多边形。",
        "三角形是唯一由三條邊長就完全確定形狀的多邊形。",
        "A triangle is the only polygon fully determined by its three side lengths.",
      ),
      rule: t(
        "三条边固定，三个夹角就锁死；四边形边长固定仍能变形。",
        "三條邊固定，三個夾角就鎖死；四邊形邊長固定仍能變形。",
        "Three fixed sides lock the three angles; a quadrilateral can still bend with fixed sides.",
      ),
      insight: t(
        "大桥钢架密密麻麻的三角，就是用边长锁住角度。",
        "大橋鋼架密密麻麻的三角，就是用邊長鎖住角度。",
        "The dense triangles in bridge girders lock angles with side lengths.",
      ),
    },
    blueprint: blueprint(
      t("多边形的边数与各边长。", "多邊形的邊數與各邊長。", "The number of sides and their lengths."),
      t("拖动顶点拉扯图形，比较四边形与三角形。", "拖動頂點拉扯圖形，比較四邊形與三角形。", "Drag a vertex and compare a quadrilateral with a triangle."),
      t("四边形塌陷，三角形纹丝不动。", "四邊形塌陷，三角形紋絲不動。", "The quadrilateral collapses; the triangle holds."),
      t("边数越多越灵活，三角形最稳固。", "邊數越多越靈活，三角形最穩固。", "More sides means more flex; the triangle is the sturdiest."),
    ),
    quiz: [
      {
        stem: t("四边形为什么一拉就变形？", "四邊形為什麼一拉就變形？", "Why does a quadrilateral bend when pulled?"),
        options: l(["四条边固定，角仍可以变", "边太长", "颜色不对", "没有顶点"], ["四條邊固定，角仍可以變", "邊太長", "顏色不對", "沒有頂點"], ["Four fixed sides still allow the angles to change", "The sides are too long", "Wrong colour", "No vertices"]),
        answer: 0,
        explain: t("四边形边长一定，形状仍不唯一。", "四邊形邊長一定，形狀仍不唯一。", "Fixed sides of a quadrilateral do not fix its shape."),
      },
      {
        stem: t("三角形三条边固定后，三个角？", "三角形三條邊固定後，三個角？", "With a triangle's three sides fixed, its angles?"),
        options: l(["也被彻底锁死", "仍可自由变化", "变成直角", "消失"], ["也被徹底鎖死", "仍可自由變化", "變成直角", "消失"], ["Are locked too", "Still vary freely", "Become right angles", "Vanish"]),
        answer: 0,
        explain: t("三角形是唯一边长决定形状的多边形。", "三角形是唯一邊長決定形狀的多邊形。", "A triangle is the only polygon whose sides fix its shape."),
      },
      {
        stem: t("大桥钢架为什么爱用三角形？", "大橋鋼架為什麼愛用三角形？", "Why do bridge girders use triangles?"),
        options: l(["稳定，不会因受力变形", "好看", "省颜色", "容易画"], ["穩定，不會因受力變形", "好看", "省顏色", "容易畫"], ["Stable: they do not bend under load", "They look nice", "They save colour", "They are easy to draw"]),
        answer: 0,
        explain: t("三角形结构稳固，受力不变形。", "三角形結構穩固，受力不變形。", "Triangles are rigid and keep shape under load."),
      },
    ],
  },

  /* ══════════════ P019 · 乘法分配律 ══════════════ */
  P019: {
    title: t("乘法分配律：先算总长还是分开算", "乘法分配律：先算總長還是分開算", "Distributive Law: Together or Apart, Same Result"),
    summary: t(
      "两块紧挨着的菜地，分开算面积再相加，和先算总长再乘宽，在几何上是同一个长方形。算 12×12 时，竖式底下也正把大方阵切成 10×12 和 2×12。",
      "兩塊緊挨著的菜地，分開算面積再相加，和先算總長再乘寬，在幾何上是同一個長方形。算 12×12 時，豎式底下也正把大方陣切成 10×12 和 2×12。",
      "Two adjoining plots: area each then add, or total length times width, is the same rectangle. Under 12×12 the column method slices the grid into 10×12 and 2×12.",
    ),
    tags: [l("乘法分配律", "乘法分配律", "Distributive law"), l("数形结合", "數形結合", "Numbers and shapes"), l("面积模型", "面積模型", "Area model")],
    concept: {
      topic: t(
        "一个数乘以两数之和，等于分别相乘再相加。",
        "一個數乘以兩數之和，等於分別相乘再相加。",
        "A number times a sum equals the separate products added.",
      ),
      rule: t(
        "a×(b+c) = a×b + a×c，几何上就是同一个长方形的两种算法。",
        "a×(b+c) = a×b + a×c，幾何上就是同一個長方形的兩種算法。",
        "a×(b+c) = a×b + a×c, which is one rectangle counted two ways.",
      ),
      insight: t(
        "公式不只是口诀，它是你能随手把玩的几何拼图。",
        "公式不只是口訣，它是你能隨手把玩的幾何拼圖。",
        "The formula is no mere chant; it is a geometric puzzle you can play with.",
      ),
    },
    blueprint: blueprint(
      t("长方形的长与宽如何被拆分。", "長方形的長與寬如何被拆分。", "How the rectangle's sides are split."),
      t("拖动拆分点，把大长方形切成两块。", "拖動拆分點，把大長方形切成兩塊。", "Drag the split point to cut the rectangle in two."),
      t("两块面积之和与整体面积实时对照。", "兩塊面積之和與整體面積實時對照。", "The two areas are compared live with the whole."),
      t("先合后分，结果永远一样。", "先合後分，結果永遠一樣。", "Together or apart, the result never changes."),
    ),
    quiz: [
      {
        stem: t("4×(3+5) 等于？", "4×(3+5) 等於？", "4×(3+5) equals?"),
        options: l(["32", "23", "12", "20"], ["32", "23", "12", "20"], ["32", "23", "12", "20"]),
        answer: 0,
        explain: t("4×3 + 4×5 = 12 + 20 = 32。", "4×3 + 4×5 = 12 + 20 = 32。", "4×3 + 4×5 = 12 + 20 = 32."),
      },
      {
        stem: t("12×12 的竖式，底层把方阵切成了？", "12×12 的豎式，底層把方陣切成了？", "Under 12×12, the grid is sliced into?"),
        options: l(["10×12 和 2×12", "12×2 和 12×10", "6×12 和 6×12", "11×12 和 1×12"], ["10×12 和 2×12", "12×2 和 12×10", "6×12 和 6×12", "11×12 和 1×12"], ["10×12 and 2×12", "12×2 and 12×10", "6×12 and 6×12", "11×12 and 1×12"]),
        answer: 0,
        explain: t("12 拆成 10 和 2，两块分别是 10×12、2×12。", "12 拆成 10 和 2，兩塊分別是 10×12、2×12。", "12 splits into 10 and 2, giving 10×12 and 2×12."),
      },
      {
        stem: t("乘法分配律的几何意义是？", "乘法分配律的幾何意義是？", "The geometric meaning of the distributive law?"),
        options: l(["同一个长方形的两种算法", "两个不同的图形", "一条直线", "一个圆"], ["同一個長方形的兩種算法", "兩個不同的圖形", "一條直線", "一個圓"], ["One rectangle counted two ways", "Two different shapes", "A line", "A circle"]),
        answer: 0,
        explain: t("分开算与合起来算，是同一块面积的两种数法。", "分開算與合起來算，是同一塊面積的兩種數法。", "Apart or together, it is the same area counted twice."),
      },
    ],
  },

  /* ══════════════ P020 · 小数加减对齐 ══════════════ */
  P020: {
    title: t("小数加减：为什么必须对齐小数点", "小數加減：為什麼必須對齊小數點", "Adding Decimals: Why the Point Must Line Up"),
    summary: t(
      "6.4 元的漫画加 4.29 元的贴纸，若按整数把末尾对齐，4 角钱就跟 9 分钱混在一起。只有相同单位的数才能相加，小数点像磁铁一样上下对齐。",
      "6.4 元的漫畫加 4.29 元的貼紙，若按整數把末尾對齊，4 角錢就跟 9 分錢混在一起。只有相同單位的數才能相加，小數點像磁鐵一樣上下對齊。",
      "A 6.4 yuan comic plus 4.29 yuan stickers: aligning by the last digit mixes 4 jiao with 9 fen. Only like units add, so the decimal points snap together like magnets.",
    ),
    tags: [l("小数加减", "小數加減", "Adding decimals"), l("小数点对齐", "小數點對齊", "Align the point"), l("相同单位", "相同單位", "Like units")],
    concept: {
      topic: t(
        "加法只发生在相同单位之间：元加元、角加角、分加分。",
        "加法只發生在相同單位之間：元加元、角加角、分加分。",
        "Addition only combines like units: yuan with yuan, jiao with jiao, fen with fen.",
      ),
      rule: t(
        "小数加减先对齐小数点，位数不够就在末尾补 0：6.40 + 4.29 = 10.69。",
        "小數加減先對齊小數點，位數不夠就在末尾補 0：6.40 + 4.29 = 10.69。",
        "Align the points first, pad with zeros if needed: 6.40 + 4.29 = 10.69.",
      ),
      insight: t(
        "对齐了小数点，整数的交换律、结合律也能无缝搬过来。",
        "對齊了小數點，整數的交換律、結合律也能無縫搬過來。",
        "Once the points align, the integer rules carry over without a seam.",
      ),
    },
    blueprint: blueprint(
      t("两个小数的位数与小数点。", "兩個小數的位數與小數點。", "The decimals and their points."),
      t("拖动小数点上下对齐，观察末尾补 0。", "拖動小數點上下對齊，觀察末尾補 0。", "Drag the points to align and watch zeros pad the end."),
      t("元、角、分分栏显示，逐位相加。", "元、角、分分欄顯示，逐位相加。", "Yuan, jiao and fen columns add digit by digit."),
      t("单位对齐，账才算得清。", "單位對齊，賬才算得清。", "Align the units and the sum is clear."),
    ),
    quiz: [
      {
        stem: t("6.4 + 4.29 应先把 6.4 写成？", "6.4 + 4.29 應先把 6.4 寫成？", "Before 6.4 + 4.29, write 6.4 as?"),
        options: l(["6.40", "6.04", "64", "6.4"], ["6.40", "6.04", "64", "6.4"], ["6.40", "6.04", "64", "6.4"]),
        answer: 0,
        explain: t("末尾补 0 不改变大小，还能对齐位数。", "末尾補 0 不改變大小，還能對齊位數。", "A trailing zero keeps the value and lines up the places."),
      },
      {
        stem: t("6.40 + 4.29 =？", "6.40 + 4.29 =？", "6.40 + 4.29 = ?"),
        options: l(["10.69", "10.33", "46.9", "10.9"], ["10.69", "10.33", "46.9", "10.9"], ["10.69", "10.33", "46.9", "10.9"]),
        answer: 0,
        explain: t("分位 0+9=9、角位 4+2=6、个位 6+4=10，得 10.69。", "分位 0+9=9、角位 4+2=6、個位 6+4=10，得 10.69。", "Fen 0+9=9, jiao 4+2=6, ones 6+4=10, giving 10.69."),
      },
      {
        stem: t("为什么不能像整数那样把末尾对齐？", "為什麼不能像整數那樣把末尾對齊？", "Why not align by the last digit as with integers?"),
        options: l(["会把不同单位混在一起", "数字会变长", "计算会更慢", "小数点会消失"], ["會把不同單位混在一起", "數字會變長", "計算會更慢", "小數點會消失"], ["It mixes different units", "Numbers get longer", "It is slower", "The point disappears"]),
        answer: 0,
        explain: t("末尾对齐会让角与分错位，只有相同单位能相加。", "末尾對齊會讓角與分錯位，只有相同單位能相加。", "Last-digit alignment misplaces jiao and fen; only like units add."),
      },
    ],
  },
};
