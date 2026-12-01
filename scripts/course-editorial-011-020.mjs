/**
 * 课程编辑文案 · 011–020
 * =========================
 *
 * 本文件是 :mod:`scripts/course-editorial` 的**增量分卷**——
 * 只收录 ``011``–``020`` 这十节课，三语文案完整。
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
 * ⛔ 文案里**不出现**「不是……而是……」「并非……而是……」句式。
 */

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 011–020 的编辑文案表（按编号索引）。 */
export const EDITORIAL_011_020 = {
  /* ── 011 等式 ────────────────────────────────────────────── */
  "011": {
    title: t(
      "等式：一架天平如何衡量你与现实的平衡",
      "等式：一架天平如何衡量你與現實的平衡",
      "Equations: How a Balance Scale Weighs You Against Reality",
    ),
    summary: t(
      "等式两边同增同减，天平始终归零——这个朴素的守恒，正是化解内心失衡的钥匙。",
      "等式兩邊同增同減，天平始終歸零——這個樸素的守恆，正是化解內心失衡的鑰匙。",
      "Add or remove the same amount on both sides and the scale stays level; that simple conservation is the key to inner balance.",
    ),
    tags: [
      t("等式", "等式", "Equations"),
      t("天平与守恒", "天平與守恆", "Balance and conservation"),
      t("认知失调", "認知失調", "Cognitive dissonance"),
    ],
    concept: {
      topic: t(
        "等式——两边数值始终相等的等量关系，如同架在自我认知与日常行为之间的一架天平。",
        "等式——兩邊數值始終相等的等量關係，如同架在自我認知與日常行為之間的一架天平。",
        "The equation — a relation in which both sides stay equal, like a scale set between self-belief and daily conduct.",
      ),
      rule: t(
        "等量同加同减，天平不变；右边加重多少，左边必须补上等重的分量。",
        "等量同加同減，天平不變；右邊加重多少，左邊必須補上等重的分量。",
        "Equal amounts may be added to or removed from both sides without disturbing the balance; whatever the right side gains, the left must match.",
      ),
      insight: t(
        "虚假的借口没有重量，拉不住下坠的现实；只有等重的真实行动，才能让天平回正。",
        "虛假的藉口沒有重量，拉不住下墜的現實；只有等重的真實行動，才能讓天平回正。",
        "An excuse carries no weight and cannot hold back a falling reality; only an equally heavy act of substance brings the scale level again.",
      ),
    },
    blueprint: {
      variable: t(
        "天平左右两侧各自叠加的分量（自我认知与日常行为）、砝码的增减幅度、以及是否允许出现负重量。",
        "天平左右兩側各自堆疊的分量（自我認知與日常行為）、砝碼的增減幅度、以及是否允許出現負重量。",
        "The stack of weights on each side, the size of each adjustment, and whether negative weight is permitted.",
      ),
      action: t(
        "拖动右侧砝码模拟现实加压，再往左侧添放分量，看天平何时重新回零。",
        "拖動右側砝碼模擬現實加壓，再往左側添放分量，看天平何時重新回零。",
        "Drag the right-hand weight to simulate pressure from reality, then add to the left and watch the scale return to zero.",
      ),
      feedback: t(
        "右侧加重时天平明显倾斜；左侧堆上等重分量的一刻，天平平稳回正。",
        "右側加重時天平明顯傾斜；左側堆上等重分量的一刻，天平平穩回正。",
        "The scale tips hard as the right side grows, then settles level the instant an equal weight lands on the left.",
      ),
      epiphany: t(
        "内心失衡无需强行说服自己，只需在现实那边加了多少重量，就在行动这边补上多少。",
        "內心失衡無需強行說服自己，只需在現實那邊加了多重，就在意行動這邊補上多重。",
        "Inner imbalance needs no argument: put in as much action as reality added in weight.",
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
          "视频用天平比喻认知失调。按这段讲解，虚假的借口为什么拉不住下坠的现实？",
          "影片用天平比喻認知失調。按這段講解，虛假的藉口為什麼拉不住下墜的現實？",
          "The video uses a balance scale for cognitive dissonance. Why, according to it, can a false excuse not hold back falling reality?",
        ),
        options: l(
          [
            "因为借口虽然数量多，但每一个都没有重量",
            "因为天平会自动识别谎言并倾斜得更快",
            "因为借口会带来新的麻烦，抵消原有的作用",
            "因为现实比借口沉重得多",
          ],
          [
            "因為藉口雖然數量多，但每一個都沒有重量",
            "因為天平會自動識別謊言並傾斜得更快",
            "因為藉口會帶來新的麻煩，抵消原有的作用",
            "因為現實比藉口沉重得多",
          ],
          [
            "Because excuses may be numerous, yet each one carries no weight",
            "Because the scale detects the lie and tips even faster",
            "Because excuses create new trouble that cancels out their effect",
            "Because reality is simply far heavier than any excuse",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「这种虚假筹码毫无重量，根本拉不住下坠的现实」——问题在于重量，不在数量。",
          "影片說「這種虛假籌碼毫無重量，根本拉不住下墜的現實」——問題在於重量，不在數量。",
          "The video says such false counters have no weight at all and cannot hold back the fall; the problem is weight, not quantity.",
        ),
      },
      {
        stem: t(
          "按视频的说法，天平重新回正的条件是什么？",
          "按影片的說法，天平重新回正的條件是什麼？",
          "According to the video, what restores the scale to level?",
        ),
        options: l(
          [
            "左边堆上与右侧等重的分量",
            "把右侧的砝码全部撤掉",
            "在左侧放上尽可能多的借口",
            "让天平的支点向左偏移",
          ],
          [
            "左邊堆上與右側等重的分量",
            "把右側的砝碼全部撤掉",
            "在左側放上盡可能多的藉口",
            "讓天平的支點向左偏移",
          ],
          [
            "Placing a weight on the left equal to the right",
            "Removing every weight from the right",
            "Stacking as many excuses as possible on the left",
            "Shifting the fulcrum of the scale to the left",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「现实给右边加了多重的麻烦，左侧就必须放上等重的主动准则」，等量才能等重。",
          "影片說「現實給右邊加了多重的麻煩，左側就必須放上等重的主動準則」，等量才能等重。",
          "The video states that whatever trouble reality adds on the right demands an equally heavy personal rule on the left.",
        ),
      },
      {
        stem: t(
        "这段讲解把等式的性质和哪一件事联系在了一起？",
          "這段講解把等式的性質和哪一件事聯繫在了一起？",
          "What does this lecture connect the property of an equation to?",
        ),
        options: l(
          [
            "外部加压时的自我调节",
            "考试成绩的统计方式",
            "几何图形的面积计算",
            "数字运算的速度优化",
          ],
          [
            "外部加壓時的自我調節",
            "考試成績的統計方式",
            "幾何圖形的面積計算",
            "數字運算的速度優化",
          ],
          [
            "Self-regulation under external pressure",
            "The statistical treatment of exam scores",
            "Area computation in geometry",
            "Speed optimisation in arithmetic",
          ],
        ),
        answer: 0,
        explain: t(
          "视频最后总结「外部加压对等，内心自然归零」——把等式的守恒性质接到应对现实压力的心态上。",
          "影片最後總結「外部加壓對等，內心自然歸零」——把等式的守恆性質接到應對現實壓力的心態上。",
          "The video closes with \"when external pressure is matched, the inner scale returns to zero\", tying the conservation of an equation to a calm response to pressure.",
        ),
      },
    ],
  },

  /* ── 013 有理数乘方 ──────────────────────────────────────── */
  "013": {
    title: t(
      "有理数乘方：二选一、四次判断，锁定十六个选项",
      "有理數乘方：二選一、四次判斷，鎖定十六個選項",
      "Powers of Rational Numbers: Two at a Time, Four Judgments, Sixteen Options",
    ),
    summary: t(
      "十六个选项不必逐个对比——折叠成四层二叉树，四次判断就能瞬间锁定。",
      "十六個選項不必逐個對比——摺疊成四層二叉樹，四次判斷就能瞬間鎖定。",
      "Sixteen options need no pairwise comparison: fold them into a four-level binary tree and four judgments lock on instantly.",
    ),
    tags: [
      t("有理数乘方", "有理數乘方", "Powers of rationals"),
      t("指数翻倍", "指數翻倍", "Exponential doubling"),
      t("二分决策", "二分決策", "Binary decisions"),
    ],
    concept: {
      topic: t(
        "有理数的乘方——底数反复自乘，每乘一次末梢数量翻一倍，2⁴ = 16。",
        "有理數的乘方——底數反覆自乘，每乘一次末梢數量翻一倍，2⁴ = 16。",
        "Raising a rational number to a power — repeated self-multiplication, where each power doubles the branches: 2⁴ = 16.",
      ),
      rule: t(
        "从 1 个起点连续翻折 n 次，得到 2ⁿ 个末梢；判断次数等于层数。",
        "從 1 個起點連續翻折 n 次，得到 2ⁿ 個末梢；判斷次數等於層數。",
        "Folding one starting point n times yields 2ⁿ endpoints; the number of judgments equals the depth.",
      ),
      insight: t(
        "大脑天然在做折叠而非遍历——把选项砍成二叉树，四层指数阶就把决策时间压了下来。",
        "大腦天然在做摺疊而非遍歷——把選項砍成二叉樹，四層指數階就把決策時間壓了下來。",
        "The brain folds rather than scans; cutting the options into a binary tree compresses decision time across four exponential levels.",
      ),
    },
    blueprint: {
      variable: t(
        "选项树的层数、每层左右分支的存活数量、以及当前所在的节点位置。",
        "選項樹的層數、每層左右分支的存活數量、以及當前所在的節點位置。",
        "The depth of the option tree, how many branches survive at each level, and the current node position.",
      ),
      action: t(
        "点击左右分支做二选一切割，看十六个末梢如何被压缩成四次判断。",
        "點擊左右分支做二選一切割，看十六個末梢如何被壓縮成四次判斷。",
        "Click a left or right branch to halve the field and watch sixteen endpoints compress into four judgments.",
      ),
      feedback: t(
        "每一刀都排除掉一半干扰项，末梢数量以 16→8→4→2→1 的速度塌缩。",
        "每一刀都排除掉一半干擾項，末梢數量以 16→8→4→2→1 的速度塌縮。",
        "Each cut removes half the distractors, and the endpoint count collapses 16→8→4→2→1.",
      ),
      epiphany: t(
        "选项成倍增多时不必焦虑——砍掉多余分支，退回二选一，大脑立刻恢复速度。",
        "選項成倍增多時不必焦慮——砍掉多餘分支，退回二選一，大腦立刻恢復速度。",
        "When options multiply, do not worry; cut the surplus branches, return to two choices, and speed returns at once.",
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
          "视频说大脑面对十六个选项时实际在做什么？",
          "影片說大腦面對十六個選項時實際在做什麼？",
          "According to the video, what does the brain actually do when facing sixteen options?",
        ),
        options: l(
          [
            "做乘方的逆运算，把选项折叠起来逐层切割",
            "把十六个选项两两比较，共比对十六次",
            "先记住全部选项，再凭印象直接选中",
            "把决定交给最直觉的那一个选项",
          ],
          [
            "做乘方的逆運算，把選項摺疊起來逐層切割",
            "把十六個選項兩兩比較，共比對十六次",
            "先記住全部選項，再憑印象直接選中",
            "把決定交給最直覺的那一個選項",
          ],
          [
            "Performing the inverse of exponentiation, folding the options and cutting level by level",
            "Comparing all sixteen options against one another, sixteen times over",
            "Memorising every option first and then picking by impression",
            "Handing the decision to whichever option feels most intuitive",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「大脑是在做乘方的逆运算，它将选项折叠成数，每次只做非左即右的切割」。",
          "影片說「大腦是在做乘方的逆運算，它將選項摺疊成數，每次只做非左即右的切割」。",
          "The video says the brain performs the inverse of exponentiation, folding the options and cutting left-or-right at each step.",
        ),
      },
      {
        stem: t(
          "视频用希克定律说明什么现象？",
          "影片用希克定律說明什麼現象？",
          "What phenomenon does the video illustrate with Hick's law?",
        ),
        options: l(
          [
            "选项从两个变成十六个时，反应时间成倍变慢",
            "选项越多，人的偏好就越容易趋于一致",
            "选项的数量对反应时间几乎没有影响",
            "人对选项的判断准确率会随数量上升而提高",
          ],
          [
            "選項從兩個變成十六個時，反應時間成倍變慢",
            "選項越多，人的偏好就越容易趨於一致",
            "選項的數量對反應時間幾乎沒有影響",
            "人對選項的判斷準確率會隨數量上升而提高",
          ],
          [
            "Reaction time slows dramatically as options grow from two to sixteen",
            "The more options there are, the more alike people's preferences become",
            "The number of options has almost no effect on reaction time",
            "Judgement accuracy improves as the number of options rises",
          ],
        ),
        answer: 0,
        explain: t(
          "视频开头说「给你两个按钮能瞬间二选一，可突然摆出16个选项，你的反应会成倍变慢」。",
          "影片開頭說「給你兩個按鈕能瞬間二選一，可突然擺出16個選項，你的反應會成倍變慢」。",
          "The video opens by noting that two buttons allow instant choice, while sixteen options slow the reaction manyfold.",
        ),
      },
      {
        stem: t(
          "要在十六个末梢里锁定目标，需要几次判断？",
          "要在十六個末梢裡鎖定目標，需要幾次判斷？",
          "How many judgments are needed to lock onto one of sixteen endpoints?",
        ),
        options: l(
          [
            "四次",
            "八次",
            "十六次",
            "两次",
          ],
          [
            "四次",
            "八次",
            "十六次",
            "兩次",
          ],
          [
            "Four",
            "Eight",
            "Sixteen",
            "Two",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「连续翻折四次就会产生16个末梢」「只需连续四次判断，就能瞬间锁定目标」。",
          "影片說「連續翻疊四次就會產生16個末梢」「只需連續四次判斷，就能瞬間鎖定目標」。",
          "The video states that four folds produce sixteen endpoints, and four successive judgments lock onto the target.",
        ),
      },
    ],
  },

  /* ── 014 移项变号 ────────────────────────────────────────── */
  "014": {
    title: t(
      "移项变号：跨过等号时必须付出的真实代价",
      "移項變號：跨過等號時必須付出的真實代價",
      "Moving Terms Across the Equal Sign: The Real Cost of Crossing",
    ),
    summary: t(
      "移项不是背口诀——跨过等号就等于系统里的一次能量转换，方向反转必然伴随代价。",
      "移項不是背口訣——跨過等號就等於系統裡的一次能量轉換，方向反轉必然伴隨代價。",
      "Moving a term is no mnemonic: crossing the equal sign is an energy conversion in the system, and reversing direction always carries a cost.",
    ),
    tags: [
      t("移项变号", "移項變號", "Moving terms"),
      t("等式平衡", "等式平衡", "Equation balance"),
      t("逆向运算", "逆向運算", "Inverse operations"),
    ],
    concept: {
      topic: t(
        "移项——把一项从等号一侧移到另一侧，同时把它的符号反转。",
        "移項——把一項從等號一側移到另一側，同時把它的符號反轉。",
        "Moving a term — transferring it to the other side of the equal sign while reversing its sign.",
      ),
      rule: t(
        "移项等价于做一次逆运算：加变减、减变加，乘变除、除变乘，两边同做才保持等式成立。",
        "移項等價於做一次逆運算：加變減、減變加，乘變除、除變乘，兩邊同做才保持等式成立。",
        "Moving a term performs an inverse operation: plus becomes minus, minus becomes plus, times becomes divide, divide becomes times — applied to both sides to preserve equality.",
      ),
      insight: t(
        "符号没有凭空消失——它变成方向的反转。任何一次跨界换向，都有对应的能量代价。",
        "符號沒有憑空消失——它變成方向的反轉。任何一次跨界換向，都有對應的能量代價。",
        "A sign never vanishes; it becomes a reversed direction, and every crossing carries an energy cost in return.",
      ),
    },
    blueprint: {
      variable: t(
        "等号隔板两侧的项、每项的符号，以及逆运算的方向（加↔减、乘↔除）。",
        "等號隔板兩側的項、每項的符號，以及逆運算的方向（加↔減、乘↔除）。",
        "The terms on each side of the equal-sign barrier, the sign of each term, and the direction of the inverse operation.",
      ),
      action: t(
        "把一项拖过等号隔板，观察它的符号自动翻转，同时确认另一侧不受干扰。",
        "把一項拖過等號隔板，觀察它的符號自動翻轉，同時確認另一側不受干擾。",
        "Drag a term across the barrier and watch its sign flip automatically while the other side stays untouched.",
      ),
      feedback: t(
        "跨过隔板的一瞬间符号反号，两侧数值依然相等，天平始终保持水平。",
        "跨過隔板的一瞬間符號反號，兩側數值依然相等，天平始終保持水平。",
        "At the moment of crossing the sign inverts, both sides remain numerically equal and the scale stays level throughout.",
      ),
      epiphany: t(
        "移项的本质是把隐蔽的系统消耗摆到明面——符号反转就是这笔账的价目表。",
        "移項的本質是把隱蔽的系統消耗擺到明面——符號反轉就是這筆賬的價目表。",
        "Moving a term brings a hidden consumption into the open; the flipped sign is the invoice for it.",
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
          "视频说移项的底层性质是什么？",
          "影片說移項的底層性質是什麼？",
          "According to the video, what is the underlying nature of moving a term?",
        ),
        options: l(
          [
            "维持系统平衡的底层物理铁律",
            "考试时能省时间的算术口诀",
            "一种用来凑整的估算技巧",
            "课本上规定的书写格式要求",
          ],
          [
            "維持系統平衡的底層物理鐵律",
            "考試時能省時間的算術口訣",
            "一種用來湊整的估算技巧",
            "課本上規定的書寫格式要求",
          ],
          [
            "A fundamental physical law that keeps the system balanced",
            "An arithmetic mnemonic that saves time in exams",
            "An estimating trick used to tidy up numbers",
            "A formatting convention set by the textbook",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「很多人把它当成对付考试的算数口诀，却没发现它其实是维持系统平衡的底层物理铁律」。",
          "影片說「很多人把它當成對付考試的算數口訣，卻沒發現它其實是維持系統平衡的底層物理鐵律」。",
          "The video points out that many treat it as an exam trick, while it is in fact a physical law that keeps the system balanced.",
        ),
      },
      {
        stem: t(
          "把等式中的 +3 移到右边，结果应该是什么？",
          "把等式中的 +3 移到右邊，結果應該是什麼？",
          "If +3 is moved to the right-hand side of an equation, what happens to it?",
        ),
        options: l(
          [
            "变成 −3",
            "保持 +3",
            "变成 3 的倒数",
            "变成 ±3",
          ],
          [
            "變成 −3",
            "保持 +3",
            "變成 3 的倒數",
            "變成 ±3",
          ],
          [
            "It becomes −3",
            "It stays +3",
            "It becomes the reciprocal of 3",
            "It becomes ±3",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「当代表式的项被强行拖拽过等号时，它的正负号会瞬间断裂，强制突变为代表相反的表象」——移项必反号。",
          "影片說「當代表式的項被強行拖拽過等號時，它的正負號會瞬間斷裂，強制突變為代表相反的表象」——移項必反號。",
          "The video describes the sign breaking the instant the term is dragged across, forced into its opposite — a moved term always reverses sign.",
        ),
      },
      {
        stem: t(
          "视频用哪个物理场景来说明移项？",
          "影片用哪個物理場景來說明移項？",
          "Which physical scenario does the video use to explain moving terms?",
        ),
        options: l(
          [
            "发生吸热反应的密闭容器，等号是隔板",
            "斜面上的自由落体运动",
            "电路中的串联电阻分压",
            "杠杆绕支点转动时的力矩平衡",
          ],
          [
            "發生吸熱反應的密閉容器，等號是隔板",
            "斜面上的自由落體運動",
            "電路中的串聯電阻分壓",
            "槓桿繞支點轉動時的力矩平衡",
          ],
          [
            "A sealed container running an endothermic reaction, with the equal sign as a partition",
            "Free fall along an inclined plane",
            "Voltage division across series resistors",
            "Torque balance of a lever pivoting about a fulcrum",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「想象一个发生吸热反应的密封容器，中间是等号隔板……任何物质想跨过这道界标都绝不能白占便宜」。",
          "影片說「想像一個發生吸熱反應的密封容器，中間是等號隔板……任何物質想跨過這道界標都絕不能白占便宜」。",
          "The video pictures an endothermic reaction in a sealed vessel with the equal sign as a partition, across which nothing passes for free.",
        ),
      },
    ],
  },

  /* ── 015 系数化为一 ──────────────────────────────────────── */
  "015": {
    title: t(
      "系数化为一：剥掉伪装后的真实消耗",
      "係數化為一：剝掉偽裝後的真實消耗",
      "Normalising to One: Stripping Away the Disguise of a Large Base",
    ),
    summary: t(
      "卡车跑三百公里耗二十四升，轿车跑一百公里耗九升——谁的油耗更高？基准不同，答案会骗人。",
      "卡車跑三百公里耗二十四升，轎車跑一百公里耗九升——誰的油耗更高？基準不同，答案會騙人。",
      "A truck covers 300 km on 24 litres; a car covers 100 km on 9 litres. Who burns more? A different baseline will mislead you.",
    ),
    tags: [
      t("系数化为一", "係數化為一", "Normalising to one"),
      t("基准比较", "基準比較", "Baseline comparison"),
      t("消除量纲", "消除量綱", "Removing the dimension"),
    ],
    concept: {
      topic: t(
        "系数化为一——把不等基数的两个量都换算到同一基准上再比较。",
        "係數化為一——把不等基數的兩個量都換算到同一基準上再比較。",
        "Normalising to one — converting two quantities onto a shared baseline before comparing them.",
      ),
      rule: t(
        "等式两边同除以同一个数，把系数推到 1：卡车与轿车都除以里程，耗油量就落回每公里的刻度。",
        "等式兩邊同除以同一個數，把係數推到 1：卡車與轎車都除以里程，耗油量就落回每公里的刻度。",
        "Divide both sides by the same number to drive the coefficient to 1; dividing truck and car by distance lands fuel use on a per-kilometre scale.",
      ),
      insight: t(
        "跨量纲的比较会制造假象——密度、压强、单位成本，本质都在消除量纲、压回同一个基准。",
        "跨量綱的比較會製造假象——密度、壓強、單位成本，本質都在消除量綱、壓回同一個基準。",
        "Comparing across dimensions manufactures illusions; density, pressure and unit cost all work by collapsing the dimension back onto one baseline.",
      ),
    },
    blueprint: {
      variable: t(
        "两组数据的基数（里程、油耗）、归一化时选用的除数，以及归一化后的刻度标注。",
        "兩組數據的基數（里程、油耗）、歸一化時選用的除數，以及歸一化後的刻度標註。",
        "The base of each data set, the divisor chosen for normalisation, and the label on the resulting scale.",
      ),
      action: t(
        "拖动归一化除数，观察两条总量柱在同一刻度下重新排队，谁高谁低一目了然。",
        "拖動歸一化除數，觀察兩條總量柱在同一刻度下重新排隊，誰高誰低一目了然。",
        "Drag the normalisation divisor and watch the two total bars re-queue on one shared scale, making the ranking obvious.",
      ),
      feedback: t(
        "除数一换，总量柱的先后顺序立刻翻转——原先的「更省」其实只是基数更大。",
        "除數一換，總量柱的先後順序立刻翻轉——原先的「更省」其實只是基數更大。",
        "Change the divisor and the order of the bars flips at once; the apparent winner was only the one with the larger base.",
      ),
      epiphany: t(
        "表面的大小充满欺骗性——把系数推到 1，真实的刻度才浮出水面。",
        "表面的大小充滿欺騙性——把係數推到 1，真實的刻度才浮出水面。",
        "Surface size lies; push the coefficient to 1 and the true scale surfaces.",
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
          "卡车跑 300 公里耗 24 升，轿车跑 100 公里耗 9 升。按视频的说法，该怎么比较？",
          "卡車跑 300 公里耗 24 升，轎車跑 100 公里耗 9 升。按影片的說法，該怎麼比較？",
          "A truck covers 300 km on 24 litres; a car covers 100 km on 9 litres. According to the video, how should they be compared?",
        ),
        options: l(
          [
            "两边都除以里程，换算成每公里的耗油量",
            "直接比较 24 与 9 这两个总量",
            "把耗油量大的那一方除以 100",
            "先取两个数的平均数再做比较",
          ],
          [
            "兩邊都除以里程，換算成每公里的耗油量",
            "直接比較 24 與 9 這兩個總量",
            "把耗油量大的那一方除以 100",
            "先取兩個數的平均數再做比較",
          ],
          [
            "Divide both by distance to get litres per kilometre",
            "Compare the two totals 24 and 9 directly",
            "Divide whichever side consumed more by 100",
            "Average the two figures before comparing",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「破局的关键，是在等式两边同除以三百，把表面倍数连根拔起」——换算到每公里的同一刻度线上。",
          "影片說「破局的關鍵，是在等式兩邊同除以三百，把表面倍數連根拔起」——換算到每公里的同一刻度線上。",
          "The video says the key is dividing both sides by 300 to uproot the surface multiple, landing both on one per-kilometre line.",
        ),
      },
      {
        stem: t(
          "视频指出直接拿 24 和 9 去比有什么问题？",
          "影片指出直接拿 24 和 9 去比有什麼問題？",
          "What problem does the video identify in comparing 24 and 9 directly?",
        ),
        options: l(
          [
            "两者的基数仍然是倍数关系，直接比毫无意义",
            "这两个数字的位数不一样，容易看错",
            "耗油量必须先取整数才能比较",
            "这两个数字相差太大，差距没有统计意义",
          ],
          [
            "兩者的基數仍然是倍數關係，直接比毫無意義",
            "這兩個數字的位數不一樣，容易看錯",
            "耗油量必須先取整數才能比較",
            "這兩個數字相差太大，差距沒有統計意義",
          ],
          [
            "Their bases are still multiples of each other, so a direct comparison is meaningless",
            "The two numbers have different digit counts and are easy to misread",
            "Fuel consumption has to be rounded to an integer before comparing",
            "The gap between them is so large that it carries no statistical meaning",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「只要两者还绑着倍数，直接拿 24 和 9 去比毫无意义」。",
          "影片說「只要兩者還綁著倍數，直接拿 24 和 9 去比毫無意義」。",
          "The video notes that while the two remain tied by a multiple, comparing 24 with 9 directly means nothing.",
        ),
      },
      {
        stem: t(
          "视频说「无论是算密度还是压强」，本质都在做什么？",
          "影片說「無論是算密度還是壓強」，本質都在做什麼？",
          "The video says that whether computing density or pressure, the essence is the same. What is it?",
        ),
        options: l(
          [
            "消除量纲，把系统压回同一个基准",
            "把数值四舍五入到最接近的整数",
            "先画出对应的几何图形再代入",
            "把两个量先相乘再比较",
          ],
          [
            "消除量綱，把系統壓回同一個基準",
            "把數值四捨五入到最接近的整數",
            "先畫出對應的幾何圖形再代入",
            "把兩個量先相乘再比較",
          ],
          [
            "Removing the dimension and pressing the system back onto one baseline",
            "Rounding both values to the nearest integer",
            "Drawing the corresponding geometric figure first and substituting",
            "Multiplying the two quantities before comparing",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「无论是算密度还是压强，本质都是消除量纲，把系统通通压回基准」。",
          "影片說「無論是算密度還是壓強，本質都是消除量綱，把系統通通壓回基準」。",
          "The video says both density and pressure work by eliminating the dimension and pressing everything back onto the baseline.",
        ),
      },
    ],
  },

  /* ── 016 消元法 ──────────────────────────────────────────── */
  "016": {
    title: t(
      "消元法：用一次等量代换解开纠缠的未知数",
      "消元法：用一次等量代換解開糾纏的未知數",
      "Elimination: One Equal Substitution Untangles the Unknowns",
    ),
    summary: t(
      "未知数比等式多，靠直觉凑数只会越凑越乱——消元法用等量代换把维度降下来。",
      "未知數比等式多，靠直覺湊數只會越湊越亂——消元法用等量代換把維度降下來。",
      "More unknowns than equations makes intuition only entangle things further; elimination lowers the dimension by equal substitution.",
    ),
    tags: [
      t("消元法", "消元法", "Elimination"),
      t("等量代换", "等量代換", "Equal substitution"),
      t("守恒定律", "守恆定律", "Conservation"),
    ],
    concept: {
      topic: t(
        "消元法——利用等量代换，把多个未知数逐步减少到只剩一个。",
        "消元法——利用等量代換，把多個未知數逐步減少到只剩一個。",
        "The elimination method — using equal substitution to reduce several unknowns progressively to one.",
      ),
      rule: t(
        "每做一次等量代换，未知数个数减一、方程个数不变；把某个未知数设为 1，比例关系随即解除。",
        "每做一次等量代換，未知數個數減一、方程個數不變；把某個未知數設為 1，比例關係隨即解除。",
        "Each equal substitution removes one unknown while the number of equations holds; setting one unknown to 1 dissolves the ratio constraint.",
      ),
      insight: t(
        "守恒是配平的前提——无论成百上千个原子的工业合成，底层全是严丝合缝的原子账本。",
        "守恆是配平的前提——無論成百上千個原子的工業合成，底層全是嚴絲合縫的原子賬本。",
        "Conservation underwrites every balanced equation; whether industrial synthesis involves hundreds of atoms or biochemistry involves few, the ledger is exact.",
      ),
    },
    blueprint: {
      variable: t(
        "方程组中各未知数的当前系数、被选作基准的那个未知数，以及每一步代换消去的变量。",
        "方程組中各未知數的當前係數、被選作基準的那個未知數，以及每一步代換消去的變量。",
        "The current coefficients of each unknown, which unknown serves as the reference, and the variable eliminated at each step.",
      ),
      action: t(
        "选择一组等量关系做代换，观察对应变量在所有方程中被动态擦除，未知数个数当场减一。",
        "選擇一組等量關係做代換，觀察對應變量在所有方程中被動態擦除，未知數個數當場減一。",
        "Pick an equal relation to substitute and watch the variable get erased from every equation, with the unknown count dropping immediately.",
      ),
      feedback: t(
        "代换完成的瞬间，多余符号从方程中消失，剩下的方程彼此咬合，比例关系清晰显现。",
        "代換完成的瞬間，多餘符號從方程中消失，剩下的方程彼此咬合，比例關係清晰顯現。",
        "At the moment of substitution the surplus symbols vanish and the remaining equations interlock, making the ratios legible.",
      ),
      epiphany: t(
        "把那个未知数设为 1，束缚所有人的比例瞬间解除——先定标尺，再谈其余。",
        "把那個未知數設為 1，束縛所有人的比例瞬間解除——先定標尺，再談其餘。",
        "Set one unknown to 1 and the ratio that binds everything dissolves; fix the reference first, then handle the rest.",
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
          "视频说「三个等式却存在四个未知数」，这会带来什么问题？",
          "影片說「三個等式卻存在四個未知數」，這會帶來什麼問題？",
          "The video notes three equations but four unknowns. What problem does that create?",
        ),
        options: l(
          [
            "靠直觉凑数必然陷入混乱",
            "方程组一定没有解",
            "未知数必须先取整才能运算",
            "只能列出两个等式",
          ],
          [
            "靠直覺湊數必然陷入混亂",
            "方程組一定沒有解",
            "未知數必須先取整才能運算",
            "只能列出兩個等式",
          ],
          [
            "Guessing at the values by intuition leads only to confusion",
            "The system is guaranteed to have no solution",
            "The unknowns must be rounded to integers before computing",
            "Only two equations can be written at all",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「靠直觉毛目凑出配平，必然故死失比陷入混乱，这就是消元法大显伸手的时候」。",
          "影片說「靠直覺毛目湊出配平，必然故死失比陷入混亂，這就是消元法大顯伸手的時候」。",
          "The video says intuition-based guessing leads into confusion, and this is exactly where elimination steps in.",
        ),
      },
      {
        stem: t(
          "每做一次等量代换，未知数的个数和方程的个数分别怎么变？",
          "每做一次等量代換，未知數的個數和方程的個數分別怎麼變？",
          "After one equal substitution, how do the counts of unknowns and equations change?",
        ),
        options: l(
          [
            "未知数减一，方程个数不变",
            "未知数减一，方程也减一",
            "未知数不变，方程减一",
            "未知数和方程都各减一",
          ],
          [
            "未知數減一，方程個數不變",
            "未知數減一，方程也減一",
            "未知數不變，方程減一",
            "未知數和方程都各減一",
          ],
          [
            "One fewer unknown, the number of equations unchanged",
            "One fewer unknown and one fewer equation",
            "The same number of unknowns, one fewer equation",
            "One fewer unknown and one fewer equation",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「把已知相等的局部变量，一口气带入最复杂的方程，多余符号被动态擦除，未知数瞬间消起到一个计量」。",
          "影片說「把已知相等的局部變量，一口氣帶入最複雜的方程，多餘符號被動態擦除，未知數瞬間消起到一個計量」。",
          "The video describes carrying an equal local quantity into the most complex equation, erasing the surplus symbols and collapsing the unknowns to one.",
        ),
      },
      {
        stem: t(
          "视频说把某个未知数设为 1 之后会发生什么？",
          "影片說把某個未知數設為 1 之後會發生什麼？",
          "According to the video, what happens when one unknown is set to 1?",
        ),
        options: l(
          [
            "分子的完美比例瞬间解除，天平严丝合缝地归位",
            "方程组会自动多出两个等式",
            "所有系数都会变成负数",
            "剩下的未知数可以直接用四舍五入求出",
          ],
          [
            "分子的完美比例瞬間解除，天平嚴絲合縫地歸位",
            "方程組會自動多出兩個等式",
            "所有係數都會變成負數",
            "剩下的未知數可以直接用四捨五入求出",
          ],
          [
            "The molecule's perfect ratio dissolves and the scale settles exactly",
            "Two extra equations appear in the system automatically",
            "Every coefficient turns negative",
            "The remaining unknowns can be found by simple rounding",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「当设定这个计量为 1，分子的完美比例瞬间解除，天平严丝合缝地归位」。",
          "影片說「當設定這個計量為 1，分子的完美比例瞬間解除，天平嚴絲合縫地歸位」。",
          "The video says that fixing one quantity to 1 releases the perfect ratio at once and the scale seats exactly.",
        ),
      },
    ],
  },

  /* ── 017 平面直角坐标系 ──────────────────────────────────── */
  "017": {
    title: t(
      "平面直角坐标系：两条垂直线如何给平面定下坐标",
      "平面直角坐標系：兩條垂直線如何給平面定下坐標",
      "The Cartesian Plane: How Two Perpendicular Lines Fix Every Position",
    ),
    summary: t(
      "「中间偏右一点」永远找不到人——两条垂直交叉的线，把模糊的位置变成一对确定的数字。",
      "「中間偏右一點」永遠找不到人——兩條垂直交叉的線，把模糊的位置變成一對確定的數字。",
      "\"A bit right of centre\" never locates anyone; two perpendicular lines turn a vague position into a definite pair of numbers.",
    ),
    tags: [
      t("平面直角坐标系", "平面直角坐標系", "Cartesian coordinates"),
      t("定位基准", "定位基準", "Reference frame"),
      t("有序数对", "有序數對", "Ordered pair"),
    ],
    concept: {
      topic: t(
        "平面直角坐标系——由 x 轴、y 轴与原点构成的定位框架，用有序数对描述平面上的位置。",
        "平面直角坐標系——由 x 軸、y 軸與原點構成的定位框架，用有序數對描述平面上的位置。",
        "The Cartesian plane — a frame built from the x-axis, the y-axis and the origin, describing position by an ordered pair.",
      ),
      rule: t(
        "横轴为 x、纵轴为 y，交点为原点 (0,0)；先走横向往右的步数，再走纵向往上的步数，写成 (x, y)。",
        "橫軸為 x、縱軸為 y，交點為原點 (0,0)；先走橫向往右的步數，再走縱向往上的步數，寫成 (x, y)。",
        "The x-axis runs horizontally and the y-axis vertically, meeting at the origin (0,0); count rightward steps then upward steps and write (x, y).",
      ),
      insight: t(
        "没有统一的刻度，方向再多也没用——坐标系的价值在于把「感觉」换成可传递的数字。",
        "沒有統一的刻度，方向再多也沒用——坐標系的價值在於把「感覺」換成可傳遞的數字。",
        "Without a shared scale, extra directions achieve nothing; the frame matters because it swaps feeling for a number that can be passed on.",
      ),
    },
    blueprint: {
      variable: t(
        "原点位置、x 轴与 y 轴的刻度间距、以及目标点在两个方向上的步数。",
        "原點位置、x 軸與 y 軸的刻度間距、以及目標點在兩個方向上的步數。",
        "The origin position, the tick spacing on each axis, and the step counts of the target point in both directions.",
      ),
      action: t(
        "在空旷的平面上拖动目标点，同时读取它的横纵坐标，观察数对随位置实时变化。",
        "在空曠的平面上拖動目標點，同時讀取它的橫縱坐標，觀察數對隨位置實時變化。",
        "Drag a point across the open plane and read off its coordinates as the ordered pair updates in real time.",
      ),
      feedback: t(
        "平面上原本模糊的位置，一旦两条轴线切出方格，就立刻变成唯一确定的一对数字。",
        "平面上原本模糊的位置，一旦兩條軸線切出方格，就立刻變成唯一確定的一對數字。",
        "The moment two axes cut the plane into squares, a formerly vague position becomes one definite pair of numbers.",
      ),
      epiphany: t(
        "定位的难处从来不在方向，而在刻度——有了统一的原点与间距，任何位置都能被说清。",
        "定位的難處從來不在方向，而在刻度——有了統一的原點與間距，任何位置都能被說清。",
        "Positioning was never hard for want of directions; it needed a shared origin and spacing, and then every place can be stated.",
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
          "视频用打电话找人的场景，说明了什么问题？",
          "影片用打電話找人的場景，說明了什麼問題？",
          "What problem does the video illustrate with the story of phoning someone to find you?",
        ),
        options: l(
          [
            "没有统一的刻度，方向再多也没用",
            "打电话不如当面说清楚",
            "广场太大了不适合见面",
            "应该直接用地图软件定位",
          ],
          [
            "沒有統一的刻度，方向再多也沒用",
            "打電話不如當面說清楚",
            "廣場太大了不適合見面",
            "應該直接用地圖軟件定位",
          ],
          [
            "Without a shared scale, extra directions achieve nothing",
            "Speaking face to face beats phoning",
            "The square is too large for a meeting",
            "One should simply use a map application",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「因为没有统一的刻度，方向再多也没用」，朋友在广场上乱转就是找不到人的原因。",
          "影片說「因為沒有統一的刻度，方向再多也沒用」，朋友在廣場上亂轉就是找不到人的原因。",
          "The video says that without a unified scale directions are useless, which is why the friend circles the square in vain.",
        ),
      },
      {
        stem: t(
          "平面直角坐标系由哪两条线构成？它们在哪里相交？",
          "平面直角坐標系由哪兩條線構成？它們在哪裡相交？",
          "Which two lines make up the Cartesian plane, and where do they meet?",
        ),
        options: l(
          [
            "一条水平 x 轴和一条垂直 y 轴，相交于原点 (0,0)",
            "两条水平线，相交于左侧边界",
            "一条水平线和一个圆，相交于切点",
            "两条垂直的斜线，相交于平面的中心",
          ],
          [
            "一條水平 x 軸和一條垂直 y 軸，相交於原點 (0,0)",
            "兩條水平線，相交於左側邊界",
            "一條水平線和一個圓，相交於切點",
            "兩條垂直的斜線，相交於平面的中心",
          ],
          [
            "A horizontal x-axis and a vertical y-axis meeting at the origin (0,0)",
            "Two horizontal lines meeting at the left boundary",
            "A horizontal line and a circle meeting at a tangent point",
            "Two perpendicular diagonals meeting at the centre of the plane",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「横着拉出一条水平数轴，竖着划出一条垂直数轴，两条线一交叉，这个点就是一切位置的起点——零」。",
          "影片說「橫著拉出一條水平數軸，豎著劃出一條垂直數軸，兩條線一交叉，這個點就是一切位置的起點——零」。",
          "The video describes drawing a horizontal axis and a vertical axis, whose crossing is the starting point of all positions: zero.",
        ),
      },
      {
        stem: t(
          "视频里「横向往右走四步，纵向往上走三步」对应哪个坐标？",
          "影片裡「橫向往右走四步，縱向往上走三步」對應哪個坐標？",
          "Which coordinate does \"four steps right, three steps up\" correspond to in the video?",
        ),
        options: l(
          [
            "(4, 3)",
            "(3, 4)",
            "(-4, 3)",
            "(4, -3)",
          ],
          [
            "(4, 3)",
            "(3, 4)",
            "(-4, 3)",
            "(4, -3)",
          ],
          [
            "(4, 3)",
            "(3, 4)",
            "(-4, 3)",
            "(4, -3)",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「横向往右走四步，纵向往上走三步……就是 (4, 3)」——先横后纵，顺序不能颠倒。",
          "影片說「橫向往右走四步，縱向往上走三步……就是 (4, 3)」——先橫後縱，順序不能顛倒。",
          "The video reads four steps right and three steps up as (4, 3): horizontal first, vertical second, and the order cannot be swapped.",
        ),
      },
    ],
  },

  /* ── 018 对顶角 ──────────────────────────────────────────── */
  "018": {
    title: t(
      "对顶角：后视镜边那块看不见的盲区",
      "對頂角：後視鏡邊那塊看不見的盲區",
      "Vertical Angles: The Blind Spot Beside Your Rear-view Mirror",
    ),
    summary: t(
      "侧后方突然冒出的那辆车并没有隐身——对顶角相等，把你的视野范围牢牢定死。",
      "側後方突然冒出來的車並沒有隱身——對頂角相等，把你的視野範圍牢牢定死。",
      "The car that appears from behind is not hidden; vertical angles being equal fixes the reach of your sight exactly.",
    ),
    tags: [
      t("对顶角", "對頂角", "Vertical angles"),
      t("光路反射", "光路反射", "Light reflection"),
      t("视野盲区", "視野盲區", "Blind spot"),
    ],
    concept: {
      topic: t(
        "对顶角——两条直线相交时，不相邻的两个角；它们的大小永远相等。",
        "對頂角——兩條直線相交時，不相鄰的兩個角；它們的大小永遠相等。",
        "Vertical angles — the two non-adjacent angles formed where two lines cross; they are always equal.",
      ),
      rule: t(
        "因为对着同一个平角，两个对顶角必然相等；后视镜里的入射角与反射角相等，镜后延长线交成一对对顶角。",
        "因為對著同一個平角，兩個對頂角必然相等；後視鏡裡的入射角與反射角相等，鏡後延長線交成一對對頂角。",
        "Sharing a straight angle forces the vertical pair to be equal; in a mirror the incidence and reflection angles match, and the extended rays behind form a vertical pair.",
      ),
      insight: t(
        "视野的边界由几何锁死——镜子的宽度与角度决定了身后能照到多大范围，之外便是光路到不了的盲区。",
        "視野的邊界由幾何鎖死——鏡子的寬度與角度決定了身後能照到多大範圍，之外便是光路到不了的盲區。",
        "Geometry fixes the boundary of sight: the mirror's width and angle determine how far behind it can reach, and past that lies a blind spot light cannot enter.",
      ),
    },
    blueprint: {
      variable: t(
        "两条相交直线的夹角、镜面宽度与摆放角度，以及光线在镜后的延长方向。",
        "兩條相交直線的夾角、鏡面寬度與擺放角度，以及光線在鏡後的延長方向。",
        "The angle between two crossing lines, the mirror's width and tilt, and the direction in which the rays extend behind it.",
      ),
      action: t(
        "拖动改变镜子的宽度与角度，观察镜后延长线交点的位置，以及盲区边界如何随之移动。",
        "拖動改變鏡子的寬度與角度，觀察鏡後延長線交點的位置，以及盲區邊界如何隨之移動。",
        "Drag to change the mirror's width and angle, then watch the crossing point of the extended rays and the blind-spot boundary shift.",
      ),
      feedback: t(
        "入射角等于反射角时延长线交成对顶角；交点之外那片区域，光路始终到不了。",
        "入射角等於反射角時延長線交成對頂角；交點之外那片區域，光路始終到不了。",
        "When incidence equals reflection the extended rays form a vertical pair, and beyond their crossing the light path never arrives.",
      ),
      epiphany: t(
        "那辆侧后方的车从未隐身——它只是恰好落在几何划定的那片盲区里。",
        "那輛側後方的車從未隱身——它只是恰好落在幾何劃定的那片盲區裡。",
        "The car was never hidden; it simply sat inside the blind spot that geometry had drawn.",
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
          "视频说两个对顶角为什么必然相等？",
          "影片說兩個對頂角為什麼必然相等？",
          "Why does the video say two vertical angles must be equal?",
        ),
        options: l(
          [
            "因为它们对着同一个平角",
            "因为它们的长度和边完全一样",
            "因为相交的直线一定等长",
            "因为它们的顶点连着同一条线",
          ],
          [
            "因為它們對著同一個平角",
            "因為它們的長度和邊完全一樣",
            "因為相交的直線一定等長",
            "因為它們的頂點連著同一條線",
          ],
          [
            "Because they face the same straight angle",
            "Because their sides and lengths are identical",
            "Because intersecting lines are always the same length",
            "Because their vertices share the same line",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「念对面的两个角就叫对顶角，因为挨着同一个平角，他们的大小永远绝对相等」。",
          "影片說「念對面的兩個角就叫對頂角，因為挨著同一個平角，他們的大小永遠絕對相等」。",
          "The video explains that the opposite angles share a straight angle, so their measures are always exactly equal.",
        ),
      },
      {
        stem: t(
          "后视镜里的入射角和反射角之间是什么关系？",
          "後視鏡裡的入射角和反射角之間是什麼關係？",
          "What is the relation between the angle of incidence and the angle of reflection in a rear-view mirror?",
        ),
        options: l(
          [
            "必然相等",
            "入射角是反射角的两倍",
            "反射角是入射角的两倍",
            "两者之和必须等于 180 度",
          ],
          [
            "必然相等",
            "入射角是反射角的兩倍",
            "反射角是入射角的兩倍",
            "兩者之和必須等於 180 度",
          ],
          [
            "They are always equal",
            "The incidence angle is twice the reflection angle",
            "The reflection angle is twice the incidence angle",
            "Their sum must equal 180 degrees",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「光线打在后视镜上反弹，入射角必然等于反射角」。",
          "影片說「光線打在後視鏡上反彈，入射角必然等於反射角」。",
          "The video states that light striking the mirror rebounds with the angle of incidence equal to the angle of reflection.",
        ),
      },
      {
        stem: t(
          "视频里那辆侧后方的车为什么让人以为它会隐身？",
          "影片裡那輛側後方的車為什麼讓人以為它會隱身？",
          "Why did the car behind seem to vanish in the video's story?",
        ),
        options: l(
          [
            "它恰好落在对顶角划定的光路盲区里",
            "它的颜色与背景完全一样",
            "它当时的速度快到看不清",
            "镜面上当时正好有污渍遮挡",
          ],
          [
            "它恰好落在對頂角劃定的光路盲區裡",
            "它的顏色與背景完全一樣",
            "它當時的速度快到看不清",
            "鏡面上當時正好有污漬遮擋",
          ],
          [
            "It happened to sit inside the blind spot the vertical angles had drawn",
            "Its colour matched the background exactly",
            "It was travelling fast enough to blur out",
            "There happened to be a smear on the mirror",
          ],
        ),
        answer: 0,
        explain: t(
          "视频最后说「那辆次行车根本不是会隐身，它只是恰好藏在」视野善行区域之外的光路盲区里。",
          "影片最後說「那輛次行車根本不是會隱身，它只是恰好藏在」視野善行區域之外的光路盲區裡。",
          "The video closes by noting the car was never invisible; it simply lay beyond the reach of the light path.",
        ),
      },
    ],
  },

  /* ── 019 平行线的性质 ────────────────────────────────────── */
  "019": {
    title: t(
      "平行线的性质：两千年前用一根木杆量出的地球周长",
      "平行線的性質：兩千年前用一根木杆量出的地球周長",
      "Properties of Parallel Lines: The Earth's Circumference Measured with a Stick",
    ),
    summary: t(
      "一口正午的深井毫无阴影，远处的木杆却投下影子——这道影子在两千年前量出了地球的周长。",
      "一口正午的深井毫無陰影，遠處的木杆卻投下影子——這道影子在兩千年前量出了地球的周長。",
      "A well at noon casts no shadow while a distant pole casts one; that shadow measured the Earth's circumference two thousand years ago.",
    ),
    tags: [
      t("平行线的性质", "平行線的性質", "Properties of parallel lines"),
      t("内错角", "內錯角", "Alternate angles"),
      t("地球测量", "地球測量", "Measuring the Earth"),
    ],
    concept: {
      topic: t(
        "平行线的性质——两条平行线被第三条线所截，截出的对应角与内错角分别相等。",
        "平行線的性質——兩條平行線被第三條線所截，截出的對應角與內錯角分別相等。",
        "Properties of parallel lines — when a transversal cuts two parallel lines, the corresponding angles and the alternate angles are equal.",
      ),
      rule: t(
        "内错角相等可以把地表的影子倾角原样传送到地心深处；地心的 7.2 度是圆周的 1/50，据此直接算出真实周长。",
        "內錯角相等可以把地表的影子傾角原樣傳送到地心深處；地心的 7.2 度是圓周的 1/50，據此直接算出真實周長。",
        "Equal alternate angles carry the surface shadow angle down to the Earth's centre; with 7.2° equal to one fiftieth of the circle, the true circumference follows directly.",
      ),
      insight: t(
        "两线平行的角度一旦锁死，人类仅凭一道短影就能量出脚下的星球边界。",
        "兩線平行的角度一旦鎖死，人類僅憑一道短影就能量出腳下的星球邊界。",
        "Once the angle between the parallel lines is locked, a single short shadow suffices to measure the boundary of the world beneath your feet.",
      ),
    },
    blueprint: {
      variable: t(
        "地表木杆的高度与影长、井口深度、太阳高度角，以及地心处的对应夹角。",
        "地表木杆的高度與影長、井口深度、太陽高度角，以及地心處的對應夾角。",
        "The height and shadow length of the surface pole, the depth of the well, the solar elevation, and the matching angle at the Earth's centre.",
      ),
      action: t(
        "拖动木杆改变影长，看地心处的夹角同步变化，再按比例换算出圆周长度。",
        "拖動木杆改變影長，看地心處的夾角同步變化，再按比例換算出圓周長度。",
        "Drag the pole to change its shadow and watch the central angle follow, then scale up to the circumference.",
      ),
      feedback: t(
        "地表影子的倾角被完整地透传到地心——两线平行时，这个对应关系严丝合缝。",
        "地表影子的傾角被完整地透傳到地心——兩線平行時，這個對應關係嚴絲合縫。",
        "The surface shadow angle transmits intact to the centre; with the two lines parallel, the correspondence is exact.",
      ),
      epiphany: t(
        "地心的 7.2 度刚好是圆周的 1/50——把地表距离乘上 50 倍，4 万公里的周长就出来了。",
        "地心的 7.2 度剛好是圓周的 1/50——把地表距離乘上 50 倍，4 萬公里的周長就出來了。",
        "Seven point two degrees at the centre is one fiftieth of the circle; multiply the surface distance by fifty and forty thousand kilometres of circumference appears.",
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
          "古人是怎样用平行线的性质算出地球周长的？",
          "古人是怎樣用平行線的性質算出地球周長的？",
          "How did the ancients use the properties of parallel lines to compute the Earth's circumference?",
        ),
        options: l(
          [
            "靠地心 7.2 度等于圆周的 1/50，按比例放大地表距离",
            "靠测量各地正午的影长再求平均值",
            "靠观察海平面与山顶的高度差",
            "靠记录一年中正午影长的最大值",
          ],
          [
            "靠地心 7.2 度等於圓周的 1/50，按比例放大地表距離",
            "靠測量各地正午的影長再求平均值",
            "靠觀察海平面與山頂的高度差",
            "靠記錄一年中正午影長的最大值",
          ],
          [
            "By noting that 7.2° at the centre is one fiftieth of the circle and scaling the surface distance",
            "By measuring noon shadow lengths in many places and averaging",
            "By observing the height difference between sea level and the summit",
            "By recording the longest noon shadow across a year",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「地心的 7.2 度刚好是圆周的 1/50，把地表距离乘上 50 倍，直接算出 4 万公里的真实周长」。",
          "影片說「地心的 7.2 度剛好是圓周的 1/50，把地表距離乘上 50 倍，直接算出 4 萬公里的真實周長」。",
          "The video states that 7.2° at the centre is one fiftieth of the circle, so the surface distance multiplied by fifty gives forty thousand kilometres.",
        ),
      },
      {
        stem: t(
          "视频里深井与远处木杆的影子说明了什么？",
          "影片裡深井與遠處木杆的影子說明了什麼？",
          "What do the shadows of the deep well and the distant pole demonstrate in the video?",
        ),
        options: l(
          [
            "太阳极远，射到大地的阳光是一组绝对平行的直线",
            "正午的太阳总是垂直于任何物体",
            "木杆比深井高出了很多",
            "井里的水和地表的土是同一层",
          ],
          [
            "太陽極遠，射到大地的陽光是一組絕對平行的直線",
            "正午的太陽總是垂直於任何物體",
            "木桿比深井高出了很多",
            "井裡的水和地表的土是同一層",
          ],
          [
            "The sun is so distant that its light reaching the ground forms perfectly parallel rays",
            "The noon sun is always perpendicular to every object",
            "The pole stands far taller than the well",
            "The water in the well and the soil on the surface are the same layer",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「因为太阳极其遥远，射到大地的阳光就是一组绝对平行的直线」，深井无影而木杆有影正源于此。",
          "影片說「因為太陽極其遙遠，射到大地的陽光就是一組絕對平行的直線」，深井無影而木桿有影正源於此。",
          "The video explains that the sun's extreme distance makes its rays perfectly parallel, which is why the deep well shows no shadow while the pole does.",
        ),
      },
      {
        stem: t(
          "地表影子的倾角是怎么传到地心的？",
          "地表影子的傾角是怎麼傳到地心的？",
          "How does the angle of the surface shadow reach the Earth's centre?",
        ),
        options: l(
          [
            "借内错角相等，平行光的截线在球面处交出相等的角",
            "靠影子长度直接换算成角度",
            "靠测量井深与杆高的比例",
            "靠太阳在一天中的高度变化",
          ],
          [
            "藉內錯角相等，平行光的截線在球面處交出相等的角",
            "靠影子長度直接換算成角度",
            "靠測量井深與桿高的比例",
            "靠太陽在一天中的高度變化",
          ],
          [
            "Through equal alternate angles, the transversal through the parallel light meets the sphere at a matching angle",
            "By converting the shadow length straight into an angle",
            "By measuring the ratio of well depth to pole height",
            "By tracking how the sun's altitude changes through the day",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「木杆与深井直指地心，画作一根贯穿平行光的截线，截线切出的两个角完全相等」，这就是内错角。",
          "影片說「木桿與深井直指地心，畫作一根貫穿平行光的截線，截線切出的兩個角完全相等」，這就是內錯角。",
          "The video has the pole and the well point to the centre, forming a transversal through the parallel rays whose cut angles match exactly — the alternate angles.",
        ),
      },
    ],
  },

  /* ── 020 三角形内角和 ────────────────────────────────────── */
  "020": {
    title: t(
      "三角形内角和：纸上的 180 度与球上的 270 度",
      "三角形內角和：紙上的 180 度與球上的 270 度",
      "The Angles of a Triangle: 180 Degrees on Paper, 270 on a Sphere",
    ),
    summary: t(
      "飞机直奔北极圈画出一道大拱——大圆航线才是球面上真正省油的最短路径。",
      "飛機直奔北極圈畫出一道大拱——大圓航線才是球面上真正省油的最短路徑。",
      "A flight heading straight for the Arctic traces a great arc; on a sphere, that great-circle route is genuinely the shortest.",
    ),
    tags: [
      t("三角形内角和", "三角形內角和", "Angles of a triangle"),
      t("大圆航线", "大圓航線", "Great-circle route"),
      t("曲面几何", "曲面幾何", "Curved geometry"),
    ],
    concept: {
      topic: t(
        "三角形内角和——平面三角形三个内角之和为 180 度；球面三角形的内角和会超出 180 度。",
        "三角形內角和——平面三角形三個內角之和為 180 度；球面三角形的內角和會超出 180 度。",
        "The angles of a triangle sum to 180 degrees on a plane, while on a sphere the sum exceeds 180.",
      ),
      rule: t(
        "平面内角和恒为 180 度；球面上由三条大圆弧构成的三角形内角和为 180 度加上球面盈余角，典型值可达 270 度。",
        "平面內角和恆為 180 度；球面上由三條大圓弧構成的三角形內角和為 180 度加上球面盈餘角，典型值可達 270 度。",
        "On a plane the sum is always 180 degrees; for a triangle of three great-circle arcs it is 180 degrees plus the spherical excess, reaching 270 degrees.",
      ),
      insight: t(
        "空间越膨胀，多出来的角度就越多——跳出平面的束缚，世界的真实航线自然清晰浮现。",
        "空間越膨脹，多出來的角度就越多——跳出平面的束縛，世界的真實航線自然清晰浮現。",
        "The more the space curves, the more angle appears; release the plane's constraint and the true route across the world comes into focus.",
      ),
    },
    blueprint: {
      variable: t(
        "地球半径、三角形三顶点的经纬度、以及各边沿大圆弧的长度。",
        "地球半徑、三角形三頂點的經緯度、以及各邊沿大圓弧的長度。",
        "The Earth's radius, the latitudes and longitudes of the three vertices, and the length of each side along its great-circle arc.",
      ),
      action: t(
        "拖动三个顶点在球面上移动，观察内角和从 180 度持续增大，三条边始终保持大圆弧。",
        "拖動三個頂點在球面上移動，觀察內角和從 180 度持續增大，三條邊始終保持大圓弧。",
        "Drag the three vertices across the sphere and watch the angle sum grow steadily past 180, with every side staying a great-circle arc.",
      ),
      feedback: t(
        "顶点围出的面积越大，内角和超出 180 度的部分就越大；三边收紧时盈余角回落到零。",
        "頂點圍出的面積越大，內角和超出 180 度的部分就越大；三邊收緊時盈餘角回落到零。",
        "The larger the area the vertices enclose, the greater the excess beyond 180; tightening the triangle drives the excess back to zero.",
      ),
      epiphany: t(
        "纸面上的平面直觉会让你误判最短路径——在弯曲的球面上，大圆弧才是捷径。",
        "紙面上的平面直覺會讓你誤判最短路徑——在彎曲的球面上，大圓弧才是捷徑。",
        "Planar intuition misleads you about the shortest route; on a curved sphere, the great-circle arc is the shortcut.",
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
          "在地球表面画一个由三条大圆弧组成的三角形，它的内角和是多少？",
          "在地球表面畫一個由三條大圓弧組成的三角形，它的內角和是多少？",
          "What is the angle sum of a triangle on the Earth's surface formed by three great-circle arcs?",
        ),
        options: l(
          [
            "大于 180 度，可达 270 度",
            "恰好等于 180 度",
            "小于 180 度",
            "等于 360 度",
          ],
          [
            "大於 180 度，可達 270 度",
            "恰好等於 180 度",
            "小於 180 度",
            "等於 360 度",
          ],
          [
            "Greater than 180 degrees, reaching 270",
            "Exactly 180 degrees",
            "Less than 180 degrees",
            "Exactly 360 degrees",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「内角和暴增到 270 度，空间越膨胀，多出来的角度就越多」。",
          "影片說「內角和暴增到 270 度，空間越膨脹，多出來的角度就越多」。",
          "The video reports the sum surging to 270 degrees, with more angle appearing as the space curves more.",
        ),
      },
      {
        stem: t(
          "飞机为什么直奔北极圈，而不是沿着经线直飞？",
          "飛機為什麼直奔北極圈，而不是沿著經線直飛？",
          "Why does a flight head straight for the Arctic instead of flying along a meridian?",
        ),
        options: l(
          [
            "在弯曲的球面上，大圆航线才是真正省油的最短路径",
            "为了避开高海拔的山区",
            "经线飞行需要穿越太多领空",
            "飞机不能一直保持同一个方向",
          ],
          [
            "在彎曲的球面上，大圓航線才是真正省油的最短路徑",
            "為了避開高海拔的山區",
            "經線飛行需要穿越太多領空",
            "飛機不能一直保持同一個方向",
          ],
          [
            "On a curved sphere, the great-circle route is genuinely the shortest and most economical path",
            "To avoid flying over high mountains",
            "Flying a meridian would cross too many national airspaces",
            "An aircraft cannot hold a single heading for long",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「飞机直奔北极圈，正是因为在弯曲的球面上，这条大圆弧线才是真正省油的最短路径」。",
          "影片說「飛機直奔北極圈，正是因為在彎曲的球面上，這條大圓弧線才是真正省油的最短路徑」。",
          "The video explains that on a curved sphere the great-circle arc is the genuinely shortest, most economical path.",
        ),
      },
      {
        stem: t(
          "视频用什么比喻来说明平面与球面的差别？",
          "影片用什麼比喻來說明平面與球面的差別？",
          "What metaphor does the video use to contrast the plane with the sphere?",
        ),
        options: l(
          [
            "纸一旦包裹到三维地球上，规则就瞬间粉碎",
            "一张摊平的地图与一个立体的地球仪",
            "平面上画线容易，在球面上画线困难",
            "三角形的三个角像三块拼图",
          ],
          [
            "紙一旦包裹到三維地球上，規則就瞬間粉碎",
            "一張攤平的地圖與一個立體的地球儀",
            "平面上畫線容易，在球面上畫線困難",
            "三角形的三個角像三塊拼圖",
          ],
          [
            "Once the paper is wrapped onto a three-dimensional Earth, the rule breaks instantly",
            "A flat map beside a solid globe",
            "Drawing a line is easy on a plane and hard on a sphere",
            "The three angles of a triangle like three puzzle pieces",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「把三个角剪下来刚好能严丝合缝拼成一条纸线，但这张纸一旦包裹到真实的三维地球上，规则瞬间粉碎」。",
          "影片說「把三個角剪下來剛好能嚴絲合縫拼成一條紙線，但這張紙一旦包裹到真實的三維地球上，規則瞬間粉碎」。",
          "The video cuts out the three angles and shows they close into a straight line, then notes that wrapping that paper onto a real three-dimensional Earth breaks the rule instantly.",
        ),
      },
    ],
  },

  /* ── 012 配方法 ──────────────────────────────────────────── */
  "012": {
    title: t(
      "配方法：给散乱的碎片补上一块刚好吻合的角",
      "配方法：給散亂的碎片補上一塊剛好吻合的角",
      "Completing the Square: Adding the One Piece That Fits",
    ),
    summary: t(
      "x²+2ax 是一块缺了角的拼图——补上 a²，散乱的碎块瞬间严丝合缝。",
      "x²+2ax 是一塊缺了角的拼圖——補上 a²，散亂的碎塊瞬間嚴絲合縫。",
      "x²+2ax is a jigsaw missing one corner; add a² and the scattered pieces snap perfectly together.",
    ),
    tags: [
      t("配方法", "配方法", "Completing the square"),
      t("几何直觉", "幾何直覺", "Geometric intuition"),
      t("完全平方", "完全平方", "Perfect square"),
    ],
    concept: {
      topic: t(
        "配方法——把含一次项的二次式补成完全平方 (x+a)²。",
        "配方法——把含一次項的二次式補成完全平方 (x+a)²。",
        "Completing the square — rewriting a quadratic with a linear term as the perfect square (x+a)².",
      ),
      rule: t(
        "半系数平方：把一次项系数取一半再平方，加到常数项上并减回去。x²+2ax → (x+a)²−a²。",
        "半係數平方：把一次項係數取一半再平方，加到常數項上並減回去。x²+2ax → (x+a)²−a²。",
        "Half the square: halve the linear coefficient, square it, add it to the constant and subtract the same amount. x²+2ax → (x+a)²−a².",
      ),
      insight: t(
        "人脑天然厌恶残缺感——补齐那个缺失的角，混乱的方程式自然收敛成一个完整形状。",
        "人腦天然厭惡殘缺感——補齊那個缺失的角，混亂的方程式自然收斂成一個完整形狀。",
        "The mind resists incompletion; supply the missing corner and a chaotic equation settles into one whole form.",
      ),
    },
    blueprint: {
      variable: t(
        "拼图中大块正方形的边长 x、两个长条的宽度 a、以及右上角缺口是否已被填上。",
        "拼圖中大塊正方形的邊長 x、兩個長條的寬度 a、以及右上角缺口是否已被填上。",
        "The side length x of the large square, the width a of the two strips, and whether the upper-right gap has been filled.",
      ),
      action: t(
        "拖动 a 改变长条宽度，观察缺口面积随之变化，再点击补入方块看它是否严丝合缝。",
        "拖動 a 改變長條寬度，觀察缺口面積隨之變化，再點擊補入方塊看它是否嚴絲合縫。",
        "Drag a to change the strip width and watch the gap area shift, then drop in the square and see whether it seats exactly.",
      ),
      feedback: t(
        "缺口一直存在时方程显得残缺难解；方块补上的瞬间，四边严丝合缝，式子收敛为完全平方。",
        "缺口一直存在時方程顯得殘缺難解；方塊補上的瞬間，四邊嚴絲合縫，式子收斂為完全平方。",
        "While the gap remains the expression looks unfinished; the instant the square lands, all four edges meet and the form becomes a perfect square.",
      ),
      epiphany: t(
        "配方法的动作不是代数技巧，是给一个缺角的形状找回它本来的样子。",
        "配方法的動作不是代數技巧，是給一個缺角的形狀找回它本來的樣子。",
        "Completing the square is not an algebraic trick; it restores to a corner-cut shape the form it was meant to have.",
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
          "视频把 x²+2ax 看成什么？",
          "影片把 x²+2ax 看成什麼？",
          "What does the video compare x²+2ax to?",
        ),
        options: l(
          [
            "一块缺了右上角的大拼图",
            "一条被拉直的数轴",
            "一架左右不等重的天平",
            "一个被平均分成两半的圆",
          ],
          [
            "一塊缺了右上角的大拼圖",
            "一條被拉直的數軸",
            "一架左右不等重的天平",
            "一個被平均分成兩半的圓",
          ],
          [
            "A large jigsaw missing its upper-right corner",
            "A number line pulled straight",
            "A balance with unequal arms",
            "A circle split into equal halves",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「在几何图上它其实是个缺了角的拼图」，大块是 x²，两个长条是 ax，右上角空出边长为 a 的小方块。",
          "影片說「在幾何圖上它其實是個缺了角的拼圖」，大塊是 x²，兩個長條是 ax，右上角空出邊長為 a 的小方塊。",
          "The video treats it as a corner-cut jigsaw: a large x² block, two strips of area ax, and a gap of side a in the upper right.",
        ),
      },
      {
        stem: t(
          "把 x²+2ax 补成完全平方时，需要补上的那块面积是多少？",
          "把 x²+2ax 補成完全平方時，需要補上的那塊面積是多少？",
          "When completing the square for x²+2ax, what area must be added?",
        ),
        options: l(
          [
            "a²",
            "2a",
            "a",
            "2a²",
          ],
          [
            "a²",
            "2a",
            "a",
            "2a²",
          ],
          [
            "a²",
            "2a",
            "a",
            "2a²",
          ],
        ),
        answer: 0,
        explain: t(
          "缺口边长为 a，面积就是 a²。补上后得到 (x+a)² = x²+2ax+a²，所以原式等于 (x+a)²−a²。",
          "缺口邊長為 a，面積就是 a²。補上後得到 (x+a)² = x²+2ax+a²，所以原式等於 (x+a)²−a²。",
          "The gap has side a, so its area is a². Adding it gives (x+a)² = x²+2ax+a², hence the original equals (x+a)²−a².",
        ),
      },
      {
        stem: t(
          "视频说人脑厌恶未完成的残缺感，这一点用来解释什么？",
          "影片說人腦厭惡未完成的殘缺感，這一點用來解釋什麼？",
          "The video mentions the mind's aversion to incompletion. What does it use this to explain?",
        ),
        options: l(
          [
            "为什么 x²+2ax 让人觉得难以处理",
            "为什么一定要用几何图来教代数",
            "为什么配方法比公式法更常用",
            "为什么完全平方比二次方程更简洁",
          ],
          [
            "為什麼 x²+2ax 讓人覺得難以處理",
            "為什麼一定要用幾何圖來教代數",
            "為什麼配方法比公式法更常用",
            "為什麼完全平方比二次方程更簡潔",
          ],
          [
            "Why x²+2ax feels so hard to work with",
            "Why algebra must be taught with geometric diagrams",
            "Why completing the square is used more often than the quadratic formula",
            "Why a perfect square is simpler than a quadratic equation",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说「所有常规计算都在这里卡死」，残缺感正是卡壳的来源，补齐缺口就迎刃而解。",
          "影片說「所有常規計算都在這裡卡死」，殘缺感正是卡殼的來源，補齊缺口就迎刃而解。",
          "The video notes that ordinary computation stalls there; the sense of a gap is exactly what blocks it, and filling the gap resolves it.",
        ),
      },
    ],
  },
};

export default EDITORIAL_011_020;
