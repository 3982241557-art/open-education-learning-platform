/**
 * 课程编辑文案 · 小学卷（P001…P005 · 6–10岁）
 * ============================================
 *
 * 收录《万物皆数学》小学学段的 5 课，三语文案完整。
 *
 * 内容依据
 * --------
 *
 * 每一份文案都紧扣该视频的真实讲解内容——由 Whisper 对桌面
 * 原始视频逐句听写得到（缓存见 ``scripts/.cache/transcripts/``）。
 *
 * 语言风格
 * --------
 *
 * 6–10 岁的孩子：短句、生活画面、少术语。English 同样是给孩子读的
 * 简单句子，不是成人学术腔。
 */

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 小学卷文案（按站内编号索引）。 */
export const EDITORIAL_PRIMARY = {
  /* ══════════════ P001 · 正负数 ══════════════ */
  P001: {
    title: t("正负数：努力常常像在退步", "正負數：努力常常像在退步", "Positive and Negative: Why Effort Feels Like Falling Behind"),
    summary: t(
      "总分变高了，排名却掉了，你觉得自己白努力了。用正负数，把「涨了」和「掉了」放在同一把尺子上看清楚。",
      "總分變高了，排名卻掉了，你覺得自己白努力了。用正負數，把「漲了」和「掉了」放在同一把尺子上看清楚。",
      "Your score went up but your rank went down, and it feels like wasted effort. Positive and negative numbers put \"gained\" and \"lost\" on the same ruler so you can see clearly.",
    ),
    tags: [
      t("正负数", "正負數", "Positive & negative"),
      t("数轴", "數軸", "Number line"),
      t("方向与大小", "方向與大小", "Direction & size"),
    ],
    concept: {
      topic: t("正数是往一个方向走，负数是往反方向走；数字的大小表示走了多远。", "正數是往一個方向走，負數是往反方向走；數字的大小表示走了多遠。", "A positive number goes one way, a negative number goes the other way, and the size says how far."),
      rule: t("同号相加、异号相减：先看方向，再看距离。", "同號相加、異號相減：先看方向，再看距離。", "Same signs add, different signs subtract: first look at the direction, then the distance."),
      insight: t("排名是「你相对别人」，总分是「你自己」。两种数，两种感受。", "排名是「你相對別人」，總分是「你自己」。兩種數，兩種感受。", "Rank compares you with others; total score describes you alone. Two numbers, two feelings."),
    },
    blueprint: {
      variable: t("每项得失的分数与方向。", "每項得失的分數與方向。", "Each gain or loss, with its size and direction."),
      action: t("把「加分」「扣分」拖到数轴的不同方向。", "把「加分」「扣分」拖到數軸的不同方向。", "Drag gains and losses to opposite sides of the number line."),
      feedback: t("数轴上的小球随每一步移动，并显示最终位置。", "數軸上的小球隨每一步移動，並顯示最終位置。", "A ball moves along the number line with each step and shows the final position."),
      epiphany: t("方向相反的数相加，会互相抵消一部分。", "方向相反的數相加，會互相抵消一部分。", "Numbers pointing opposite ways partly cancel each other."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("向东走 3 米记作 +3，那么向西走 5 米应该记作什么？", "向東走 3 米記作 +3，那麼向西走 5 米應該記作什麼？", "Walking 3 m east is +3. What is walking 5 m west?"),
        options: l(["+5", "−5", "+3", "−3"], ["+5", "−5", "+3", "−3"], ["+5", "−5", "+3", "−3"]),
        answer: 1,
        explain: t("相反的方向用相反的符号，向西就是负，走 5 米就是 −5。", "相反的方向用相反的符號，向西就是負，走 5 米就是 −5。", "The opposite direction takes the opposite sign, so 5 m west is −5."),
      },
      {
        stem: t("(−2) + (+5) 等于多少？", "(−2) + (+5) 等於多少？", "What is (−2) + (+5)?"),
        options: l(["−7", "+7", "+3", "−3"], ["−7", "+7", "+3", "−3"], ["−7", "+7", "+3", "−3"]),
        answer: 2,
        explain: t("一正一负先抵消：5 − 2 = 3，剩下的方向是正的，所以是 +3。", "一正一負先抵消：5 − 2 = 3，剩下的方向是正的，所以是 +3。", "Opposite signs partly cancel: 5 − 2 = 3, and the leftover points positive, so +3."),
      },
      {
        stem: t("在数轴上，−4 和 +4 哪个离 0 更近？", "在數軸上，−4 和 +4 哪個離 0 更近？", "On the number line, which is closer to 0: −4 or +4?"),
        options: l(["−4", "+4", "一样近", "无法比较"], ["−4", "+4", "一樣近", "無法比較"], ["−4", "+4", "They are equally close", "Cannot tell"]),
        answer: 2,
        explain: t("距离只看大小不看方向，两个数都离 0 有 4 格，所以一样近。", "距離只看大小不看方向，兩個數都離 0 有 4 格，所以一樣近。", "Distance ignores direction: both are 4 steps from 0, so equally close."),
      },
      {
        stem: t("温度从 −3°C 升到 +2°C，一共升高了多少度？", "溫度從 −3°C 升到 +2°C，一共升高了多少度？", "The temperature rises from −3°C to +2°C. How many degrees did it rise?"),
        options: l(["1 度", "3 度", "5 度", "2 度"], ["1 度", "3 度", "5 度", "2 度"], ["1 degree", "3 degrees", "5 degrees", "2 degrees"]),
        answer: 2,
        explain: t("从 −3 到 0 是 3 度，再从 0 到 2 是 2 度，一共 5 度。", "從 −3 到 0 是 3 度，再從 0 到 2 是 2 度，一共 5 度。", "From −3 to 0 is 3, then 0 to 2 is 2, for 5 degrees total."),
      },
      {
        stem: t("如果两项成绩一项 −7、一项 +7，合起来是多少？", "如果兩項成績一項 −7、一項 +7，合起來是多少？", "If one result is −7 and another +7, what do they combine to?"),
        options: l(["−14", "14", "0", "7"], ["−14", "14", "0", "7"], ["−14", "14", "0", "7"]),
        answer: 2,
        explain: t("方向相反、大小相同，正好全部抵消，等于 0。", "方向相反、大小相同，正好全部抵消，等於 0。", "Opposite directions of equal size cancel completely, giving 0."),
      },
      {
        stem: t("「排名下降 2 名」用哪个数表示最合适？", "「排名下降 2 名」用哪個數表示最合適？", "Which number best represents \"rank dropped by 2\"?"),
        options: l(["+2", "−2", "2 名", "0"], ["+2", "−2", "2 名", "0"], ["+2", "−2", "2 places", "0"]),
        answer: 1,
        explain: t("下降是反方向，用负数表示：−2。", "下降是反方向，用負數表示：−2。", "Dropping is the opposite direction, so use −2."),
      },
      {
        stem: t("(−1) + (−1) + (−1) 等于多少？", "(−1) + (−1) + (−1) 等於多少？", "What is (−1) + (−1) + (−1)?"),
        options: l(["−3", "+3", "−1", "0"], ["−3", "+3", "−1", "0"], ["−3", "+3", "−1", "0"]),
        answer: 0,
        explain: t("三个都朝同一方向，大小相加：1 + 1 + 1 = 3，方向是负的，所以 −3。", "三個都朝同一方向，大小相加：1 + 1 + 1 = 3，方向是負的，所以 −3。", "All three point the same way: 1 + 1 + 1 = 3, negative direction, so −3."),
      },
      {
        stem: t("哪一对数是「相反数」？", "哪一對數是「相反數」？", "Which pair are opposites?"),
        options: l(["2 和 4", "−2 和 +2", "−2 和 −2", "0 和 2"], ["2 和 4", "−2 和 +2", "−2 和 −2", "0 和 2"], ["2 and 4", "−2 and +2", "−2 and −2", "0 and 2"]),
        answer: 1,
        explain: t("相反数大小相同、方向相反，相加等于 0：−2 + 2 = 0。", "相反數大小相同、方向相反，相加等於 0：−2 + 2 = 0。", "Opposites have the same size but opposite direction and add to 0: −2 + 2 = 0."),
      },
      {
        stem: t("数轴上越往左的数，有什么特点？", "數軸上越往左的數，有什麼特點？", "What is true of numbers further left on the number line?"),
        options: l(["越大", "越小", "都是正数", "离 0 越远"], ["越大", "越小", "都是正數", "離 0 越遠"], ["They are larger", "They are smaller", "They are all positive", "They are farther from 0"]),
        answer: 1,
        explain: t("数轴从左到右由小变大，所以越往左越小。", "數軸從左到右由小變大，所以越往左越小。", "The number line grows left to right, so further left is smaller."),
      },
      {
        stem: t("为什么「总分更高、排名更低」不矛盾？", "為什麼「總分更高、排名更低」不矛盾？", "Why is \"higher score, lower rank\" not a contradiction?"),
        options: l(
          ["因为分数算错了", "因为排名看的是相对别人，总分看的是自己", "因为负数不存在", "因为排名总是错的"],
          ["因為分數算錯了", "因為排名看的是相對別人，總分看的是自己", "因為負數不存在", "因為排名總是錯的"],
          ["Because the score is wrong", "Because rank compares you with others while the total describes you", "Because negatives do not exist", "Because rank is always wrong"],
        ),
        answer: 1,
        explain: t("别人也在进步。总分是你的绝对值，排名是你的相对位置，两者可以一个升一个降。", "別人也在進步。總分是你的絕對值，排名是你的相對位置，兩者可以一個升一個降。", "Others improve too. The total is your absolute value, the rank your relative position, so one can rise while the other falls."),
      },
    ],
  },

  /* ══════════════ P002 · 绝对值 ══════════════ */
  P002: {
    title: t("绝对值：真实世界从不看方向", "絕對值：真實世界從不看方向", "Absolute Value: The Real World Ignores Direction"),
    summary: t(
      "往东跑 50 米、往西跑 50 米，累不累是一样的。绝对值只问「花了多少力气」，不问往哪走。",
      "往東跑 50 米、往西跑 50 米，累不累是一樣的。絕對值只問「花了多少力氣」，不問往哪走。",
      "Running 50 m east or 50 m west tires you the same. Absolute value asks only how much effort, not which way.",
    ),
    tags: [
      t("绝对值", "絕對值", "Absolute value"),
      t("距离", "距離", "Distance"),
      t("正负号", "正負號", "Sign"),
    ],
    concept: {
      topic: t("绝对值是一个数离 0 有多远，永远不是负数。", "絕對值是一個數離 0 有多遠，永遠不是負數。", "Absolute value is how far a number is from 0, and it is never negative."),
      rule: t("|a| 表示 a 到 0 的距离：|−5| = |+5| = 5。", "|a| 表示 a 到 0 的距離：|−5| = |+5| = 5。", "|a| is the distance from a to 0: |−5| = |+5| = 5."),
      insight: t("力气有大小，方向各不相同。先分离这两件事，问题就简单了。", "力氣有大小，方向各不相同。先分離這兩件事，問題就簡單了。", "Effort has a size and a direction. Separate them and the problem gets simpler."),
    },
    blueprint: {
      variable: t("每一步的方向与长度。", "每一步的方向與長度。", "Direction and length of each step."),
      action: t("给几条腿设置不同的方向和长度。", "給幾條腿設置不同的方向和長度。", "Give several legs different directions and lengths."),
      feedback: t("画面显示净位置，同时显示走过的总路程。", "畫面顯示淨位置，同時顯示走過的總路程。", "The canvas shows net position alongside total distance walked."),
      epiphany: t("净位置可以抵消，路程（绝对值之积）却一直累加。", "淨位置可以抵消，路程（絕對值之積）卻一直累加。", "Net position can cancel, but distance travelled keeps adding up."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("|−7| 等于多少？", "|−7| 等於多少？", "What is |−7|?"),
        options: l(["−7", "0", "7", "±7"], ["−7", "0", "7", "±7"], ["−7", "0", "7", "±7"]),
        answer: 2,
        explain: t("−7 离 0 有 7 格，距离不带符号，所以是 7。", "−7 離 0 有 7 格，距離不帶符號，所以是 7。", "−7 is 7 steps from 0, and distance has no sign, so 7."),
      },
      {
        stem: t("|3 − 8| 等于多少？", "|3 − 8| 等於多少？", "What is |3 − 8|?"),
        options: l(["11", "−5", "5", "3"], ["11", "−5", "5", "3"], ["11", "−5", "5", "3"]),
        answer: 2,
        explain: t("先算括号里：3 − 8 = −5，再取绝对值 |−5| = 5。", "先算括號裡：3 − 8 = −5，再取絕對值 |−5| = 5。", "First 3 − 8 = −5, then |−5| = 5."),
      },
      {
        stem: t("下面哪个说法正确？", "下面哪個說法正確？", "Which statement is correct?"),
        options: l(
          ["绝对值可以是负数", "绝对值一定不是负数", "只有正数有绝对值", "绝对值等于原数"],
          ["絕對值可以是負數", "絕對值一定不是負數", "只有正數有絕對值", "絕對值等於原數"],
          ["Absolute value can be negative", "Absolute value is never negative", "Only positive numbers have it", "It always equals the number"],
        ),
        answer: 1,
        explain: t("绝对值是距离，距离最小是 0，不会是负数。", "絕對值是距離，距離最小是 0，不會是負數。", "Absolute value is a distance, at least 0, never negative."),
      },
      {
        stem: t("小红向东走 4 米，再向西走 6 米。她一共走了多少米？", "小紅向東走 4 米，再向西走 6 米。她一共走了多少米？", "Xiaohong walks 4 m east, then 6 m west. How far did she walk in total?"),
        options: l(["2 米", "10 米", "−2 米", "6 米"], ["2 米", "10 米", "−2 米", "6 米"], ["2 m", "10 m", "−2 m", "6 m"]),
        answer: 1,
        explain: t("总路程看绝对值：|4| + |−6| = 10 米；净位置才是 4 − 6 = −2。", "總路程看絕對值：|4| + |−6| = 10 米；淨位置才是 4 − 6 = −2。", "Total distance uses absolute values: |4| + |−6| = 10 m; the net position is 4 − 6 = −2."),
      },
      {
        stem: t("如果 |x| = 5，x 可能是几？", "如果 |x| = 5，x 可能是幾？", "If |x| = 5, what can x be?"),
        options: l(["只有 5", "只有 −5", "5 或 −5", "0"], ["只有 5", "只有 −5", "5 或 −5", "0"], ["Only 5", "Only −5", "5 or −5", "0"]),
        answer: 2,
        explain: t("离 0 有 5 格的数有两个：5 和 −5。", "離 0 有 5 格的數有兩個：5 和 −5。", "Two numbers are 5 steps from 0: 5 and −5."),
      },
      {
        stem: t("温度 −4°C 和 −9°C，哪个更冷？", "溫度 −4°C 和 −9°C，哪個更冷？", "Which is colder, −4°C or −9°C?"),
        options: l(["−4°C", "−9°C", "一样冷", "无法判断"], ["−4°C", "−9°C", "一樣冷", "無法判斷"], ["−4°C", "−9°C", "Equally cold", "Cannot tell"]),
        answer: 1,
        explain: t("−9 比 −4 更小，温度更低就更冷。绝对值更大，离 0 更远。", "−9 比 −4 更小，溫度更低就更冷。絕對值更大，離 0 更遠。", "−9 is smaller than −4, so colder. Its absolute value is larger, farther from 0."),
      },
      {
        stem: t("|−2| + |−3| 等于多少？", "|−2| + |−3| 等於多少？", "What is |−2| + |−3|?"),
        options: l(["−5", "5", "1", "−1"], ["−5", "5", "1", "−1"], ["−5", "5", "1", "−1"]),
        answer: 1,
        explain: t("先各自取绝对值：2 + 3 = 5。", "先各自取絕對值：2 + 3 = 5。", "Take absolute values first: 2 + 3 = 5."),
      },
      {
        stem: t("哪两个数的绝对值相等？", "哪兩個數的絕對值相等？", "Which two numbers have equal absolute values?"),
        options: l(["3 和 6", "−3 和 3", "0 和 3", "−6 和 3"], ["3 和 6", "−3 和 3", "0 和 3", "−6 和 3"], ["3 and 6", "−3 and 3", "0 and 3", "−6 and 3"]),
        answer: 1,
        explain: t("−3 和 3 都离 0 有 3 格，绝对值相等。", "−3 和 3 都離 0 有 3 格，絕對值相等。", "Both −3 and 3 are 3 steps from 0, so their absolute values are equal."),
      },
      {
        stem: t("「净位置」和「总路程」的区别，最贴切的是？", "「淨位置」和「總路程」的區別，最貼切的是？", "What best distinguishes net position from total distance?"),
        options: l(
          ["没有区别", "净位置带方向，总路程只看大小", "总路程一定更小", "净位置一定为正"],
          ["沒有區別", "淨位置帶方向，總路程只看大小", "總路程一定更小", "淨位置一定為正"],
          ["No difference", "Net position has direction; total distance is just size", "Total distance is always smaller", "Net position is always positive"],
        ),
        answer: 1,
        explain: t("净位置是带符号的和，总路程是绝对值之和。", "淨位置是帶符號的和，總路程是絕對值之和。", "Net position is the signed sum; total distance is the sum of absolute values."),
      },
      {
        stem: t("在数轴上，一个数到 −1 的距离可以写成？", "在數軸上，一個數到 −1 的距離可以寫成？", "On the number line, the distance from x to −1 can be written as?"),
        options: l(["x − 1", "x + 1", "|x + 1|", "|x − 1|"], ["x − 1", "x + 1", "|x + 1|", "|x − 1|"], ["x − 1", "x + 1", "|x + 1|", "|x − 1|"]),
        answer: 2,
        explain: t("两点距离是差的绝对值：|x − (−1)| = |x + 1|。", "兩點距離是差的絕對值：|x − (−1)| = |x + 1|。", "Distance is the absolute value of the difference: |x − (−1)| = |x + 1|."),
      },
    ],
  },

  /* ══════════════ P003 · 数轴与时间 ══════════════ */
  P003: {
    title: t("数轴与时间：一次只采一个刻度", "數軸與時間：一次只採一個刻度", "The Number Line and Time: One Beat at a Time"),
    summary: t(
      "脑子卡住，是因为它想在同一个平面上处理所有事情。数轴把乱糟糟的事情排成一条线，一次只看一个点。",
      "腦子卡住，是因為它想在同一個平面上處理所有事情。數軸把亂糟糟的事情排成一條線，一次只看一個點。",
      "Your mind freezes because it tries to handle everything at once. The number line lays it out in a row so you look at one point at a time.",
    ),
    tags: [
      t("数轴", "數軸", "Number line"),
      t("时间管理", "時間管理", "Time"),
      t("排序", "排序", "Ordering"),
    ],
    concept: {
      topic: t("数轴是一条有起点、有方向、有刻度的直线，每个点都有一个数。", "數軸是一條有起點、有方向、有刻度的直線，每個點都有一個數。", "A number line is a straight line with an origin, a direction, and marks, where every point has a number."),
      rule: t("先排序，再逐个处理：把任务放到数轴上，只处理当前刻度。", "先排序，再逐個處理：把任務放到數軸上，只處理當前刻度。", "Order first, then process one at a time: place tasks on the line and handle only the current mark."),
      insight: t("时间是「一维」的，事情也只能一件一件做。把压力从平面压回一条线。", "時間是「一維」的，事情也只能一件一件做。把壓力從平面壓回一條線。", "Time is one-dimensional and tasks happen one at a time. Flatten the pressure back onto a single line."),
    },
    blueprint: {
      variable: t("每件事需要多少分钟。", "每件事需要多少分鐘。", "How many minutes each task takes."),
      action: t("把任务拖到时间轴的不同位置。", "把任務拖到時間軸的不同位置。", "Drag tasks to different spots on the time line."),
      feedback: t("时间轴高亮当前任务，后面的任务依次排开。", "時間軸高亮當前任務，後面的任務依次排開。", "The timeline highlights the current task and lines up the rest in order."),
      epiphany: t("只看当前那一个刻度，焦虑就没了落脚点。", "只看當前那一個刻度，焦慮就沒了落腳點。", "Looking only at the current mark leaves anxiety nowhere to stand."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("数轴上的点越靠右，数怎么样？", "數軸上的點越靠右，數怎麼樣？", "On the number line, points further right are?"),
        options: l(["越大", "越小", "不变", "都是负数"], ["越大", "越小", "不變", "都是負數"], ["Larger", "Smaller", "Unchanged", "Always negative"]),
        answer: 0,
        explain: t("数轴从左到右数字变大。", "數軸從左到右數字變大。", "Numbers grow from left to right on the line."),
      },
      {
        stem: t("−2 和 1 哪个在数轴上更靠左？", "−2 和 1 哪個在數軸上更靠左？", "Which is further left on the number line, −2 or 1?"),
        options: l(["−2", "1", "一样", "重叠"], ["−2", "1", "一樣", "重疊"], ["−2", "1", "Same place", "They overlap"]),
        answer: 0,
        explain: t("−2 比 1 小，所以更靠左。", "−2 比 1 小，所以更靠左。", "−2 is smaller than 1, so it sits further left."),
      },
      {
        stem: t("一段 30 分钟的作业，在时间轴上是多长一段？", "一段 30 分鐘的作業，在時間軸上是多長一段？", "A 30-minute task is how long on a time line?"),
        options: l(["一个点", "30 个单位的一小段", "无穷长", "没有长度"], ["一個點", "30 個單位的一小段", "無窮長", "沒有長度"], ["A single point", "A short span of 30 units", "Infinitely long", "No length"]),
        answer: 1,
        explain: t("时间有先后也有长短，30 分钟就是 30 个单位的一段。", "時間有先後也有長短，30 分鐘就是 30 個單位的一段。", "Time has order and length: 30 minutes is a span of 30 units."),
      },
      {
        stem: t("为什么把事情排成一条线更能专心？", "為什麼把事情排成一條線更能專心？", "Why does lining things up help you focus?"),
        options: l(
          ["因为线更好看", "因为一次只需看一个点", "因为事情变少了", "因为时间变长了"],
          ["因為線更好看", "因為一次只需看一個點", "因為事情變少了", "因為時間變長了"],
          ["Because lines look nicer", "Because you only look at one point at a time", "Because there are fewer tasks", "Because time gets longer"],
        ),
        answer: 1,
        explain: t("同时处理所有事才会卡住；一次一个刻度，脑子就轻松了。", "同時處理所有事才會卡住；一次一個刻度，腦子就輕鬆了。", "Handling everything at once is what jams you; one mark at a time is easy."),
      },
      {
        stem: t("数轴上 0 右边的数都是？", "數軸上 0 右邊的數都是？", "On the number line, numbers to the right of 0 are all?"),
        options: l(["负数", "正数", "0", "混合正负"], ["負數", "正數", "0", "混合正負"], ["Negative", "Positive", "0", "Mixed signs"]),
        answer: 1,
        explain: t("0 右侧是正方向，都是正数。", "0 右側是正方向，都是正數。", "To the right of 0 is the positive direction, so all positive."),
      },
      {
        stem: t("−5 和 2 之间相隔多少格？", "−5 和 2 之間相隔多少格？", "How many steps between −5 and 2?"),
        options: l(["3", "5", "7", "9"], ["3", "5", "7", "9"], ["3", "5", "7", "9"]),
        answer: 2,
        explain: t("距离看差：2 − (−5) = 7。", "距離看差：2 − (−5) = 7。", "Distance is the difference: 2 − (−5) = 7."),
      },
      {
        stem: t("哪个数在 −1 和 0 之间？", "哪個數在 −1 和 0 之間？", "Which number lies between −1 and 0?"),
        options: l(["−2", "−0.5", "1", "0.5"], ["−2", "−0.5", "1", "0.5"], ["−2", "−0.5", "1", "0.5"]),
        answer: 1,
        explain: t("−0.5 在 −1 和 0 中间，离两边都是 0.5。", "−0.5 在 −1 和 0 中間，離兩邊都是 0.5。", "−0.5 sits halfway, 0.5 from each end."),
      },
      {
        stem: t("把任务按时间排到数轴上，最先做的是？", "把任務按時間排到數軸上，最先做的是？", "Placing tasks on a time line, which comes first?"),
        options: l(["最靠右的", "最靠左的",  "最长的", "最短的"], ["最靠右的", "最靠左的", "最長的", "最短的"], ["The rightmost", "The leftmost", "The longest", "The shortest"]),
        answer: 1,
        explain: t("数轴左端代表更早的时间，所以最靠左的先做。", "數軸左端代表更早的時間，所以最靠左的先做。", "The left end is earlier in time, so the leftmost comes first."),
      },
      {
        stem: t("「一维」在这里的意思是？", "「一維」在這裡的意思是？", "What does \"one-dimensional\" mean here?"),
        options: l(
          ["只有长度没有顺序", "只有一个方向上的先后", "只有一条颜色", "只有一个任务"],
          ["只有長度沒有順序", "只有一個方向上的先後", "只有一條顏色", "只有一個任務"],
          ["Only length, no order", "Order along a single direction", "Only one colour", "Only one task"],
        ),
        answer: 1,
        explain: t("一维就是一条线：只有一个方向可以排先后。", "一維就是一條線：只有一個方向可以排先後。", "One dimension is a line: a single direction in which to order things."),
      },
      {
        stem: t("如果两件事都要 20 分钟，总共需要多久？", "如果兩件事都要 20 分鐘，總共需要多久？", "If two tasks each take 20 minutes, how long in total?"),
        options: l(["20 分钟", "40 分钟", "10 分钟", "0 分钟"], ["20 分鐘", "40 分鐘", "10 分鐘", "0 分鐘"], ["20 min", "40 min", "10 min", "0 min"]),
        answer: 1,
        explain: t("时间不能重叠做同一件脑子的事，20 + 20 = 40 分钟。", "時間不能重疊做同一件腦子的事，20 + 20 = 40 分鐘。", "You can't do both at once, so 20 + 20 = 40 minutes."),
      },
    ],
  },

  /* ══════════════ P004 · 分数与分工 ══════════════ */
  P004: {
    title: t("分数与分工：重新定义「单位一」", "分數與分工：重新定義「單位一」", "Fractions and Sharing: Redefining \"One Unit\""),
    summary: t(
      "小组做作业总有人吃亏，因为大家默认每份一样大。分数提醒你：先问「一」是谁，再谈分几份。",
      "小組做作業總有人吃虧，因為大家默認每份一樣大。分數提醒你：先問「一」是誰，再談分幾份。",
      "In group work someone always feels short-changed because we assume equal shares. Fractions remind you: first ask what \"one\" is, then how many parts.",
    ),
    tags: [
      t("分数", "分數", "Fractions"),
      t("单位一", "單位一", "Unit whole"),
      t("公平分工", "公平分工", "Fair sharing"),
    ],
    concept: {
      topic: t("分数 a/b 表示把「一个整体」平均分成 b 份，取其中 a 份。", "分數 a/b 表示把「一個整體」平均分成 b 份，取其中 a 份。", "A fraction a/b means splitting one whole into b equal parts and taking a of them."),
      rule: t("先确定「单位一」是什么，分母才说得清。", "先確定「單位一」是什麼，分母才說得清。", "Fix what the \"one unit\" is before the denominator means anything."),
      insight: t("公平的关键在于每人的「单位一」先对齐，再谈分多少。", "公平的關鍵在於每人的「單位一」先對齊，再談分多少。", "Fairness starts by aligning everyone's unit, then dividing."),
    },
    blueprint: {
      variable: t("整体的长度与要分成几份。", "整體的長度與要分成幾份。", "The size of the whole and the number of parts."),
      action: t("拖动份数，观察每份如何变化。", "拖動份數，觀察每份如何變化。", "Drag the number of parts and watch each share change."),
      feedback: t("整条被切成等份，并显示每份的分数与小数。",
        "整條被切成等份，並顯示每份的分數與小數。", "The bar splits into equal parts showing each as a fraction and decimal."),
      epiphany: t("分母越大，每份越小；同样的「一」，能被切得很不一样。", "分母越大，每份越小；同樣的「一」，能被切得很不一樣。", "A bigger denominator means smaller shares: the same \"one\" can be split very differently."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("把一块披萨平均分成 4 份，吃 1 份，吃了多少？", "把一塊披薩平均分成 4 份，吃 1 份，吃了多少？", "A pizza is cut into 4 equal slices and you eat 1. How much did you eat?"),
        options: l(["1/4", "4/1", "1/2", "3/4"], ["1/4", "4/1", "1/2", "3/4"], ["1/4", "4/1", "1/2", "3/4"]),
        answer: 0,
        explain: t("平均分 4 份取 1 份，就是 1/4。", "平均分 4 份取 1 份，就是 1/4。", "Four equal parts, one taken, gives 1/4."),
      },
      {
        stem: t("1/2 和 2/4 哪个更大？", "1/2 和 2/4 哪個更大？", "Which is larger, 1/2 or 2/4?"),
        options: l(["1/2", "2/4", "一样大", "无法比较"], ["1/2", "2/4", "一樣大", "無法比較"], ["1/2", "2/4", "They are equal", "Cannot compare"]),
        answer: 2,
        explain: t("2/4 约分就是 1/2，两者相等。", "2/4 約分就是 1/2，兩者相等。", "2/4 reduces to 1/2, so they are equal."),
      },
      {
        stem: t("分母 8 表示什么？", "分母 8 表示什麼？", "What does the denominator 8 mean?"),
        options: l(["取了 8 份", "整体分成 8 份", "有 8 个整体", "结果是 8"], ["取了 8 份", "整體分成 8 份", "有 8 個整體", "結果是 8"], ["8 parts taken", "The whole is split into 8 parts", "There are 8 wholes", "The result is 8"]),
        answer: 1,
        explain: t("分母是「平均分成几份」，分子才是「取了几份」。", "分母是「平均分成幾份」，分子才是「取了幾份」。", "The denominator is how many parts the whole splits into; the numerator is how many you take."),
      },
      {
        stem: t("三个人分一块蛋糕，若每人都想拿到 1/3，蛋糕必须？", "三個人分一塊蛋糕，若每人都想拿到 1/3，蛋糕必須？", "Three people each want 1/3 of a cake. The cake must be?"),
        options: l(["切成 3 等份", "切成 2 份", "不给任何人", "切成 6 份但每人拿 3 份"], ["切成 3 等份", "切成 2 份", "不給任何人", "切成 6 份但每人拿 3 份"], ["Cut into 3 equal parts", "Cut into 2 parts", "Given to no one", "Cut into 6 parts with 3 each"]),
        answer: 0,
        explain: t("每人 1/3，三人正好 3 份，所以要 3 等份；切成 6 份每人拿 2 份也行，但至少要能分成 3 等份。", "每人 1/3，三人正好 3 份，所以要 3 等份；切成 6 份每人拿 2 份也行，但至少要能分成 3 等份。", "1/3 each for three people is exactly 3 parts; 6 parts with 2 each also works, but it must be divisible into 3 equal shares."),
      },
      {
        stem: t("「单位一」不对齐时，最容易出现什么问题？", "「單位一」不對齊時，最容易出現什麼問題？", "What goes wrong when the \"unit\" is not aligned?"),
        options: l(["算得慢", "分得不公平", "数字变负", "没有影响"], ["算得慢", "分得不公平", "數字變負", "沒有影響"], ["You are slower", "Unfair shares", "Numbers go negative", "No effect"]),
        answer: 1,
        explain: t("各人拿的「整体」大小不同，同样的分数其实不一样多。", "各人拿的「整體」大小不同，同樣的分數其實不一樣多。", "If each person's whole differs, the same fraction yields different amounts."),
      },
      {
        stem: t("3/3 等于多少？", "3/3 等於多少？", "What is 3/3?"),
        options: l(["0", "1", "3", "1/3"], ["0", "1", "3", "1/3"], ["0", "1", "3", "1/3"]),
        answer: 1,
        explain: t("取了全部 3 份，就是完整的一个整体，等于 1。", "取了全部 3 份，就是完整的一個整體，等於 1。", "Taking all 3 parts is the whole, which is 1."),
      },
      {
        stem: t("4 个人平分 3 块饼，每人拿多少块？", "4 個人平分 3 塊餅，每人拿多少塊？", "4 people share 3 pancakes equally. How much each?"),
        options: l(["3/4", "4/3", "1/4", "3"], ["3/4", "4/3", "1/4", "3"], ["3/4", "4/3", "1/4", "3"]),
        answer: 0,
        explain: t("3 块分给 4 人，每人 3 ÷ 4 = 3/4 块。", "3 塊分給 4 人，每人 3 ÷ 4 = 3/4 塊。", "3 shared by 4 is 3 ÷ 4 = 3/4 each."),
      },
      {
        stem: t("下面哪个分数最大？", "下面哪個分數最大？", "Which fraction is the largest?"),
        options: l(["1/2", "1/4", "1/8", "1/10"], ["1/2", "1/4", "1/8", "1/10"], ["1/2", "1/4", "1/8", "1/10"]),
        answer: 0,
        explain: t("分子同为 1 时，分母越小每份越大，所以 1/2 最大。", "分子同為 1 時，分母越小每份越大，所以 1/2 最大。", "With numerator 1, a smaller denominator gives a larger share, so 1/2 wins."),
      },
      {
        stem: t("2/5 + 1/5 等于多少？", "2/5 + 1/5 等於多少？", "What is 2/5 + 1/5?"),
        options: l(["3/10", "3/5", "2/10", "1/5"], ["3/10", "3/5", "2/10", "1/5"], ["3/10", "3/5", "2/10", "1/5"]),
        answer: 1,
        explain: t("分母相同，直接把分子相加：2 + 1 = 3，得到 3/5。", "分母相同，直接把分子相加：2 + 1 = 3，得到 3/5。", "Same denominator, add numerators: 2 + 1 = 3, giving 3/5."),
      },
      {
        stem: t("为什么「每人一样多」不一定公平？", "為什麼「每人一樣多」不一定公平？", "Why is \"the same amount each\" not always fair?"),
        options: l(
          ["因为有人更累、付出更多", "因为数字不吉利", "因为分数不存在", "因为大家都想要"],
          ["因為有人更累、付出更多", "因為數字不吉利", "因為分數不存在", "因為大家都想要"],
          ["Because some did more work", "Because the numbers are unlucky", "Because fractions don't exist", "Because everyone wants one"],
        ),
        answer: 0,
        explain: t("公平看的是付出与需要是否被照顾，不是数量是否相等。", "公平看的是付出與需要是否被照顧，不是數量是否相等。", "Fairness is about matching effort and needs, not equal amounts."),
      },
    ],
  },

  /* ══════════════ P005 · 根号 ══════════════ */
  P005: {
    title: t("根号：给不可避免的毛刺一个确定值", "根號：給不可避免的毛刺一個確定值", "Square Roots: Giving the Inevitable Wobble a Fixed Value"),
    summary: t(
      "写错一个字就想撕掉整页纸？完美的图形也自带抹不掉的误差。根号告诉我们：有些答案不是整数，但它依然是确定的。",
      "寫錯一個字就想撕掉整頁紙？完美的圖形也自帶抹不掉的誤差。根號告訴我們：有些答案不是整數，但它依然是確定的。",
      "One typo and you want to tear up the page? Even perfect shapes carry unavoidable error. The square root says: some answers are not whole numbers, yet still exact.",
    ),
    tags: [
      t("根号", "根號", "Square root"),
      t("面积与边长", "面積與邊長", "Area & side"),
      t("近似值", "近似值", "Approximation"),
    ],
    concept: {
      topic: t("√a 是「平方之后等于 a 的数」：面积是 a 的正方形，边长就是 √a。", "√a 是「平方之後等於 a 的數」：面積是 a 的正方形，邊長就是 √a。", "√a is the number that squares to a: a square of area a has side √a."),
      rule: t("√(b²) = b（b ≥ 0）；√a 夹在两个整数之间时可以让误差越来越小。", "√(b²) = b（b ≥ 0）；√a 夾在兩個整數之間時可以讓誤差越來越小。", "√(b²) = b for b ≥ 0; when √a lies between two integers you can shrink the error step by step."),
      insight: t("不完美不代表不确定。接受误差存在，并把它的范围说清楚，反而更可靠。", "不完美不代表不確定。接受誤差存在，並把它的範圍說清楚，反而更可靠。", "Imperfect is not the same as uncertain. Accepting error and stating its range makes things more reliable, not less."),
    },
    blueprint: {
      variable: t("正方形的面积。", "正方形的面積。", "The area of the square."),
      action: t("拖动面积，观察边长如何变化。", "拖動面積，觀察邊長如何變化。", "Drag the area and watch the side length change."),
      feedback: t("显示面积的平方根、最接近的两个整数以及误差区间。",
        "顯示面積的平方根、最接近的兩個整數以及誤差區間。", "Shows the square root, the two nearest integers, and the error range."),
      epiphany: t("边长不是整数时，我们仍能把它夹得越来越准。", "邊長不是整數時，我們仍能把它夾得越來越準。", "Even when the side is not a whole number, we can pin it down ever more tightly."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("√9 等于多少？", "√9 等於多少？", "What is √9?"),
        options: l(["3", "9", "81", "1.5"], ["3", "9", "81", "1.5"], ["3", "9", "81", "1.5"]),
        answer: 0,
        explain: t("3 × 3 = 9，所以 √9 = 3。", "3 × 3 = 9, so √9 = 3。", "Since 3 × 3 = 9, √9 = 3."),
      },
      {
        stem: t("面积是 16 的正方形，边长是多少？", "面積是 16 的正方形，邊長是多少？", "A square has area 16. What is its side?"),
        options: l(["4", "8", "16", "2"], ["4", "8", "16", "2"], ["4", "8", "16", "2"]),
        answer: 0,
        explain: t("边长 × 边长 = 面积，边长 = √16 = 4。", "邊長 × 邊長 = 面積，邊長 = √16 = 4。", "Side × side = area, so side = √16 = 4."),
      },
      {
        stem: t("√2 大约在什么范围？", "√2 大約在什麼範圍？", "√2 is roughly in what range?"),
        options: l(["0 到 1", "1 到 2", "2 到 3", "等于 2"], ["0 到 1", "1 到 2", "2 到 3", "等於 2"], ["0 to 1", "1 to 2", "2 to 3", "Exactly 2"]),
        answer: 1,
        explain: t("1² = 1，2² = 4，2 在 1 和 4 之间，所以 √2 在 1 和 2 之间。", "1² = 1，2² = 4，2 在 1 和 4 之間，所以 √2 在 1 和 2 之間。", "1² = 1 and 2² = 4; since 2 lies between, √2 lies between 1 and 2."),
      },
      {
        stem: t("哪个数的平方等于 25？", "哪個數的平方等於 25？", "Which number squares to 25?"),
        options: l(["只有 5", "只有 −5", "5 和 −5", "0"], ["只有 5", "只有 −5", "5 和 −5", "0"], ["Only 5", "Only −5", "5 and −5", "0"]),
        answer: 2,
        explain: t("5² = 25，(−5)² 也等于 25，所以有两个。", "5² = 25，(−5)² 也等於 25，所以有兩個。", "5² = 25 and (−5)² = 25, so there are two."),
      },
      {
        stem: t("√10 和 3 哪个大？", "√10 和 3 哪個大？", "Which is larger, √10 or 3?"),
        options: l(["√10", "3", "一样大", "无法比较"], ["√10", "3", "一樣大", "無法比較"], ["√10", "3", "Equal", "Cannot compare"]),
        answer: 0,
        explain: t("3² = 9 < 10，所以 √10 > 3。", "3² = 9 < 10，所以 √10 > 3。", "Since 3² = 9 < 10, √10 > 3."),
      },
      {
        stem: t("正方形的面积变成 4 倍，边长变成几倍？", "正方形的面積變成 4 倍，邊長變成幾倍？", "If a square's area quadruples, its side becomes?"),
        options: l(["4 倍", "2 倍", "不变", "16 倍"], ["4 倍", "2 倍", "不變", "16 倍"], ["4×", "2×", "Unchanged", "16×"]),
        answer: 1,
        explain: t("边长平方是面积：边长 ×2，面积 ×4，所以边长变 2 倍。", "邊長平方是面積：邊長 ×2，面積 ×4，所以邊長變 2 倍。", "Area is the side squared: doubling the side quadruples the area, so the side doubles."),
      },
      {
        stem: t("下面哪个是整数？", "下面哪個是整數？", "Which of these is a whole number?"),
        options: l(["√7", "√16", "√20", "√2"], ["√7", "√16", "√20", "√2"], ["√7", "√16", "√20", "√2"]),
        answer: 1,
        explain: t("√16 = 4，正好是整数；其余都不是。", "√16 = 4，正好是整數；其餘都不是。", "√16 = 4 exactly; the others are not whole."),
      },
      {
        stem: t("把 √5 夹在两个相邻整数之间，正确的是？", "把 √5 夾在兩個相鄰整數之間，正確的是？", "Squeezing √5 between consecutive integers gives?"),
        options: l(["1 < √5 < 2", "2 < √5 < 3", "3 < √5 < 4", "4 < √5 < 5"], ["1 < √5 < 2", "2 < √5 < 3", "3 < √5 < 4", "4 < √5 < 5"], ["1 < √5 < 2", "2 < √5 < 3", "3 < √5 < 4", "4 < √5 < 5"]),
        answer: 1,
        explain: t("2² = 4 < 5 < 9 = 3²，所以 2 < √5 < 3。", "2² = 4 < 5 < 9 = 3²，所以 2 < √5 < 3。", "2² = 4 < 5 < 9 = 3², so 2 < √5 < 3."),
      },
      {
        stem: t("「不完美不代表不确定」这句话的意思是？", "「不完美不代表不確定」這句話的意思是？", "What does \"imperfect is not uncertain\" mean?"),
        options: l(
          ["误差存在时结果就没有意义", "可以用范围把误差说清楚，结论仍然可靠", "必须做到完全精确", "不完美就应该放弃"],
          ["誤差存在時結果就沒有意義", "可以用範圍把誤差說清楚，結論仍然可靠", "必須做到完全精確", "不完美就應該放棄"],
          ["With error the result is meaningless", "You can state the error's range and keep a reliable conclusion", "You must be perfectly exact", "If imperfect, give up"],
        ),
        answer: 1,
        explain: t("知道误差有多大、在哪一段，反而比假装精确更可靠。", "知道誤差有多大、在哪一段，反而比假裝精確更可靠。", "Knowing how big the error is and where it lies is more reliable than pretending to be exact."),
      },
      {
        stem: t("如果一个正方形的边长是 √8，面积是多少？", "如果一個正方形的邊長是 √8，面積是多少？", "A square has side √8. What is its area?"),
        options: l(["8", "4", "16", "√8"], ["8", "4", "16", "√8"], ["8", "4", "16", "√8"]),
        answer: 0,
        explain: t("面积 = 边长² = (√8)² = 8。", "面積 = 邊長² = (√8)² = 8。", "Area = side² = (√8)² = 8."),
      },
    ],
  },
};
