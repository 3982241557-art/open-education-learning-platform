/**
 * 课程编辑文案
 * ============
 *
 * 每门课的**三语文案**：标题、摘要、标签、关键概念卡、交互设计构思
 * 蓝图与三道随堂测验题。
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
 */

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/**
 * 增量分卷 —— ``011``–``020`` 的三语文案。
 *
 * 放在独立文件里，是为了**冻结** ``001–010`` 已上线的文案：
 * 那一卷一个字节都不用动，新课走自己的文件。
 */
const INCREMENTAL = require("./course-editorial-011-020.mjs").EDITORIAL_011_020;

/** 全课程编辑文案表（按编号索引）。 */
const EDITORIAL = {
  "001": {
    title: t(
      "正负数：努力为何常常感觉在退步",
      "正負數：努力為何常常感覺在退步",
      "Positive and Negative Numbers: Why Effort Often Feels Like Losing Ground",
    ),
    summary: t(
      "成绩单上的数字不变，脚下却一直在走——正负号只是把「相对基准的变化」写清楚了。",
      "成績單上的數字不變，腳下卻一直在走——正負號只是把「相對基準的變化」寫清楚了。",
      "The score on the report stays put while you keep moving; the sign simply records change relative to a baseline.",
    ),
    tags: [
      t("正负数", "正負數", "Signed numbers"),
      t("基准与参照", "基準與參照", "Baseline"),
      t("自我评估", "自我評估", "Self-evaluation"),
    ],
    concept: {
      topic: t(
        "正数、负数与零——用有符号的量描述「相对某个基准的方向」。",
        "正數、負數與零——用有符號的量描述「相對某個基準的方向」。",
        "Positive, negative and zero — signed quantities that encode direction relative to a baseline.",
      ),
      rule: t(
        "数轴上右为正、左为负；离基准越远，变化幅度越大。零代表「回到基准」。",
        "數軸上右為正、左為負；離基準越遠，變化幅度越大。零代表「回到基準」。",
        "On a number line, right is positive and left is negative; the further from the baseline, the larger the magnitude. Zero means returning to the baseline.",
      ),
      insight: t(
        "把「我退步了」写成负数，你会发现它描述的是基准，而不是你的能力。",
        "把「我退步了」寫成負數，你會發現它描述的是基準，而不是你的能力。",
        "Write \"I slipped\" as a negative number and you see it describes the baseline, not your ability.",
      ),
    },
    blueprint: {
      variable: t(
        "基准原点的位置（可左右拖动）、每一步的增减幅度、累计步数。",
        "基準原點的位置（可左右拖動）、每一步的增減幅度、累計步數。",
        "Position of the origin on the line, size of each step, and the running step count.",
      ),
      action: t(
        "拖动原点改变参照系，逐步增减推移小人，看它落在数轴的哪一侧。",
        "拖動原點改變參照系，逐步增減推移小人，看它落在數軸的哪一側。",
        "Drag the origin to change the frame of reference, then step the walker left or right and watch which side of zero it lands on.",
      ),
      feedback: t(
        "原点一移，同一段真实位移的读数立刻变号——分数不变，方向却翻转。",
        "原點一移，同一段真實位移的讀數立刻變號——分數不變，方向卻翻轉。",
        "Move the origin and the sign of the very same displacement flips: the amount is unchanged, the direction is not.",
      ),
      epiphany: t(
        "基准是选出来的。同样的努力，放在不同的基准前，可以是正数，也可以是负数。",
        "基準是選出來的。同樣的努力，放在不同的基準前，可以是正數，也可以是負數。",
        "The baseline is a choice. The same effort can read as positive or negative depending on where the zero line is drawn.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频里说「完全取决于你选定的基准原点」。这说明基准的作用是什么？",
          "影片裡說「完全取決於你選定的基準原點」。這說明基準的作用是什麼？",
          "The video says the reading depends entirely on the baseline you choose. What does the baseline determine?",
        ),
        options: l(
          [
            "它决定数值的大小",
            "它决定数值变成正数还是负数",
            "它决定数值是否为零",
            "它决定数轴的总长度",
          ],
          [
            "它決定數值的大小",
            "它決定數值變成正數還是負數",
            "它決定數值是否為零",
            "它決定數軸的總長度",
          ],
          [
            "It determines the size of the value",
            "It determines whether the value reads positive or negative",
            "It determines whether the value is zero",
            "It determines the total length of the number line",
          ],
        ),
        answer: 1,
        explain: t(
          "基准原点决定「零在哪里」，也就是决定哪些变化记为正、哪些记为负；数值本身的绝对大小由位移决定。",
          "基準原點決定「零在哪裡」，也就是決定哪些變化記為正、哪些記為負；數值本身的絕對大小由位移決定。",
          "The origin sets where zero sits, and therefore which changes are logged as positive and which as negative; the size of the change itself is fixed by the displacement.",
        ),
      },
      {
        stem: t(
          "按视频的说法，把「你一直在朝正方向大步走」放在一个不断右移的基准上，会看到什么？",
          "按影片的說法，把「你一直在朝正方向大步走」放在一個不斷右移的基準上，會看到什麼？",
          "If you keep walking in the positive direction while the baseline keeps sliding right, what do you see?",
        ),
        options: l(
          [
            "读数越来越大",
            "读数保持不变",
            "读数可能一直是负数",
            "读数必定等于零",
          ],
          [
            "讀數越來越大",
            "讀數保持不變",
            "讀數可能一直是負數",
            "讀數必定等於零",
          ],
          [
            "The reading grows without bound",
            "The reading stays the same",
            "The reading can stay negative",
            "The reading must equal zero",
          ],
        ),
        answer: 2,
        explain: t(
          "基准右移得比人走得快，每一步的位移就都是负的。这正是视频用来解释「努力却感觉在退步」的机制。",
          "基準右移得比人走得快，每一步的位移就都是負的。這正是影片用來解釋「努力卻感覺在退步」的機制。",
          "When the baseline slides right faster than the walker advances, every single step is negative. That is the mechanism the video uses to explain the feeling of losing ground.",
        ),
      },
      {
        stem: t(
          "视频结尾说「成绩单只是数字」。按这段讲解，应当如何理解一份成绩单？",
          "影片結尾說「成績單只是數字」。按這段講解，應當如何理解一份成績單？",
          "The video closes by saying a report card is only numbers. How should a report card be read, according to it?",
        ),
        options: l(
          [
            "它直接衡量一个人",
            "它必须结合被选定的基准一起读",
            "它只有及格与不及格两档",
            "它和努力程度完全无关",
          ],
          [
            "它直接衡量一個人",
            "它必須結合被選定的基準一起讀",
            "它只有及格與不及格兩檔",
            "它和努力程度完全無關",
          ],
          [
            "It measures a person directly",
            "It must be read together with the baseline it was set against",
            "It only has two levels: pass and fail",
            "It is entirely unrelated to effort",
          ],
        ),
        answer: 1,
        explain: t(
          "视频反复强调读数依赖基准。脱离基准去评价一个人，得到的是「位置」而非「变化」。",
          "影片反覆強調讀數依賴基準。脫離基準去評價一個人，得到的是「位置」而非「變化」。",
          "The video insists repeatedly that a reading depends on its baseline. Judging someone without one captures position rather than change.",
        ),
      },
    ],
  },

  "002": {
    title: t(
      "绝对值：真实世界从不看方向口号",
      "絕對值：真實世界從不看方向口號",
      "Absolute Value: The Real World Never Reads Directional Slogans",
    ),
    summary: t(
      "方向可以分左右，代价只论远近——绝对值把「做了多少」和「朝哪边」彻底分开。",
      "方向可以分左右，代價只論遠近——絕對值把「做了多少」和「朝哪邊」徹底分開。",
      "Direction splits left and right, but cost only counts distance: absolute value separates how much from which way.",
    ),
    tags: [
      t("绝对值", "絕對值", "Absolute value"),
      t("距离", "距離", "Distance"),
      t("外卖路线", "外賣路線", "Delivery routes"),
    ],
    concept: {
      topic: t(
        "绝对值——把一个带符号的量折回非负的距离。",
        "絕對值——把一個帶符號的量折回非負的距離。",
        "Absolute value — folding a signed quantity back onto a non-negative distance.",
      ),
      rule: t(
        "|a| = a（a ≥ 0），|a| = −a（a < 0）。绝对值只保留「离零多远」。",
        "|a| = a（a ≥ 0），|a| = −a（a < 0）。絕對值只保留「離零多遠」。",
        "|a| = a for a ≥ 0 and |a| = −a for a < 0. Absolute value keeps only the distance from zero.",
      ),
      insight: t(
        "情绪的强度可以用绝对值衡量：同样被惹怒，向左和向右是同一个量。",
        "情緒的強度可以用絕對值衡量：同樣被惹怒，向左和向右是同一個量。",
        "Emotional force can be measured with absolute value: anger to the left and anger to the right are the same quantity.",
      ),
    },
    blueprint: {
      variable: t(
        "位移的有符号大小、方向滑块、以及「代价」在方向上的折扣系数。",
        "位移的有符號大小、方向滑塊、以及「代價」在方向上的折扣係數。",
        "Signed size of a displacement, a direction dial, and how much the cost discounts by direction.",
      ),
      action: t(
        "把一辆车拖到数轴任意位置，实时读出它离目的地的绝对距离与剩余电量和路程的关系。",
        "把一輛車拖到數軸任意位置，即時讀出它離目的地的絕對距離與剩餘電量和路程的關係。",
        "Drag a delivery vehicle anywhere on the line and read its absolute distance to the drop-off, alongside the fuel it costs.",
      ),
      feedback: t(
        "车头朝左还是朝右，路程读数完全一样——但只要走过头，电量立刻开始反向消耗。",
        "車頭朝左還是朝右，路程讀數完全一樣——但只要走過頭，電量立刻開始反向消耗。",
        "Point the van left or right and the odometer reads the same, yet overshooting the target starts draining the battery.",
      ),
      epiphany: t(
        "方向可以分左右，代价只论远近——这就是绝对值在现实里的样子。",
        "方向可以分左右，代價只論遠近——這就是絕對值在現實裡的樣子。",
        "Direction comes in two, cost comes in one: that is what absolute value looks like outside the classroom.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频用外卖送餐举例：送餐员往东送三公里和往西送三公里，从路程看有什么不同？",
          "影片用外賣送餐為例：送餐員往東送三公里和往西送三公里，從路程看有什麼不同？",
          "The video uses delivery as an example: a rider heading east three kilometres and one heading west three kilometres — what differs by distance travelled?",
        ),
        options: l(
          [
            "往东耗电更少",
            "往西耗电更少",
            "两者的路程读数完全一样",
            "往西的距离变成负数",
          ],
          [
            "往東耗電更少",
            "往西耗電更少",
            "兩者的路程讀數完全一樣",
            "往西的距離變成負數",
          ],
          [
            "Going east costs less fuel",
            "Going west costs less fuel",
            "Both show exactly the same distance reading",
            "The westward distance becomes negative",
          ],
        ),
        answer: 2,
        explain: t(
          "绝对值把方向折掉，只留下位移的大小。往东三公里和往西三公里的绝对距离都是三。",
          "絕對值把方向折掉，只留下位移的大小。往東三公里和往西三公里的絕對距離都是三。",
          "Absolute value folds away the direction and keeps only the size. Three kilometres east and three kilometres west are both an absolute distance of three.",
        ),
      },
      {
        stem: t(
          "视频说「去掉所有方向的干扰，你踩在地上的真实步数」大于「获得奖励」。这说明绝对值度量的是什么？",
          "影片說「去掉所有方向的干擾，你踩在地上的真實步數」大於「獲得獎勵」。這說明絕對值度量的是什麼？",
          "The video says that stripping away direction leaves your real number of steps, which exceeds the reward. So what does absolute value measure?",
        ),
        options: l(
          [
            "方向",
            "速度",
            "离零多远（幅度）",
            "中间点",
          ],
          [
            "方向",
            "速度",
            "離零多遠（幅度）",
            "中間點",
          ],
          [
            "Direction",
            "Speed",
            "How far from zero (magnitude)",
            "The midpoint",
          ],
        ),
        answer: 2,
        explain: t(
          "绝对值就是「幅度」——离零有多远。视频用它说明现实里真正沉淀下来的，是幅度而非方向。",
          "絕對值就是「幅度」——離零有多遠。影片用它說明現實裡真正沉澱下來的，是幅度而非方向。",
          "Absolute value is magnitude: distance from zero. The video uses it to show that what accumulates in the real world is magnitude, not direction.",
        ),
      },
      {
        stem: t(
          "按视频的讲法，「两个人吵架，一个暴跳如雷，另一个冷战」在绝对值上是什么关系？",
          "按影片的講法，「兩個人吵架，一個暴跳如雷，另一個冷戰」在絕對值上是什麼關係？",
          "By the video's account, when two people argue and one explodes while the other goes silent, what is the relationship in absolute value?",
        ),
        options: l(
          [
            "暴跳如雷的值更大",
            "冷战的值更大",
            "两者的绝对值相同",
            "两者都不存在绝对值",
          ],
          [
            "暴跳如雷的值更大",
            "冷戰的值更大",
            "兩者的絕對值相同",
            "兩者都不存在絕對值",
          ],
          [
            "The outburst has the larger value",
            "The cold shoulder has the larger value",
            "Both have the same absolute value",
            "Neither has an absolute value at all",
          ],
        ),
        answer: 2,
        explain: t(
          "视频说方向看似一左一右，用绝对值衡量则完全一样——强度的绝对值不因朝向而变。",
          "影片說方向看似一左一右，用絕對值衡量則完全一樣——強度的絕對值不因朝向而變。",
          "The video notes the directions look like left and right, yet under absolute value they are identical: intensity does not change with orientation.",
        ),
      },
    ],
  },

  "003": {
    title: t(
      "数轴与时间：一次只采一个刻度",
      "數軸與時間：一次只採一個刻度",
      "The Number Line and Time: One Notch at a Time",
    ),
    summary: t(
      "把混乱压成一条线，庞杂的周末就不再压垮人——单位刻度让注意力回到眼前。",
      "把混亂壓成一條線，龐雜的週末就不再壓垮人——單位刻度讓注意力回到眼前。",
      "Flatten the clutter into a single line and an overwhelming weekend stops crushing you; the unit notch brings attention back to the present.",
    ),
    tags: [
      t("数轴", "數軸", "Number line"),
      t("单位刻度", "單位刻度", "Unit notch"),
      t("时间管理", "時間管理", "Time management"),
    ],
    concept: {
      topic: t(
        "数轴——在一维平面里同时处理所有数量与时刻。",
        "數軸——在一維平面裡同時處理所有數量與時刻。",
        "The number line — handling every quantity and moment inside a single one-dimensional plane.",
      ),
      rule: t(
        "单位刻度一旦确立，任意复杂的事务都能排进同一条时间线，一次只采一个刻度。",
        "單位刻度一旦確立，任意複雜的事務都能排進同一條時間線，一次只採一個刻度。",
        "Once the unit notch is fixed, arbitrarily complicated affairs can be laid on one timeline and taken one notch at a time.",
      ),
      insight: t(
        "让人崩溃的是任务本身压不垮人，没被放进刻度里的混乱才会。",
        "讓人崩潰的是任務本身壓不垮人，沒被放進刻度裡的混亂才會。",
        "What breaks people down is not the workload itself but the disorder that never gets placed on a scale.",
      ),
    },
    blueprint: {
      variable: t(
        "刻度长度（一周、一天或一小时）、任务块数量、每块任务的估算时长。",
        "刻度長度（一週、一天或一小時）、任務塊數量、每塊任務的估算時長。",
        "Length of one notch (a week, a day or an hour), the number of task blocks, and the estimated size of each block.",
      ),
      action: t(
        "把散乱的任务拖到时间线的刻度上，逐格确认「这一格只做这一件事」。",
        "把散亂的任務拖到時間線的刻度上，逐格確認「這一格只做這一件事」。",
        "Drag scattered tasks onto notches of the timeline and confirm, one notch at a time, that only one thing occupies each slot.",
      ),
      feedback: t(
        "任务一旦落进刻度，注意力占用从「整片混乱」缩小成一个具体的格。",
        "任務一旦落進刻度，注意力佔用從「整片混亂」縮小成一個具體的格。",
        "The moment a task lands on a notch, attention shrinks from a whole mass of chaos to one concrete square.",
      ),
      epiphany: t(
        "只要站在起点，把注意力锁定在眼前这一格的刻度上，庞大的未来就不需要被焦虑。",
        "只要站在起點，把注意力鎖定在眼前這一格的刻度上，龐大的未來就不需要被焦慮。",
        "Stand at the origin and lock attention onto the notch in front of you; the vast future stops being something to worry about.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频说数轴是「在一个二维平面里同时处理所有压力」的关键。它的关键作用是什么？",
          "影片說數軸是「在一個二維平面裡同時處理所有壓力」的關鍵。它的關鍵作用是什麼？",
          "The video calls the number line key to handling all the pressure inside a two-dimensional plane. What does it do?",
        ),
        options: l(
          [
            "把所有东西压扁到一条线上",
            "把所有东西按面积分类",
            "把时间切成等长的两半",
            "把数量换成百分比",
          ],
          [
            "把所有東西壓扁到一條線上",
            "把所有東西按面積分類",
            "把時間切成等長的兩半",
            "把數量換成百分比",
          ],
          [
            "It flattens everything onto a single line",
            "It sorts everything by area",
            "It splits time into two equal halves",
            "It converts quantities into percentages",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说数字系统绝不容许并排拥挤，于是把庞杂的一团强行排列成一条——维度降下来，压力就有了位置。",
          "影片說數字系統絕不容許並排擁擠，於是把龐雜的一團強行排列成一條——維度降下來，壓力就有了位置。",
          "The video says a numeric system refuses to let things sit side by side, so it forces the mass into a single line: with one dimension, pressure gains a position.",
        ),
      },
      {
        stem: t(
          "视频提到「单位程度」的确立。按这段讲解，单位刻度一旦固定，最直接的好处是什么？",
          "影片提到「單位程度」的確立。按這段講解，單位刻度一旦固定，最直接的好處是什麼？",
          "The video mentions the unit degree being established. Once the notch is fixed, what is the most direct benefit?",
        ),
        options: l(
          [
            "任务会自动全部完成",
            "你不必再为庞大的未来焦虑",
            "每个任务都变得毫不费力",
            "时间线不再需要刻度",
          ],
          [
            "任務會自動全部完成",
            "你不必再為龐大的未來焦慮",
            "每個任務都變得毫不費力",
            "時間線不再需要刻度",
          ],
          [
            "All tasks complete themselves",
            "You no longer have to worry about the vast future",
            "Every task becomes effortless",
            "The timeline stops needing notches",
          ],
        ),
        answer: 1,
        explain: t(
          "视频原话是「一旦确立，你就不需要再为庞大的未来而焦虑」。单位刻度把注意力收到眼前。",
          "影片原話是「一旦確立，你就不需要再為龐大的未來而焦慮」。單位刻度把注意力收到眼前。",
          "The video says outright that once it is established you need not worry about the vast future. The notch gathers attention onto the present.",
        ),
      },
      {
        stem: t(
          "视频建议把令人崩溃的周末待办事项排进时间线，然后「一次只采一个刻度」。这样做的直接效果是什么？",
          "影片建議把令人崩潰的週末待辦事項排進時間線，然後「一次只採一個刻度」。這樣做的直接效果是什麼？",
          "The video says to lay the crushing weekend list on the timeline and take one notch at a time. What is the direct effect?",
        ),
        options: l(
          [
            "待办事项会自动减少",
            "在庞大的混乱中也能条理清晰",
            "每件事的难度会下降",
            "时间会变长",
          ],
          [
            "待辦事項會自動減少",
            "在龐大的混亂中也能條理清晰",
            "每件事的難度會下降",
            "時間會變長",
          ],
          [
            "The to-do list shrinks on its own",
            "You stay orderly inside a great deal of confusion",
            "The difficulty of each item drops",
            "Time stretches",
          ],
        ),
        answer: 1,
        explain: t(
          "视频原话是「一次只采一个刻度，在庞大的混乱也能条理不紊」。减少的是混乱感，不是任务量。",
          "影片原話是「一次只採一個刻度，在龐大的混亂也能條理不紊」。減少的是混亂感，不是任務量。",
          "The video says that taking one notch at a time keeps you orderly amid great confusion. What shrinks is the confusion, not the workload.",
        ),
      },
    ],
  },

  "004": {
    title: t(
      "分数与分工：重新定义「单位一」",
      "分數與分工：重新定義「單位一」",
      "Fractions and Division of Labour: Redefining the Unit One",
    ),
    summary: t(
      "小组任务难分，多半是因为大家默认了同一个「单位」——换个基准，比例立刻成立。",
      "小組任務難分，多半是因為大家預設了同一個「單位」——換個基準，比例立刻成立。",
      "Splitting group work often fails because everyone assumes the same unit; change the baseline and the proportions fall into place.",
    ),
    tags: [
      t("分数", "分數", "Fractions"),
      t("单位一", "單位一", "Unit one"),
      t("团队协作", "團隊協作", "Teamwork"),
    ],
    concept: {
      topic: t(
        "分数——把整体重新定义成一个「单位一」，再按比例切分。",
        "分數——把整體重新定義成一個「單位一」，再按比例切分。",
        "Fractions — redefining the whole as a unit one and then cutting it by proportion.",
      ),
      rule: t(
        "分数的大小由「单位一」与所取部分共同决定；换了单位一，同一实际任务会得到不同的分数。",
        "分數的大小由「單位一」與所取部分共同決定；換了單位一，同一實際任務會得到不同的分數。",
        "A fraction's size depends on both the unit one and the part taken; change the unit one and the same real task yields a different fraction.",
      ),
      insight: t(
        "大小不一的零件，严丝合缝地拼在一起，照样能拼出满分的一整块。",
        "大小不一的零件，嚴絲合縫地拼在一起，照樣能拼出滿分的一整塊。",
        "Unequal parts fitted precisely together still assemble into a whole that earns full marks.",
      ),
    },
    blueprint: {
      variable: t(
        "单位一的定义、每位成员的实际投入时长、以及各人的擅长维度权重。",
        "單位一的定義、每位成員的實際投入時長、以及各人的擅長維度權重。",
        "How the unit one is defined, each member's actual hours, and the weight of each member's strengths.",
      ),
      action: t(
        "拖动「单位一」的分界线，看同一批任务在平均主义与比例分配下变成不同形状的拼图。",
        "拖動「單位一」的分界線，看同一批任務在平均主義與比例分配下變成不同形狀的拼圖。",
        "Drag the boundary that defines the unit one and watch the same set of tasks become different shaped puzzles under equal split versus proportional split.",
      ),
      feedback: t(
        "单位一一切到「每个人的实际贡献」，分数立刻不再相等——任务被真实属性重新定义。",
        "單位一一切到「每個人的實際貢獻」，分數立刻不再相等——任務被真實屬性重新定義。",
        "Once the unit one becomes each person's actual contribution, the fractions stop being equal; the task has been redefined by its real attributes.",
      ),
      epiphany: t(
        "放下死板的平均主义，用合适的比例搭积木，才有人不空转、才有满分的整块。",
        "放下死板的平均主義，用合適的比例搭積木，才有人不空轉、才有滿分的整塊。",
        "Drop rigid egalitarianism and build with proportions that fit, and nobody idles while the whole still comes out whole.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频说小组任务分不清，根源常常在于「单位一」没有重新定义。按这段讲解，应该怎么改？",
          "影片說小組任務分不清，根源常常在於「單位一」沒有重新定義。按這段講解，應該怎麼改？",
          "The video says group tasks split badly because the unit one was never redefined. According to it, how should you fix that?",
        ),
        options: l(
          [
            "把任务硬切成三等份",
            "让每个人先估算自己的用时，再据此重新定义单位一",
            "让组长一个人全包",
            "把难度大的任务直接删掉",
          ],
          [
            "把任務硬切成三等份",
            "讓每個人先估算自己的用時，再據此重新定義單位一",
            "讓組長一個人全包",
            "把難度大的任務直接刪掉",
          ],
          [
            "Cut the tasks into three equal parts by force",
            "Have each person estimate their hours, then redefine the unit one from that",
            "Let the group leader take everything",
            "Delete the hardest tasks outright",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说「卡死在绝对平均上，难度根本不一样」，所以要先了解真实投入，再据此重新定义单位。",
          "影片說「卡死在絕對平均上，難度根本不一樣」，所以要先了解真實投入，再據此重新定義單位。",
          "The video notes the split deadlocks on absolute equality even though the difficulty is not equal, so you measure real input first and redefine the unit from that.",
        ),
      },
      {
        stem: t(
          "视频中「单位一」被重新定义后，分数的意义发生了什么变化？",
          "影片中「單位一」被重新定義後，分數的意義發生了什麼變化？",
          "After the unit one is redefined in the video, what changes about what a fraction means?",
        ),
        options: l(
          [
            "它从「绝对数量」变成「相对比例」",
            "它从「相对比例」变成「绝对数量」",
            "它的分母失去意义",
            "它变成只能表达整数",
          ],
          [
            "它從「絕對數量」變成「相對比例」",
            "它從「相對比例」變成「絕對數量」",
            "它的分母失去意義",
            "它變成只能表達整數",
          ],
          [
            "It shifts from absolute quantity to relative proportion",
            "It shifts from relative proportion to absolute quantity",
            "Its denominator loses all meaning",
            "It can only express whole numbers",
          ],
        ),
        answer: 0,
        explain: t(
          "视频原话是「重新定义单位一……把整体精准地划分为灵活的比例」。单位一定下来，分数只描述占比。",
          "影片原話是「重新定義單位一……把整體精準地劃分為靈活的比例」。單位一定下來，分數只描述占比。",
          "The video says redefining the unit one divides the whole into flexible proportions. Once the unit is fixed, a fraction describes only a share.",
        ),
      },
      {
        stem: t(
          "视频用「大小不一的零件严丝合缝地拼在一起」作比喻。这个比喻想说明什么？",
          "影片用「大小不一的零件嚴絲合縫地拼在一起」作比喻。這個比喻想說明什麼？",
          "The video compares this to unequal parts fitted together perfectly. What is the point of the image?",
        ),
        options: l(
          [
            "团队成员必须完全一样",
            "合适的比例拼起来，仍能拼出满分的整块",
            "小零件没有价值",
            "拼图越碎越好",
          ],
          [
            "團隊成員必須完全一樣",
            "合適的比例拼起來，仍能拼出滿分的整塊",
            "小零件沒有價值",
            "拼圖越碎越好",
          ],
          [
            "Team members must be identical",
            "Properly proportioned parts still assemble into a whole worth full marks",
            "Small parts carry no value",
            "The more fragmented the puzzle the better",
          ],
        ),
        answer: 1,
        explain: t(
          "不平均不等于不好。比例合适时，差异反而让整体拼得更完整，这正是视频要传达的分工观。",
          "不平均不等於不好。比例合適時，差異反而讓整體拼得更完整，這正是影片要傳達的分工觀。",
          "Inequality is not automatically bad. With the right proportions the differences actually complete the whole, which is the division of labour the video argues for.",
        ),
      },
    ],
  },

  "005": {
    title: t(
      "根号：给不可避免的毛刺一个确定的名字",
      "根號：給不可避免的毛刺一個確定的名字",
      "Square Roots: Giving an Unavoidable Rough Edge a Definite Name",
    ),
    summary: t(
      "再完美的图形也有算不尽的小数——数学家给它扣上根号，把它当成长度照常使用。",
      "再完美的圖形也有算不盡的小數——數學家給它扣上根號，把它當成長度照常使用。",
      "Even a perfect figure carries decimals that never resolve; a mathematician pins a radical sign on them and uses them as lengths.",
    ),
    tags: [
      t("根号", "根號", "Square roots"),
      t("无限不循环小数", "無限不循環小數", "Irrational numbers"),
      t("理性边界", "理性邊界", "Limits of rationality"),
    ],
    concept: {
      topic: t(
        "根号——把一个算不尽的无理数，压缩成一个可以运算的符号。",
        "根號——把一個算不盡的無理數，壓縮成一個可以運算的符號。",
        "The radical sign — compressing an inexhaustible irrational number into a symbol you can compute with.",
      ),
      rule: t(
        "若 x² = a 且 x ≥ 0，则 x = √a；根号把无限小数压缩成一个可运算的整体。",
        "若 x² = a 且 x ≥ 0，則 x = √a；根號把無限小數壓縮成一個可運算的整體。",
        "If x² = a and x ≥ 0 then x = √a; the radical compresses an infinite decimal into a single computable quantity.",
      ),
      insight: t(
        "真正的理性是允许生活有不可消除的毛刺。",
        "真正的理性是允許生活有不可消除的毛刺。",
        "Real rationality allows life to keep its irreducible roughness.",
      ),
    },
    blueprint: {
      variable: t(
        "正方形的边长（可连续拖动）、展开的拼块数量、以及小数显示位数。",
        "正方形的邊長（可連續拖動）、展開的拼塊數量、以及小數顯示位數。",
        "Side length of the square (continuously draggable), the number of tiles unfolded, and the number of decimal places shown.",
      ),
      action: t(
        "拖动正方形边长，看对角线如何在算不尽的小数与一个确定的根号之间来回切换。",
        "拖動正方形邊長，看對角線如何在算不盡的小數與一個確定的根號之間來回切換。",
        "Drag the side length and watch the diagonal toggle between an endless decimal and one definite radical.",
      ),
      feedback: t(
        "小数位越加越乱，根号一扣就稳——符号的作用是把混乱压成一个可以继续运算的东西。",
        "小數位越加越亂，根號一扣就穩——符號的作用是把混亂壓成一個可以繼續運算的東西。",
        "More decimal places add more noise, while the radical restores stability: the symbol's job is to compress chaos into something you can keep calculating with.",
      ),
      epiphany: t(
        "完美的数字算进一切只会让你寸步难行；承认毛刺，它才是可用的长度。",
        "完美的數字算進一切只會讓你寸步難行；承認毛刺，它才是可用的長度。",
        "Chasing perfect numbers stalls you entirely; acknowledging the roughness is what makes the length usable.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频说「哪怕是最完美的几何图形，也自带无法消除的下限（毛刺）」。这里指的是什么？",
          "影片說「哪怕是最完美的幾何圖形，也自帶無法消除的下限（毛刺）」。這裡指的是什麼？",
          "The video says even the most perfect geometric figure carries an irreducible roughness. What does that mean here?",
        ),
        options: l(
          [
            "画图时的笔触误差",
            "对角线等长度会得到无限不循环小数",
            "圆周长无法测量",
            "正方形其实不是正方形",
          ],
          [
            "畫圖時的筆觸誤差",
            "對角線等長度會得到無限不循環小數",
            "圓周長無法測量",
            "正方形其實不是正方形",
          ],
          [
            "The wobble of a drawn line",
            "Certain lengths, such as a diagonal, give infinite non-repeating decimals",
            "A circle's circumference cannot be measured",
            "A square is not really square",
          ],
        ),
        answer: 1,
        explain: t(
          "视频举的正方形对角线就是例子：它的长度是一串永远算不尽的小数。",
          "影片舉的正方形對角線就是例子：它的長度是一串永遠算不盡的小數。",
          "The square's diagonal is the video's own example: its length is a decimal that never resolves.",
        ),
      },
      {
        stem: t(
          "视频说「面对这种毛刺，数学家坦然地给它扣上一个巨大的根号」。数学家这么做，得到的是什么？",
          "影片說「面對這種毛刺，數學家坦然地給它扣上一個巨大的根號」。數學家這麼做，得到的是什麼？",
          "The video says mathematicians frankly put a radical sign on such roughness. What does that buy them?",
        ),
        options: l(
          [
            "一个可以继续运算的确定长度",
            "把小数精确地写完",
            "证明这个长度是有理数",
            "让图形变得更圆",
          ],
          [
            "一個可以繼續運算的確定長度",
            "把小數精確地寫完",
            "證明這個長度是有理數",
            "讓圖形變得更圓",
          ],
          [
            "A definite length you can keep calculating with",
            "The decimal written out exactly to the end",
            "Proof that the length is rational",
            "A rounder figure",
          ],
        ),
        answer: 0,
        explain: t(
          "根号并没有消掉小数，它把无限小数压缩成一个可参与运算的符号，这就是「确定的长度」。",
          "根號並沒有消掉小數，它把無限小數壓縮成一個可參與運算的符號，這就是「確定的長度」。",
          "The radical does not erase the decimal; it compresses the endless decimal into a symbol that can join a calculation, which is what a definite length means.",
        ),
      },
      {
        stem: t(
          "视频结尾说「真正的理性是允许生活有不可消除的遗憾」。这句话在数学层面对应的是什么？",
          "影片結尾說「真正的理性是允許生活有不可消除的遺憾」。這句話在數學層面對應的是什麼？",
          "The video ends by saying true rationality allows life its irreducible regrets. What does that correspond to mathematically?",
        ),
        options: l(
          [
            "只用有理数计算",
            "把无理数排除在课程之外",
            "承认无理数存在并为它建立运算规则",
            "追求完美的圆周率",
          ],
          [
            "只用有理數計算",
            "把無理數排除在課程之外",
            "承認無理數存在並為它建立運算規則",
            "追求完美的圓周率",
          ],
          [
            "Do all arithmetic with rational numbers only",
            "Keep irrational numbers out of the syllabus",
            "Accept that irrationals exist and build rules for operating on them",
            "Chase a perfect value of pi",
          ],
        ),
        answer: 2,
        explain: t(
          "根号体系就是「为不可消除的毛刺建立运算规则」。承认它，才能继续用。",
          "根號體系就是「為不可消除的毛刺建立運算規則」。承認它，才能繼續用。",
          "The system of radicals is exactly a set of rules for operating on an irreducible roughness. Accepting it is what lets you keep going.",
        ),
      },
    ],
  },

  "006": {
    title: t(
      "科学计数法：把庞大基数压成一个小指数",
      "科學計數法：把龐大基數壓成一個小指數",
      "Scientific Notation: Compressing a Huge Base into a Small Exponent",
    ),
    summary: t(
      "多花 50 元和少付 8000 元，在庞大基数面前根本不是同一个量级——数量级决定感受。",
      "多花 50 元和少付 8000 元，在龐大基數面前根本不是同一個量級——數量級決定感受。",
      "An extra 50 and a discount of 8000 are not the same order of magnitude once the base is huge; order of magnitude governs the feeling.",
    ),
    tags: [
      t("科学计数法", "科學計數法", "Scientific notation"),
      t("数量级", "數量級", "Order of magnitude"),
      t("决策判断", "決策判斷", "Decision making"),
    ],
    concept: {
      topic: t(
        "科学计数法——用「尾数 × 10 的整数次幂」表示任意大小的数。",
        "科學計數法——用「尾數 × 10 的整數次冪」表示任意大小的數。",
        "Scientific notation — expressing any magnitude as a coefficient times an integer power of ten.",
      ),
      rule: t(
        "a = m × 10ⁿ（1 ≤ |m| < 10）。n 相同则数量级相同；n 差 1 意味着差十倍。",
        "a = m × 10ⁿ（1 ≤ |m| < 10）。n 相同則數量級相同；n 差 1 意味著差十倍。",
        "a = m × 10ⁿ with 1 ≤ |m| < 10. Equal exponents mean equal order of magnitude; exponents differing by one mean a factor of ten.",
      ),
      insight: t(
        "大脑从不做绝对差额的比较，它只对数量级的落差有反应。",
        "大腦從不做絕對差額的比較，它只對數量級的落差有反應。",
        "The brain never compares absolute differences; it reacts to gaps in order of magnitude.",
      ),
    },
    blueprint: {
      variable: t(
        "基数金额、附加费用、比例系数，以及数量级指数 n 的显示范围。",
        "基數金額、附加費用、比例係數，以及數量級指數 n 的顯示範圍。",
        "The base amount, the extra fee, the scale factor, and the visible range of the exponent n.",
      ),
      action: t(
        "拖动比例系数，看两个数量级如何在数轴上分开，并在尾数视图与指数视图之间切换。",
        "拖動比例係數，看兩個數量級如何在數軸上分開，並在尾數視圖與指數視圖之間切換。",
        "Drag the scale factor to watch two orders of magnitude separate on the line, and toggle between the mantissa view and the exponent view.",
      ),
      feedback: t(
        "指数每升一位，尾数只挪动一位小数——视觉上几乎不变，感受上却差十倍。",
        "指數每升一位，尾數只挪動一位小數——視覺上幾乎不變，感受上卻差十倍。",
        "Each rise of one in the exponent nudges the mantissa by a single decimal place: visually almost nothing, perceptually a factor of ten.",
      ),
      epiphany: t(
        "科学计数法强迫大脑忽略庞大基数的心理干扰，让你把目光锁定在前面的尾数上，看清真实比例。",
        "科學計數法強迫大腦忽略龐大基數的心理干擾，讓你把目光鎖定在前面的尾數上，看清真實比例。",
        "Scientific notation forces the mind past the psychological noise of a huge base and locks the eye onto the coefficient, where the true ratio lives.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频举的例子是：买 15 块的奶茶、付 5 块排队半小时，与随手勾选 50 块配件毫无波澜。为什么？",
          "影片舉的例子是：買 15 塊的奶茶、付 5 塊排隊半小時，與隨手勾選 50 塊配件毫無波瀾。為什麼？",
          "The video compares queuing half an hour for a 15-yuan drink with adding a 50-yuan accessory without blinking. Why?",
        ),
        options: l(
          [
            "因为配件的质量更好",
            "因为 50 块在庞大基数面前微不足道",
            "因为排队半小时更有价值",
            "因为两者的绝对差额一样",
          ],
          [
            "因為配件的品質更好",
            "因為 50 塊在龐大基數面前微不足道",
            "因為排隊半小時更有價值",
            "因為兩者的絕對差額一樣",
          ],
          [
            "Because the accessory is of better quality",
            "Because 50 is negligible next to a very large base",
            "Because queueing for half an hour is worth more",
            "Because the absolute differences are identical",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说「50 块明明是 5 块的十倍，在庞大基数面前却微不足道」。差别在数量级，不在绝对额。",
          "影片說「50 塊明明是 5 塊的十倍，在龐大基數面前卻微不足道」。差別在數量級，不在絕對額。",
          "The video says plainly that 50 is ten times 5 yet negligible against a huge base. The difference lives in order of magnitude, not absolute amount.",
        ),
      },
      {
        stem: t(
          "视频说「大脑从不做绝对差额的比较」。那么大脑实际比较的是什么？",
          "影片說「大腦從不做絕對差額的比較」。那���大腦實際比較的是什麼？",
          "The video says the brain never compares absolute differences. What does it actually compare?",
        ),
        options: l(
          [
            "数量级",
            "小数位数",
            "计算步骤的数量",
            "数字的总位数",
          ],
          [
            "數量級",
            "小數位數",
            "計算步驟的數量",
            "數字的總位數",
          ],
          [
            "Order of magnitude",
            "The number of decimal places",
            "The number of calculation steps",
            "The total digit count",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「原本的技术越庞大，就需要更强烈的刺激才能产生感觉」，所以起决定作用的是量级差。",
          "影片說「原本的技術越龐大，就需要更強烈的刺激才能產生感覺」，所以起決定作用的是量級差。",
          "The video argues that the larger the base, the stronger the stimulus needed to register a feeling, so the gap in order of magnitude is what counts.",
        ),
      },
      {
        stem: t(
          "按视频的说法，科学计数法为什么能让人看清真实比例？",
          "按影片的說法，科學計數法為什麼能讓人看清真實比例？",
          "According to the video, why does scientific notation let you see the true proportion?",
        ),
        options: l(
          [
            "它把所有数字都放大",
            "它把庞大基数打包压缩成一个小指数，强迫注意力落在尾数上",
            "它保留了完整的十进制小数",
            "它把两个数字合并成一个",
          ],
          [
            "它把所有數字都放大",
            "它把龐大基數打包壓縮成一個小指數，強迫注意力落在尾數上",
            "它保留了完整的十進制小數",
            "它把兩個數字合併成一個",
          ],
          [
            "It magnifies every number",
            "It compresses the huge base into a small exponent and forces attention onto the coefficient",
            "It preserves the full decimal expansion",
            "It merges the two numbers into one",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说这个动作「强迫大脑忽略庞大基数的心理干扰」，注意力被钉在前面的尾数上，比例因此可见。",
          "影片說這個動作「強迫大腦忽略龐大基數的心理干擾」，注意力被釘在前面的尾數上，比例因此可見。",
          "The video says the move forces the mind to ignore the psychological interference of a huge base, pinning attention on the coefficient so the ratio becomes visible.",
        ),
      },
    ],
  },

  "007": {
    title: t(
      "质因数分解：把大山拆回不可分的碎片",
      "質因數分解：把大山拆回不可分的碎片",
      "Prime Factorisation: Taking the Mountain Back to Its Pieces",
    ),
    summary: t(
      "焦虑来自把难题当成一块整体——顺着纹理一刀切下去，它就变成几个可单独解决的碎片。",
      "焦慮來自把難題當成一塊整體——順著紋理一刀切下去，它就變成幾個可單獨解決的碎片。",
      "Anxiety comes from treating a hard problem as one lump; cut along its grain and it becomes pieces you can solve one by one.",
    ),
    tags: [
      t("质因数分解", "質因數分解", "Prime factorisation"),
      t("结构分析", "結構分析", "Structural analysis"),
      t("任务拆解", "任務拆解", "Task breakdown"),
    ],
    concept: {
      topic: t(
        "质因数分解——把一个整数拆成不可再分的质数之积。",
        "質因數分解——把一個整數拆成不可再分的質數之積。",
        "Prime factorisation — taking an integer apart into a product of primes that cannot be split further.",
      ),
      rule: t(
        "每个大于 1 的整数都能唯一地写成若干质数的乘积（如 72 = 2³ × 3²）。",
        "每個大於 1 的整數都能唯一地寫成若干質數的乘積（如 72 = 2³ × 3²）。",
        "Every integer above one has a unique expression as a product of primes, for instance 72 = 2³ × 3².",
      ),
      insight: t(
        "当你把问题还原为不能再拆的底层事实，虚张声势的压迫感就会消失。",
        "當你把問題還原為不能再拆的底層事實，虛張聲勢的壓迫感就會消失。",
        "Once a problem is reduced to facts that cannot be split further, its inflated sense of threat disappears.",
      ),
    },
    blueprint: {
      variable: t(
        "待分解整数、分解深度上限、以及每一步可尝试的除数范围。",
        "待分解整數、分解深度上限、以及每一步可嘗試的除數範圍。",
        "The integer to be factored, the maximum depth of the tree, and the range of divisors tried at each step.",
      ),
      action: t(
        "拖动一个整数进入分解器，逐层点击可试的除数，看分解树一层层展开到质数叶子。",
        "拖動一個整數進入分解器，逐層點擊可試的除數，看分解樹一層層展開到質數葉子。",
        "Drag an integer into the factoriser and click candidate divisors layer by layer, watching the tree unfold to its prime leaves.",
      ),
      feedback: t(
          "每除掉一个因子，剩下的数字都更小、更具体——「坚不可摧」的整块逐渐露出原本的结构。",
        "每除掉一個因子，剩下的數字都更小、更具體——「堅不可摧」的整塊逐漸露出原本的結構。",
        "Each factor removed leaves a smaller, more specific number, and the supposedly solid lump reveals its actual structure.",
      ),
      epiphany: t(
        "别再去推那座叫做「期末考」的大山了——它只是几样客观碎片未经透视的组合。",
        "別再去推那座叫做「期末考」的大山了——它只是幾樣客觀碎片未經透視的組合。",
        "Stop pushing the mountain called the final exam; it is only a few objective fragments seen without perspective.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频说「困难往往裹着这恐惧与情绪造因」。这里的「造因」指的是什么？",
          "影片說「困難往往裹著這恐懼與情緒造因」。這裡的「造因」指的是什麼？",
          "The video says difficulty is usually wrapped in fear and emotional causes. What are these causes?",
        ),
        options: l(
          [
            "构成这个整数的那些质数",
            "人对它的恐惧感本身",
            "老师的评分标准",
            "任务的截止日期",
          ],
          [
            "構成這個整數的那些質數",
            "人對它的恐懼感本身",
            "老師的評分標準",
            "任務的截止日期",
          ],
          [
            "The prime numbers that compose the integer",
            "The fear itself that a person attaches to it",
            "The teacher's grading standard",
            "The task's deadline",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说这种假象会让人误以为那是一个单一的整体，从而无从下刀。恐惧本身才是那层壳。",
          "影片說這種假象會讓人誤以為那是一個單一的整體，從而無從下刀。恐懼本身才是那層殼。",
          "The video says the illusion makes it look like one indivisible lump, leaving nowhere to start. The fear is the shell.",
        ),
      },
      {
        stem: t(
          "按视频的说法，把 72 质因数分解后得到什么结构？",
          "按影片的說法，把 72 質因數分解後得到什麼結構？",
          "According to the video, what structure does factorising 72 produce?",
        ),
        options: l(
          [
            "2 × 36",
            "8 × 9",
            "2³ × 3²",
            "6 × 12",
          ],
          [
            "2 × 36",
            "8 × 9",
            "2³ × 3²",
            "6 × 12",
          ],
          [
            "2 × 36",
            "8 × 9",
            "2³ × 3²",
            "6 × 12",
          ],
        ),
        answer: 2,
        explain: t(
          "视频的思路是拆到不能再拆为止：72 先除 2 得 36、18、9，再拆 9 得 3 × 3，最后是 2 × 2 × 2 × 3 × 3。",
          "影片的思路是拆到不能再拆為止：72 先除 2 得 36、18、9，再拆 9 得 3 × 3，最後是 2 × 2 × 2 × 3 × 3。",
          "The video splits until nothing remains to split: 72 divided by 2 gives 36, 18, 9; then 9 gives 3 × 3, ending at 2 × 2 × 2 × 3 × 3.",
        ),
      },
      {
        stem: t(
          "视频说「每一个碎片都能画作可以单独解决的具体动作」。这句话为什么重要？",
          "影片說「每一個碎片都能畫作可以單獨解決的具體動作」。這句話為什麼重要？",
          "The video says each fragment can be turned into a concrete action solved on its own. Why does that matter?",
        ),
        options: l(
          [
            "因为碎片比整体更小更好看",
            "因为可单独解决意味着可以立刻开始行动",
            "因为碎片可以省略不写",
            "因为整体本来就不可解",
          ],
          [
            "因為碎片比整體更小更好看",
            "因為可單獨解決意味著可以立刻開始行動",
            "因為碎片可以省略不寫",
            "因為整體本來就不可解",
          ],
          [
            "Because fragments are smaller and prettier than the whole",
            "Because individually solvable means you can start acting right away",
            "Because fragments can be left unwritten",
            "Because the whole was never solvable to begin with",
          ],
        ),
        answer: 1,
        explain: t(
          "压迫感来自「无从下手」，而可单独解决的碎片立刻提供可以动手的落点，焦虑随之退去。",
          "壓迫感來自「無從下手」，而可單獨解決的碎片立刻提供可以動手的落點，焦慮隨之退去。",
          "The pressure comes from not knowing where to begin; a fragment you can solve alone hands you an immediate starting point, and the anxiety recedes.",
        ),
      },
    ],
  },

  "009": {
    title: t(
      "最小公倍数：不同频率的系统如何自发同步",
      "最小公倍數：不同頻率的系統如何自發同步",
      "Least Common Multiple: How Systems of Different Rates Synchronise on Their Own",
    ),
    summary: t(
      "高效的协作不靠强行对齐节拍——各自按自己的频率走，在最小公倍数处自然会合。",
      "高效的協作不靠強行對齊節拍——各自按自己的頻率走，在最小公倍數處自然會合。",
      "Effective collaboration does not force everyone onto one beat; each keeps its own rate and meets at the least common multiple.",
    ),
    tags: [
      t("最小公倍数", "最小公倍數", "Least common multiple"),
      t("自发同步", "自發同步", "Spontaneous synchronisation"),
      t("系统协作", "系統協作", "System collaboration"),
    ],
    concept: {
      topic: t(
        "最小公倍数——两个周期序列重新对齐所需的最小公共时长。",
        "最小公倍數——兩個週期序列重新對齊所需的最小公共時長。",
        "The least common multiple — the smallest span after which two periodic sequences line up again.",
      ),
      rule: t(
        "取两数的最小公倍数即得重新会合的时点；如 4 与 16 的最小公倍数为 16。",
        "取兩數的最小公倍數即得重新會合的時點；如 4 與 16 的最小公倍數為 16。",
        "The least common multiple gives the moment the two align again; for 4 and 16 that is 16.",
      ),
      insight: t(
        "协作不必在日常琐事里强求步步对齐，各自算好自己的节拍就够。",
        "協作不必在日常瑣事裡強求步步對齊，各自算好自己的節拍就夠。",
        "Collaboration need not align step by step in everyday matters; each side only has to keep its own count.",
      ),
    },
    blueprint: {
      variable: t(
        "两条轨道各自的周期长度、初始相位差、以及时间轴的推进速度。",
        "兩條軌道各自的週期長度、初始相位差、以及時間軸的推進速度。",
        "The period of each of two tracks, their initial phase offset, and the speed of the time axis.",
      ),
      action: t(
        "分别拖动两条轨道的周期长度，看着两个落点在数轴上何时第一次精确交错。",
        "分別拖動兩條軌道的週期長度，看著兩個落點在數軸上何時第一次精確交錯。",
        "Drag the period of each track and watch the two markers on the line cross for the first time.",
      ),
      feedback: t(
        "在最小公倍数之前，两者总是错开；到达那一格的瞬间同时落下。",
        "在最小公倍數之前，兩者總是錯開；到達那一格的瞬間同時落下。",
        "Before the least common multiple the two never coincide; at that instant they land together.",
      ),
      epiphany: t(
        "各自走自己的节奏，精算好节拍，系统会自己完成同步。",
        "各自走自己的節奏，精算好節拍，系統會自己完成同步。",
        "Keep your own rhythm, count carefully, and the system synchronises itself.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频举例：一条轨道周期是 4，另一条是 16。它们的最小公倍数是多少？",
          "影片舉例：一條軌道週期是 4，另一條是 16。它們的最小公倍數是多少？",
          "The video gives one track a period of 4 and the other 16. What is their least common multiple?",
        ),
        options: l(
          ["4", "8", "12", "16"],
          ["4", "8", "12", "16"],
          ["4", "8", "12", "16"],
        ),
        answer: 3,
        explain: t(
          "4 与 16 都在 16 处回到起点，最早的公共对齐点是 16。",
          "4 與 16 都在 16 處回到起點，最早的公共對齊點是 16。",
          "Both 4 and 16 return to their starting point at 16, and no earlier span is common to both.",
        ),
      },
      {
        stem: t(
          "视频说「系统就必须要强行同一步调」是直觉的判断。按数学规律，正确结论是什么？",
          "影片說「系統就必須要強行同一步調」是直覺的判斷。按數學規律，正確結論是什麼？",
          "The video says intuition insists a system must be forced into one shared step. What does the mathematical rule actually say?",
        ),
        options: l(
          [
            "必须完全同步才能协作",
            "不必强行同步，各自按自己的频率走即可",
            "必须先取平均周期",
            "只有周期相同时才会同步",
          ],
          [
            "必須完全同步才能協作",
            "不必強行同步，各自按自己的頻率走即可",
            "必須先取平均週期",
            "只有週期相同時才會同步",
          ],
          [
            "Full synchronisation is required for collaboration",
            "Forced synchronisation is unnecessary; each rate can proceed on its own",
            "The periods must first be averaged",
            "Synchronisation only happens when the periods are identical",
          ],
        ),
        answer: 1,
        explain: t(
          "视频原话是「数学规律说不必如此」，最小公倍数保证了最终的对齐。",
          "影片原話是「數學規律說不必如此」，最小公倍數保證了最終的對齊。",
          "The video says outright that the mathematical rule says otherwise, and the least common multiple guarantees the eventual alignment.",
        ),
      },
      {
        stem: t(
          "视频把自发同步比作「频率相依的节拍器」。这个比喻强调的是什么？",
          "影片把自發同步比作「頻率相依的節拍器」。這個比喻強調的是什麼？",
          "The video compares spontaneous synchronisation to coupled metronomes. What does the image stress?",
        ),
        options: l(
          [
            "系统需要外部指令强制对齐",
            "相互依赖的节拍会在特定节点上自然对齐",
            "节拍器的速度完全随机",
            "同步之后就再也不能改变",
          ],
          [
            "系統需要外部指令強制對齊",
            "相互依賴的節拍會在特定節點上自然對齊",
            "節拍器的速度完全隨機",
            "同步之後就再也不能改變",
          ],
          [
            "The system needs an external command to force alignment",
            "Mutually dependent beats align themselves at particular points",
            "Metronome speeds are entirely random",
            "Once synchronised they can never change again",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说它们「就能在特定节点上正确地契合」，靠的是相互依赖，而不是外部命令。",
          "影片說它們「就能在特定節點上正確地契合」，靠的是相互依賴，而不是外部命令。",
          "The video says they fit together correctly at particular points, and the mechanism is mutual dependence rather than an external command.",
        ),
      },
    ],
  },

  "010": {
    title: t(
      "纳什均衡：人际冷战的底层逻辑",
      "納什均衡：人際冷戰的底層邏輯",
      "Nash Equilibrium: The Underlying Logic of a Human Cold War",
    ),
    summary: t(
      "两个人都聪明地防守，结果是把关系锁死在最差的位置——先开口的那方风险最大。",
      "兩個人都聰明地防守，結果是把關係鎖死在最差的位置——先開口的那方風險最大。",
      "Two clever people both playing defence lock the relationship into its worst position, and the one who speaks first carries the most risk.",
    ),
    tags: [
      t("纳什均衡", "納什均衡", "Nash equilibrium"),
      t("博弈", "博弈", "Game theory"),
      t("沟通成本", "溝通成本", "Cost of communication"),
    ],
    concept: {
      topic: t(
        "纳什均衡——任何一方单方面改变策略都会让自己处境变差的状态。",
        "納什均衡——任何一方單方面改變策略都會讓自己處境變差的狀態。",
        "A Nash equilibrium — a state where unilaterally changing your strategy would leave you worse off.",
      ),
      rule: t(
        "在纳什均衡里，谁先单方面改变主意谁承担全部风险；双方都在等待，于是谁都不动。",
        "在納什均衡裡，誰先單方面改變主意誰承擔全部風險；雙方都在等待，於是誰都不動。",
        "Within a Nash equilibrium whoever changes their mind alone bears all the risk; both sides wait, so neither moves.",
      ),
      insight: t(
        "把具體責任全部数学规律彻底锁死——没人敢先动，冷战就成了唯一稳定解。",
        "把具體責任全部數學規律徹底鎖死——沒人敢先動，冷戰就成了唯一穩定解。",
        "The mathematics locks everyone in place, so nobody dares move first and the cold war becomes the only stable solution.",
      ),
    },
    blueprint: {
      variable: t(
        "双方各自的策略（先开口 / 沉默）、道歉的收益与代价、以及「已读不回」的概率。",
        "雙方各自的策略（先開口 / 沉默）、道歉的收益與代價、以及「已讀不回」的機率。",
        "Each side's strategy (speak first or stay silent), the benefit and cost of apologising, and the probability of being left on read.",
      ),
      action: t(
        "分别切换双方策略，看博弈树的分叉怎样收敛到那个谁都不想先动的死局。",
        "分別切換雙方策略，看博弈樹的分叉怎樣收斂到那個誰都不想先動的結局。",
        "Switch each side's strategy and watch the branches of the game tree converge on the outcome nobody wants to enter first.",
      ),
      feedback: t(
        "双方都沉默时状态最稳定，也最糟——稳定不等于好，只是没有人敢单方面离开。",
        "雙方都沉默時狀態最穩定，也最糟——穩定不等於好，只是沒有人敢單方面離開。",
        "Mutual silence is the most stable and the worst state at once: stable is not the same as good, only nobody dares leave alone.",
      ),
      epiphany: t(
        "解开的钥匙不在博弈内部——需要有人主动承担打破均衡的风险，并让代价足够小。",
        "解開的鑰匙不在博弈內部——需要有人主動承擔打破均衡的風險，並讓代價足夠小。",
        "The way out is not inside the game: someone has to take the risk of breaking the equilibrium and make the cost small enough to bear.",
      ),
      status: t(
        "交互蓝图 · 待开发",
        "互動藍圖 · 待開發",
        "Interaction blueprint · to be developed",
      ),
    },
    quiz: [
      {
        stem: t(
          "视频里说「双方同时开口道歉」是理想状态。按这段讲解，为什么现实中很少发生？",
          "影片裡說「雙方同時開口道歉」是理想狀態。按這段講解，為什麼現實中很少發生？",
          "The video calls mutual apologies the ideal outcome. Why, according to it, does it rarely happen in practice?",
        ),
        options: l(
          [
            "因为两人都觉得对方应该先道歉",
            "因为都怕自己先开口会遭报应，于是都选择沉默",
            "因为道歉会破坏关系",
            "因为没有人看得懂道歉",
          ],
          [
            "因為兩人都覺得對方應該先道歉",
            "因為都怕自己先開口會遭報應，於是都選擇沉默",
            "因為道歉會破壞關係",
            "因為沒有人看得懂道歉",
          ],
          [
            "Because each expects the other to apologise first",
            "Because both fear retribution for speaking first and so both stay silent",
            "Because an apology would ruin the relationship",
            "Because nobody understands an apology",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说「你的直觉会报警：如果我先低头，对方却已读不回呢」，单方面先开口的风险让人退回防守。",
          "影片說「你的直覺會報警：如果我先低頭，對方卻已讀不回呢」，單方面先開口的風險讓人退回防守。",
          "The video says intuition alarms you: what if I soften first and they simply read it and never reply? The risk of moving alone sends both back into defence.",
        ),
      },
      {
        stem: t(
          "按视频的解释，「先低头」的一方可能遭遇什么？这在博弈里叫什么？",
          "按影片的解釋，「先低頭」的一方可能遭遇什麼？這在博弈裡叫什麼？",
          "According to the video, what can happen to whoever softens first, and what is that called in game theory?",
        ),
        options: l(
          [
            "被尊重；叫占优策略",
            "被无视甚至遭报应；叫单方面亏损",
            "被奖励；叫共同收益",
            "没有后果；叫零和",
          ],
          [
            "被尊重；叫占優策略",
            "被無視甚至遭報應；叫單方面虧損",
            "被獎勵；叫共同收益",
            "沒有後果；叫零和",
          ],
          [
            "They are respected; it is a dominant strategy",
            "They are ignored or even punished; it is a one-sided loss",
            "They are rewarded; it is a mutual gain",
            "Nothing happens; it is zero-sum",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说「单方面沦为最大的输家」，这就是先动者独自承担风险的那一边。",
          "影片說「單方面淪為最大的輸家」，這就是先動者獨自承擔風險的那一邊。",
          "The video says the one who moves alone becomes the biggest loser, which is the side that carries the risk by itself.",
        ),
      },
      {
        stem: t(
          "视频说处于这种状态时「没有人敢单方面改变主意」。用纳什均衡的语言，这描述的是什么？",
          "影片說處於這種狀態時「沒有人敢單方面改變主意」。用納什均衡的語言，這描述的是什麼？",
          "The video says nobody dares change their mind alone. In the language of Nash equilibrium, what does that describe?",
        ),
        options: l(
          [
            "双方都完全满意当前状态",
            "任何一方单方面改变策略都会让自己更差，所以策略都不变",
            "双方轮流改变策略",
            "这个状态无法被打破",
          ],
          [
            "雙方都完全滿意當前狀態",
            "任何一方單方面改變策略都會讓自己更差，所以策略都不變",
            "雙方輪流改變策略",
            "這個狀態無法被打破",
          ],
          [
            "Both parties are perfectly happy with the state",
            "Any unilateral change would leave the changer worse off, so neither strategy moves",
            "The two sides take turns changing strategy",
            "The state cannot be broken at all",
          ],
        ),
        answer: 1,
        explain: t(
          "这正是纳什均衡的定义：单方面偏离只会让自己处境更差，于是双方都停在原处。",
          "這正是納什均衡的定義：單方面偏離只會讓自己處境更差，於是雙方都停在原處。",
          "This is the definition of a Nash equilibrium: deviating alone only hurts the deviator, so both sides stay put.",
        ),
      },
    ],
  },
};

/**
 * 取一节课的编辑文案。
 *
 * 查找顺序：主表 ``EDITORIAL`` → 增量分卷 ``course-editorial-011-020``。
 * 这样 ``001–010`` 的文案一行不动，新增课程走独立文件。
 *
 * @param no 三位编号
 */
export function getEditorial(no) {
  const entry = EDITORIAL[no] ?? INCREMENTAL[no];
  if (!entry) {
    throw new Error(`缺少课程文案：${no}`);
  }
  return entry;
}

/** 全部编号。 */
export function editorialNumbers() {
  return [...new Set([...Object.keys(EDITORIAL), ...Object.keys(INCREMENTAL)])].sort();
}
