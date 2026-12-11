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

  /* ══════════════ P006 · 十进制位置制 ══════════════ */
  P006: {
    title: t("十进制：位置一变，大小十倍", "十進制：位置一變，大小十倍", "Place Value: Move One Spot, Grow Ten Times"),
    summary: t(
      "只有一个「2」，放在个位是 2 颗蓝莓，放在十位就是 2 盒、20 颗。位置一变，同样的数字代表的数量就放大了 10 倍。",
      "只有一個「2」，放在個位是 2 顆藍莓，放在十位就是 2 盒、20 顆。位置一變，同樣的數字代表的數量就放大了 10 倍。",
      "The same digit 2 means 2 berries in the ones place, but 2 boxes (20 berries) in the tens place. Change the position and the value grows ten times.",
    ),
    tags: [
      t("十进制", "十進制", "Base ten"),
      t("位置制", "位置制", "Place value"),
      t("满十进一", "滿十進一", "Regrouping"),
    ],
    concept: {
      topic: t("同一个数字，站在不同的位置，代表的数量差 10 倍。", "同一個數字，站在不同的位置，代表的數量差 10 倍。", "The same digit stands for ten times more each place to the left."),
      rule: t("满十进一：10 颗打包成 1 盒，挪到左边一位。", "滿十進一：10 顆打包成 1 盒，挪到左邊一位。", "Ten ones pack into one box and move one place left."),
      insight: t("只要 10 个符号加上位置，就能写下任意大的数。", "只要 10 個符號加上位置，就能寫下任意大的數。", "Ten symbols plus position can write any number, however large."),
    },
    blueprint: {
      variable: t("每个数位上的数字。", "每個數位上的數字。", "The digit in each place."),
      action: t("把数字 2 放到个位、十位、百位。", "把數字 2 放到個位、十位、百位。", "Put the digit 2 in ones, tens, or hundreds."),
      feedback: t("画面显示每位的「盒子」数量与总数。", "畫面顯示每位的「盒子」數量與總數。", "The canvas shows the boxes per place and the total."),
      epiphany: t("数字没变，位置变了，代表的数量就变了。", "數字沒變，位置變了，代表的數量就變了。", "The digit is unchanged; its place changes what it means."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("在 235 中，数字 3 表示多少？", "在 235 中，數字 3 表示多少？", "In 235, what does the digit 3 stand for?"),
        options: l(["3", "30", "300", "0.3"], ["3", "30", "300", "0.3"], ["3", "30", "300", "0.3"]),
        answer: 1,
        explain: t("3 在十位，表示 3 个十，也就是 30。", "3 在十位，表示 3 個十，也就是 30。", "The 3 sits in the tens place, so it means 30."),
      },
      {
        stem: t("10 个「1」可以打包成什么？", "10 個「1」可以打包成什麼？", "Ten ones pack into what?"),
        options: l(["1 个十", "1 个百", "10 个百", "100 个十"], ["1 個十", "1 個百", "10 個百", "100 個十"], ["One ten", "One hundred", "Ten hundreds", "A hundred tens"]),
        answer: 0,
        explain: t("满十进一：10 个一正好是 1 个十。", "滿十進一：10 個一正好是 1 個十。", "Ten ones make exactly one ten."),
      },
      {
        stem: t("同样的数字往左挪一位，代表的数量变成几倍？", "同樣的數字往左挪一位，代表的數量變成幾倍？", "Moving a digit one place left multiplies its value by?"),
        options: l(["2 倍", "10 倍", "100 倍", "不变"], ["2 倍", "10 倍", "100 倍", "不變"], ["2×", "10×", "100×", "Unchanged"]),
        answer: 1,
        explain: t("十进制每挪一位差 10 倍。", "十進制每挪一位差 10 倍。", "In base ten each place is ten times the last."),
      },
      {
        stem: t("2 个百加 3 个十加 5 个一是多少？", "2 個百加 3 個十加 5 個一是多少？", "Two hundreds + three tens + five ones equals?"),
        options: l(["235", "253", "325", "523"], ["235", "253", "325", "523"], ["235", "253", "325", "523"]),
        answer: 0,
        explain: t("200 + 30 + 5 = 235。", "200 + 30 + 5 = 235。", "200 + 30 + 5 = 235."),
      },
      {
        stem: t("为什么只需要 10 个数字符号？", "為什麼只需要 10 個數字符號？", "Why are ten digit symbols enough?"),
        options: l(["因为位置可以区分大小", "因为手指有十根", "因为数字很小", "因为只能数到十"], ["因為位置可以區分大小", "因為手指有十根", "因為數字很小", "因為只能數到十"], ["Because position distinguishes values", "Because we have ten fingers", "Because numbers are small", "Because we can only count to ten"]),
        answer: 0,
        explain: t("符号加上位置，就能组合出任意大的数，手指只是巧合的来历。", "符號加上位置，就能組合出任意大的數，手指只是巧合的來歷。", "Symbols plus position give any number; fingers are just the origin story."),
      },
      {
        stem: t("在 808 中，两个 8 表示的一样多吗？", "在 808 中，兩個 8 表示的一樣多嗎？", "In 808, do the two 8s mean the same?"),
        options: l(["一样", "不一样，左边的更大", "不一样，右边的更大", "都是 0"], ["一樣", "不一樣，左邊的更大", "不一樣，右邊的更大", "都是 0"], ["Same", "No, the left one is bigger", "No, the right one is bigger", "Both zero"]),
        answer: 1,
        explain: t("左边的 8 在百位是 800，右边的 8 在个位只是 8。", "左邊的 8 在百位是 800，右邊的 8 在個位只是 8。", "The left 8 is 800, the right 8 is only 8."),
      },
      {
        stem: t("个位上的「盒子」里最多放几颗？", "個位上的「盒子」裡最多放幾顆？", "How many fit in the ones box before packing?"),
        options: l(["9", "10", "1", "100"], ["9", "10", "1", "100"], ["9", "10", "1", "100"]),
        answer: 0,
        explain: t("满 10 就要打包进十位，所以个位最多留 9。", "滿 10 就要打包進十位，所以個位最多留 9。", "At ten you regroup, so the ones place keeps at most 9."),
      },
      {
        stem: t("1000 里有几个百？", "1000 裡有幾個百？", "How many hundreds are in 1000?"),
        options: l(["10", "100", "1", "1000"], ["10", "100", "1", "1000"], ["10", "100", "1", "1000"]),
        answer: 0,
        explain: t("1000 ÷ 100 = 10，即 10 个百。", "1000 ÷ 100 = 10，即 10 個百。", "1000 ÷ 100 = 10 hundreds."),
      },
      {
        stem: t("位置制最大的好处是？", "位置制最大的好處是？", "The biggest benefit of place value?"),
        options: l(["符号少也能写大数", "数起来更快", "数字更好看", "没有好处"], ["符號少也能寫大數", "數起來更快", "數字更好看", "沒有好處"], ["Few symbols write huge numbers", "Counting is faster", "Numbers look nicer", "No benefit"]),
        answer: 0,
        explain: t("重复使用 10 个符号，靠位置表达大小。", "重複使用 10 個符號，靠位置表達大小。", "Ten symbols are reused and position carries the size."),
      },
      {
        stem: t("50 是 5 个什么？", "50 是 5 個什麼？", "50 is five of what?"),
        options: l(["5 个十", "5 个百", "5 个一", "5 个千"], ["5 個十", "5 個百", "5 個一", "5 個千"], ["Five tens", "Five hundreds", "Five ones", "Five thousands"]),
        answer: 0,
        explain: t("5 在十位，就是 5 个十，等于 50。", "5 在十位，就是 5 個十，等於 50。", "The 5 in the tens place is five tens, which is 50."),
      },
    ],
  },

  /* ══════════════ P007 · 找零与等价交换 ══════════════ */
  P007: {
    title: t("找零：把大钱拆小的公平交换", "找零：把大錢拆小的公平交換", "Change: Breaking Big Money Fairly"),
    summary: t(
      "10 元纸币买 6 元 5 角，不能撕开，又不能多收。老板把它拆成 9 元 10 角，再同单位相减，找你 3 元 5 角。",
      "10 元紙幣買 6 元 5 角，不能撕開，又不能多收。老闆把它拆成 9 元 10 角，再同單位相減，找你 3 元 5 角。",
      "A 10-yuan note for a 6.5-yuan toy: it can't be torn, and the shop can't overcharge. So it becomes 9 yuan and 10 jiao, then same units subtract, giving 3 yuan 5 jiao change.",
    ),
    tags: [
      t("找零", "找零", "Making change"),
      t("单位换算", "單位換算", "Units"),
      t("等价交换", "等價交換", "Fair trade"),
    ],
    concept: {
      topic: t("1 元 = 10 角，不同单位的钱可以先换算再相减。", "1 元 = 10 角，不同單位的錢可以先換算再相減。", "1 yuan = 10 jiao, so convert units before subtracting."),
      rule: t("借 1 元当 10 角，同单位对齐再算。", "借 1 元當 10 角，同單位對齊再算。", "Borrow one yuan as ten jiao, align units, then calculate."),
      insight: t("公平交换的意思是：多拿多少，就退多少。", "公平交換的意思是：多拿多少，就退多少。", "Fair trade means returning exactly what was over-taken."),
    },
    blueprint: {
      variable: t("商品价格与你付的钱。", "商品價格與你付的錢。", "The price and what you paid."),
      action: t("拖动价格，看需要怎么拆钱。", "拖動價格，看需要怎麼拆錢。", "Drag the price and watch the note break apart."),
      feedback: t("画面显示换算后的单位与找零。", "畫面顯示換算後的單位與找零。", "The canvas shows converted units and the change."),
      epiphany: t("拆分不改变总价值，只改变表达方式。", "拆分不改變總價值，只改變表達方式。", "Breaking a note changes its form, not its total value."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("1 元等于多少角？", "1 元等於多少角？", "How many jiao in one yuan?"),
        options: l(["10 角", "100 角", "1 角", "5 角"], ["10 角", "100 角", "1 角", "5 角"], ["10 jiao", "100 jiao", "1 jiao", "5 jiao"]),
        answer: 0,
        explain: t("1 元 = 10 角，这是人民币的换算关系。", "1 元 = 10 角，這是人民幣的換算關係。", "One yuan is ten jiao."),
      },
      {
        stem: t("买 6 元 5 角的玩具，付 10 元，找零多少？", "買 6 元 5 角的玩具，付 10 元，找零多少？", "A 6.5-yuan toy paid with 10 yuan gives change of?"),
        options: l(["3 元 5 角", "4 元 5 角", "3 元 15 角", "5 元 3 角"], ["3 元 5 角", "4 元 5 角", "3 元 15 角", "5 元 3 角"], ["3 yuan 5 jiao", "4 yuan 5 jiao", "3 yuan 15 jiao", "5 yuan 3 jiao"]),
        answer: 0,
        explain: t("10 元 = 9 元 10 角，减去 6 元 5 角，得 3 元 5 角。", "10 元 = 9 元 10 角，減去 6 元 5 角，得 3 元 5 角。", "10 yuan is 9 yuan 10 jiao; minus 6 yuan 5 jiao leaves 3 yuan 5 jiao."),
      },
      {
        stem: t("为什么要把 10 元拆成 9 元 10 角？", "為什麼要把 10 元拆成 9 元 10 角？", "Why break 10 yuan into 9 yuan 10 jiao?"),
        options: l(["为了同单位相减", "为了变多", "为了好看", "没有原因"], ["為了同單位相減", "為了變多", "為了好看", "沒有原因"], ["To subtract in matching units", "To get more money", "To look nicer", "No reason"]),
        answer: 0,
        explain: t("角位不够减，就向元位借 1 元当 10 角。", "角位不夠減，就向元位借 1 元當 10 角。", "The jiao place is too small, so borrow one yuan as ten jiao."),
      },
      {
        stem: t("9 元 10 角 一共是多少元？", "9 元 10 角 一共是多少元？", "9 yuan 10 jiao equals how many yuan?"),
        options: l(["10 元", "9 元", "19 元", "9.1 元"], ["10 元", "9 元", "19 元", "9.1 元"], ["10 yuan", "9 yuan", "19 yuan", "9.1 yuan"]),
        answer: 0,
        explain: t("10 角就是 1 元，9 + 1 = 10 元，价值没变。", "10 角就是 1 元，9 + 1 = 10 元，價值沒變。", "10 jiao is 1 yuan, so 9 + 1 = 10 yuan: the value is unchanged."),
      },
      {
        stem: t("找零的本质是什么？", "找零的本質是什麼？", "What is making change, really?"),
        options: l(["多拿的退回去", "商家送钱", "你多付一些", "没有意义"], ["多拿的退回去", "商家送錢", "你多付一些", "沒有意義"], ["Returning what was over-taken", "The shop giving money", "Paying extra", "Meaningless"]),
        answer: 0,
        explain: t("钱与货价值相等，天平才平衡。", "錢與貨價值相等，天平才平衡。", "Money and goods must balance for the trade to be fair."),
      },
      {
        stem: t("5 元 3 角加 2 元 8 角，一共多少？", "5 元 3 角加 2 元 8 角，一共多少？", "5 yuan 3 jiao plus 2 yuan 8 jiao is?"),
        options: l(["8 元 1 角", "7 元 11 角", "8 元 11 角", "7 元 1 角"], ["8 元 1 角", "7 元 11 角", "8 元 11 角", "7 元 1 角"], ["8 yuan 1 jiao", "7 yuan 11 jiao", "8 yuan 11 jiao", "7 yuan 1 jiao"]),
        answer: 0,
        explain: t("3 角 + 8 角 = 11 角 = 1 元 1 角，5 + 2 + 1 = 8 元，合计 8 元 1 角。", "3 角 + 8 角 = 11 角 = 1 元 1 角，5 + 2 + 1 = 8 元，合計 8 元 1 角。", "3 + 8 = 11 jiao = 1 yuan 1 jiao; 5 + 2 + 1 = 8 yuan, giving 8 yuan 1 jiao."),
      },
      {
        stem: t("如果老板不找零，会发生什么？", "如果老闆不找零，會發生什麼？", "If the shop kept the change, what happens?"),
        options: l(["你多付了，不公平", "没有影响", "你赚了", "价格变低"], ["你多付了，不公平", "沒有影響", "你賺了", "價格變低"], ["You overpaid: unfair", "No effect", "You gained", "Prices drop"]),
        answer: 0,
        explain: t("交易不等价，一方吃亏。", "交易不等價，一方吃虧。", "The trade stops being equal and one side loses."),
      },
      {
        stem: t("10 角可以换成几枚 5 角硬币？", "10 角可以換成幾枚 5 角硬幣？", "How many 5-jiao coins make 10 jiao?"),
        options: l(["2 枚", "5 枚", "10 枚", "1 枚"], ["2 枚", "5 枚", "10 枚", "1 枚"], ["2", "5", "10", "1"]),
        answer: 0,
        explain: t("10 ÷ 5 = 2，两枚 5 角就是 10 角。", "10 ÷ 5 = 2，兩枚 5 角就是 10 角。", "10 ÷ 5 = 2, so two 5-jiao coins make 10 jiao."),
      },
      {
        stem: t("同单位相减的好处是？", "同單位相減的好處是？", "Why subtract in matching units?"),
        options: l(["不会算错单位", "数字更小", "更快", "更好看"], ["不會算錯單位", "數字更小", "更快", "更好看"], ["You can't mix up units", "Smaller numbers", "Faster", "Nicer looking"]),
        answer: 0,
        explain: t("元对元、角对角，才不会把 1 元当成 1 角。", "元對元、角對角，才不會把 1 元當成 1 角。", "Yuan against yuan and jiao against jiao keeps you from mixing them."),
      },
      {
        stem: t("用 5 元买 3 元 2 角的铅笔，找零？", "用 5 元買 3 元 2 角的鉛筆，找零？", "5 yuan for a 3.2-yuan pencil gives change of?"),
        options: l(["1 元 8 角", "2 元 8 角", "1 元 2 角", "2 元 2 角"], ["1 元 8 角", "2 元 8 角", "1 元 2 角", "2 元 2 角"], ["1 yuan 8 jiao", "2 yuan 8 jiao", "1 yuan 2 jiao", "2 yuan 2 jiao"]),
        answer: 0,
        explain: t("5 元 = 4 元 10 角，减 3 元 2 角得 1 元 8 角。", "5 元 = 4 元 10 角，減 3 元 2 角得 1 元 8 角。", "5 yuan is 4 yuan 10 jiao; minus 3 yuan 2 jiao leaves 1 yuan 8 jiao."),
      },
    ],
  },

  /* ══════════════ P008 · 割补平移求面积 ══════════════ */
  P008: {
    title: t("割补平移：把怪图形变成长方形", "割補平移：把怪圖形變成長方形", "Cut, Slide, and Solve: Turning Odd Shapes into Rectangles"),
    summary: t(
      "两边都是曲线的怪图形，没法直接算。沿网格线切下凸出来的部分，平移到缺口里，面积一点没变，却变成了标准长方形。",
      "兩邊都是曲線的怪圖形，沒法直接算。沿網格線切下凸出來的部分，平移到缺口裡，面積一點沒變，卻變成了標準長方形。",
      "A curve-edged shape resists direct counting. Cut the bulge along a grid line, slide it into the dent, and the area is unchanged, yet now it is a plain rectangle.",
    ),
    tags: [
      t("割补", "割補", "Cut & fill"),
      t("平移", "平移", "Translation"),
      t("面积", "面積", "Area"),
    ],
    concept: {
      topic: t("平移不改变图形的大小和形状，只改变位置。", "平移不改變圖形的大小和形狀，只改變位置。", "Sliding keeps size and shape, changing only position."),
      rule: t("切下一块补到缺口，总面积不变。", "切下一塊補到缺口，總面積不變。", "Cut a piece into a gap and the total area is unchanged."),
      insight: t("难算的图形，先转化成好算的图形。", "難算的圖形，先轉化成好算的圖形。", "Turn a hard shape into an easy one before calculating."),
    },
    blueprint: {
      variable: t("图形的凸出与缺口位置。", "圖形的凸出與缺口位置。", "Where the shape bulges and where it dips."),
      action: t("沿网格线切下凸块并向右平移。", "沿網格線切下凸塊並向右平移。", "Cut the bulge along a grid line and slide it right."),
      feedback: t("画面同时显示原图形与拼合后的长方形。", "畫面同時顯示原圖形與拼合後的長方形。", "The canvas shows both the original and the resulting rectangle."),
      epiphany: t("面积守恒：切走的正好补上，一点不多一点不少。", "面積守恆：切走的正好補上，一點不多一點不少。", "Area is conserved: what you cut exactly fills the gap."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("平移之后，图形的大小和形状会怎样？", "平移之後，圖形的大小和形狀會怎樣？", "After a translation, size and shape?"),
        options: l(["都不变", "变大", "变小", "变形"], ["都不變", "變大", "變小", "變形"], ["Both unchanged", "Bigger", "Smaller", "Distorted"]),
        answer: 0,
        explain: t("平移只挪位置，大小与形状一字不动。", "平移只挪位置，大小與形狀一字不動。", "Translation only moves it; size and shape stay."),
      },
      {
        stem: t("割补前后，面积有什么关系？", "割補前後，面積有什麼關係？", "Before and after cut-and-fill, the area is?"),
        options: l(["相等", "变大", "变小", "不确定"], ["相等", "變大", "變小", "不確定"], ["Equal", "Larger", "Smaller", "Uncertain"]),
        answer: 0,
        explain: t("切下的块正好填入缺口，总面积不变。", "切下的塊正好填入缺口，總面積不變。", "The cut piece exactly fills the gap, so the total is unchanged."),
      },
      {
        stem: t("拼成长 6、宽 4 的长方形，面积是多少？", "拼成長 6、寬 4 的長方形，面積是多少？", "A 6-by-4 rectangle has area?"),
        options: l(["10", "20", "24", "12"], ["10", "20", "24", "12"], ["10", "20", "24", "12"]),
        answer: 2,
        explain: t("长方形面积 = 长 × 宽 = 6 × 4 = 24。", "長方形面積 = 長 × 寬 = 6 × 4 = 24。", "Area = length × width = 6 × 4 = 24."),
      },
      {
        stem: t("为什么要沿网格线切？", "為什麼要沿網格線切？", "Why cut along grid lines?"),
        options: l(["好对齐、好拼合", "更好看", "更有挑战", "没有原因"], ["好對齊、好拼合", "更好看", "更有挑戰", "沒有原因"], ["Easy to align and fit", "Looks nicer", "More challenging", "No reason"]),
        answer: 0,
        explain: t("网格线让切下的块与缺口边对边吻合。", "網格線讓切下的塊與缺口邊對邊吻合。", "Grid lines make the cut piece match the gap edge to edge."),
      },
      {
        stem: t("不规则图形的面积，最聪明的思路是？", "不規則圖形的面積，最聰明的思路是？", "The smartest route for an irregular area?"),
        options: l(["转化成规则图形", "硬数格子", "猜一个数", "放弃"], ["轉化成規則圖形", "硬數格子", "猜一個數", "放棄"], ["Convert to a regular shape", "Count every square", "Guess", "Give up"]),
        answer: 0,
        explain: t("转化后直接用公式，又快又准。", "轉化後直接用公式，又快又準。", "After conversion a formula gives it quickly and exactly."),
      },
      {
        stem: t("拼合时长方形长 8、宽 5，面积是？", "拼合時長方形長 8、寬 5，面積是？", "If the rectangle is 8 by 5, its area is?"),
        options: l(["13", "40", "26", "16"], ["13", "40", "26", "16"], ["13", "40", "26", "16"]),
        answer: 1,
        explain: t("8 × 5 = 40。", "8 × 5 = 40。", "8 × 5 = 40."),
      },
      {
        stem: t("平移时把图形翻转了，行不行？", "平移時把圖形翻轉了，行不行？", "Is flipping during a slide allowed?"),
        options: l(["不行，要保持不翻转", "可以", "必须翻转", "都可以"], ["不行，要保持不翻轉", "可以", "必須翻轉", "都可以"], ["No, keep it unflipped", "Yes", "Must flip", "Either"]),
        answer: 0,
        explain: t("平移保持原样，翻转是另一种变换。", "平移保持原樣，翻轉是另一種變換。", "Translation keeps it as is; flipping is a different move."),
      },
      {
        stem: t("一个 24 平方厘米的图形，割补后还是多少？", "一個 24 平方厘米的圖形，割補後還是多少？", "A 24 cm² shape after cut-and-fill is?"),
        options: l(["24", "12", "48", "不确定"], ["24", "12", "48", "不確定"], ["24", "12", "48", "Uncertain"]),
        answer: 0,
        explain: t("面积守恒，仍是 24 平方厘米。", "面積守恆，仍是 24 平方厘米。", "Area is conserved: still 24 cm²."),
      },
      {
        stem: t("数格子估算曲线图形，问题在哪？", "數格子估算曲線圖形，問題在哪？", "What is wrong with counting squares on a curved shape?"),
        options: l(["边界残缺难数清", "格子太小", "颜色不对", "没有格子"], ["邊界殘缺難數清", "格子太小", "顏色不對", "沒有格子"], ["Broken edges are hard to count", "Squares too small", "Wrong colour", "No squares"]),
        answer: 0,
        explain: t("边缘的半格、残格很难数准，容易出错。", "邊緣的半格、殘格很難數準，容易出錯。", "Half and partial squares at the edge are easy to miscount."),
      },
      {
        stem: t("转化的核心思想是？", "轉化的核心思想是？", "The core idea of conversion?"),
        options: l(["把不会的变成会的", "把会的变难", "多算几遍", "换一道题"], ["把不會的變成會的", "把會的變難", "多算幾遍", "換一道題"], ["Turn the unknown into the known", "Make easy things hard", "Compute more times", "Switch problems"]),
        answer: 0,
        explain: t("把陌生问题变形成熟悉的形状。", "把陌生問題變形成熟悉的形狀。", "Reshape an unfamiliar problem into a familiar one."),
      },
    ],
  },

  /* ══════════════ P009 · 小数点移动 ══════════════ */
  P009: {
    title: t("小数点：往右跳一位，放大十倍", "小數點：往右跳一位，放大十倍", "The Decimal Point: One Hop Right, Ten Times Bigger"),
    summary: t(
      "0.009 米只是绣花针大小的 9 毫米。小数点每往右挪一位，数值就乘 10，连跳三位就变成 9 米。",
      "0.009 米只是繡花針大小的 9 毫米。小數點每往右挪一位，數值就乘 10，連跳三位就變成 9 米。",
      "0.009 m is a 9 mm needle. Each hop of the decimal point to the right multiplies by ten, so three hops turn it into 9 m.",
    ),
    tags: [
      t("小数点", "小數點", "Decimal point"),
      t("单位换算", "單位換算", "Units"),
      t("倍数", "倍數", "Scaling"),
    ],
    concept: {
      topic: t("小数点每向右一位，数值乘 10；向左一位，除以 10。", "小數點每向右一位，數值乘 10；向左一位，除以 10。", "One place right multiplies by ten; one place left divides by ten."),
      rule: t("0.009 米 = 9 毫米，单位一变，数字也变。", "0.009 米 = 9 毫米，單位一變，數字也變。", "0.009 m is 9 mm: change the unit and the number changes with it."),
      insight: t("同一个长度，换个单位就像换了把尺子。", "同一個長度，換個單位就像換了把尺子。", "The same length with another unit is like another ruler."),
    },
    blueprint: {
      variable: t("小数点移动的位数。", "小數點移動的位數。", "How many places the point moves."),
      action: t("拖动小数点向右或向左。", "拖動小數點向右或向左。", "Drag the decimal point right or left."),
      feedback: t("画面显示新数值与对应单位。", "畫面顯示新數值與對應單位。", "The canvas shows the new value and unit."),
      epiphany: t("移动小数点等于乘除 10，数值成倍变化。", "移動小數點等於乘除 10，數值成倍變化。", "Moving the point is multiplying or dividing by ten."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("0.5 的小数点向右移一位是？", "0.5 的小數點向右移一位是？", "Move the point in 0.5 one place right:"),
        options: l(["5", "0.05", "50", "0.5"], ["5", "0.05", "50", "0.5"], ["5", "0.05", "50", "0.5"]),
        answer: 0,
        explain: t("向右一位乘 10：0.5 × 10 = 5。", "向右一位乘 10：0.5 × 10 = 5。", "One place right multiplies by ten: 5."),
      },
      {
        stem: t("小数点向右移两位，数值变成几倍？", "小數點向右移兩位，數值變成幾倍？", "Two places right multiplies by?"),
        options: l(["10 倍", "100 倍", "20 倍", "2 倍"], ["10 倍", "100 倍", "20 倍", "2 倍"], ["10×", "100×", "20×", "2×"]),
        answer: 1,
        explain: t("每移一位乘 10，两位就是 ×100。", "每移一位乘 10，兩位就是 ×100。", "Each place is ×10, so two places is ×100."),
      },
      {
        stem: t("0.009 米等于多少毫米？", "0.009 米等於多少毫米？", "0.009 m equals how many mm?"),
        options: l(["9", "0.9", "90", "900"], ["9", "0.9", "90", "900"], ["9", "0.9", "90", "900"]),
        answer: 0,
        explain: t("1 米 = 1000 毫米，0.009 × 1000 = 9。", "1 米 = 1000 毫米，0.009 × 1000 = 9。", "1 m = 1000 mm, so 0.009 × 1000 = 9."),
      },
      {
        stem: t("3.2 的小数点向左移一位是？", "3.2 的小數點向左移一位是？", "Move the point in 3.2 one place left:"),
        options: l(["0.32", "32", "0.032", "3.2"], ["0.32", "32", "0.032", "3.2"], ["0.32", "32", "0.032", "3.2"]),
        answer: 0,
        explain: t("向左一位除以 10：3.2 ÷ 10 = 0.32。", "向左一位除以 10：3.2 ÷ 10 = 0.32。", "One place left divides by ten: 0.32."),
      },
      {
        stem: t("小数点和单位换算有什么关系？", "小數點和單位換算有什麼關係？", "How do decimals relate to units?"),
        options: l(["换单位就是移小数点", "没有关系", "只能相加", "只能相减"], ["換單位就是移小數點", "沒有關係", "只能相加", "只能相減"], ["Changing units shifts the point", "No relation", "Only add", "Only subtract"]),
        answer: 0,
        explain: t("米→毫米乘 1000，就是小数点右移三位。", "米→毫米乘 1000，就是小數點右移三位。", "Metres to millimetres is ×1000, i.e. three places right."),
      },
      {
        stem: t("0.07 × 100 等于？", "0.07 × 100 等於？", "0.07 × 100 equals?"),
        options: l(["7", "0.7", "70", "0.007"], ["7", "0.7", "70", "0.007"], ["7", "0.7", "70", "0.007"]),
        answer: 0,
        explain: t("乘 100 就是右移两位：0.07 → 7。", "乘 100 就是右移兩位：0.07 → 7。", "×100 shifts two places right: 0.07 → 7."),
      },
      {
        stem: t("0.009 米连跳三位小数点后是？", "0.009 米連跳三位小數點後是？", "Three hops right from 0.009 m gives?"),
        options: l(["9 米", "0.9 米", "90 米", "0.009 米"], ["9 米", "0.9 米", "90 米", "0.009 米"], ["9 m", "0.9 m", "90 m", "0.009 m"]),
        answer: 0,
        explain: t("0.009 × 1000 = 9。", "0.009 × 1000 = 9。", "0.009 × 1000 = 9."),
      },
      {
        stem: t("小数点向左移三位，相当于除以多少？", "小數點向左移三位，相當於除以多少？", "Three places left divides by?"),
        options: l(["1000", "100", "10", "3"], ["1000", "100", "10", "3"], ["1000", "100", "10", "3"]),
        answer: 0,
        explain: t("每左移一位除以 10，三位就是 ÷1000。", "每左移一位除以 10，三位就是 ÷1000。", "Each left place is ÷10, so three is ÷1000."),
      },
      {
        stem: t("2.5 米等于多少厘米？", "2.5 米等於多少厘米？", "2.5 m equals how many cm?"),
        options: l(["250", "25", "2500", "0.025"], ["250", "25", "2500", "0.025"], ["250", "25", "2500", "0.025"]),
        answer: 0,
        explain: t("1 米 = 100 厘米，2.5 × 100 = 250。", "1 米 = 100 厘米，2.5 × 100 = 250。", "1 m = 100 cm, so 2.5 × 100 = 250."),
      },
      {
        stem: t("移动小数点会改变长度本身吗？", "移動小數點會改變長度本身嗎？", "Does moving the point change the length itself?"),
        options: l(["不会，只是换单位表达", "会变长", "会变短", "无法确定"], ["不會，只是換單位表達", "會變長", "會變短", "無法確定"], ["No, only the unit changes", "It gets longer", "It gets shorter", "Uncertain"]),
        answer: 0,
        explain: t("9 毫米和 0.009 米是同一长度，只是说法不同。", "9 毫米和 0.009 米是同一長度，只是說法不同。", "9 mm and 0.009 m are the same length described differently."),
      },
    ],
  },

  /* ══════════════ P010 · 分数的单位一 ══════════════ */
  P010: {
    title: t("分数：先看清楚「一」是谁", "分數：先看清楚「一」是誰", "Fractions: First Ask What \"One\" Is"),
    summary: t(
      "大象和河马都拿了一半，可河马的一半小得多。因为分数永远只是「部分」和「单位一」的比，整体不同，一半就不同。",
      "大象和河馬都拿了一半，可河馬的一半小得多。因為分數永遠只是「部分」和「單位一」的比，整體不同，一半就不同。",
      "Elephant and hippo each took half, yet the hippo's half is far smaller. A fraction is always a part compared to its whole, so a different whole means a different half.",
    ),
    tags: [
      t("分数", "分數", "Fractions"),
      t("单位一", "單位一", "Unit whole"),
      t("整体与部分", "整體與部分", "Whole & part"),
    ],
    concept: {
      topic: t("分数表示「部分」占「单位一」的比例。", "分數表示「部分」占「單位一」的比例。", "A fraction is a part measured against its whole."),
      rule: t("同一个分数，整体越大，对应的实际量越大。", "同一個分數，整體越大，對應的實際量越大。", "The bigger the whole, the bigger the same fraction."),
      insight: t("比较分数前，先问「一」是不是同一个。", "比較分數前，先問「一」是不是同一個。", "Before comparing fractions, check the wholes are the same."),
    },
    blueprint: {
      variable: t("整体的大小与分成几份。", "整體的大小與分成幾份。", "The size of the whole and the number of parts."),
      action: t("拖动整体大小，观察同一分数的变化。", "拖動整體大小，觀察同一分數的變化。", "Drag the whole's size and watch the same fraction change."),
      feedback: t("画面显示分数与对应的实际大小。", "畫面顯示分數與對應的實際大小。", "The canvas shows the fraction and its actual size."),
      epiphany: t("分数本身没有绝对大小，必须连着「一」一起看。", "分數本身沒有絕對大小，必須連著「一」一起看。", "A fraction has no absolute size; it must be read with its whole."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("一个披萨平均分给 4 人，每人得到几分之几？", "一個披薩平均分給 4 人，每人得到幾分之幾？", "A pizza shared by 4 equally gives each?"),
        options: l(["1/4", "4", "1/2", "3/4"], ["1/4", "4", "1/2", "3/4"], ["1/4", "4", "1/2", "3/4"]),
        answer: 0,
        explain: t("整体分成 4 份，取 1 份，就是 1/4。", "整體分成 4 份，取 1 份，就是 1/4。", "Four equal parts, one taken, is 1/4."),
      },
      {
        stem: t("大象半个大蛋糕和河马半个小蛋糕，一样多吗？", "大象半個大蛋糕和河馬半個小蛋糕，一樣多嗎？", "Half a big cake vs half a small cake: equal?"),
        options: l(["不一样，大蛋糕的一半更大", "一样", "河马更多", "无法比较"], ["不一樣，大蛋糕的一半更大", "一樣", "河馬更多", "無法比較"], ["No, half the big cake is bigger", "Equal", "The hippo gets more", "Cannot compare"]),
        answer: 0,
        explain: t("分数相同但整体不同，实际量就不同。", "分數相同但整體不同，實際量就不同。", "Same fraction, different whole, different amount."),
      },
      {
        stem: t("分数 1/2 里的「2」表示什么？", "分數 1/2 裡的「2」表示什麼？", "In 1/2, what does the 2 mean?"),
        options: l(["整体分成 2 份", "取了 2 份", "有 2 个整体", "结果是 2"], ["整體分成 2 份", "取了 2 份", "有 2 個整體", "結果是 2"], ["The whole is split into 2", "2 parts taken", "There are 2 wholes", "The result is 2"]),
        answer: 0,
        explain: t("分母是「分成几份」，分子才是「取了几份」。", "分母是「分成幾份」，分子才是「取了幾份」。", "The denominator is how many parts; the numerator is how many taken."),
      },
      {
        stem: t("同一个 1/2，整体越大，实际量怎么样？", "同一個 1/2，整體越大，實際量怎麼樣？", "For the same 1/2, a larger whole gives?"),
        options: l(["越大", "越小", "不变", "为零"], ["越大", "越小", "不變", "為零"], ["Larger", "Smaller", "Unchanged", "Zero"]),
        answer: 0,
        explain: t("一半的大小跟着整体走。", "一半的大小跟著整體走。", "Half scales with the whole."),
      },
      {
        stem: t("比较两个分数大小前，最该先确认什么？", "比較兩個分數大小前，最該先確認什麼？", "Before comparing two fractions, confirm what first?"),
        options: l(["整体是不是同一个", "分子大不大", "颜色", "顺序"], ["整體是不是同一個", "分子大不大", "顏色", "順序"], ["Whether the wholes match", "Whether the numerator is big", "Colour", "Order"]),
        answer: 0,
        explain: t("整体不同，分数大小比较就没有意义。", "整體不同，分數大小比較就沒有意義。", "With different wholes, comparing fractions is meaningless."),
      },
      {
        stem: t("3/4 表示整体分成几份？", "3/4 表示整體分成幾份？", "3/4 splits the whole into how many?"),
        options: l(["4 份", "3 份", "7 份", "1 份"], ["4 份", "3 份", "7 份", "1 份"], ["4 parts", "3 parts", "7 parts", "1 part"]),
        answer: 0,
        explain: t("分母 4 表示分成 4 份，分子 3 表示取了 3 份。", "分母 4 表示分成 4 份，分子 3 表示取了 3 份。", "Denominator 4 splits into four; numerator 3 takes three."),
      },
      {
        stem: t("一张饼的 1/2 和半张饼的 1/2，哪个大？", "一張餅的 1/2 和半張餅的 1/2，哪個大？", "Half of a pancake vs half of half a pancake?"),
        options: l(["一张饼的 1/2 大", "半张饼的 1/2 大", "一样大", "无法比较"], ["一張餅的 1/2 大", "半張餅的 1/2 大", "一樣大", "無法比較"], ["Half of the whole pancake", "Half of the half", "Equal", "Cannot compare"]),
        answer: 0,
        explain: t("整体是整张饼时，一半更大。", "整體是整張餅時，一半更大。", "With the whole pancake as the unit, its half is bigger."),
      },
      {
        stem: t("2/2 等于多少？", "2/2 等於多少？", "2/2 equals?"),
        options: l(["1", "0", "2", "1/2"], ["1", "0", "2", "1/2"], ["1", "0", "2", "1/2"]),
        answer: 0,
        explain: t("取了全部 2 份，就是完整的一个整体。", "取了全部 2 份，就是完整的一個整體。", "Taking both parts is the whole, one."),
      },
      {
        stem: t("为什么孩子常在这里绕晕？", "為什麼孩子常在這裡繞暈？", "Why do children get confused here?"),
        options: l(["忽略了「单位一」不同", "因为分数太难", "因为不会加法", "因为没有格子"], ["忽略了「單位一」不同", "因為分數太難", "因為不會加法", "因為沒有格子"], ["They ignore that the wholes differ", "Fractions are too hard", "They can't add", "There are no squares"]),
        answer: 0,
        explain: t("只盯分子分母，忘了整体可能不一样。", "只盯分子分母，忘了整體可能不一樣。", "Watching only numerator and denominator, they forget the wholes may differ."),
      },
      {
        stem: t("1/3 和 1/3，整体一大一小，哪个实际更大？", "1/3 和 1/3，整體一大一小，哪個實際更大？", "Two 1/3s with different wholes: which is bigger?"),
        options: l(["整体大的那个", "整体小的那个", "一样", "无法判断"], ["整體大的那個", "整體小的那個", "一樣", "無法判斷"], ["The one with the bigger whole", "The smaller whole", "Equal", "Cannot tell"]),
        answer: 0,
        explain: t("同分母同分子，整体越大，对应的量越大。", "同分母同分子，整體越大，對應的量越大。", "Same fraction, bigger whole, bigger amount."),
      },
    ],
  },
};
