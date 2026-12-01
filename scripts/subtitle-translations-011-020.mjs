/**
 * 英文字幕 · 人工校订对照表 · 011–020 分卷
 * ==========================================
 *
 * 与 :mod:`scripts/subtitle-translations` 的主表配合使用——
 * 主表收录 ``001–010``，本文件收录 ``011–020``。
 *
 * 键 = 中文原句（归一化后），值 = 自然、简洁的英文。
 * 时间戳**原样取自 Whisper**——改文本不影响对轨。
 *
 * ⛔ 键必须与 Whisper 逐字稿的**归一化原句**逐字一致——
 *    Whisper 会把「等式」听成「懂事」、「配方法」听成「多像」，
 *    所以这里的键带着那些同音错字。改键就会失配。
 */

/** 011–020 的校订对照表。 */
export const ENGLISH_OVERRIDES_011_020 = {
  /* ── 011 等式 ────────────────────────────────────────────── */
  "突然搞砸了一件事大腦开始疯狂内吼":
    "You blow it once, and the mind starts screaming at you.",
  "这种失控的痛苦叫认知失调":
    "That loss of control has a name: cognitive dissonance.",
  "其实初中数学的懂事性质就能精准破解它":
    "An equality from middle-school algebra resolves it exactly.",
  "想象你心里有一家天平":
    "Picture a balance scale inside your chest.",
  "左边是靠谱的自我认知":
    "On the left, the self-image you trust.",
  "右边是首约的日常行为":
    "On the right, what you actually do each day.",
  "两者懂中只真归零":
    "When both sides weigh the same, the pointer rests at zero.",
  "你的内心风平浪静":
    "Life is calm.",
  "突然有一天你犯下严重实物":
    "Then one day you make a serious mistake.",
  "现实在右边砸下一块重重的污点":
    "Reality drops a heavy weight onto the right.",
  "天平猛烈清闲":
    "The scale tilts hard.",
  "原有的平坚董事被瞬间打破":
    "The balance you relied on breaks in an instant.",
  "为了缓解焦虑":
    "To ease the anxiety,",
  "你试图在左侧放上找借口的气球":
    "you try to pile excuses onto the left.",
  "但这种虚假筹码毫无重量":
    "But those false counters carry no weight at all.",
  "根本拉不住下坠的现实":
    "They cannot hold back reality as it falls.",
  "破局的关键":
    "Here is the way out.",
  "在与董事两边同家同检的法则":
    "It lies in the law of equal addition and subtraction.",
  "现实给右边加了多重的麻烦":
    "Whatever burden reality adds on the right,",
  "左侧就必须放上等重的主动单则":
    "the left must carry an equally heavy personal rule.",
  "当你加上这块等重的行动筹码":
    "Once you add that matching piece of action,",
  "天平稳稳回正":
    "the scale settles level again.",
  "外部加压对等":
    "Match the pressure from outside,",
  "中心自然归领":
    "and the inner pointer returns to zero.",

  /* ── 012 配方法 ──────────────────────────────────────────── */
  "初中数学里的配方法底层到底是在填补什么":
    "What, underneath, is completing the square really filling in?",
  "人类大脑有一种天然的本能":
    "The human brain carries one deep instinct:",
  "极度厌恶未完成的残缺感":
    "it loathes the sense of something unfinished.",
  "比如面对x平方加2ax这串散乱的多像是":
    "Take x squared plus 2ax, that scattered tangle of terms.",
  "没法直接开放所有常规计算都在这里卡死":
    "You cannot simply expand it; every routine calculation jams here.",
  "但在几合图上它其实是个缺了角的拼图":
    "Yet as a geometric figure it is only a jigsaw missing a corner.",
  "大块面积是x平方":
    "The large block is x squared.",
  "两个长条面积是ax":
    "The two strips are a times x.",
  "右上角正好空出了一个边长位a的小骷髅":
    "And the upper right leaves a small square of side a.",
  "突行无法避合整个方程就充满未决的张力":
    "Without it nothing closes, and the equation hangs unresolved.",
  "破局的动作就是精准算出这个死角的常数面积":
    "The move that breaks it open is to compute the area of that gap exactly.",
  "然后手起刀落把这块a的平方强行推入瘸口":
    "Then push that a squared squarely into the opening.",
  "喀大一声催小散乱的碎块瞬间严肆和缝的咬合":
    "A click, and the scattered pieces mesh together perfectly.",
  "整个方程立刻收敛成一个完美的完全平方":
    "The whole equation collapses into a perfect square.",
  "补起那个缺失的关键项死结瞬间被彻底拉平":
    "Supply the one missing term and the knot comes undone.",
  "闭合残缺的死角":
    "Close the gap, and the deadlock opens.",
  "曾经的混乱死局自然迎刃而解":
    "What was chaos resolves itself.",

  /* ── 013 有理数乘方 ──────────────────────────────────────── */
  "稀各定律指出给你两个按钮能瞬间二选一":
    "Hick's law says two buttons let you choose instantly.",
  "可突然摆出16个选项你的反应会成倍变慢":
    "Set out sixteen options at once and your reaction slows manyfold.",
  "直觉上我们总以为大脑在暗部就班的逐一拍查":
    "Intuitively we assume the brain checks them one by one in the dark.",
  "其实选项是列变暴增的":
    "In fact the options multiply exponentially.",
  "从一个起点一分为二":
    "One starting point splits in two.",
  "连续翻折四次就会产生16个末梢":
    "Fold it four times and you get sixteen endpoints.",
  "这种指数递增的翻倍就是有理数的成方":
    "This repeated doubling is the power of a rational number.",
  "要是大脑去逐个对比16次带宽早就彻底耗尽":
    "Compare sixteen times and the brain's bandwidth would be spent at once.",
  "实际上大脑是在做城方的逆运算":
    "In reality the brain performs the inverse of exponentiation.",
  "它将选项折叠成数每次只做非左极右的切割":
    "It folds the options into a tree, cutting left-or-right at each step.",
  "第一刀切下去直接排除掉一半的干扰项":
    "The first cut removes half the distractors at once.",
  "只需连续四次判断就能瞬间锁定目标":
    "Four successive judgments pin down the target instantly.",
  "你增加的决策时间啊全耗在这四层指数阶上":
    "All the extra decision time lives in those four exponential steps.",
  "所以面对那16个让人僵硬的按钮":
    "So when those sixteen buttons freeze you,",
  "只要砍掉多余分支退回二选一":
    "cut away the surplus branches and return to two choices,",
  "大脑就能瞬间激发":
    "and the brain fires again at once.",

  /* ── 014 移项变号 ────────────────────────────────────────── */
  "解方成的一向變耗你還在死驚悲嗎":
    "When solving equations, have you only ever drilled the rule?",
  "很多人把他當做對付考試的算數口訣":
    "Many treat it as an arithmetic mnemonic for exams.",
  "卻沒發現他其實是維持系統平衡的底層物理鐵律":
    "They never see it as the physical law that keeps a system balanced.",
  "想像一個發生希熱反應的密封稍微中間是等號隔板":
    "Picture a sealed vessel running an endothermic reaction, the equal sign as a partition.",
  "這道等號就是絕對嚴苛的物理界標":
    "That equal sign is a strict physical boundary.",
  "任何物質想跨過這道界標都絕不能白占便宜":
    "Nothing crosses that boundary without paying.",
  "當代表希納的家向被強行拖拽過等號時":
    "When a term is dragged across the equal sign by force,",
  "它的正好会瞬间断裂强制突变为代表释放的简象":
    "its sign breaks and flips into the opposite.",
  "一向的本质就是把原本隐蔽的系统消耗彻底摆上明面":
    "Moving a term brings a hidden consumption out into the open.",
  "既然调换了位置就必须用完全对等的逆运算彻底结清":
    "Once it changes sides, an exactly inverse operation must settle the account.",
  "在宏观的物理世界里这套跨界反转的逻辑依然生效":
    "In the macroscopic world the same crossing logic holds.",
  "高位式能跨过平衡线必须以反向的动能全部出清":
    "Potential energy crossing a balance line must be paid back in kinetic energy.",
  "不完成这种符号的反转整个动态平衡系统就会当场崩溃":
    "Without that reversal of sign the whole dynamic balance collapses on the spot.",
  "没有屏空消失的状态只有方向反转的代价值":
    "Nothing vanishes without trace; the cost is a reversal of direction.",
  "下次解题你会明白跨过等号的每一次变号":
    "Next time you solve, remember that every sign change across the equal sign",
  "都是系统付出的真实代价":
    "is a real cost the system pays.",

  /* ── 015 系数化为一 ──────────────────────────────────────── */
  "只要数据绑着不同的基数":
    "Whenever data carry different bases,",
  "表面的大小就充满欺骗性":
    "the surface sizes are misleading.",
  "诶怎么扒掉伪装":
    "How do you strip the disguise away?",
  "你需要归一化":
    "You normalise.",
  "比如卡车跑300公里耗油24升":
    "A truck covers 300 kilometres on 24 litres.",
  "轿车跑100公里耗9升":
    "A car covers 100 kilometres on 9 litres.",
  "直觉上到底谁跟你废油":
    "Intuitively, which burns more?",
  "真正的每公里耗油量":
    "The true litres per kilometre",
  "正被300这个庞大的表面基数死死过鞋":
    "is distorted by that large surface base of 300.",
  "只要位置数还绑着倍数":
    "While both remain tied by a multiple,",
  "直接拿24和9去比":
    "comparing 24 with 9 directly",
  "毫无意义":
    "means nothing.",
  "破局的关键":
    "The way out",
  "是在等式两边同处以三百":
    "is to divide both sides by three hundred.",
  "把表面背数连根拔起":
    "That uproots the surface multiple.",
  "这在数学上叫细数化为一":
    "In mathematics this is called normalising to one.",
  "总量直接被打碎成每一公里的纯粹刻度":
    "The total breaks apart into a pure per-kilometre scale.",
  "轿车也做同样的处法":
    "The car gets the same treatment,",
  "扫出一切庞大的里程干扰":
    "sweeping away the large distance as a confounder.",
  "强行把两者的比较基准":
    "Both are forced onto the same footing",
  "拉平到一公里的同一气泡线上":
    "of one kilometre on one single scale.",
  "无论是算密度还是压向素":
    "Whether computing density or pressure,",
  "本质都是消除量纲":
    "the essence is removing the dimension.",
  "把系统通通压回基准亿":
    "It presses the system back onto the baseline.",
  "当起点被绝对拉平":
    "With the starting point levelled absolutely,",
  "008对上009":
    "0.08 stands against 0.09.",
  "看似省油的轿车":
    "The car that looks thriftier",
  "反而更肥油":
    "is in fact the heavier drinker.",
  "除掉表面倍数":
    "Divide away the surface multiple,",
  "归一方简真相":
    "and the truth is simple.",

  /* ── 016 消元法 ──────────────────────────────────────────── */
  "当多个未知书相互纠缠":
    "When several unknowns entangle one another,",
  "大脑根本无法看穿全局":
    "the brain cannot see the whole picture.",
  "消原法就是破解这团乱麻的手术刀":
    "Elimination is the scalpel that cuts this tangle.",
  "反映前后原子必须守恒":
    "The atoms must balance, before and after.",
  "我们给每一种分子分配未知书":
    "We assign an unknown to each element.",
  "根据碳氢氧三种原子":
    "With carbon, hydrogen and oxygen,",
  "能立刻列出三个等式":
    "three equations follow at once.",
  "但矛盾来了":
    "But here is the contradiction:",
  "三个等式却存在四个未知书":
    "three equations, yet four unknowns.",
  "靠直觉毛目凑出配平":
    "Guessing at a balance by intuition alone",
  "必然故死失比陷入混乱":
    "leads only into confusion.",
  "这就是消原法大陷伸手的时候":
    "This is where elimination steps in.",
  "利用等量代换实验降维":
    "Using equal substitution to lower the dimension,",
  "把已知相等的局部辨量":
    "carry each locally equal quantity",
  "一口气带入最复杂的方程":
    "straight into the most complicated equation.",
  "多余符号被动态擦除":
    "The surplus symbols are erased as you go.",
  "未知数瞬间消起到一个计准量":
    "The unknowns collapse to a single quantity.",
  "当设定这个计准量为1":
    "Once you set that quantity to 1,",
  "分子的完美比例瞬间解除":
    "the molecule's perfect ratio is released at once,",
  "天平严肆和缝的归位":
    "and the scale seats exactly.",
  "这道算法就是大名鼎鼎的高丝校园":
    "This procedure is the celebrated Gaussian elimination.",
  "无论是成百上千个原子的工业合成":
    "Whether an industrial synthesis carries hundreds of atoms",
  "还是微小的生物煤反应":
    "or a tiny enzymatic reaction,",
  "复杂反应的背后":
    "behind every complex reaction",
  "全是严肆合缝的原子章本":
    "lies an exact ledger of atoms.",
  "消去交错辩量":
    "Eliminate the interwoven variables,",
  "守红的秩序就会显现":
    "and the conserved order comes into view.",
  "世界从不靠猜测运转":
    "The world never runs on guesswork.",

  /* ── 017 平面直角坐标系 ──────────────────────────────────── */
  "平面直角左標系是數學裡最乾脆的定位法":
    "The Cartesian plane is the crispest way to fix a position.",
  "因為在沒有基準線的地方":
    "Because where there is no reference line,",
  "平感覺找位置全是下彩":
    "every sense of where you are is guesswork.",
  "想像你在一個空曠的大廣場上":
    "Picture yourself on a vast empty square.",
  "打電話告訴朋友":
    "You phone a friend and say:",
  "我就在中間偏右一點":
    "I am a bit right of the middle.",
  "朋友像眉頭蒼硬一樣亂轉":
    "Your friend turns about like a headless fly,",
  "根本找不著你":
    "and never finds you.",
  "因為沒有統一的刻度":
    "There is no shared scale.",
  "方向再多也沒用":
    "Extra directions achieve nothing.",
  "怎麼破局":
    "How do you break out?",
  "畫兩條垂直交叉的線":
    "Draw two lines crossing at right angles.",
  "橫著拉出一條水平樹軸":
    "Pull one out horizontally as the x-axis.",
  "数着划出一条垂直数种":
    "Draw the other vertically as the y-axis.",
  "两条线一交叉":
    "Where the two lines cross,",
  "这个点就是一切位置的起点":
    "that point is the origin of all positions.",
  "零":
    "Zero.",
  "紧接着圆稳空荡荡的广场":
    "And the wide empty square",
  "瞬间被横数交错的线条":
    "is instantly cut by the crossing lines",
  "切分成了精准的方格子":
    "into precise squares.",
  "你站的位置不再是一句模糊的废话":
    "Where you stand is no longer a vague remark.",
  "从起点出发横向往右走四步":
    "From the origin, go four steps to the right,",
  "纵向往上走三步":
    "then three steps up.",
  "这两个独立的数字往括号里一放":
    "Put those two independent numbers in brackets,",
  "就是四斗号三":
    "and you have four comma three.",
  "无论空间有多大":
    "No matter how large the space,",
  "你的绝对位置被这两个数字当场定死":
    "your absolute position is fixed by those two numbers.",
  "定下横向的刻度":
    "Fix the horizontal scale,",
  "拉直数向的标词":
    "straighten the vertical axis,",
  "只要横数两个数字一对齐":
    "and once the two numbers line up,",
  "在这个巨大广场上就再也不会迷路":
    "you will never lose your way on this great square.",

  /* ── 018 对顶角 ──────────────────────────────────────────── */
  "变到旁边冒出一辆车":
    "A car appears beside you.",
  "你总以为是自己没看仔细":
    "You blame your own eyes.",
  "其实啊这不能怪你":
    "In fairness, this is not your fault.",
  "那是被对顶角框死的物理亡居":
    "It is a physical blind spot fixed by vertical angles.",
  "随便画两条交叉线":
    "Draw any two crossing lines.",
  "念对面的两个角就叫对顶角":
    "The two opposite angles are the vertical angles.",
  "因为挨着同一个平角":
    "Because they share a straight angle,",
  "他们的大小永远绝对相等":
    "their measures are always exactly equal.",
  "光线打在后视镜上反弹":
    "Light striking the rear-view mirror rebounds,",
  "入射角必然等于反射角":
    "incidence equal to reflection.",
  "如果顺着镜面":
    "Extend both rays past the mirror surface,",
  "把这两条光线向后方画虚线延长":
    "as dashed lines into the space behind.",
  "他们在镜后交叉":
    "There they cross,",
  "形成一对完美的对定角":
    "forming a perfect pair of vertical angles.",
  "镜子的宽度和摆放角度":
    "The width of the mirror and the angle at which it hangs",
  "决定了前方视线的佳教":
    "fix the angle of the view ahead.",
  "由于对定角相等":
    "Because the vertical angles are equal,",
  "向后的视野范围就被同步定死":
    "the reach behind is pinned down in turn.",
  "视野善行区域外":
    "Beyond the region light can reach,",
  "就是光路无法到达的绝对盲区":
    "lies the absolute blind spot.",
  "所以":
    "So",
  "刚才那辆次行车":
    "that car you saw a moment ago",
  "根本不是会隐身":
    "was never hiding.",
  "它只是恰好藏在":
    "It simply sat inside",

  /* ── 019 平行线的性质 ────────────────────────────────────── */
  "一条初中里的平行性性质怎么能用来账粮巨大的星球":
    "How can a property of parallel lines from middle school measure a whole planet?",
  "在没有卫星的古代人类被困在有限的城邦":
    "In an age without satellites, people were confined to a single city.",
  "根本看不见地球的全貌":
    "They could never see the whole Earth.",
  "但在下之正午一口深井毫无阴影":
    "Yet at noon a deep well cast no shadow,",
  "远处的木杆却投下了一道黑影":
    "while a pole far away threw a long one.",
  "因为太阳极其遥远":
    "Because the sun is immensely distant,",
  "摄像大地的阳光就是一组绝对平行的直线":
    "the light reaching the ground forms perfectly parallel rays.",
  "地表的影子清浇很好凉":
    "The shadow on the surface lies shallow and clear.",
  "但怎么跨越厚重的岩层":
    "How do you carry that across layers of rock",
  "得知地心深处的角度":
    "to find the angle at the Earth's centre?",
  "顺着中立方向":
    "Along that line of sight,",
  "木杆与深井直指地心":
    "the pole and the well both point at the centre,",
  "画作一根贯穿平行光的节线":
    "forming one transversal through the parallel rays.",
  "节线切除的两个角完全相等":
    "The two angles it cuts are exactly equal.",
  "地表的影子倾角":
    "The angle of the surface shadow",
  "被完美的几何定律透传到了地心":
    "is carried intact to the centre by geometry.",
  "这就是内错角":
    "These are the alternate angles.",
  "地心的72度刚好是原周的50分之一":
    "Seven point two degrees at the centre is one fiftieth of the circle.",
  "把地表距离乘上50倍":
    "Multiply the surface distance by fifty,",
  "直接算出4万公里的真实周长":
    "and forty thousand kilometres of true circumference follows.",
  "这个2000多年前用木棍算出的数字":
    "That figure, worked out with a stick over two thousand years ago,",
  "与今天卫星测误的误差仅有2%":
    "differs from today's satellite measurement by only two per cent.",
  "两线平行的角度一旦锁死":
    "Once the angle between the two parallel lines is locked,",
  "人类仅凭一道短影":
    "a single short shadow is enough",
  "就精准量出了脚下星球的边界":
    "to measure the boundary of the world underfoot.",

  /* ── 020 三角形内角和 ────────────────────────────────────── */
  "去大阳彼岸你看一眼飞行地图":
    "Fly across the Atlantic and look at the route map.",
  "文议为飞机会顺着尾线直飞":
    "You would expect it to follow the line straight.",
  "结果航线却直奔北极圈":
    "Instead the route heads for the Arctic Circle,",
  "画了个巨大的拱形":
    "tracing a huge arc.",
  "难道是故意绕远路多烧油":
    "As though the pilot wanted to burn extra fuel.",
  "其实不是飞机绕路":
    "The plane is not detouring.",
  "而是你的大脑被困在了平整的二维纸面上":
    "Your mind is trapped on a flat two-dimensional sheet.",
  "在初中的几核刻本里":
    "In the middle-school geometry book,",
  "三角形内角核丝丝锁在180度":
    "the angles of a triangle are locked at 180 degrees.",
  "把三个角剪下来":
    "Cut the three angles out,",
  "刚好能严丝合缝拼成一条纸线":
    "and they close perfectly into one straight line.",
  "但这张纸一旦包裹到真实的三维地球上":
    "Wrap that paper onto a real three-dimensional Earth",
  "规则瞬间粉碎":
    "and the rule breaks apart.",
  "从北极点垂直走到赤道":
    "Walk from the North Pole straight down to the equator,",
  "右转90度走1分之1圈":
    "turn right ninety degrees and walk a quarter of the way round,",
  "再右转90度直接彼止走回北极点":
    "turn right again and walk straight back to the pole.",
  "这三条线在球面上闭合":
    "Those three lines close on the sphere,",
  "居然拼住了三个直角":
    "and make three right angles,",
  "内角和暴增到270度":
    "so the angle sum leaps to 270 degrees.",
  "空间越膨胀多出来的角度就越多":
    "The more the space curves, the more angle appears.",
  "所以飞机直奔北极圈":
    "That is why the flight heads for the Arctic Circle:",
  "正是因为在弯曲的球面上":
    "because on a curved sphere",
  "这条大圆湖线才是真正省油的最短路径":
    "this great-circle arc is genuinely the shortest, most economical path.",
  "指面算直角球上走捷径":
    "On paper you compute right angles; on a sphere you take the shortcut.",
  "跳出平面的束缚世界的真实航线自然一清而出":
    "Break free of the plane's constraint and the world's true routes come into focus.",
};

export default ENGLISH_OVERRIDES_011_020;