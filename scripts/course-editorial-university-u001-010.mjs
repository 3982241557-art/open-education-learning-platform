/**
 * 课程编辑文案 · 大学卷（U001–U010）
 * ==================================
 *
 * 大学学段 10 课的三语文案：标题、一句话钩子、3 个标签、
 * 概念卡（数学主题 / 核心规律 / 跨学科洞察）、互动蓝图与内嵌测验。
 *
 * 内容依据
 * --------
 *
 * 每份文案都紧扣视频真实讲解内容——由 Whisper 对桌面原始视频
 * 逐句听写得到（缓存见 ``scripts/.cache/transcripts/``），核对后写成。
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

/** 大学卷 U001–U010。 */
export const EDITORIAL_UNIVERSITY_U001_010 = {
  /* ══════════════ U001 · 皮亚诺公理 ══════════════ */
  U001: {
    title: t(
      "皮亚诺公理：把无穷焦虑拆成下一步",
      "皮亞諾公理：把無窮焦慮拆成下一步",
      "Peano's Axioms: Turning Infinite Anxiety into the Next Step",
    ),
    summary: t(
      "99+ 未读消息和几十页论文压过来时，大脑把它们当成一个连绵的无穷大，于是过载。数学的智慧是降维：锚定唯一的起点 1，再定一条「找下一个」的法则。",
      "99+ 未讀訊息和幾十頁論文壓過來時，大腦把它們當成一個連綿的無窮大，於是過載。數學的智慧是降維：錨定唯一的起點 1，再定一條「找下一個」的法則。",
      "99+ unread messages and dozens of paper pages feel like one continuous infinity, so the brain overloads. Maths reduces the dimension: anchor the single starting point 1, then fix a rule for the next one.",
    ),
    tags: [l("皮亚诺公理", "皮亞諾公理", "Peano axioms"), l("后继函数", "後繼函數", "Successor"), l("归纳构造", "歸納構造", "Inductive construction")],
    concept: {
      topic: t(
        "自然数由唯一的起点 1 和一条后继法则一步步构造出来。",
        "自然數由唯一的起點 1 和一條後繼法則一步步構造出來。",
        "The natural numbers are built step by step from the single starting point 1 and a successor rule.",
      ),
      rule: t(
        "先锚定起点，再定义「从当前节点跨向下一个节点」的动作；无需凝视终点。",
        "先錨定起點，再定義「從當前節點跨向下一個節點」的動作；無需凝視終點。",
        "Anchor the start, then define the move from one node to the next; the endpoint need not be in view.",
      ),
      insight: t(
        "无穷可以拆成一串离散、可控、可执行的具体步骤，不必一次吞下整体。",
        "無窮可以拆成一串離散、可控、可執行的具體步驟，不必一次吞下整體。",
        "Infinity is not one swallowed whole; it is a string of discrete, controllable, executable steps.",
      ),
    },
    blueprint: blueprint(
      t("起点与后继步数。", "起點與後繼步數。", "The starting point and the number of successor steps."),
      t("拖动步数 n，看从 1 一步接一步构造出 n 的后继链。", "拖動步數 n，看從 1 一步接一步構造出 n 的後繼鏈。", "Drag n and watch the successor chain build from 1 to n, one step at a time."),
      t("链条逐节点点亮，当前节点与已走步数同步显示。", "鏈條逐節點點亮，當前節點與已走步數同步顯示。", "The chain lights node by node, showing the current node and steps taken."),
      t("只要盯着下一步，再大的 n 也只是有限次重复。", "只要盯著下一步，再大的 n 也只是有限次重複。", "Watch only the next step, and even a huge n is a finite repetition."),
    ),
    quiz: [
      {
        stem: t("皮亚诺公理中，构造自然数的绝对起点是？", "皮亞諾公理中，構造自然數的絕對起點是？", "In Peano's axioms, the absolute starting point is?"),
        options: l(["0 或 1", "无穷大", "负数", "π"], ["0 或 1", "無窮大", "負數", "π"], ["0 or 1", "Infinity", "A negative number", "π"]),
        answer: 0,
        explain: t("先锚定唯一的起点，再谈后继。", "先錨定唯一的起點，再談後繼。", "Anchor the single start before anything else."),
      },
      {
        stem: t("「后继函数」的作用是？", "「後繼函數」的作用是？", "What does the successor function do?"),
        options: l(["给出从当前节点走向下一个的法则", "把数变成无穷", "求最大数", "计算面积"], ["給出從當前節點走向下一個的法則", "把數變成無窮", "求最大數", "計算面積"], ["It gives the rule from one node to the next", "It turns numbers infinite", "It finds a maximum", "It computes area"]),
        answer: 0,
        explain: t("后继就是「下一步」的明确法则。", "後繼就是「下一步」的明確法則。", "Successor is the explicit rule for the next step."),
      },
      {
        stem: t("为什么把任务拆成离散步骤能缓解焦虑？", "為什麼把任務拆成離散步驟能緩解焦慮？", "Why does splitting tasks into discrete steps ease anxiety?"),
        options: l(["无穷的整体被换成有限、可控的具体行动", "因为任务变少了", "因为注意力转移了", "因为数字变小了"], ["無窮的整體被換成有限、可控的具體行動", "因為任務變少了", "因為注意力轉移了", "因為數字變小了"], ["The infinite whole becomes finite, controllable actions", "Because there are fewer tasks", "Because attention shifts", "Because the numbers get smaller"]),
        answer: 0,
        explain: t("降维之后，只剩当下这一步。", "降維之後，只剩當下這一步。", "After reducing dimension, only this step remains."),
      },
    ],
  },

  /* ══════════════ U002 · 洛必达法则 ══════════════ */
  U002: {
    title: t(
      "洛必达法则：当一切都归零，比速度",
      "洛必達法則：當一切都歸零，比速度",
      "L'Hôpital's Rule: When Everything Is Zero, Compare Speeds",
    ),
    summary: t(
      "两辆赛车冲向悬崖同时急刹，距离都趋于零，普通算术里 0/0 无意义。既然存量都是零，就去比导数：谁的速度更大，谁就更晚坠落。",
      "兩輛賽車衝向懸崖同時急剎，距離都趨於零，普通算術裡 0/0 無意義。既然存量都是零，就去比導數：誰的速度更大，誰就更晚墜落。",
      "Two cars brake toward a cliff, both distances heading to zero; ordinary arithmetic calls 0/0 meaningless. With both stocks at zero, compare derivatives: the greater speed falls later.",
    ),
    tags: [l("洛必达法则", "洛必達法則", "L'Hôpital's rule"), l("不定式", "不定式", "Indeterminate form"), l("导数比较", "導數比較", "Comparing derivatives")],
    concept: {
      topic: t(
        "0/0 型极限无法直接相除，但可以比较分子分母各自趋近于零的速度。",
        "0/0 型極限無法直接相除，但可以比較分子分母各自趨近於零的速度。",
        "A 0/0 limit cannot be divided directly, but the speeds at which numerator and denominator approach zero can be compared.",
      ),
      rule: t(
        "分子分母都趋于 0 且可导时，原极限等于导数之商（右式存在时）：lim f/g = lim f′/g′。",
        "分子分母都趨於 0 且可導時，原極限等於導數之商（右式存在時）：lim f/g = lim f′/g′。",
        "If f and g both tend to 0 and are differentiable, lim f/g = lim f′/g′ when the right side exists.",
      ),
      insight: t(
        "存量都归零时，决定结局的是变化速度；外部资源枯竭时，重启进化的速度才是胜负手。",
        "存量都歸零時，決定結局的是變化速度；外部資源枯竭時，重啟進化的速度才是勝負手。",
        "When stocks hit zero, speed decides; when resources dry up, how fast you restart is the difference.",
      ),
    },
    blueprint: blueprint(
      t("两车的初速度与加速度（即距离函数的导数）。", "兩車的初速度與加速度（即距離函數的導數）。", "Each car's speed and acceleration, the derivatives of distance."),
      t("拖动两车速度，看距离函数同时趋于零时谁更晚归零。", "拖動兩車速度，看距離函數同時趨於零時誰更晚歸零。", "Drag the speeds and watch which distance reaches zero later."),
      t("实时显示 f/g 的比值与 f′/g′ 的比值，二者同步收敛。", "即時顯示 f/g 的比值與 f′/g′ 的比值，二者同步收斂。", "The ratios f/g and f′/g′ are shown converging together."),
      t("比原值无路可走时，比变化率就有答案。", "比原值無路可走時，比變化率就有答案。", "When comparing values fails, compare rates of change."),
    ),
    quiz: [
      {
        stem: t("0/0 在普通算术里？", "0/0 在普通算術裡？", "0/0 in ordinary arithmetic is?"),
        options: l(["无意义（不定式）", "等于 0", "等于 1", "等于无穷"], ["無意義（不定式）", "等於 0", "等於 1", "等於無窮"], ["Meaningless (indeterminate)", "Zero", "One", "Infinity"]),
        answer: 0,
        explain: t("分母为零，无法直接相除。", "分母為零，無法直接相除。", "The denominator is zero, so direct division fails."),
      },
      {
        stem: t("洛必达法则比较的是什么？", "洛必達法則比較的是什麼？", "What does L'Hôpital's rule compare?"),
        options: l(["导数，即变化速度", "原值的绝对值", "常数项", "定义域大小"], ["導數，即變化速度", "原值的絕對值", "常數項", "定義域大小"], ["Derivatives, that is rates of change", "Absolute values", "Constant terms", "Domain size"]),
        answer: 0,
        explain: t("存量相同，就比增量速度。", "存量相同，就比增量速度。", "Same stock, so compare the rate."),
      },
      {
        stem: t("用洛必达法则的前提是？", "用洛必達法則的前提是？", "A precondition for applying it?"),
        options: l(["分子分母同时趋于 0（或无穷）且可导", "分母恒为正", "函数必须是一次函数", "极限必须等于 1"], ["分子分母同時趨於 0（或無窮）且可導", "分母恆為正", "函數必須是一次函數", "極限必須等於 1"], ["Both tend to 0 (or infinity) and are differentiable", "The denominator is positive", "The function is linear", "The limit must equal 1"]),
        answer: 0,
        explain: t("先确认是不定型，再求导比较。", "先確認是不定型，再求導比較。", "Confirm the indeterminate form, then differentiate."),
      },
    ],
  },

  /* ══════════════ U003 · 跨期消费折现 ══════════════ */
  U003: {
    title: t(
      "分期付款：把未来时间折成今天",
      "分期付款：把未來時間折成今天",
      "Instalments: Discounting Future Time into Today",
    ),
    summary: t(
      "今天拿到手的手机是现值 PV，未来几个月要还的钱是终值 FV，两者由 PV = FV / (1+r)^t 相连。陷阱在 t 站在指数上：时间一长，代价指数级爆炸。",
      "今天拿到手的手机是現值 PV，未來幾個月要還的錢是終值 FV，兩者由 PV = FV / (1+r)^t 相連。陷阱在 t 站在指數上：時間一長，代價指數級爆炸。",
      "Today's phone is the present value PV; the repayments are the future value FV, linked by PV = FV / (1+r)^t. The trap is t in the exponent: cost explodes exponentially.",
    ),
    tags: [l("现值与终值", "現值與終值", "PV and FV"), l("折现", "折現", "Discounting"), l("指数增长", "指數增長", "Exponential growth")],
    concept: {
      topic: t(
        "同样一笔钱，今天拿到与未来拿到并不等价，需要用利率把未来折回今天。",
        "同樣一筆錢，今天拿到與未來拿到並不等價，需要用利率把未來折回今天。",
        "Money today and money later are not equivalent; the rate discounts the future back to today.",
      ),
      rule: t(
        "PV = FV / (1+r)^t：期数 t 在指数上，t 越大折现越狠。",
        "PV = FV / (1+r)^t：期數 t 在指數上，t 越大折現越狠。",
        "PV = FV / (1+r)^t: t sits in the exponent, so longer terms discount harder.",
      ),
      insight: t(
        "存款时时间是印钞机，负债时复利是吞噬你的黑洞，方向相反，机制相同。",
        "存款時時間是印鈔機，負債時複利是吞噬你的黑洞，方向相反，機制相同。",
        "Saving makes time a printing press; debt makes compounding a black hole: opposite directions, same mechanism.",
      ),
    },
    blueprint: blueprint(
      t("分期期数 t、月利率 r 与每期还款额。", "分期期數 t、月利率 r 與每期還款額。", "Instalments t, monthly rate r and each payment."),
      t("拖动期数与利率，看 PV 与 FV 的差距如何被指数拉开。", "拖動期數與利率，看 PV 與 FV 的差距如何被指數拉開。", "Drag term and rate to see PV and FV pulled apart exponentially."),
      t("曲线同步显示 (1+r)^t 与折现后的等值现金。", "曲線同步顯示 (1+r)^t 與折現後的等值現金。", "The curve shows (1+r)^t and the discounted equivalent cash."),
      t("时间站在指数上，多一个月就是多一次乘法。", "時間站在指數上，多一個月就是多一次乘法。", "Time sits in the exponent: one more month is one more multiplication."),
    ),
    quiz: [
      {
        stem: t("今天拿到手的手机在经济学中叫？", "今天拿到手的手機在經濟學中叫？", "Today's phone is called?"),
        options: l(["现值 PV", "终值 FV", "年金", "利率"], ["現值 PV", "終值 FV", "年金", "利率"], ["Present value PV", "Future value FV", "Annuity", "Rate"]),
        answer: 0,
        explain: t("现在手中的价值就是现值。", "現在手中的價值就是現值。", "The value in hand now is the present value."),
      },
      {
        stem: t("PV = FV / (1+r)^t 中，t 位于？", "PV = FV / (1+r)^t 中，t 位於？", "In PV = FV / (1+r)^t, where is t?"),
        options: l(["指数上", "分子上", "分母的常数项", "根号内"], ["指數上", "分子上", "分母的常數項", "根號內"], ["In the exponent", "In the numerator", "As a constant in the denominator", "Inside a root"]),
        answer: 0,
        explain: t("正因为 t 在指数上，代价才会指数级爆炸。", "正因為 t 在指數上，代價才會指數級爆炸。", "Because t is in the exponent, the cost explodes exponentially."),
      },
      {
        stem: t("同样利率下，期数从 3 增到 12，折现力度？", "同樣利率下，期數從 3 增到 12，折現力度？", "Same rate, term from 3 to 12: the discounting?"),
        options: l(["显著增强，代价指数增长", "不变", "减弱", "变成负数"], ["顯著增強，代價指數增長", "不變", "減弱", "變成負數"], ["Grows sharply, cost rises exponentially", "Unchanged", "Weakens", "Turns negative"]),
        answer: 0,
        explain: t("(1+r)^t 随 t 指数增长。", "(1+r)^t 隨 t 指數增長。", "(1+r)^t grows exponentially in t."),
      },
    ],
  },

  /* ══════════════ U004 · 等价无穷小 ══════════════ */
  U004: {
    title: t(
      "等价无穷小：微小之物也有对等价值",
      "等價無窮小：微小之物也有對等價值",
      "Equivalent Infinitesimals: Small Things Have Equal Worth",
    ),
    summary: t(
      "两个量都趋近于零时，数学家比较的是比值的极限。正弦与自变量单独看都微不足道，比值极限却稳稳等于 1。",
      "兩個量都趨近於零時，數學家比較的是比值的極限。正弦與自變量單獨看都微不足道，比值極限卻穩穩等於 1。",
      "When two quantities approach zero, mathematicians compare their ratio's limit rather than absolute difference. sin x and x each look negligible, yet the ratio's limit is exactly 1.",
    ),
    tags: [l("等价无穷小", "等價無窮小", "Equivalent infinitesimals"), l("极限比值", "極限比值", "Limit of a ratio"), l("同阶比较", "同階比較", "Same-order comparison")],
    concept: {
      topic: t(
        "两个无穷小量趋于零的节奏若同频，它们的比值极限就是有限常数。",
        "兩個無窮小量趨於零的節奏若同頻，它們的比值極限就是有限常數。",
        "If two infinitesimals vanish at the same rhythm, their ratio has a finite limit.",
      ),
      rule: t(
        "等价的两个无穷小在乘积与商中可以互相替换，例如自变量趋于 0 时 lim(sin x / x) = 1。",
        "等價的兩個無窮小在乘積與商中可以互相替換，例如自變量趨於 0 時 lim(sin x / x) = 1。",
        "sin x ~ x as x→0, that is lim sin x / x = 1; equivalents can replace each other in products and quotients.",
      ),
      insight: t(
        "绝对值微小并不等于价值微小：在比例的视野里，同频生长的小事物同样对等。",
        "絕對值微小並不等於價值微小：在比例的視野裡，同頻生長的小事物同樣對等。",
        "Small absolute size does not mean small worth: in ratio terms, things growing in step are equal.",
      ),
    },
    blueprint: blueprint(
      t("x 趋近于零的程度。", "x 趨近於零的程度。", "How close x gets to zero."),
      t("拖动参数，同时观察正弦曲线、直线与它们的比值。", "拖動參數，同時觀察正弦曲線、直線與它們的比值。", "Drag x and watch sin x, x and their ratio together."),
      t("两条曲线几乎重合，比值读数稳定趋近 1。", "兩條曲線幾乎重合，比值讀數穩定趨近 1。", "The curves nearly coincide and the ratio settles to 1."),
      t("单个量可以微不足道，比例却可以毫不含糊。", "單個量可以微不足道，比例卻可以毫不含糊。", "A quantity can be tiny while the ratio stays sharp."),
    ),
    quiz: [
      {
        stem: t("lim(sin x / x)（x→0）等于？", "lim(sin x / x)（x→0）等於？", "lim(sin x / x) as x→0 equals?"),
        options: l(["1", "0", "无穷", "不存在"], ["1", "0", "無窮", "不存在"], ["1", "0", "Infinity", "Does not exist"]),
        answer: 0,
        explain: t("sin x 与 x 是等价无穷小。", "sin x 與 x 是等價無窮小。", "sin x and x are equivalent infinitesimals."),
      },
      {
        stem: t("比较两个无穷小时，数学家看的是？", "比較兩個無窮小時，數學家看的是？", "Comparing two infinitesimals, mathematicians look at?"),
        options: l(["比值的极限", "绝对的差值", "各自的符号", "它们的和"], ["比值的極限", "絕對的差值", "各自的符號", "它們的和"], ["The limit of their ratio", "Their absolute difference", "Their signs", "Their sum"]),
        answer: 0,
        explain: t("差值趋零毫无信息，比值才有结构。", "差值趨零毫無信息，比值才有結構。", "The difference gives no information; the ratio does."),
      },
      {
        stem: t("「等价」在乘除运算中可以？", "「等價」在乘除運算中可以？", "In products and quotients, equivalent means you may?"),
        options: l(["互相替换而不改变极限", "直接相加", "任意取反", "忽略正负号"], ["互相替換而不改變極限", "直接相加", "任意取反", "忽略正負號"], ["Replace one with the other without changing the limit", "Add them directly", "Flip them freely", "Ignore signs"]),
        answer: 0,
        explain: t("等价替换只保证乘除结构下的极限不变。", "等價替換只保證乘除結構下的極限不變。", "Replacement preserves the limit in multiplicative structure."),
      },
    ],
  },

  /* ══════════════ U005 · 无理数与连续性 ══════════════ */
  U005: {
    title: t(
      "无理数：补全那条千疮百孔的数轴",
      "無理數：補全那條千瘡百孔的數軸",
      "Irrationals: Filling a Punctured Number Line",
    ),
    summary: t(
      "完美的计划被意外打乱就想全盘放弃，因为把人生想成了严丝合缝的整数与分数。可光靠有理数，数轴放大看处处是洞。",
      "完美的計劃被意外打亂就想全盤放棄，因為把人生想成了嚴絲合縫的整數與分數。可光靠有理數，數軸放大看處處是洞。",
      "One disruption makes you want to abandon the plan, as if life had to be seamless. But with rationals alone the number line is full of holes when magnified.",
    ),
    tags: [l("无理数", "無理數", "Irrationals"), l("稠密与完备", "稠密與完備", "Dense and complete"), l("连续性", "連續性", "Continuity")],
    concept: {
      topic: t(
        "有理数在数轴上是稠密的，却有缝隙；无理数补全这些缝隙，使实数完备。",
        "有理數在數軸上是稠密的，卻有縫隙；無理數補全這些縫隙，使實數完備。",
        "Rationals are dense on the line yet leave gaps; irrationals fill them, making the reals complete.",
      ),
      rule: t(
        "√2 不是有理数，但它有确定的位置；实数是「有理数 + 无理数」的无缝整体。",
        "√2 不是有理數，但它有確定的位置；實數是「有理數 + 無理數」的無縫整體。",
        "√2 is irrational yet has a definite position; the reals are rationals plus irrationals, seamless.",
      ),
      insight: t(
        "看似失控的变数，恰好嵌进原本的裂缝：完美反而是脆弱的幻觉。",
        "看似失控的變數，恰好嵌進原本的裂縫：完美反而是脆弱的幻覺。",
        "The seemingly uncontrollable variable fits the crack: perfection is the fragile illusion.",
      ),
    },
    blueprint: blueprint(
      t("数轴放大倍数与所取的有理数点。", "數軸放大倍數與所取的有理數點。", "Magnification and the rationals shown."),
      t("不断放大数轴，观察 √2 附近的空洞始终存在。", "不斷放大數軸，觀察 √2 附近的空洞始終存在。", "Keep zooming and watch the gap near √2 persist."),
      t("空洞位置稳定在 √2 ≈ 1.4142，有理点越来越密却填不满。", "空洞位置穩定在 √2 ≈ 1.4142，有理點越來越密卻填不滿。", "The gap stays at √2 ≈ 1.4142 while rationals crowd but never fill it."),
      t("补上一个无理数，断裂的线才连成一条。", "補上一個無理數，斷裂的線才連成一條。", "Add one irrational and the broken line joins into one."),
    ),
    quiz: [
      {
        stem: t("√2 属于？", "√2 屬於？", "√2 is?"),
        options: l(["无理数", "整数", "有限小数", "分数"], ["無理數", "整數", "有限小數", "分數"], ["Irrational", "An integer", "A finite decimal", "A fraction"]),
        answer: 0,
        explain: t("它不能写成两个整数之比。", "它不能寫成兩個整數之比。", "It cannot be written as a ratio of integers."),
      },
      {
        stem: t("仅凭有理数，数轴的问题是什么？", "僅憑有理數，數軸的問題是什麼？", "With rationals alone, what is wrong with the line?"),
        options: l(["处处有缝隙，并不完备", "点数太少", "无法排序", "没有零点"], ["處處有縫隙，並不完備", "點數太少", "無法排序", "沒有零點"], ["It has gaps and is not complete", "Too few points", "Cannot be ordered", "No zero"]),
        answer: 0,
        explain: t("稠密不等于完备。", "稠密不等於完備。", "Dense does not mean complete."),
      },
      {
        stem: t("补入无理数之后，实数集？", "補入無理數之後，實數集？", "After adding irrationals, the reals are?"),
        options: l(["完备，数轴无缝", "仍然有洞", "只剩有理数", "变成平面"], ["完備，數軸無縫", "仍然有洞", "只剩有理數", "變成平面"], ["Complete, with no gaps", "Still holed", "Just rationals", "A plane"]),
        answer: 0,
        explain: t("实数的完备性让极限都有落点。", "實數的完備性讓極限都有落點。", "Completeness gives every limit a place to land."),
      },
    ],
  },

  /* ══════════════ U006 · 圆周率与逼近极限 ══════════════ */
  U006: {
    title: t(
      "圆周率：直线永远追不上那条曲线",
      "圓周率：直線永遠追不上那條曲線",
      "π: Why Lines Never Catch the Curve",
    ),
    summary: t(
      "用直尺和小方块去拼一个完美的圆：方块切得再细，也只是线性逼近。边缘处永远留着微小的缝隙，这就是误差项。",
      "用直尺和小方塊去拼一個完美的圓：方塊切得再細，也只是線性逼近。邊緣處永遠留著微小的縫隙，這就是誤差項。",
      "Building a perfect circle from a ruler and tiny squares: however fine, it is only linear approximation. A tiny gap always remains at the edge: the error term.",
    ),
    tags: [l("线性逼近", "線性逼近", "Linear approximation"), l("误差项", "誤差項", "Error term"), l("极限", "極限", "Limits")],
    concept: {
      topic: t(
        "用折线逼近曲线，误差随细分变小但不会凭空消失，其消失方式由极限刻画。",
        "用折線逼近曲線，誤差隨細分變小但不會憑空消失，其消失方式由極限刻畫。",
        "Approximating a curve with straight segments shrinks the error under refinement, but only limits describe how it vanishes.",
      ),
      rule: t(
        "多边形边数 n 增加时，周长趋近 2πr，误差按 1/n² 量级缩小。",
        "多邊形邊數 n 增加時，周長趨近 2πr，誤差按 1/n² 量級縮小。",
        "As the polygon's side count n grows, the perimeter approaches 2πr with error on the order of 1/n².",
      ),
      insight: t(
        "计划出现偏差并不代表失败，那是直线逼近曲线的数学宿命；留出缓冲，误差才可控。",
        "計劃出現偏差並不代表失敗，那是直線逼近曲線的數學宿命；留出緩衝，誤差才可控。",
        "A plan drifting is not failure but the fate of lines approximating curves; leave a buffer and the error stays controlled.",
      ),
    },
    blueprint: blueprint(
      t("正多边形的边数 n。", "正多邊形的邊數 n。", "The polygon's side count n."),
      t("拖动 n，看多边形逐边贴合圆周，同时读出误差。", "拖動 n，看多邊形逐邊貼合圓周，同時讀出誤差。", "Drag n and watch the polygon hug the circle while the error is read out."),
      t("周长读数逼近 2πr，误差条按 1/n² 收窄。", "周長讀數逼近 2πr，誤差條按 1/n² 收窄。", "The perimeter nears 2πr and the error bar narrows like 1/n²."),
      t("无限细分只是趋近，极限才是终点。", "無限細分只是趨近，極限才是終點。", "Endless refinement only approaches; the limit is the destination."),
    ),
    quiz: [
      {
        stem: t("正 n 边形边数增加，周长趋近？", "正 n 邊形邊數增加，周長趨近？", "As n grows, the polygon's perimeter approaches?"),
        options: l(["2πr", "πr²", "4r", "πr"], ["2πr", "πr²", "4r", "πr"], ["2πr", "πr²", "4r", "πr"]),
        answer: 0,
        explain: t("圆的周长就是 2πr。", "圓的周長就是 2πr。", "A circle's circumference is 2πr."),
      },
      {
        stem: t("用直线逼近曲线，误差会？", "用直線逼近曲線，誤差會？", "Approximating a curve with lines, the error?"),
        options: l(["随细分变小但始终存在，由极限刻画", "完全消失", "越来越大", "与细分无关"], ["隨細分變小但始終存在，由極限刻畫", "完全消失", "越來越大", "與細分無關"], ["Shrinks with refinement yet persists, described by a limit", "Vanishes entirely", "Grows", "Ignores refinement"]),
        answer: 0,
        explain: t("有限步永远差一点，极限才补齐。", "有限步永遠差一點，極限才補齊。", "Finite steps always fall short; the limit completes it."),
      },
      {
        stem: t("规划日程时，误差项的存在说明？", "規劃日程時，誤差項的存在說明？", "For scheduling, the error term means?"),
        options: l(["应主动留出缓冲空白", "计划必须分秒不差", "不需要计划", "误差可以删除"], ["應主動留出緩衝空白", "計劃必須分秒不差", "不需要計劃", "誤差可以刪除"], ["You should leave buffer", "Plans must be exact to the minute", "No plan is needed", "Error can be deleted"]),
        answer: 0,
        explain: t("接纳误差，才是真正的掌控。", "接納誤差，才是真正的掌控。", "Accepting error is real control."),
      },
    ],
  },

  /* ══════════════ U007 · 黄金分割与数列极限 ══════════════ */
  U007: {
    title: t(
      "收敛：让摇摆最终归位的那条通道",
      "收斂：讓搖擺最終歸位的那條通道",
      "Convergence: The Channel That Settles the Swing",
    ),
    summary: t(
      "自然生长的曲线一开始剧烈摇摆，没有生命出生即完美。加上一对微小的误差通道后，波动随步数迅速缩小，最终钻进极窄的通道内不再跑偏。",
      "自然生長的曲線一開始劇烈搖擺，沒有生命出生即完美。加上一對微小的誤差通道後，波動隨步數迅速縮小，最終鑽進極窄的通道內不再跑偏。",
      "A growing curve swings wildly at first: nothing is born perfect. Add a pair of tiny error channels and the swing shrinks fast, settling inside a narrow band.",
    ),
    tags: [l("收敛", "收斂", "Convergence"), l("黄金分割", "黃金分割", "Golden ratio"), l("误差通道", "誤差通道", "Error channel")],
    concept: {
      topic: t(
        "数列允许前期乱晃，只要误差最终被压进任意窄的通道，就叫收敛。",
        "數列允許前期亂晃，只要誤差最終被壓進任意窄的通道，就叫收斂。",
        "A sequence may swing wildly at first; if the error is eventually squeezed into any narrow band, it converges.",
      ),
      rule: t(
        "对任意 ε>0，总存在 N，使 n>N 后 |aₙ − L| < ε；斐波那契相邻两项之比收敛到 φ ≈ 1.618。",
        "對任意 ε>0，總存在 N，使 n>N 後 |aₙ − L| < ε；斐波那契相鄰兩項之比收斂到 φ ≈ 1.618。",
        "For any ε>0 there is N with |aₙ − L| < ε beyond it; consecutive Fibonacci ratios converge to φ ≈ 1.618.",
      ),
      insight: t(
        "极致的和谐来自无限逼近的动态结果，静态模板反而僵硬。",
        "極致的和諧來自無限逼近的動態結果，靜態模板反而僵硬。",
        "Supreme harmony is a dynamic approach, while a static template stays rigid.",
      ),
    },
    blueprint: blueprint(
      t("误差通道宽度 ε 与项数 n。", "誤差通道寬度 ε 與項數 n。", "The channel width ε and the term count n."),
      t("拖动 ε 与 n，看斐波那契比值如何钻进通道。", "拖動 ε 與 n，看斐波那契比值如何鑽進通道。", "Drag ε and n and watch the Fibonacci ratio enter the channel."),
      t("比值读数逼近 1.618，越界次数实时统计。", "比值讀數逼近 1.618，越界次數即時統計。", "The ratio nears 1.618 with excursions counted live."),
      t("收敛的关键是最终稳定，而非一路平稳。", "收斂的關鍵是最終穩定，而非一路平穩。", "Convergence is about settling in the end, not staying smooth throughout."),
    ),
    quiz: [
      {
        stem: t("数列收敛的定义关键是什么？", "數列收斂的定義關鍵是什麼？", "What is the key to convergence?"),
        options: l(["误差最终可以被压进任意窄的通道", "每项都必须相等", "必须单调递增", "第一项必须最大"], ["誤差最終可以被壓進任意窄的通道", "每項都必須相等", "必須單調遞增", "第一項必須最大"], ["The error eventually fits any narrow band", "All terms are equal", "It must be increasing", "The first term is largest"]),
        answer: 0,
        explain: t("ε 任意小，总能找到足够的 N。", "ε 任意小，總能找到足夠的 N。", "For any tiny ε there is a sufficient N."),
      },
      {
        stem: t("斐波那契相邻两项之比的极限是？", "斐波那契相鄰兩項之比的極限是？", "The limit of consecutive Fibonacci ratios is?"),
        options: l(["黄金分割 φ ≈ 1.618", "1", "2", "π"], ["黃金分割 φ ≈ 1.618", "1", "2", "π"], ["The golden ratio φ ≈ 1.618", "1", "2", "π"]),
        answer: 0,
        explain: t("比值在 φ 附近收敛。", "比值在 φ 附近收斂。", "The ratio converges to φ."),
      },
      {
        stem: t("前期剧烈摇摆的数列可以收敛吗？", "前期劇烈搖擺的數列可以收斂嗎？", "Can a wildly swinging sequence converge?"),
        options: l(["可以，只要最终被压进通道", "不可以，必须一开始就平稳", "只有常数数列可以", "只有单调数列可以"], ["可以，只要最終被壓進通道", "不可以，必須一開始就平穩", "只有常數數列可以", "只有單調數列可以"], ["Yes, as long as it is eventually squeezed in", "No, it must be smooth from the start", "Only constant sequences", "Only monotone ones"]),
        answer: 0,
        explain: t("收敛只约束尾部行为。", "收斂只約束尾部行為。", "Convergence constrains only the tail."),
      },
    ],
  },

  /* ══════════════ U008 · 质数与 RSA ══════════════ */
  U008: {
    title: t(
      "RSA：公开锁，私藏钥匙",
      "RSA：公開鎖，私藏鑰匙",
      "RSA: A Public Lock, a Private Key",
    ),
    summary: t(
      "两个巨大质数 p 与 q 相乘得 n，n 可以全网公开用于加密；想反向拆回 p 与 q 却要撞上算力的高墙。质因数分解是一扇单向门。",
      "兩個巨大質數 p 與 q 相乘得 n，n 可以全網公開用於加密；想反向拆回 p 與 q 卻要撞上算力的高牆。質因數分解是一扇單向門。",
      "Two huge primes p and q multiply into n, which can be published for anyone to lock a message; splitting n back into p and q hits a wall of computation. Factoring is a one-way door.",
    ),
    tags: [l("质数", "質數", "Primes"), l("RSA 加密", "RSA 加密", "RSA encryption"), l("单向门", "單向門", "One-way function")],
    concept: {
      topic: t(
        "非对称加密的安全性建立在「相乘容易、分解极难」之上。",
        "非對稱加密的安全性建立在「相乘容易、分解極難」之上。",
        "Asymmetric encryption rests on multiplication being easy and factoring being hard.",
      ),
      rule: t(
        "n = p·q 公开作为公钥；p、q 保留为私钥，正向一瞬，反向难如登天。",
        "n = p·q 公開作為公鑰；p、q 保留為私鑰，正向一瞬，反向難如登天。",
        "n = p·q is the public key; p and q stay private: instant forward, intractable backward.",
      ),
      insight: t(
        "公开的 n 是你的友善与合作意愿，核心隐私必须像不可分解的质数一样锁在手里。",
        "公開的 n 是你的友善與合作意願，核心隱私必須像不可分解的質數一樣鎖在手裡。",
        "Public n is your openness to cooperate; core privacy must be locked like an unfactorable prime.",
      ),
    },
    blueprint: blueprint(
      t("两个质数 p、q 的位数。", "兩個質數 p、q 的位數。", "The bit length of p and q."),
      t("拖动位数，看乘法瞬间完成、试除的步骤数却指数增长。", "拖動位數，看乘法瞬間完成、試除的步驟數卻指數增長。", "Drag the bit length: multiplication is instant while trial division explodes."),
      t("n 的大小与估算的分解难度同时显示。", "n 的大小與估算的分解難度同時顯示。", "n's size and the estimated factoring difficulty are shown together."),
      t("单向门的意义：能锁的人很多，能开的人只有一个。", "單向門的意義：能鎖的人很多，能開的人只有一個。", "A one-way door: many can lock, one can open."),
    ),
    quiz: [
      {
        stem: t("RSA 的公钥是？", "RSA 的公鑰是？", "RSA's public key is?"),
        options: l(["n = p·q", "p 与 q", "φ(n)", "只有 p"], ["n = p·q", "p 與 q", "φ(n)", "只有 p"], ["n = p·q", "p and q", "φ(n)", "Just p"]),
        answer: 0,
        explain: t("n 可公开，p、q 必须保密。", "n 可公開，p、q 必須保密。", "n may be public; p and q stay secret."),
      },
      {
        stem: t("为什么分解 n 很难？", "為什麼分解 n 很難？", "Why is factoring n hard?"),
        options: l(["质因数分解是单向门，反向算力需求巨大", "因为 n 太小", "因为没有算法", "因为乘法很难"], ["質因數分解是單向門，反向算力需求巨大", "因為 n 太小", "因為沒有算法", "因為乘法很難"], ["Factoring is one-way with enormous cost", "Because n is small", "Because no algorithm exists", "Because multiplication is hard"]),
        answer: 0,
        explain: t("正向一瞬，反向难如登天。", "正向一瞬，反向難如登天。", "Instant forward, intractable backward."),
      },
      {
        stem: t("质数的定义是？", "質數的定義是？", "A prime is?"),
        options: l(["只能被 1 和自身整除的大于 1 的整数", "任何奇数", "可以被 2 整除", "最小的整数"], ["只能被 1 和自身整除的大於 1 的整數", "任何奇數", "可以被 2 整除", "最小的整數"], ["An integer above 1 divisible only by 1 and itself", "Any odd number", "Divisible by 2", "The smallest integer"]),
        answer: 0,
        explain: t("1 和自身是仅有的因数。", "1 和自身是僅有的因數。", "1 and itself are its only divisors."),
      },
    ],
  },

  /* ══════════════ U009 · 虚数与复平面 ══════════════ */
  U009: {
    title: t(
      "虚数 i：在一维死胡同里垂直转身",
      "虛數 i：在一維死胡同裡垂直轉身",
      "The Imaginary Unit: Turning 90° in a One-Dimensional Dead End",
    ),
    summary: t(
      "x² + 1 = 0 在只有左右方向的实轴上无解。数学家没有硬撞，而是定义 i² = −1，硬生生垂直长出一条虚轴，一维的线撑成了二维复平面。",
      "x² + 1 = 0 在只有左右方向的實軸上無解。數學家沒有硬撞，而是定義 i² = −1，硬生生垂直長出一條虛軸，一維的線撐成了二維複平面。",
      "x² + 1 = 0 has no solution on the one-dimensional real line. Rather than ramming the wall, mathematicians defined i² = −1, growing a perpendicular imaginary axis and opening a 2-D plane.",
    ),
    tags: [l("虚数单位", "虛數單位", "Imaginary unit"), l("复平面", "複平面", "Complex plane"), l("旋转 90°", "旋轉 90°", "Rotation by 90°")],
    concept: {
      topic: t(
        "实数不够用时，扩展数的结构就能让无解方程获得解。",
        "實數不夠用時，擴展數的結構就能讓無解方程獲得解。",
        "When reals fall short, extending the number structure gives unsolvable equations a solution.",
      ),
      rule: t(
        "i² = −1；乘以 i 在复平面上就是逆时针旋转 90°。",
        "i² = −1；乘以 i 在複平面上就是逆時針旋轉 90°。",
        "i² = −1; multiplying by i is a 90° counter-clockwise rotation in the complex plane.",
      ),
      insight: t(
        "在一条轴上死磕，不如升维：换个维度，天花板就成了路标。",
        "在一條軸上死磕，不如升維：換個維度，天花板就成了路標。",
        "Rather than hammering one axis, add a dimension: the ceiling becomes a signpost.",
      ),
    },
    blueprint: blueprint(
      t("复数的实部与虚部，以及乘 i 的次数。", "複數的實部與虛部，以及乘 i 的次數。", "The real and imaginary parts and the number of times i is applied."),
      t("拖动实部虚部，点击乘 i，观察向量逆时针旋转 90°。", "拖動實部虛部，點擊乘 i，觀察向量逆時針旋轉 90°。", "Drag the parts and apply ×i to watch the vector rotate 90°."),
      t("坐标与模长同步显示，四次乘 i 回到原点。", "坐標與模長同步顯示，四次乘 i 回到原點。", "Coordinates and modulus update; four applications return to start."),
      t("同一个数，换个维度就有新解法。", "同一個數，換個維度就有新解法。", "Same number, new dimension, new solution."),
    ),
    quiz: [
      {
        stem: t("i 的定义是？", "i 的定義是？", "i is defined by?"),
        options: l(["i² = −1", "i = −1", "i² = 1", "i = 0"], ["i² = −1", "i = −1", "i² = 1", "i = 0"], ["i² = −1", "i = −1", "i² = 1", "i = 0"]),
        answer: 0,
        explain: t("这条定义让 x² + 1 = 0 有解。", "這條定義讓 x² + 1 = 0 有解。", "This definition gives x² + 1 = 0 a solution."),
      },
      {
        stem: t("在复平面上乘以 i 相当于？", "在複平面上乘以 i 相當於？", "In the complex plane, multiplying by i is?"),
        options: l(["逆时针旋转 90°", "平移一格", "放大两倍", "沿实轴翻折"], ["逆時針旋轉 90°", "平移一格", "放大兩倍", "沿實軸翻折"], ["A 90° counter-clockwise rotation", "A shift by one", "Doubling", "Flipping over the real axis"]),
        answer: 0,
        explain: t("四次乘 i 正好转一圈回到原位。", "四次乘 i 正好轉一圈回到原位。", "Four applications complete a full turn."),
      },
      {
        stem: t("x² + 1 = 0 在实数范围内？", "x² + 1 = 0 在實數範圍內？", "x² + 1 = 0 over the reals?"),
        options: l(["无解", "有两个解", "只有一个解", "解为无穷"], ["無解", "有兩個解", "只有一個解", "解為無窮"], ["Has no solution", "Has two solutions", "Has one solution", "Is infinite"]),
        answer: 0,
        explain: t("平方非负，加 1 不可能为 0。", "平方非負，加 1 不可能為 0。", "A square is non-negative, so adding 1 cannot be 0."),
      },
    ],
  },

  /* ══════════════ U010 · 二进制与布尔逻辑 ══════════════ */
  U010: {
    title: t(
      "布尔逻辑：把选择困难压成 0 与 1",
      "布爾邏輯：把選擇困難壓成 0 與 1",
      "Boolean Logic: Squeezing Indecision into 0 and 1",
    ),
    summary: t(
      "面对岔路大脑总想两者都要，可计算机底层只有 0 与 1。先用「且」锁死底线，再用「非」删掉伪需求，最后用「或」留保底通道。",
      "面對岔路大腦總想兩者都要，可計算機底層只有 0 與 1。先用「且」鎖死底線，再用「非」刪掉偽需求，最後用「或」留保底通道。",
      "Faced with a fork, the brain wants both; a computer has only 0 and 1. Use AND to pin the floor, NOT to remove fake wants, OR to keep a fallback.",
    ),
    tags: [l("与或非", "與或非", "AND, OR, NOT"), l("布尔代数", "布爾代數", "Boolean algebra"), l("决策过滤", "決策過濾", "Decision filtering")],
    concept: {
      topic: t(
        "任何复杂判断都可以分解为「且」「或」「非」三个基本运算。",
        "任何複雜判斷都可以分解為「且」「或」「非」三個基本運算。",
        "Any complex judgement decomposes into the three basics: AND, OR, NOT.",
      ),
      rule: t(
        "A 且 B 为真当且仅当两者都真；A 或 B 只要一真即真；非 A 取反。",
        "A 且 B 為真若且唯若兩者都真；A 或 B 只要一真即真；非 A 取反。",
        "A AND B is true only if both are; A OR B if either is; NOT A flips it.",
      ),
      insight: t(
        "把选项变成 0/1，精神内耗就消失了：留下的是唯一清晰的行动路径。",
        "把選項變成 0/1，精神內耗就消失了：留下的是唯一清晰的行動路徑。",
        "Turning options into 0/1 ends the churn: one clear path remains.",
      ),
    },
    blueprint: blueprint(
      t("三个选项在两个条件上的真假。", "三個選項在兩個條件上的真假。", "Three options against two conditions."),
      t("切换每个条件的 0/1，观察且、非、或依次筛掉选项。", "切換每個條件的 0/1，觀察且、非、或依次篩掉選項。", "Toggle each condition and watch AND, NOT, OR filter the options."),
      t("最终结果为 1 的选项高亮，其余全部归零。", "最終結果為 1 的選項高亮，其餘全部歸零。", "Options resolving to 1 light up; the rest go to zero."),
      t("过滤之后，眼前只剩一条路径。", "過濾之後，眼前只剩一條路徑。", "After filtering, one path remains."),
    ),
    quiz: [
      {
        stem: t("A 且 B 为真，当且仅当？", "A 且 B 為真，若且唯若？", "A AND B is true exactly when?"),
        options: l(["两者都真", "至少一真", "两者都假", "只有 A 真"], ["兩者都真", "至少一真", "兩者都假", "只有 A 真"], ["Both are true", "At least one is true", "Both are false", "Only A is true"]),
        answer: 0,
        explain: t("且运算要求同时满足，缺一即归零。", "且運算要求同時滿足，缺一即歸零。", "AND requires both; one failure zeroes it."),
      },
      {
        stem: t("「非」运算的作用是？", "「非」運算的作用是？", "What does NOT do?"),
        options: l(["取反：真变假，假变真", "相加", "保持不变", "只留第一个"], ["取反：真變假，假變真", "相加", "保持不變", "只留第一個"], ["Flip: true to false and back", "Add", "Keep unchanged", "Keep the first only"]),
        answer: 0,
        explain: t("非就是 0/1 互换。", "非就是 0/1 互換。", "NOT swaps 0 and 1."),
      },
      {
        stem: t("A 或 B 为真，当？", "A 或 B 為真，當？", "A OR B is true when?"),
        options: l(["至少一个为真", "两者都真才可", "两者都假", "与 A 无关"], ["至少一個為真", "兩者都真才可", "兩者都假", "與 A 無關"], ["At least one is true", "Both must be true", "Both are false", "Independent of A"]),
        answer: 0,
        explain: t("或运算留保底通道。", "或運算留保底通道。", "OR keeps a fallback path."),
      },
    ],
  },
};
