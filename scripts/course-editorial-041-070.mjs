/**
 * 课程编辑文案 · 初中函数专题卷（M055–M071）
 * ==========================================
 *
 * 收录桌面 054–070 对应的 17 节课（站内 M055–M071）的三语完整文案：
 * 标题、一句话简介、3 个标签、概念卡（主题 / 规律 / 洞察）与互动蓝图。
 *
 * 内容依据
 * --------
 *
 * 每份文案都紧扣该视频的真实讲解内容——由 Whisper 对桌面原始视频
 * 逐句听写得到（缓存见 ``scripts/.cache/transcripts/``），核对后写成。
 * **不写视频里没有的东西。**
 *
 * 单语纯净
 * --------
 *
 * 三列（简 / 繁 / EN）各自完整，任何一屏只可能出现一种语言。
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

/** 互动蓝图模板——变量 / 操作 / 反馈 / 顿悟。 */
function blueprint(variable, action, feedback, epiphany) {
  return {
    variable,
    action,
    feedback,
    epiphany,
    status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
  };
}

/** 041–070 的编辑文案。 */
export const EDITORIAL_041_070 = {
  /* ── M055 韦达定理 ─────────────────────────────────────── */
  M055: {
    title: t(
      "韦达定理：如何不解具体数值看穿全局",
      "韋達定理：如何不解具體數值看穿全局",
      "Vieta's Formulas: Seeing the Whole Without Solving",
    ),
    summary: t(
      "20 米木条围 30 平方米花毯，长宽之和是 10、之积是 30，答案就藏在两个数和与积的符号里。韦达定理把解的过程倒过来，直接读出两根之间的关系。",
      "20 公尺木條圍 30 平方公尺花毯，長寬之和是 10、之積是 30，答案就藏在兩個數和與積的符號裡。韋達定理把解的過程倒過來，直接讀出兩根之間的關係。",
      "Twenty metres of timber for a 30 m² bed: the sides sum to 10 and multiply to 30. Vieta's formulas run the solution backwards and read the roots' sum and product straight off the coefficients.",
    ),
    tags: [l("韦达定理", "韋達定理", "Vieta's formulas"), l("两根之和与积", "兩根之和與積", "Sum and product of roots"), l("判别式", "判別式", "Discriminant")],
    concept: {
      topic: t(
        "一元二次方程的两根与系数之间，和与积恰好对应中间项与常数项。",
        "一元二次方程的兩根與係數之間，和與積恰好對應中間項與常數項。",
        "For a quadratic, the two roots' sum and product map exactly onto the middle and constant coefficients.",
      ),
      rule: t(
        "若 x₁、x₂ 是 ax²+bx+c=0 的两根，则 x₁+x₂=−b/a，x₁x₂=c/a。",
        "若 x₁、x₂ 是 ax²+bx+c=0 的兩根，則 x₁+x₂=−b/a，x₁x₂=c/a。",
        "If x₁, x₂ solve ax² + bx + c = 0, then x₁ + x₂ = −b/a and x₁x₂ = c/a.",
      ),
      insight: t(
        "用之前先看判别式：Δ<0 时根本没有实数根，和与积再漂亮也没有意义。",
        "用之前先看判別式：Δ<0 時根本沒有實數根，和與積再漂亮也沒有意義。",
        "Check the discriminant first: when Δ < 0 there are no real roots, however neat the sum and product look.",
      ),
    },
    blueprint: blueprint(
      t("两根之和、两根之积与判别式。", "兩根之和、兩根之積與判別式。", "The sum, the product and the discriminant."),
      t("拖动两根，观察中间项与常数项如何随之变化。", "拖動兩根，觀察中間項與常數項如何隨之變化。", "Drag the two roots and watch the middle and constant terms follow."),
      t("画面同步显示 −(x₁+x₂) 与 x₁x₂，判别式为负时标红。", "畫面同步顯示 −(x₁+x₂) 與 x₁x₂，判別式為負時標紅。", "The canvas shows −(x₁+x₂) and x₁x₂ live, flagging red when the discriminant is negative."),
      t("不用解方程，也能从系数反推出两根的全部信息。", "不用解方程，也能從係數反推出兩根的全部資訊。", "Without solving, the coefficients already carry everything about the roots."),
    ),
    quiz: [],
  },

  /* ── M056 函数本质 ─────────────────────────────────────── */
  M056: {
    title: t(
      "函数本质：看透变化的底层规律",
      "函數本質：看透變化的底層規律",
      "What a Function Really Is: Reading Change",
    ),
    summary: t(
      "自动售货机一个按键只能出一个结果，这就是函数的铁律：一个输入对应唯一的输出。可现实的关系常常先平后陡，像快满的水杯再滴一滴就崩盘。",
      "自動販賣機一個按鍵只能出一個結果，這就是函數的鐵律：一個輸入對應唯一的輸出。可現實的關係常常先平後陡，像快滿的水杯再滴一滴就崩盤。",
      "One button, one outcome: that is the iron rule of a function, one input to one output. Yet real relations stay flat then jump, like a nearly full glass that spills at one more drop.",
    ),
    tags: [l("函数定义", "函數定義", "Definition of a function"), l("唯一对应", "唯一對應", "Single-valued mapping"), l("临界点", "臨界點", "Threshold")],
    concept: {
      topic: t(
        "函数是输入与输出之间的对应规则，关键在于一个输入只给一个结果。",
        "函數是輸入與輸出之間的對應規則，關鍵在於一個輸入只給一個結果。",
        "A function is a rule linking input to output, where each input gives exactly one result.",
      ),
      rule: t(
        "记作 y=f(x)：x 是自变量，y 随 x 唯一确定。",
        "記作 y=f(x)：x 是自變數，y 隨 x 唯一確定。",
        "Written y = f(x): x is the input and y is uniquely determined by it.",
      ),
      insight: t(
        "平缓的曲线里常藏着突然的拐点，函数图像让这些临界点一眼可见。",
        "平緩的曲線裡常藏著突然的拐點，函數圖像讓這些臨界點一眼可見。",
        "Gentle curves hide sudden turns; graphing a function makes those thresholds visible at a glance.",
      ),
    },
    blueprint: blueprint(
      t("输入 x 与输出 y 的对应关系。", "輸入 x 與輸出 y 的對應關係。", "The input x and its output y."),
      t("拖动输入，观察输出是否唯一确定。", "拖動輸入，觀察輸出是否唯一確定。", "Drag the input and check whether the output stays unique."),
      t("曲线在临界点附近陡增，数值与画面同步。", "曲線在臨界點附近陡增，數值與畫面同步。", "Near the threshold the curve steepens, numbers and picture in step."),
      t("先问“一个输入有没有第二个结果”，就能判断是不是函数。", "先問「一個輸入有沒有第二個結果」，就能判斷是不是函數。", "Ask first whether one input has a second result; that decides if it is a function."),
    ),
    quiz: [],
  },

  /* ── M057 一次函数 ─────────────────────────────────────── */
  M057: {
    title: t(
      "一次函数：大脑为何总爱直来直去",
      "一次函數：大腦為何總愛直來直去",
      "Linear Functions: Why the Brain Thinks in Straight Lines",
    ),
    summary: t(
      "一公里跑五分钟，就推算全程三小时半——大脑为省力，总把变化当成匀速直线。k 是坡度、b 是起点，两条直线一交叉，长期最优解立刻分明。",
      "一公里跑五分鐘，就推算全程三小時半——大腦為省力，總把變化當成勻速直線。k 是坡度、b 是起點，兩條直線一交叉，長期最優解立刻分明。",
      "Five minutes a kilometre, so three and a half hours for the race: to save energy the brain treats change as a straight line. k is the slope, b the start, and where two lines cross the long-run best is clear.",
    ),
    tags: [l("一次函数", "一次函數", "Linear function"), l("斜率 k", "斜率 k", "Slope k"), l("截距 b", "截距 b", "Intercept b")],
    concept: {
      topic: t(
        "一次函数 y=kx+b 描述变化率恒定的关系，起点由 b 定、快慢由 k 定。",
        "一次函數 y=kx+b 描述變化率恆定的關係，起點由 b 定、快慢由 k 定。",
        "The linear function y = kx + b describes a constant rate of change: b sets the start, k the pace.",
      ),
      rule: t(
        "k>0 上升、k<0 下降，|k| 越大越陡；两线交点满足 k₁x+b₁=k₂x+b₂。",
        "k>0 上升、k<0 下降，|k| 越大越陡；兩線交點滿足 k₁x+b₁=k₂x+b₂。",
        "k > 0 rises, k < 0 falls, larger |k| is steeper; a crossing solves k₁x + b₁ = k₂x + b₂.",
      ),
      insight: t(
        "直线只在局部可靠：体力衰减后配速会下垂，现实跑久了必然拐弯。",
        "直線只在局部可靠：體力衰減後配速會下垂，現實跑久了必然拐彎。",
        "Straight lines only hold locally: stamina fades, pace sags, and real patterns bend over distance.",
      ),
    },
    blueprint: blueprint(
      t("斜率 k、截距 b 与两条直线的交点。", "斜率 k、截距 b 與兩條直線的交點。", "Slopes k, intercepts b and the crossing of two lines."),
      t("拖动 k 与 b，比较两种方案的长期成本。", "拖動 k 與 b，比較兩種方案的長期成本。", "Drag k and b to compare two plans' long-run cost."),
      t("交点坐标实时显示，跨过后哪条线更低一目了然。", "交點坐標即時顯示，跨過後哪條線更低一目了然。", "The crossing is shown live, making it obvious which line is lower beyond it."),
      t("陡与缓的差别，决定短期和长期谁是赢家。", "陡與緩的差別，決定短期和長期誰是贏家。", "Steep versus gentle decides who wins short term and long term."),
    ),
    quiz: [],
  },

  /* ── M058 反比例函数 ─────────────────────────────────── */
  M058: {
    title: t(
      "反比例函数：为何越拖延压力越大",
      "反比例函數：為何越拖延壓力越大",
      "Inverse Proportion: Why Delay Feels Like Pressure",
    ),
    summary: t(
      "12 小时作业铺开六天很轻松，拖到最后一天就崩溃：剩余天数乘以单日工作量永远是 12。双曲线越往左越陡，拖延的代价在最后一刻才爆发。",
      "12 小時作業鋪開六天很輕鬆，拖到最後一天就崩潰：剩餘天數乘以單日工作量永遠是 12。雙曲線越往左越陡，拖延的代價在最後一刻才爆發。",
      "Twelve hours over six days is easy; crammed into one it breaks you. Days left times daily work is always twelve, and the hyperbola steepens sharply to the left, so procrastination's cost erupts at the end.",
    ),
    tags: [l("反比例函数", "反比例函數", "Inverse proportion"), l("双曲线", "雙曲線", "Hyperbola"), l("永远不归零", "永遠不歸零", "Never reaching zero")],
    concept: {
      topic: t(
        "两个量的乘积恒定时，一个变大另一个就变小，图像是双曲线。",
        "兩個量的乘積恆定時，一個變大另一個就變小，圖像是雙曲線。",
        "When two quantities have a fixed product, one grows as the other shrinks, graphing as a hyperbola.",
      ),
      rule: t(
        "y=k/x（k≠0）：xy 恒等于 k，曲线永远不碰坐标轴。",
        "y=k/x（k≠0）：xy 恆等於 k，曲線永遠不碰坐標軸。",
        "y = k/x (k ≠ 0): xy always equals k, and the curve never touches the axes.",
      ),
      insight: t(
        "平滑区让人麻木、陡峭区让人失控，看清曲线就能提前安排节奏。",
        "平滑區讓人麻木、陡峭區讓人失控，看清曲線就能提前安排節奏。",
        "The flat zone lulls you, the steep zone overwhelms you; reading the curve lets you pace things early.",
      ),
    },
    blueprint: blueprint(
      t("剩余天数与单日工作量。", "剩餘天數與單日工作量。", "Days left and daily workload."),
      t("拖动剩余天数，观察单日任务如何变化。", "拖動剩餘天數，觀察單日任務如何變化。", "Drag the days left and watch the daily task change."),
      t("乘积恒为 12，曲线在左侧急速上升。", "乘積恆為 12，曲線在左側急速上升。", "The product stays 12, the curve shooting up on the left."),
      t("总量固定时，压缩时间就是放大强度。", "總量固定時，壓縮時間就是放大強度。", "With a fixed total, compressing time amplifies intensity."),
    ),
    quiz: [],
  },

  /* ── M059 二次函数 ─────────────────────────────────────── */
  M059: {
    title: t(
      "二次函数：为什么万物皆有完美的顶点",
      "二次函數：為什麼萬物皆有完美的頂點",
      "Quadratics: Why Everything Has a Perfect Peak",
    ),
    summary: t(
      "柠檬水定价太低没利润、太高没人买：总利润是两股对立力量相乘，冒出负号平方项，于是图像先升后降。最高点正是两股力量抵消的平衡位置。",
      "檸檬水定價太低沒利潤、太高沒人買：總利潤是兩股對立力量相乘，冒出負號平方項，於是圖像先升後降。最高點正是兩股力量抵消的平衡位置。",
      "Lemonade priced low earns nothing, priced high sells nothing: profit multiplies two opposing forces, a negative square term appears, and the graph rises then falls. The summit is where the forces balance.",
    ),
    tags: [l("二次函数", "二次函數", "Quadratic function"), l("抛物线", "拋物線", "Parabola"), l("顶点", "頂點", "Vertex")],
    concept: {
      topic: t(
        "两股对立力量相乘，会得到一条开口向下的抛物线。",
        "兩股對立力量相乘，會得到一條開口向下的拋物線。",
        "Multiplying two opposing forces yields a downward-opening parabola.",
      ),
      rule: t(
        "y=ax²+bx+c，a<0 开口向下；顶点在 x=−b/(2a)。",
        "y=ax²+bx+c，a<0 開口向下；頂點在 x=−b/(2a)。",
        "y = ax² + bx + c opens downward when a < 0, with the vertex at x = −b/(2a).",
      ),
      insight: t(
        "开口越窄容错率越低，熬夜刷题也一样：过了顶点，多熬的时间反而拖垮效率。",
        "開口越窄容錯率越低，熬夜刷題也一樣：過了頂點，多熬的時間反而拖垮效率。",
        "A narrower opening means less room for error; past the vertex, extra late-night hours drag efficiency down instead of up.",
      ),
    },
    blueprint: blueprint(
      t("定价与利润两股力量。", "定價與利潤兩股力量。", "Price and profit as two forces."),
      t("拖动定价，观察总利润如何先升后降。", "拖動定價，觀察總利潤如何先升後降。", "Drag the price and watch profit rise then fall."),
      t("抛物线顶点高亮，显示当前定价离最优有多远。", "拋物線頂點高亮，顯示當前定價離最優有多遠。", "The vertex is highlighted, showing how far the price is from optimal."),
      t("对立力量互相抵消之处，就是收益的最高点。", "對立力量互相抵消之處，就是收益的最高點。", "Where the opposing forces cancel is the peak payoff."),
    ),
    quiz: [],
  },

  /* ── M060 顶点式 ──────────────────────────────────────── */
  M060: {
    title: t(
      "二次函数顶点式：如何一眼锁定最高点",
      "二次函數頂點式：如何一眼鎖定最高點",
      "Vertex Form: Spotting the Peak at a Glance",
    ),
    summary: t(
      "喷泉底座一挪，水柱最高点就整体平移。平方括号像找顶点的归零开关：写成 x−3，代入 3 才归零。左加右减、上加下减，位置全写在式子里。",
      "噴泉底座一挪，水柱最高點就整體平移。平方括號像找頂點的歸零開關：寫成 x−3，代入 3 才歸零。左加右減、上加下減，位置全寫在式子裡。",
      "Move the fountain's base and the jet's peak shifts with it. The squared bracket is a zeroing switch: written x − 3, it zeroes at 3. Left add, right subtract, up add, down subtract, and position is all in the formula.",
    ),
    tags: [l("顶点式", "頂點式", "Vertex form"), l("配方", "配方", "Completing the square"), l("平移规律", "平移規律", "Shift rule")],
    concept: {
      topic: t(
        "顶点式 y=a(x−h)²+k 把抛物线的形状与位置分开表达。",
        "頂點式 y=a(x−h)²+k 把拋物線的形狀與位置分開表達。",
        "The vertex form y = a(x − h)² + k separates a parabola's shape from its position.",
      ),
      rule: t(
        "顶点在 (h,k)：向右平移 h、向上平移 k，a 决定开口与胖瘦。",
        "頂點在 (h,k)：向右平移 h、向上平移 k，a 決定開口與胖瘦。",
        "The vertex sits at (h, k): shift right by h, up by k, while a sets opening and width.",
      ),
      insight: t(
        "括号里的减号是为了让 x=h 时归零，这正是“左加右减”的来源。",
        "括號裡的減號是為了讓 x=h 時歸零，這正是「左加右減」的來源。",
        "The minus inside the bracket zeroes at x = h, which is exactly where “left add, right subtract” comes from.",
      ),
    },
    blueprint: blueprint(
      t("平移量 h、k 与开口宽度 a。", "平移量 h、k 與開口寬度 a。", "Shifts h, k and the width a."),
      t("拖动 h 与 k，观察顶点随底座移动。", "拖動 h 與 k，觀察頂點隨底座移動。", "Drag h and k and watch the vertex follow the base."),
      t("式子 x−h 实时更新，顶点坐标同步标出。", "式子 x−h 即時更新，頂點坐標同步標出。", "The x − h expression updates live with the vertex coordinates."),
      t("形状看 a，位置看 (h,k)，一眼就能定位最高点。", "形狀看 a，位置看 (h,k)，一眼就能定位最高點。", "Shape from a, position from (h, k): the peak is instantly located."),
    ),
    quiz: [],
  },

  /* ── M061 抛物线安全边界 ──────────────────────────────── */
  M061: {
    title: t(
      "抛物线如何划定安全边界",
      "拋物線如何劃定安全邊界",
      "How Parabolas Draw Safety Boundaries",
    ),
    summary: t(
      "车流越密通行量先升后降，是一条抛物线。画一条畅通标准线，两个交点之间就是安全区间；线一旦抬过顶点，缓冲消失、公路堵成长龙。",
      "車流越密通行量先升後降，是一條拋物線。畫一條暢通標準線，兩個交點之間就是安全區間；線一旦抬過頂點，緩衝消失、公路堵成長龍。",
      "Throughput rises then falls with traffic density, a parabola. A “smooth flow” line cuts it at two points bracketing the safe interval; raise the line past the vertex and buffers vanish, jamming the road.",
    ),
    tags: [l("交点", "交點", "Intersections"), l("安全区间", "安全區間", "Safe interval"), l("临界点", "臨界點", "Threshold")],
    concept: {
      topic: t(
        "一条水平目标线与抛物线的两个交点，划出了系统的安全区间。",
        "一條水平目標線與拋物線的兩個交點，劃出了系統的安全區間。",
        "A horizontal target line cutting a parabola at two points bounds a system's safe interval.",
      ),
      rule: t(
        "解 ax²+bx+c=m 得到交点；Δ>0 两交点、Δ=0 相切、Δ<0 无交点。",
        "解 ax²+bx+c=m 得到交點；Δ>0 兩交點、Δ=0 相切、Δ<0 無交點。",
        "Solve ax² + bx + c = m for intersections: Δ > 0 gives two, Δ = 0 a tangent, Δ < 0 none.",
      ),
      insight: t(
        "同一套逻辑横跨交通、生态与用药：守住临界线，就守住了缓冲。",
        "同一套邏輯橫跨交通、生態與用藥：守住臨界線，就守住了緩衝。",
        "The same logic spans traffic, ecology and medicine: hold the threshold line and you keep the buffer.",
      ),
    },
    blueprint: blueprint(
      t("抛物线高度与目标标准线。", "拋物線高度與目標標準線。", "The parabola's height and the target line."),
      t("上下拖动标准线，观察两个交点的距离。", "上下拖動標準線，觀察兩個交點的距離。", "Drag the target line and watch the gap between intersections."),
      t("安全区间实时着色，越过顶点时区间收缩为零。", "安全區間即時著色，越過頂點時區間收縮為零。", "The safe interval is shaded live, shrinking to zero past the vertex."),
      t("交点越近，缓冲越小，系统越接近临界。", "交點越近，緩衝越小，系統越接近臨界。", "Closer intersections mean less buffer and a system nearer its threshold."),
    ),
    quiz: [],
  },

  /* ── M062 分段函数 ───────────────────────────────────── */
  M062: {
    title: t(
      "分段函数：真实世界为什么分段运行",
      "分段函數：真實世界為什麼分段運行",
      "Piecewise Functions: Why Reality Runs in Stages",
    ),
    summary: t(
      "冰块加热，碰到零度门槛温度计就卡住不动。把过程按门槛切成三段，每段用最对路的规则描述，再用实心点与空心圈交代边界归谁管。",
      "冰塊加熱，碰到零度門檻溫度計就卡住不動。把過程按門檻切成三段，每段用最對路的規則描述，再用實心點與空心圈交代邊界歸誰管。",
      "Heat ice and the thermometer stalls at the zero-degree threshold. Cut the process into three stages, describe each with the rule that fits, and settle the boundary with a solid dot and a hollow circle.",
    ),
    tags: [l("分段函数", "分段函數", "Piecewise function"), l("门槛", "門檻", "Threshold"), l("边界归属", "邊界歸屬", "Boundary ownership")],
    concept: {
      topic: t(
        "当状态在门槛处突变，一条公式管不住，就用分段规则分别描述。",
        "當狀態在門檻處突變，一條公式管不住，就用分段規則分別描述。",
        "When state jumps at a threshold, one formula fails; piecewise rules describe each stage.",
      ),
      rule: t(
        "按区间定义不同的式子；拼接点用实心点表示取到、空心圈表示不取。",
        "按區間定義不同的式子；拼接點用實心點表示取到、空心圈表示不取。",
        "Define a different formula per interval; at joints a solid dot includes the value, a hollow circle excludes it.",
      ),
      insight: t(
        "高铁的加速、巡航、减速，阶梯电价的高低档，都是分段函数在现实里的样子。",
        "高鐵的加速、巡航、減速，階梯電價的高低檔，都是分段函數在現實裡的樣子。",
        "A train's accelerate-cruise-brake and tiered power prices are piecewise functions in the wild.",
      ),
    },
    blueprint: blueprint(
      t("温度与门槛值。", "溫度與門檻值。", "Temperature and the threshold."),
      t("拖动温度，观察曲线在门槛处的跳变。", "拖動溫度，觀察曲線在門檻處的跳變。", "Drag the temperature and watch the curve jump at the threshold."),
      t("拼接点的实心 / 空心标记实时切换，数值同步。", "拼接點的實心 / 空心標記即時切換，數值同步。", "The solid / hollow marker at the joint switches live with the value."),
      t("先切门槛，再定边界归属，分段就清清楚楚。", "先切門檻，再定邊界歸屬，分段就清清楚楚。", "Cut at thresholds, assign the boundary, and the pieces are clear."),
    ),
    quiz: [],
  },

  /* ── M063 平移与对称 ─────────────────────────────────── */
  M063: {
    title: t(
      "函数平移与对称的本质",
      "函數平移與對稱的本質",
      "Shifts and Symmetry of Functions",
    ),
    summary: t(
      "投篮换个起点，抛物线整体平移，弧度分毫不差；北京与悉尼的气温曲线上下对称。位置与朝向变了，弯曲的规律没变——85 分的喜与悲，全在心里的基准线。",
      "投籃換個起點，拋物線整體平移，弧度分毫不差；北京與悉尼的氣溫曲線上下對稱。位置與朝向變了，彎曲的規律沒變——85 分的喜與悲，全在心裡的基準線。",
      "Shoot from a new spot and the parabola shifts whole, same arc exactly; Beijing and Sydney's temperature curves mirror across the axis. Position and orientation change, the pattern does not: an 85 thrills or breaks you by your inner baseline.",
    ),
    tags: [l("平移", "平移", "Translation"), l("对称", "對稱", "Symmetry"), l("不变量", "不變量", "Invariants")],
    concept: {
      topic: t(
        "图像整体平移或翻折时，形状与曲率保持不变。",
        "圖像整體平移或翻折時，形狀與曲率保持不變。",
        "Translating or reflecting a graph leaves its shape and curvature unchanged.",
      ),
      rule: t(
        "f(x−h) 右移 h、f(x)+k 上移 k；−f(x) 上下翻折、f(−x) 左右翻折。",
        "f(x−h) 右移 h、f(x)+k 上移 k；−f(x) 上下翻折、f(−x) 左右翻折。",
        "f(x − h) shifts right by h, f(x) + k up by k; −f(x) flips vertically, f(−x) horizontally.",
      ),
      insight: t(
        "客观分数没动，动的是预期基准线，情绪因此截然相反。",
        "客觀分數沒動，動的是預期基準線，情緒因此截然相反。",
        "The score is fixed; the expected baseline moves, and that flips the emotion.",
      ),
    },
    blueprint: blueprint(
      t("平移量 h、k 与翻折方向。", "平移量 h、k 與翻折方向。", "Shifts h, k and the flip direction."),
      t("拖动图像，观察形状是否改变。", "拖動圖像，觀察形狀是否改變。", "Drag the graph and check whether the shape changes."),
      t("原曲线与变换后曲线叠加，曲率读数始终一致。", "原曲線與變換後曲線疊加，曲率讀數始終一致。", "Overlaying original and transformed curves keeps curvature readings identical."),
      t("变的是位置，不变的是规律。", "變的是位置，不變的是規律。", "Position changes; the pattern does not."),
    ),
    quiz: [],
  },

  /* ── M064 函数与不等式 ───────────────────────────────── */
  M064: {
    title: t(
      "函数与不等式帮你找准反超门槛",
      "函數與不等式幫你找準反超門檻",
      "Functions and Inequalities: Finding the Crossover",
    ),
    summary: t(
      "电动车造时碳排放高，开久了却更低。两条线一交叉，谁在下方谁更优；叉点定分界、高低选最优，跨过门槛后答案就反过来。",
      "電動車造時碳排放高，開久了卻更低。兩條線一交叉，誰在下方誰更優；叉點定分界、高低選最優，跨過門檻後答案就反過來。",
      "An electric car pollutes more to build but less to run. Where two lines cross, the lower one wins; the crossing sets the boundary and height picks the best, so past the threshold the answer flips.",
    ),
    tags: [l("不等式", "不等式", "Inequality"), l("交点分界", "交點分界", "Crossing as boundary"), l("最优选择", "最優選擇", "Optimal choice")],
    concept: {
      topic: t(
        "比较两条线的高低，就是解一个不等式。",
        "比較兩條線的高低，就是解一個不等式。",
        "Comparing which of two lines is lower is solving an inequality.",
      ),
      rule: t(
        "f(x)>g(x) 的解集就是 f 在 g 上方的那一段 x。",
        "f(x)>g(x) 的解集就是 f 在 g 上方的那一段 x。",
        "The solution set of f(x) > g(x) is the x-range where f lies above g.",
      ),
      insight: t(
        "门槛之前看起点，门槛之后看斜率，最优解随位置切换。",
        "門檻之前看起點，門檻之後看斜率，最優解隨位置切換。",
        "Before the threshold look at the start, after it the slope; the optimum switches with position.",
      ),
    },
    blueprint: blueprint(
      t("两条成本线的起点与斜率。", "兩條成本線的起點與斜率。", "Two cost lines' starts and slopes."),
      t("拖动里程，观察哪条线更低。", "拖動里程，觀察哪條線更低。", "Drag the distance and see which line is lower."),
      t("交点坐标高亮，下方区间实时着色。", "交點坐標高亮，下方區間即時著色。", "The crossing is highlighted and the lower interval shaded live."),
      t("叉点定分界、高低选最优，一图就够。", "叉點定分界、高低選最優，一圖就夠。", "Crossing for the boundary, height for the pick: one graph is enough."),
    ),
    quiz: [],
  },

  /* ── M065 函数最值 ─────────────────────────────────────── */
  M065: {
    title: t(
      "函数最值：如何精准锁定“最省与最大”",
      "函數最值：如何精準鎖定「最省與最大」",
      "Extremes: Pinning Down “Cheapest and Largest”",
    ),
    summary: t(
      "货轮开快了烧油、开慢了耗时，成本是一条先降后升的 U 形曲线，谷底就是最省钱的航速。可若理想谷底超过机器极限，最优点只能退回最近的边界墙。",
      "貨輪開快了燒油、開慢了耗時，成本是一條先降後升的 U 形曲線，谷底就是最省錢的航速。可若理想谷底超過機器極限，最優點只能退回最近的邊界牆。",
      "A cargo ship burns fuel when fast and wastes time when slow: cost is a U-shaped curve whose bottom is the cheapest speed. But if the ideal bottom exceeds the engine's limit, the best point retreats to the nearest boundary.",
    ),
    tags: [l("最值", "最值", "Extremum"), l("极值点", "極值點", "Turning point"), l("边界约束", "邊界約束", "Boundary constraint")],
    concept: {
      topic: t(
        "互相拉扯的成本叠加成一条 U 形曲线，谷底就是理论最优。",
        "互相拉扯的成本疊加成一條 U 形曲線，谷底就是理論最優。",
        "Opposing costs add into a U-shaped curve whose bottom is the theoretical optimum.",
      ),
      rule: t(
        "先求极值点，再与现实边界比较；越界则取最近的边界值。",
        "先求極值點，再與現實邊界比較；越界則取最近的邊界值。",
        "Find the turning point, compare with real bounds, and clamp to the nearest boundary if it lies outside.",
      ),
      insight: t(
        "没有约束的最优只是理想；真正落地的答案，永远在曲线与围墙之间。",
        "沒有約束的最優只是理想；真正落地的答案，永遠在曲線與圍牆之間。",
        "An unconstrained optimum is only ideal; the answer that lands always sits between the curve and the wall.",
      ),
    },
    blueprint: blueprint(
      t("航速与两股成本。", "航速與兩股成本。", "Speed and the two costs."),
      t("拖动航速，观察总成本曲线的谷底。", "拖動航速，觀察總成本曲線的谷底。", "Drag the speed and watch the total cost's valley."),
      t("谷底与边界墙同时显示，越界时最优点贴墙。", "谷底與邊界牆同時顯示，越界時最優點貼牆。", "The valley and the wall show together; out of range, the optimum hugs the wall."),
      t("先找谷底，再看围墙，答案才真正能落地。", "先找谷底，再看圍牆，答案才真正能落地。", "Find the valley, then the wall, and the answer actually lands."),
    ),
    quiz: [],
  },

  /* ── M066 连乘与减半 ─────────────────────────────────── */
  M066: {
    title: t(
      "连乘与减半：指数为何骗过直觉",
      "連乘與減半：指數為何騙過直覺",
      "Growth and Halving: Why Exponents Fool Us",
    ),
    summary: t(
      "水草每天翻倍，十天铺满半个池塘，再铺满整个只需一天。大脑习惯加法，总低估连乘；把加法与连乘画在一起，金色曲线很快把直尺甩在脚下。",
      "水草每天翻倍，十天鋪滿半個池塘，再鋪滿整個只需一天。大腦習慣加法，總低估連乘；把加法與連乘畫在一起，金色曲線很快把直尺甩在腳下。",
      "Weeds double daily: ten days for half the pond, one more for all of it. The brain is used to adding and underestimates multiplication; plot both and the golden curve soon leaves the ruler behind.",
    ),
    tags: [l("指数增长", "指數增長", "Exponential growth"), l("翻倍周期", "翻倍週期", "Doubling period"), l("减半衰减", "減半衰減", "Half-life decay")],
    concept: {
      topic: t(
        "每次乘以同一个底数，增长会越来越快，衰减则越来越慢。",
        "每次乘以同一個底數，增長會越來越快，衰減則越來越慢。",
        "Multiplying by a fixed base each step accelerates growth and slows decay.",
      ),
      rule: t(
        "y=a·bˣ：b>1 增长、0<b<1 衰减，永远不越过零。",
        "y=a·bˣ：b>1 增長、0<b<1 衰減，永遠不越過零。",
        "y = a·bˣ: growth when b > 1, decay when 0 < b < 1, never crossing zero.",
      ),
      insight: t(
        "盯住翻倍周期、在早期出手，比等到曲线陡起才反应省十倍力气。",
        "盯住翻倍週期、在早期出手，比等到曲線陡起才反應省十倍力氣。",
        "Watch the doubling period and act early: tenfold less effort than reacting once the curve is steep.",
      ),
    },
    blueprint: blueprint(
      t("底数 b 与步数 x。", "底數 b 與步數 x。", "The base b and the steps x."),
      t("拖动底数，比较连乘曲线与直线。", "拖動底數，比較連乘曲線與直線。", "Drag the base and compare the curve with a line."),
      t("两条曲线同时绘制，交叉点实时标出。", "兩條曲線同時繪製，交叉點即時標出。", "Both curves are drawn and their crossing marked live."),
      t("加法看长度，连乘看底数，早一步省十倍。", "加法看長度，連乘看底數，早一步省十倍。", "Addition sees length, multiplication sees the base: one step early saves tenfold."),
    ),
    quiz: [],
  },

  /* ── M067 乘方压缩尺 ─────────────────────────────────── */
  M067: {
    title: t(
      "乘方压缩尺：如何将万倍差异画进一张图",
      "乘方壓縮尺：如何將萬倍差異畫進一張圖",
      "The Log Ruler: Fitting Million-fold Gaps on One Chart",
    ),
    summary: t(
      "蚂蚁与大象差五百万倍，画在同一张纸上大象冲出屏幕、蚂蚁压成细缝。改用对数尺，只数连乘的次数，冲天曲线瞬间被压成等距直线。",
      "螞蟻與大象差五百萬倍，畫在同一張紙上大象衝出螢幕、螞蟻壓成細縫。改用對數尺，只數連乘的次數，沖天曲線瞬間被壓成等距直線。",
      "An ant and an elephant differ five-million-fold: on one grid the elephant shoots off-screen and the ant flattens to a sliver. A log ruler counts only the multiplications, compressing the soaring curve into an evenly spaced line.",
    ),
    tags: [l("对数刻度", "對數刻度", "Logarithmic scale"), l("压缩尺", "壓縮尺", "Compressed ruler"), l("数量级", "數量級", "Orders of magnitude")],
    concept: {
      topic: t(
        "跨越多数量级的数据，用对数刻度只记录连乘的次数。",
        "跨越多數量級的數據，用對數刻度只記錄連乘的次數。",
        "For data spanning many orders of magnitude, a log scale records only the multiplications.",
      ),
      rule: t(
        "log₁₀10=1、log₁₀100=2：每进一位只加一格。",
        "log₁₀10=1、log₁₀100=2：每進一位只加一格。",
        "log₁₀10 = 1, log₁₀100 = 2: each decade adds one step.",
      ),
      insight: t(
        "地震五级到七级看着只差两格，能量却暴增上千倍：刻度会隐藏真实的量级。",
        "地震五級到七級看著只差兩格，能量卻暴增上千倍：刻度會隱藏真實的量級。",
        "Magnitude five to seven looks like two steps, yet the energy jumps a thousandfold: scales hide real magnitude.",
      ),
    },
    blueprint: blueprint(
      t("原始数值与对数刻度。", "原始數值與對數刻度。", "Raw values and the log scale."),
      t("切换线性 / 对数，观察图形如何展开。", "切換線性 / 對數，觀察圖形如何展開。", "Toggle linear / log and watch the shape unfold."),
      t("每格代表的倍数实时标注，数值同步。", "每格代表的倍數即時標註，數值同步。", "The multiplier per step is labelled live with the value."),
      t("跨数量级的比较，用对数尺才看得见结构。", "跨數量級的比較，用對數尺才看得見結構。", "Only a log ruler shows structure across orders of magnitude."),
    ),
    quiz: [],
  },

  /* ── M068 动点函数 ───────────────────────────────────── */
  M068: {
    title: t(
      "动点函数：用曲线还原世界的隐藏真相",
      "動點函數：用曲線還原世界的隱藏真相",
      "Moving-Point Functions: Curves That Reveal Shape",
    ),
    summary: t(
      "让动点沿长方形边缘匀速走动，下方记录面积：走竖边时面积直线上升，越过顶点转横向时高度锁死、图像立刻走平。曲线拐几个弯，物体就有几条边。",
      "讓動點沿長方形邊緣勻速走動，下方記錄面積：走豎邊時面積直線上升，越過頂點轉橫向時高度鎖死、圖像立刻走平。曲線拐幾個彎，物體就有幾條邊。",
      "Let a point walk a rectangle's edge at constant speed, recording area below: area climbs straight along a vertical edge, then locks flat once it turns sideways. Count the bends and you know the edges.",
    ),
    tags: [l("动点", "動點", "Moving point"), l("面积函数", "面積函數", "Area function"), l("拐点", "拐點", "Corner")],
    concept: {
      topic: t(
        "动点位置与某个量（如面积）之间的对应，本身就是一条函数曲线。",
        "動點位置與某個量（如面積）之間的對應，本身就是一條函數曲線。",
        "The link between a moving point and a quantity like area is itself a function curve.",
      ),
      rule: t(
        "沿直线边匀速移动，面积按一次函数变；同时改变两个方向，则变成抛物线。",
        "沿直線邊勻速移動，面積按一次函數變；同時改變兩個方向，則變成拋物線。",
        "Along a straight edge area is linear; when two directions change at once it becomes a parabola.",
      ),
      insight: t(
        "曲线上的每个拐点，都对应物体的一处真实边界；天文学家正是靠亮度曲线拐点算出不可见行星。",
        "曲線上的每個拐點，都對應物體的一處真實邊界；天文學家正是靠亮度曲線拐點算出不可見行星。",
        "Each bend matches a real edge; astronomers size up invisible planets exactly this way, from kinks in a brightness curve.",
      ),
    },
    blueprint: blueprint(
      t("图形的形状与动点速度。", "圖形的形狀與動點速度。", "The shape and the point's speed."),
      t("切换长方形 / 斜边形，观察面积曲线。", "切換長方形 / 斜邊形，觀察面積曲線。", "Switch rectangle / slanted shape and watch the area curve."),
      t("动点与曲线同步移动，拐点高亮。", "動點與曲線同步移動，拐點高亮。", "The point and curve move together, corners highlighted."),
      t("数拐点、看直弯，就能反推形状。", "數拐點、看直彎，就能反推形狀。", "Count bends and read straight or curved to recover the shape."),
    ),
    quiz: [],
  },

  /* ── M069 散点图与趋势线 ─────────────────────────────── */
  M069: {
    title: t(
      "散点图与趋势线：别被随机波动骗了",
      "散點圖與趨勢線：別被隨機波動騙了",
      "Scatter Plots and Trend Lines: Don't Be Fooled",
    ),
    summary: t(
      "超高分之后往往回落，人们误以为是“被表扬后骄傲了”。散点加一条趋势线，让总距离最短，看清那只是运气回归真实水平，而非骄傲。",
      "超高分之後往往回落，人們誤以為是「被表揚後驕傲了」。散點加一條趨勢線，讓總距離最短，看清那只是運氣回歸真實水平，而非驕傲。",
      "After an outlier high the next score drops, and people blame pride. A trend line through the scatter, keeping total distance shortest, shows it is luck regressing to your true level.",
    ),
    tags: [l("散点图", "散點圖", "Scatter plot"), l("趋势线", "趨勢線", "Trend line"), l("回归", "回歸", "Regression")],
    concept: {
      topic: t(
        "数据散成点云时，用一条趋势线概括整体走向。",
        "數據散成點雲時，用一條趨勢線概括整體走向。",
        "When data scatter into a cloud, a trend line summarises the overall direction.",
      ),
      rule: t(
        "趋势线让所有点到线的距离平方和最小（最小二乘）。",
        "趨勢線讓所有點到線的距離平方和最小（最小二乘）。",
        "The trend line minimises the sum of squared distances (least squares).",
      ),
      insight: t(
        "极端点会骗人，回落常是向真实水平的自然回归，而非因果。",
        "極端點會騙人，回落常是向真實水平的自然回歸，而非因果。",
        "Outliers mislead; a drop is often natural regression to the true level, not a cause.",
      ),
    },
    blueprint: blueprint(
      t("一组散点与趋势线。", "一組散點與趨勢線。", "A cloud of points and a trend line."),
      t("拖动趋势线，观察总距离如何变化。", "拖動趨勢線，觀察總距離如何變化。", "Drag the trend line and watch the total distance change."),
      t("距离平方和实时显示，最小时线变蓝。", "距離平方和即時顯示，最小時線變藍。", "The squared-distance sum shows live, turning blue at its minimum."),
      t("趋势线讲整体，单点只讲运气。", "趨勢線講整體，單點只講運氣。", "The trend line tells the whole; a single point tells luck."),
    ),
    quiz: [],
  },

  /* ── M070 假因果 ───────────────────────────────────── */
  M070: {
    title: t(
      "识破假因果：找出背后的隐藏变量",
      "識破假因果：找出背後的隱藏變量",
      "Spotting False Cause: The Hidden Variable",
    ),
    summary: t(
      "冰激凌卖得多，晒伤也多——难道冰激凌害人？两者头顶躲着同一个推手：气温。把气温钉死在 25 度再推销量，晒伤纹丝不动，假因果线当场断裂。",
      "冰激凌賣得多，曬傷也多——難道冰激凌害人？兩者頭頂躲著同一個推手：氣溫。把氣溫釘死在 25 度再推銷量，曬傷紋絲不動，假因果線當場斷裂。",
      "More ice cream, more sunburn: is ice cream the villain? Both share one driver, temperature. Pin it at 25 degrees and push sales up, and sunburn stays put, snapping the false causal link.",
    ),
    tags: [l("相关", "相關", "Correlation"), l("因果", "因果", "Causation"), l("控制变量", "控制變量", "Control variable")],
    concept: {
      topic: t(
        "两个量同步变化，只说明相关，未必有因果。",
        "兩個量同步變化，只說明相關，未必有因果。",
        "Two quantities moving together show correlation, not necessarily cause.",
      ),
      rule: t(
        "控制变量法：固定第三个量，再看两者是否仍有联系。",
        "控制變量法：固定第三個量，再看兩者是否仍有聯繫。",
        "Control the third variable, then check whether the link survives.",
      ),
      insight: t(
        "面对同步的数据，先找共同推手，再谈因果。",
        "面對同步的數據，先找共同推手，再談因果。",
        "Facing data in step, look for the common driver before claiming cause.",
      ),
    },
    blueprint: blueprint(
      t("两个观察量与一个隐藏变量。", "兩個觀察量與一個隱藏變量。", "Two observed quantities and a hidden variable."),
      t("拖动温度，观察销量与晒伤的同步变化。", "拖動溫度，觀察銷量與曬傷的同步變化。", "Drag temperature and watch sales and sunburn move together."),
      t("固定温度后再推销量，晒伤曲线保持不动。", "固定溫度後再推銷量，曬傷曲線保持不動。", "Fix temperature, push sales, and sunburn stays flat."),
      t("相关只是结伴，控制变量才辨因果。", "相關只是結伴，控制變量才辨因果。", "Correlation is company; control is what tells cause."),
    ),
    quiz: [],
  },

  /* ── M071 平均数的陷阱 ─────────────────────────────── */
  M071: {
    title: t(
      "平均数的陷阱与真实世界",
      "平均數的陷阱與真實世界",
      "The Average Trap in the Real World",
    ),
    summary: t(
      "平均水深一米，一米五的人照样呛水；一个拿一万的混进队伍，人均零花钱瞬间翻倍。平均数像推土机抹平差距，中位数和极差才能还原真实分布。",
      "平均水深一米，一米五的人照樣嗆水；一個拿一萬的混進隊伍，人均零花錢瞬間翻倍。平均數像推土機抹平差距，中位數和極差才能還原真實分布。",
      "Average depth one metre and a 1.5-metre person still chokes; one rich kid doubles average pocket money. The mean bulldozes differences flat, while median and range restore the real spread.",
    ),
    tags: [l("平均数", "平均數", "Mean"), l("中位数", "中位數", "Median"), l("极差", "極差", "Range")],
    concept: {
      topic: t(
        "平均数抹平差距，中位数看中间，极差看落差。",
        "平均數抹平差距，中位數看中間，極差看落差。",
        "The mean flattens, the median reads the middle, the range reads the spread.",
      ),
      rule: t(
        "平均数=总和÷个数；中位数=排序后正中；极差=最大−最小。",
        "平均數=總和÷個數；中位數=排序後正中；極差=最大−最小。",
        "Mean = sum ÷ count; median = middle after sorting; range = max − min.",
      ),
      insight: t(
        "只看平均数会被极端值骗，三者结合才能看透真实处境。",
        "只看平均數會被極端值騙，三者結合才能看透真實處境。",
        "A lone mean is fooled by extremes; only all three together show the real situation.",
      ),
    },
    blueprint: blueprint(
      t("一组数据的高低分布。", "一組數據的高低分布。", "The spread of a dataset."),
      t("拖动一个极端值，观察平均数与中位数如何变化。", "拖動一個極端值，觀察平均數與中位數如何變化。", "Drag one extreme value and watch the mean and median respond."),
      t("平均数线大幅移动，中位数几乎不动，极差同步。", "平均數線大幅移動，中位數幾乎不動，極差同步。", "The mean line moves a lot, the median barely, the range in step."),
      t("平均数讲总体，中位数讲多数，极差讲落差。", "平均數講總體，中位數講多數，極差講落差。", "The mean speaks of the whole, the median of the many, the range of the gap."),
    ),
    quiz: [],
  },
};
