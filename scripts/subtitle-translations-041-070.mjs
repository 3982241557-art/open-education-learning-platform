/**
 * 英文字幕 · 人工校订对照表 · 041–070 分卷
 * ==========================================
 *
 * 与 scripts/subtitle-translations.mjs 的主表配合使用。
 *
 * 键 = 中文原句（归一化后），值 = 自然、简洁的英文。
 * 时间戳**原样取自 Whisper 缓存**——改文本不影响对轨。
 *
 * ⛔ 键必须与逐字稿的**归一化原句**逐字一致。
 * ⛔ 本卷只覆盖 M055–M071（桌面 054–070），旧课一个字都不改。
 */

/** 041–070 的校订对照表。 */
export const ENGLISH_OVERRIDES_041_070 = {
  /* ── M055 韦达定理 ─────────────────────────────────────── */
  "朋友想用20米长的木条": "A friend has 20 metres of timber",
  "围出30平米的花毯": "to fence a 30-square-metre flower bed.",
  "你的第一反应": "Your first instinct",
  "是不是赶紧设位之数硬算长后宽": "is to name the sides and grind out length and width.",
  "其实根本不用算": "But no calculation is needed at all.",
  "换个数学模型": "Switch the model,",
  "一眼看穿圈局": "and the whole picture opens at a glance.",
  "想破局": "To break the deadlock,",
  "必须放弃死算": "you have to give up brute force",
  "靠伟达定理": "and lean on Vieta's formulas,",
  "把过程倒推": "reasoning backwards from the process.",
  "落方成有两个解": "A quadratic with two roots",
  "那它必定能写成两个胯号相乘": "must factor into two brackets.",
  "将这两个胯号一口就展开": "Expand those two brackets",
  "底层的规律直接亮出": "and the underlying pattern shows itself:",
  "中间向的系数": "the middle coefficient",
  "刚好等于两数之合的相反数": "equals the negative of the two numbers' sum,",
  "而最后的长书项则原封不动等于两书之机": "while the constant term is exactly their product.",
  "但在用这招前必须先过一道核心安检": "Before using it, though, you must pass one core check:",
  "判别式": "the discriminant.",
  "若判别式小于0说明压根无解": "If it is below zero, there is no real solution at all,",
  "硬算毫无意义": "and grinding is pointless.",
  "现在回到花谈": "Back to the flower bed:",
  "长宽之核式时成机刚好是30": "the sum of length and width is 10, their product 30.",
  "利用核语机拼出方程x平方-10x-30等于0": "From sum and product we build x² − 10x − 30 = 0.",
  "代入判别式一算100-120结果是-20": "Plug into the discriminant: 100 − 120 = −20.",
  "当场判定这组尺寸不成立": "On the spot, those dimensions are ruled out,",
  "直接省去硬凑的功夫": "saving all the trial-and-error.",

  /* ── M056 函数本质 ─────────────────────────────────────── */
  "初中必学的韩束到底揭示了生活里的什么底层规律":
    "What deep pattern of life does the function you learn in school actually reveal?",
  "我们的大脑很懒": "Our brains are lazy.",
  "总喜欢把所有的变化都想当然地当成直来直去的云素直线":
    "They like to assume every change is a straight, even line.",
  "想象一台自动收获机": "Picture an automatic dispenser:",
  "如果按同一个键": "press the same button",
  "一会儿掉出可乐": "and out comes cola,",
  "一会儿掉出橡皮": "then an eraser.",
  "绝对没人敢用": "Nobody would dare use it.",
  "韩束的第一条铁律就是消除这种模糊":
    "The first iron rule of a function is to remove that ambiguity:",
  "任何扣谱的联动都必须是一个输入对应唯一的结果":
    "every valid link maps one input to exactly one output.",
  "但真实世界的对应关系往往不是一条彼值的线":
    "Yet real-world relations are rarely a straight line.",
  "比如在吵闹的马路上": "On a noisy road, for instance,",
  "手机音量再怎么调达": "crank the phone volume",
  "你也几乎听不出差别": "and you can barely hear any difference.",
  "那些原本平缓的走势里": "Inside those gentle trends",
  "经常藏着突然的拐弯于月迁": "hide sudden turns and jumps,",
  "就像往快满的水杯里滴水": "like dripping into a nearly full glass:",
  "前时滴风平浪静": "the first drops change nothing,",
  "多加那一滴": "but add that one drop",
  "水就会瞬间崩盘满意": "and the water spills over at once.",
  "表面枯燥的字母X和Y": "The dull-looking letters x and y",
  "其实就是一把脏粮关系的尺子": "are really a ruler for measuring relationships,",
  "邦尼 精准定位是谁在带动谁": "helping you pin down who drives whom",
  "看清事物变化的真实走势": "and see how things truly change.",
  "所以下次 当平时攒下的小尾区突然爆发时":
    "So next time a small accumulated strain suddenly erupts,",
  "你就能明白 这只是情绪跨过了那个看不见的临界点":
    "you will know it simply crossed an invisible threshold.",

  /* ── M057 一次函数 ─────────────────────────────────────── */
  "大脑爱用伊斯汗树预测未来": "The brain loves to predict the future with linear thinking.",
  "单只扣谱吗?": "But is that reliable?",
  "为降低内耗": "To save energy,",
  "我们习惯假设事物匀速发展": "we habitually assume things unfold at a steady pace:",
  "就像一公里跑五分钟": "if a kilometre takes five minutes,",
  "就推算全程三小时半": "the whole race should take three and a half hours.",
  "拆解伊斯汗树": "Take the linear function apart:",
  "第一个核心是底书B": "the first core is the intercept b,",
  "就像出租车还没开": "like the flag-fall fare",
  "计加器亮起的起步架": "showing the moment the meter starts.",
  "第二个核心是邪律K": "The second core is the slope k,",
  "代表变化的坡度": "the steepness of change.",
  "比如挑建身房": "Choosing a gym, say:",
  "A方案底费高": "plan A has a high base fee",
  "但每次便宜": "but cheap per visit;",
  "逼防案免底费但单次贵": "plan B has no base fee but costs more each time.",
  "直觉很难描选": "Intuition struggles to pick.",
  "让直线顺着坡度延伸会撞出黄金交叉点":
    "Let the lines extend along their slopes and they strike a golden crossover,",
  "跨过这个点长期的最优解瞬间一目了然":
    "past which the long-run optimum is suddenly obvious.",
  "但拿这种思维硬套现实极意引发误判":
    "But forcing this thinking onto reality invites misjudgement,",
  "就像那位刨者前半程配速确实稳如直线":
    "like a runner whose pace holds steady as a line early on,",
  "随着体力衰减比值的速度线会向下完垂":
    "then sags downward as stamina fades.",
  "依次函数能帮我们精准测算眼前的选择。":
    "A linear function measures the choice in front of you,",
  "但别忘了,现实规律跑久了必然会拐弯。":
    "but remember: over long distances, real patterns always bend.",

  /* ── M058 反比例函数 ───────────────────────────────────── */
  "12小时的作业 如果升六天": "Twelve hours of homework spread over six days",
  "每天显两小时轻轻松松": "is a relaxed two hours a day.",
  "可拖到最后一天": "Leave it to the last day,",
  "单日硬扛12小时 直接类崩溃": "and a single twelve-hour haul wrecks you.",
  "这种拉鞠战底层是个所死的数学规律": "Behind this tug-of-war is a locked-in law:",
  "反比例函数": "the inverse proportional function.",
  "横轴是剩余天数 纵轴是单日工作量":
    "Days remaining on the x-axis, daily workload on the y-axis:",
  "不管怎么分配": "however you split it,",
  "凉热成绩永远等于总任务两 12": "days times daily work always equals twelve.",
  "把每天对应的点连起来": "Connect the points day by day",
  "就会划出一条两级分化的双曲线": "and you trace a sharply split hyperbola.",
  "越往左走越抖翘": "The further left, the steeper it climbs:",
  "时间一压缩,工作量瞬间成为暴涨": "compress the time and the workload explodes.",
  "回干宽域的右侧,多拖延一天": "On the wide right side, each extra day of delay",
  "单日任务增量微乎其微": "adds almost nothing to the daily task.",
  "早期大脑感受不到压力": "Early on the brain feels no pressure,",
  "这就成了拖延症的陷阱": "and that is the procrastinator's trap.",
  "另外,曲线永远碰不到坐标轴": "Note also: the curve never touches the axes;",
  "拖得再久,活也不会归零": "delay as you like, the work never hits zero.",
  "拼车分摊也是一样": "Splitting a ride works the same way:",
  "找第二个朋友,历省一半撤费": "a second friend halves the fare,",
  "越往后塞人,能省下的零头反而越来越少":
    "but each further person saves a smaller and smaller remainder.",
  "当两件事总量所死": "When the total of two things is fixed,",
  "看清曲线,哪里平滑哪里抖翘": "read the curve: where it is flat, where it steepens,",
  "就能提前避開最後關頭的被動硬扛": "and you can dodge the last-minute forced sprint.",
  "成績定死分兩頭": "With the result fixed, it splits in two:",
  "寬鬱平緩緊迫抖": "plenty of time is gentle; urgency is steep.",

  /* ── M059 二次函数 ─────────────────────────────────────── */
  "为什么生活里很多事总是过游不及": "Why do so many things in life overshoot or fall short?",
  "这其实是个二次寒树问题": "It is really a quadratic-function problem.",
  "就像摆摊卖泥蒙水": "Selling lemonade at a stall:",
  "丁家太低没利润": "price it too low and there is no profit;",
  "标价太高有没人买": "too high and nobody buys.",
  "为什么会这样": "Why?",
  "因为总利润是由两股互相拧发的力量相承决定的":
    "Because total profit is the product of two opposing forces.",
  "价格越往上调": "Raise the price",
  "单杯利润越高": "and each cup earns more,",
  "可愿意来买的人就越少": "but fewer people buy.",
  "这两股力量一相承": "Multiply the two forces",
  "算势力就冒出了一个带负号的平方向": "and a negative square term appears;",
  "就是这个富豪把原本直来直去的线条拉扯成了一道先生后降的抛物线":
    "that minus sign bends the straight line into a parabola that rises then falls.",
  "顺着曲线爬上最高点,也就是它的顶点": "Climb the curve to its summit, the vertex:",
  "这正是对立力量互相抵消后最完美的平衡位置":
    "the perfect balance where the opposing forces cancel.",
  "如果抛物线开口很窄,说明溶错率极低": "A narrow opening means little room for error:",
  "稍微偏一点分寸,收益就会暴跌": "stray a little and the payoff plunges.",
  "熬夜刷提也一样,精力沟用时刚好站在顶点":
    "Late-night cramming is the same: your focus peaks at the vertex;",
  "一旦硬扛,多熬的时间反而会脱垮消率":
    "push past it and the extra hours drag efficiency down.",
  "所以,收获很少有越多越好的單行道": "So few things are single-lane “more is better”:",
  "真正的智慧在於找準的良武力量拉扯出的數學頂點":
    "real wisdom is locating the mathematical vertex where the two forces tug in balance.",

  /* ── M060 顶点式 ──────────────────────────────────────── */
  "广场喷泉挪个底座": "Move the base of a plaza fountain",
  "水柱最高点就跟着整体平移": "and the jet's peak shifts with it.",
  "面对散乱的二色函数": "Faced with a messy quadratic,",
  "看方程根本找不出最高点": "the equation alone hides the peak.",
  "比如这个长长的一般式": "Take this long general form:",
  "最高点到底藏在了哪里": "where exactly is the top?",
  "其实所有炮雾线都是从原点基础模型平移来的":
    "Every parabola is a shift of the basic model at the origin.",
  "往上抬高四格": "Lift it four units",
  "室子末尾直接加四": "and you simply add four at the end;",
  "这就很直白": "plain enough.",
  "若网用挪三格": "Shift three to the right,",
  "为什么扩号里偏偏要写成减三": "so why write minus three inside the bracket?",
  "其实,平方扩号就像是一个找顶点的归零开关。":
    "The squared bracket is like a zeroing switch for the vertex:",
  "只有写成x-3,带入30才能重新出发顶点。":
    "only as x − 3 does plugging in 3 restart at the vertex.",
  "左加右剪上加下剪,这就是精准定位的顶点式。":
    "Left add, right subtract; up add, down subtract: that is the vertex form.",
  "把开头散乱的数字通过配方打包成顶点式。":
    "Complete the square to pack the scattered numbers into vertex form.",
  "往右挪三格,往上抬四格,一眼就能看穿最高点。":
    "Three right, four up, and the peak is obvious at a glance.",
  "形状交给开头定,位置全靠顶点看。":
    "The leading coefficient sets the shape; the vertex sets the position.",

  /* ── M061 抛物线安全边界 ──────────────────────────────── */
  "方程与目标线的焦点": "Where an equation meets a target line",
  "划定了现实系统的安全边界": "draws a real system's safety boundary.",
  "很多系统附和增加时会先升后降": "Many systems rise then fall as load increases.",
  "以高速公路为例": "Take a motorway:",
  "彻流密度和通行量之间": "between traffic density and throughput",
  "就是一道拋物线": "runs a parabola.",
  "设定一条畅通标准水平线": "Set a standard line for “smooth flow”:",
  "它和拋物线切出的两个焦点": "the two points where it cuts the parabola",
  "中间夹着的就是顺畅的安全区间": "bracket the safe, smooth interval.",
  "若为了追求极高通行量不断抬高标准线": "Raise the standard to chase maximum throughput",
  "安全区间就会急剧手缩": "and the safe interval shrinks fast;",
  "当线擦过抛物线顶点 两点合一": "when the line grazes the vertex the two points merge,",
  "系统失去缓冲 到达最紧绷的临界点": "buffers vanish and the system hits its tightest threshold.",
  "一旦越过顶点 焦点归零": "Past the vertex the intersections vanish,",
  "实际通行量达不到要求 公路就会派起长龙": "throughput falls short and the road jams.",
  "这套逻辑同样适用于生态": "The same logic fits ecology:",
  "补捞线压在顶点以下": "keep the catch line below the vertex",
  "鱼群就能靠繁殖平稳恢复": "and the fish stock recovers steadily.",
  "以学上 药物剂料与收益相交出的区间": "In medicine, the window between dose and benefit",
  "正是医生必须遵守的安全治疗窗": "is the safe therapeutic window doctors must respect.",
  "看清焦点 守住临界线": "Read the intersections, hold the threshold line:",
  "这就是数学为现实世界画出的户栏": "this is the guardrail maths draws for the world.",
  "下次遇到高速入口的红绿灯": "Next time you meet a motorway ramp light",
  "你会知道": "you will know",
  "那是工程师在帮你保住两个焦点间的顺长地带":
    "engineers are keeping you inside the smooth band between two intersections.",

  /* ── M062 分段函数 ───────────────────────────────────── */
  "世界跨過特定門檻就會變臉": "The world changes face once it crosses a threshold,",
  "但一共是根本管不住": "and one single formula just cannot handle it.",
  "遇到這種狀態突變": "For such sudden shifts in state",
  "我們就得靠分段寒暑": "we turn to piecewise functions.",
  "給冰塊加熱": "Heat a block of ice:",
  "一碰零度門檻": "at the zero-degree threshold",
  "溫度計直接卡死": "the thermometer just stalls.",
  "把它放進坐標系": "Put it on a coordinate plane",
  "用兩道虛線紮門切斷橫軸": "and cut the x-axis at the thresholds with two dashed lines:",
  "按照不同門檻": "by those thresholds",
  "劃分出三段完全獨立的區間": "three independent intervals appear.",
  "每個區間只派最对路的線段去管": "Each interval gets the segment that fits it:",
  "每個區間只派最對路的線段去管": "Each interval gets the segment that fits it:",
  "情邪的冰": "cold ice,",
  "水平的冰水混合物": "the flat ice-water mix,",
  "再次變抖的水": "water warming again.",
  "最後用一個暖金色大闊號": "Finally one big brace",
  "把三条规则打包": "packs the three rules together.",
  "但放大视角最容易出错的是拼接点": "Zoomed in, the joints are the most error-prone:",
  "当数值死死卡在边界": "when a value sits right on the boundary,",
  "系统该停左边还是右边": "does the system stop on the left or the right?",
  "一侧亮起实心点": "One side shows a solid dot,",
  "死死接管边界数值": "claiming the boundary value,",
  "另一侧用空心圈主动让位": "the other yields with a hollow circle.",
  "边界不重也不露": "So the boundary is neither doubled nor missed.",
  "平移到工程里": "Shift to engineering:",
  "高铁出占加速 巡航 减速": "a high-speed train accelerates, cruises, brakes",
  "靠的就是三段式提行控制图": "on a three-stage control chart,",
  "跑得稳又省电": "running steady and saving power.",
  "接地电价也一样": "Tiered electricity pricing too:",
  "跨过门槛就抬高邪率": "cross a threshold and the rate rises,",
  "精准压制高峰": "precisely curbing the peaks.",
  "真实世界很少一成不变": "The real world is rarely uniform.",
  "把复杂过程按门卡切开": "Cut a complex process at its thresholds,",
  "每段用最对路的规则去刻画": "describe each with the rule that fits,",
  "这就是分段函数看懂底层逻辑的方法":
    "and you have the piecewise way to read the underlying logic.",

  /* ── M063 平移与对称 ─────────────────────────────────── */
  "韓術圖像變幻 到底能幫我們看透什麼現實真相":
    "What truth about reality do shifting function graphs reveal?",
  "遇到新情況 與其推翻重算 不如附用比曾規律":
    "Facing something new, rather than redo it all, reuse the earlier pattern.",
  "比如在操場上 當你往前跨出一步起跳投籃":
    "On the court, step forward and shoot:",
  "籃球的拋物線在坐標系裡 整體向右 向上挪了一頸":
    "the ball's parabola shifts right and up as a whole,",
  "弧度分毫不差 緊緊改變的起點": "same arc exactly, only the start changed.",
  "這在數學上叫做平移": "In maths that is a translation.",
  "再把北京的聖下與悉尼的寒冬氣溫 繪製成曲線":
    "Plot Beijing's summer and Sydney's winter temperatures:",
  "他们以横轴为界 向倒影般上下翻轴": "mirrored across the axis like a reflection,",
  "这就叫对称": "that is symmetry.",
  "用卡池比对你会发现": "Overlay them, and you find",
  "无论位置和朝向怎么变": "that however position and orientation change,",
  "曲线本身的弯曲曲率": "the curve's own curvature",
  "与核心规律绝对没有改变": "and core pattern never change.",
  "既然客观规律没变": "Since the objective pattern is the same,",
  "那同样考了85分": "why does an 85",
  "为什么平时考70分的人狂喜": "thrill someone who usually scores 70",
  "考95分的人痛哭": "yet make a 95-scorer weep?",
  "因为85分的客观坐标根本没动": "Because the 85 is fixed in place;",
  "使他们心中的预期基准线": "it is the expected baseline in their minds",
  "发生了上下评议": "that shifts up or down,",
  "让同样的分数落入了完全相反的情绪区": "dropping the same score into opposite emotional zones.",
  "所以,当你玩篮球游戏时": "So when you play a basketball game,",
  "重序源根本不用重写公式": "the programmers never rewrite the formula:",
  "他们只是把那条基础抛物线在坐标系里搬了个家":
    "they just move the base parabola around the plane.",

  /* ── M064 函数与不等式 ───────────────────────────────── */
  "现实里没有永远占优的选项": "Nothing in reality wins forever.",
  "比如造电动车": "Take electric cars:",
  "初始碳排放远高于燃油车": "their manufacturing emissions far exceed a petrol car's,",
  "可真正上路跑起来": "but once on the road,",
  "到底开哪种对环境更友好": "which is kinder to the environment?",
  "把两本碳排放账本": "Turn the two emissions ledgers",
  "变成直角坐标系列的两条线": "into two lines on a coordinate plane.",
  "燃油车起点低": "The petrol car starts low",
  "但每公里爬坡极其抖窍": "but climbs steeply each kilometre,",
  "而电动车起点高": "the electric one starts high",
  "但越跑越平缓": "but flattens as it runs.",
  "方程能保我们精准算出": "Equations let us compute exactly",
  "这两条线碰头的香蕉点": "where the two lines cross.",
  "但在真实世界里": "But in the real world",
  "决策真正的难点是看透跨过门卡后的变化。":
    "the hard part is seeing what changes past the threshold.",
  "这时候,就要用到不等师的核心法则。": "That calls for the core rule of inequalities.",
  "我们沿着焦点竖起一道虚线。": "Raise a dashed line at the crossing:",
  "把图切开后,无论你看向虚线的哪一边,": "split the plane, and on either side,",
  "只要谁的线落在下方,谁的数值就更小,": "whichever line sits lower has the smaller value,",
  "它就是当下的更优选。": "making it the better choice right now.",
  "掌握这套焦点定分界高低选最优的模型。":
    "Master this “crossing sets the boundary, lower wins” model.",
  "无论是植物争夺光照,还是电脑算法比拼速度。":
    "Whether plants compete for light or algorithms race for speed,",
  "方案的后坏都取决于你站在交叉门卡的哪一边":
    "the verdict depends on which side of the crossing you are on.",
  "比如回到开头那辆辆车": "Back to those cars:",
  "只要总里程跨过3万公里的交叉点": "past the 30,000-kilometre crossing",
  "电动车的线就会永远压在下方": "the electric line stays below forever,",
  "成为跑得越久越环保的最终赢家": "the greener winner the longer you drive.",

  /* ── M065 函数最值 ─────────────────────────────────────── */
  "现实的成本总在互相拉扯": "Real costs always pull against each other:",
  "想省时间往往得多费油": "saving time usually burns fuel.",
  "数学里的函数最值能把你精准定位最优解":
    "Extremes of a function pin down the optimum.",
  "想想一艘货轮": "Picture a cargo ship:",
  "开太快烧油 开太慢耗时间": "too fast burns fuel, too slow wastes time.",
  "航速定多少最划算": "What speed is best?",
  "传速加快 日常开销减少": "Faster, and daily running costs drop,",
  "形成一条下滑的曲线": "a falling curve;",
  "但水流阻力带来的油耗却会随着速度狂飙":
    "but drag-driven fuel use soars with speed.",
  "两股力量叠加": "Add the two",
  "变成了一条先降后升的优行曲线": "and you get a U-shaped curve,",
  "最底部的谷底就是变化掉头的极值点": "whose bottom is the turning point,",
  "也就是理论上最省钱的航速": "the cheapest speed in theory.",
  "但现实有个陷阱": "One real trap:",
  "如果数学算出的完美谷底": "if the perfect valley",
  "要求转速超过机器极限呢?": "demands more than the engine can give?",
  "这就必须引入现实条件的边界围墙": "Then reality's boundary walls come in:",
  "一旦理想谷底越过安全线": "once the ideal bottom passes the safe limit,",
  "真正能落地的最优点": "the true best point",
  "一定会退回": "retreats",
  "并死死贴在离它最近的边界墙杆上": "and sticks to the nearest wall.",
  "如果成本和收益": "If cost and benefit",
  "是一条完全不拐弯的直入呢?": "form a straight line with no bend?",
  "最大产出点": "The best output",
  "必定直接顶在资源上线交汇的角落里": "sits in the corner where limits meet.",
  "所以 聪明的船长想要拿捏经济航速": "So a smart captain, seeking the economic speed,",
  "只需把航速稳稳推到谷底与边界的交汇处":
    "pushes speed to where the valley meets the boundary,",
  "就在无数拉扯中找出了那个唯一解": "finding the one answer amid all the tugging.",

  /* ── M066 连乘与减半 ─────────────────────────────────── */
  "池塘里的水草每天面积翻一倍": "Weeds in a pond double in area each day.",
  "长满半个池塘要十天": "Covering half takes ten days;",
  "彻底铺满还要懂多久": "how long to fill it all?",
  "只需多等一天": "Just one more day:",
  "第十一天水面就会被彻底吞没": "on day eleven the surface is swallowed.",
  "人的大脑习惯了每次多一点的加法": "Our brains are used to adding a little each time",
  "极容易低估成方规律": "and badly underestimate exponential growth.",
  "把一次函数的固定加法和连程规律放在一起笔":
    "Put linear addition and repeated multiplication side by side:",
  "连程起步时": "multiplication starts slowly,",
  "一乘以二指多出乌": "one times two adds little,",
  "增长极度平缓": "growth nearly flat,",
  "容易拿直尺顺着眼前的坡度往后猜走式":
    "so it is tempting to extend a ruler along the slope;",
  "但随着底数暗中滚大多出来的数量瞬间筹跃之前积累":
    "but as the base quietly grows, each step leaps past all before it,",
  "金色真实曲线高高翘起直接把直尺远远甩在脚下":
    "and the golden true curve soars, leaving the ruler far below.",
  "反过来每次乘以1.2分之一开头掉落一大钱":
    "Reverse it: multiply by a half each time and it drops a lot at first,",
  "越往后底数越小曲线贴地延伸却永远不归零":
    "then hugs the ground, never quite reaching zero.",
  "无论是用碳十四测算古墓还是防范网络信息爆发":
    "Whether dating a tomb with carbon-14 or guarding against a viral surge,",
  "聪明人的做法都是盯住翻背周期": "the smart move is to watch the doubling period",
  "在早期提前出手": "and act early.",
  "加法看不长连成看底数": "Addition sees length; growth sees the base:",
  "早一步动手省十倍力气": "one step early saves tenfold effort.",

  /* ── M067 乘方压缩尺 ─────────────────────────────────── */
  "怎么把相差几百万倍的巨大变化": "How do you fit changes of millions of times",
  "完美在进同一张图表里": "neatly into one chart?",
  "如果按真实数值直接画": "Plot the raw values",
  "会瞬间摧毁普通的做标志": "and the ordinary axis collapses:",
  "比如": "for example,",
  "把一颗的蚂蚁和五百万颗的大象": "an ant and an elephant five million times heavier",
  "画在同一张方格纸上": "on one grid:",
  "大象的注重图会高高冲出屏幕": "the elephant's bar shoots off-screen,",
  "蚂蚁则被死死压在最底部": "the ant crushed to the floor,",
  "变成细缝": "a thin sliver.",
  "科学家换上了一把": "So scientists switch to",
  "基于成方的压缩尺": "a power-based compressed ruler:",
  "面对十百千成倍方大的数据": "for data growing ten, a hundred, a thousand-fold,",
  "他丢掉了庞大的总数": "they drop the huge totals",
  "改为专门去数连成的次数": "and count the multiplications instead.",
  "当做标准只记录连成次数时": "Recording only the power,",
  "把10记成1、100记成2": "ten becomes 1, a hundred becomes 2:",
  "原本冲天而起的抖窍指数曲迁": "the soaring exponential curve",
  "瞬间被压平为兼具相等的笔直写线": "flattens into an evenly spaced straight line.",
  "这种尺子会带来反直觉的错觉": "This ruler breeds a counter-intuitive illusion:",
  "看似只平缓地往前走了一小格": "a gentle step of one square",
  "真实的物理数值": "hides a real value",
  "其实已经悄悄翻了整整一轮倍数": "that quietly multiplied a whole round.",
  "放在地震监测仪上": "On a seismograph,",
  "从五级升到七级,看似只走入两小格": "five to seven looks like two small steps,",
  "真实释放的能量却通过连城暴增了一千多倍":
    "yet the energy released jumps over a thousandfold.",
  "从大脑感受音量,到电脑存储海量信息": "From how loudness feels to how computers store data,",
  "世界剧烈的蜘蛛爆炸都被这把尺子乖乖压平了":
    "the world's wild explosions are all tamed flat by this ruler.",

  /* ── M068 动点函数 ───────────────────────────────────── */
  "坐在公园场上看着陌生人走近又走远": "Sitting in a park, watching strangers come and go,",
  "两人之间的距离恰好画出一条微自行轍线": "the distance between them traces a gentle curve.",
  "当世界动起来": "When the world moves,",
  "这些起伏的数学曲线究竟是怎么泄露事物隐藏的真实形状呢?":
    "how do these wavy curves leak the hidden true shape of things?",
  "我们把复杂的现实变成极简的长方形": "Turn messy reality into a simple rectangle,",
  "让动点沿着边缘匀速走动": "let a moving point walk its edge at constant speed,",
  "在下方记录面积": "recording the area below:",
  "动点走在垂直边上": "on a vertical edge",
  "只有高度这一个纬度拉长": "only the height stretches,",
  "左标系里就会画出一条彼直爬上的斜线": "so the graph climbs as a straight slope.",
  "可当动点越过长方形顶点": "But once the point rounds the corner",
  "开始横向移动时": "and moves sideways,",
  "高度瞬间锁死": "the height locks,",
  "面积图像也会立刻走平": "and the area graph goes flat at once.",
  "数学曲线上的拐一点": "Every kink on the curve",
  "精准对应着真实的物理边界": "matches a real physical edge.",
  "换成斜向张开的图形": "Switch to a shape opening diagonally:",
  "底和高两个位度同时拉长": "base and height stretch together,",
  "原本直来直去的线条": "the once-straight line",
  "就会弯曲成一道抛物线": "bends into a parabola.",
  "数倾图像拐了几个弯": "Count the bends",
  "就能倒退物体有几条边": "and you recover how many edges the object has;",
  "看线是直还是弯,就能判定几个方向在同步变化":
    "straight or curved tells you how many directions change together.",
  "天文学家正是寻找恒星亮度曲线上的提醒拐点":
    "Astronomers hunt the telltale kinks in a star's brightness curve",
  "隔空算出了几百光年外不可见行星的真实大小":
    "to size up an invisible planet hundreds of light-years away.",

  /* ── M069 散点图与趋势线 ─────────────────────────────── */
  "偶然投出超长的高分后,下一次往往会自然退步。":
    "After an unusually high score, the next one usually drops.",
  "人们常把这种起伏,错当成被表扬后骄傲了。":
    "People mistake that swing for pride after praise.",
  "别被直觉骗了,三点图和趋势线能帮你看清真相。":
    "Do not trust intuition: scatter plots and trend lines reveal the truth.",
  "真实数据,绝不会像刻本那样排成完美的直线。":
    "Real data never line up perfectly like a textbook.",
  "每次投篮都会受手感干扰,散落成乱跳的点云。":
    "Every shot is nudged by feel, scattering into a jittery cloud.",
  "想找回规律,不需要把每个点都硬连起来,":
    "To find the pattern you need not connect every point:",
  "只是放下一条趋势线,让它从正中心传过。":
    "lay down a trend line through the centre.",
  "保证所有点到线的总距离最短,这就是真实水平。":
    "Keeping the total distance to all points shortest gives your true level.",
  "此时,你很容易被最上方那个超高分吸引。":
    "Now the top outlier draws your eye:",
  "单看它,下一句分数掉下来就像断崖式退步。":
    "alone, the next score looks like a cliff fall.",
  "单顺着趋势线看,这只是一次偶然的运气爆发。":
    "Along the trend line, it was just a lucky burst;",
  "它的回落不是因为骄傲,而是受随机概率影响,":
    "the drop is not pride but randomness,",
  "自然弹回了那根稳步上升的水平线。":
    "bouncing back to that slowly rising line.",
  "像川洪瓦与夏雨的数据会散成一盘沙": "Rainfall and sales scatter like sand,",
  "驱使线走平说明毫无关联": "a flat trend line means no link.",
  "别被离寻点代评": "Do not be led astray by outliers.",
  "所以投篮机照那次突然的降分": "So that sudden dip after a hot streak",
  "根本不是表扬惹的祸": "was never caused by praise;",
  "只是向真实水平的自然回归": "it is just regression to the true level.",

  /* ── M070 假因果 ───────────────────────────────────── */
  "夏天冰激凌卖的月火": "In summer ice cream sells better",
  "海遍晒伤的人竟然也越多": "and more people get sunburnt.",
  "大脑总爱偷懒": "The brain is lazy:",
  "看到数据同步就急着脑部因果": "seeing data move together, it jumps to cause,",
  "甚至跑去拦住冰激凌头": "even banning ice cream",
  "以为这样能拯救晒伤": "thinking it cures sunburn.",
  "这种同生同降的现象": "This rise-and-fall together",
  "数学上只叫相关关系": "is mathematically just correlation.",
  "既然互不干涉": "If they do not affect each other,",
  "凭什么他们的变化步调这么一致": "why do they move in step?",
  "因为他们头顶上": "Because above them",
  "躲着同一个隐藏推手": "hides one common driver.",
  "视角拉远": "Zoom out:",
  "真正的源頭其實是氣溫": "the real source is temperature.",
  "高溫向下射出兩支按鍵": "Heat presses two buttons:",
  "同時拉動了銷量與晒傷": "it drives both sales and sunburn.",
  "怎麼讓假因果當場先行?": "How do you expose the false cause?",
  "實施控制變量法": "Run a controlled test:",
  "把頭定的氣溫死死所在25度": "pin the temperature at 25 degrees,",
  "再去推高銷量": "then push sales up;",
  "晒傷人數卻聞似不動": "sunburn barely moves",
  "虛假因果線瞬間斷裂": "and the false causal link snaps.",
  "同樣的錯覺也在生活裡": "The same illusion lives elsewhere:",
  "喝咖啡的人容易生病": "coffee drinkers get sick more,",
  "只要剝離掉長熬夜這個推手": "but strip away late nights",
  "关联线就平了": "and the link flattens.",
  "面对统部掌握的表象": "Facing statistics you only partly grasp,",
  "千万别急着找因果": "never rush to cause:",
  "找找共同推手": "look for the common driver.",
  "结伴只是相关": "Moving together is only correlation;",
  "空辨量才编因果": "only control turns it into cause.",

  /* ── M071 平均数的陷阱 ─────────────────────────────── */
  "统计里的平均数物为什么经常让人觉得不准":
    "Why does the average so often feel wrong?",
  "平均水神一米,一米五的人下河怎么还会呛水":
    "Average depth one metre, yet a 1.5-metre person still chokes?",
  "队伍混进一个拿一万的,人均零花钱瞬间变以前":
    "One rich kid joins and average pocket money jumps tenfold.",
  "平均数物向台推土机,消掉最高那根数据柱子":
    "The mean is a bulldozer: it shaves the tallest bar",
  "多出部分钱给矮柱子,强行抹平所有的差距":
    "and pours it onto the short ones, flattening every gap.",
  "陷阱在于几乎没人真正采在这条平均线上":
    "The trap: almost nobody actually stands on that average line.",
  "想看清真相,得请出中位数": "To see clearly, call in the median:",
  "让大家按高矮排队": "line everyone up by height",
  "只看正中间那个": "and look only at the middle one.",
  "不管边缘多高": "However tall the edges,",
  "它都闻似不动": "it barely moves.",
  "拿卡尺量出最高和最矮的落差": "Measure the gap from tallest to shortest:",
  "这就是极差": "that is the range.",
  "落差越大": "The bigger the gap,",
  "起伏越剧烈": "the wilder the spread,",
  "平均数就越难代表大众": "the less the mean speaks for everyone.",
  "对比两组平均都是五的数据": "Compare two sets that both average five:",
  "一组平稳": "one steady,",
  "一组极端": "one extreme.",
  "结合中位数与极差": "Only with median and range",
  "才能看透背后的天壤之别": "can you see the gulf between them.",
  "就像白天41度": "A feverish patient at 41 degrees by day",
  "半夜33度的发烧病人": "and 33 by night",
  "平均体温虽是37度,身体早就亮起了红灯":
    "averages 37, yet the body has long been flashing red.",
  "照着平均尺寸造飞机作以,没人能真正做进去":
    "Design a plane seat to the average body and no one fits:",
  "下次看人均新闻,记得找找中位数和上下落差":
    "next time you see a per-capita headline, look for the median and the spread.",
  "别让一个平坛的数字掩盖大多数人的真实处境":
    "Do not let one flat number hide how most people really live.",
};
