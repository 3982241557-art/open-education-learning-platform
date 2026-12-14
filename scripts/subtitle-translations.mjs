/**
 * 英文字幕 · 人工校订对照表
 * ==========================
 *
 * Whisper 的机器翻译在术语上会翻车——「纳什均衡」被译成
 * *the Nazi army*，「数轴」被译成 *the tree axis*。字幕是要给真人看的，
 * 所以这里按**中文原句**做一层人工校订。
 *
 * 匹配方式
 * --------
 *
 * 键是中文逐字稿里的**原句**（已做归一化：去标点、压缩空白），
 * 值是自然、简洁的英文。逐字稿的时间戳**原样保留**——所以字幕与
 * 口播严格对轨。
 *
 * 未命中的句子会回落到 Whisper 的机器翻译（见
 * ``scripts/sync-course-videos.mjs``），所以这张表**可以增量补充**。
 */

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/** 归一化：去标点与空白，只留下实质字符。 */
export function normalizeZh(text) {
  return (text || "")
    .replace(/[\s　]/g, "")
    .replace(/[，,。.！!？?；;：:、"'“”‘’（）()《》【】\[\]—…·~～\-—]/g, "")
    .toLowerCase();
}

/**
 * 增量分卷 —— ``011``–``020`` 的校订条目。
 *
 * 放在独立文件里，是为了**冻结** ``001–010`` 已上线的字幕校订：
 * 那一卷一个字节都不用动。
 */
const INCREMENTAL_OVERRIDES =
  require("./subtitle-translations-011-020.mjs").ENGLISH_OVERRIDES_011_020;

/** 增量分卷 · ``021``–``040``（初中新增几何课）。 */
const INCREMENTAL_OVERRIDES_021_040 =
  require("./subtitle-translations-021-040.mjs").ENGLISH_OVERRIDES_021_040;

/** 增量分卷 · ``041``–``070``（初中函数专题 M055–M071）。 */
const INCREMENTAL_OVERRIDES_041_070 =
  require("./subtitle-translations-041-070.mjs").ENGLISH_OVERRIDES_041_070;

/** 增量分卷 · 大学（``U001``–``U004``）。 */
const INCREMENTAL_OVERRIDES_UNIVERSITY =
  require("./subtitle-translations-university.mjs").ENGLISH_OVERRIDES_UNIVERSITY;

/** 校订对照表：中文归一化原句 → 英文。 */
export const ENGLISH_OVERRIDES = {
  /* ── 001 正负数 ─────────────────────────────────────────── */
  "拼命努力却总觉得退步":
    "You give it everything, and somehow it still feels like slipping backward.",
  "正复数能治好你的内好":
    "Signed numbers, it turns out, can settle that inner worry.",
  "比如你考了第八":
    "Take a ranking: say you came eighth.",
  "总分明明比以前更高了":
    "Your total score is plainly higher than it was.",
  "但看着掉下来的排名":
    "Yet the ranking you can see has dropped.",
  "你心里觉得努力全砸了":
    "Inside, it feels like all that effort went to waste.",
  "数学里的正复数啊":
    "Now, signed numbers in mathematics —",
  "完全取决于你选定的基准原点":
    "everything depends on the baseline origin you choose.",
  "如果拿全校第一档原点":
    "Take the school champion as the origin.",
  "差距就死死摆在那里":
    "The gap sits there, immovable.",
  "第八名在你眼里":
    "Eighth place, in your eyes,",
  "就成了解不开的灰暗复数":
    "becomes an unsolvable grey negative number.",
  "但数轴是能自由平移的":
    "But the number line can slide freely.",
  "只要你一把抓住原点想拉抽地样用力效作推平移到一年前的自己":
    "Grab the origin, pull it hard, and shift it back to where you were a year ago.",
  "整个参考系彻底改变":
    "The entire frame of reference changes.",
  "原本回暗的父妻瞬间碎裂原地月生为耀眼的正四十":
    "What looked like a dark reversal shatters on the spot and turns into a brilliant positive forty.",
  "你根本就没有退步":
    "You never fell behind at all.",
  "踩着脚下的实行台间你一直在朝正方向大步走":
    "All along you have been striding in the positive direction.",
  "成绩单只是数字心情好坏全看你选定的起点":
    "A report card is only numbers. Whether it cheers you up depends on the origin you pick.",

  /* ── 002 绝对值 ─────────────────────────────────────────── */
  "数学里的绝对值":
    "Absolute value in mathematics",
  "到底接受了什么真实世界规律":
    "reveals which law of the real world it answers to.",
  "正负号只管方向":
    "A sign only ever handles direction.",
  "可现实指认你到底花了多少力气":
    "Reality, though, asks how much effort you actually spent.",
  "想象你站在远点零":
    "Picture yourself standing at the origin.",
  "朝东边蒙跑50米":
    "Run fifty metres east.",
  "数学寄作正50":
    "Mathematics calls that positive fifty.",
  "要是你掉头朝西边跑50米":
    "Turn around and run fifty metres west.",
  "虽然寄作负50":
    "Mathematics calls that negative fifty.",
  "但你流的汗":
    "But the sweat you pour out",
  "消耗的热量一点都没变少":
    "and the calories you burn are exactly the same.",
  "这时候":
    "At this point,",
  "绝对值的两道树干就像安检门一样落下来":
    "the two uprights of the absolute value drop down like a security gate.",
  "它喀哒一下夹住数字":
    "It clamps the number with a click,",
  "把父號無情談妃":
    "strips the sign away without mercy,",
  "只剩下純粹的距離":
    "and leaves nothing but pure distance.",
  "武師":
    "The same holds for emotion.",
  "情緒也是這樣":
    "Emotion works the same way.",
  "兩個人吵架":
    "Two people are fighting.",
  "一個抱頭如雷":
    "One explodes,",
  "輸出正義百分貝":
    "putting out positive decibels.",
  "另一個冷戰衰門":
    "The other goes cold and silent,",
  "寄作負義百分貝":
    "putting out negative decibels.",
  "方向看似一座遺憂":
    "The directions look like opposites.",
  "可拿絕對之標識去量":
    "Measure them with absolute value, though,",
  "大吼和冷戰偏離理智的破壞力":
    "and the destructive force of the shouting and the cold war",
  "其實一模一樣重":
    "turns out to be exactly the same weight.",
  "外賣小哥送餐也同理":
    "A delivery rider works the same way.",
  "往北送三公里":
    "Three kilometres north.",
  "往南送三公里":
    "Three kilometres south.",
  "不管車頭朝哪":
    "Whichever way the bike is pointed,",
  "電平調的電":
    "the electricity the tyres burn",
  "轮胎膜的橡胶指认车轮滚过的绝对值":
    "and the rubber against the road register the distance rolled, not the heading.",
  "真实世界干脏活累或时":
    "When the real world does its dirty, exhausting work,",
  "从来不看漂亮的方向口号":
    "it has never cared about a pretty slogan about direction.",
  "拨去所有方向的外套":
    "Strip away every layer of direction",
  "你踩在地上的真实部数":
    "and what remains is the real number of steps you took on the ground,",
  "永远大于或等于零":
    "always greater than or equal to zero.",

  /* ── 003 数轴与时间 ─────────────────────────────────────── */
  "初中数学的树轴其实是治愈多任务瘫痪的底层逻辑":
    "The number line is in fact the underlying logic behind curing a mind that has collapsed under too many tasks at once.",
  "但脑之所以荡机是因为它试图在一个二维平面里":
    "A brain stalls because it tries to handle everything inside one two-dimensional plane,",
  "同时处理所有压力":
    "all the pressure at the same time.",
  "就像周末世俊二丹茨和消息同时砸来":
    "As on a weekend, when a deadline, a task and a message all arrive together,",
  "脑子直接乱成一团麻":
    "the mind tangles into a knot.",
  "对此树轴做了一次降维":
    "Here the number line performs a reduction in dimension.",
  "它画出直线亮起原点把杂势瞬间压扁":
    "It draws a straight line, lights up the origin, and flattens the clutter in an instant.",
  "压扁的任务想在起点互相挤占":
    "Flattened, the tasks still crowd each other at the start.",
  "但依偎系统绝不容许并排拥挤":
    "But a numeric system refuses to let them stand side by side.",
  "用等居的刻度强行把挤成一团的杂势剥离成单行道":
    "With evenly spaced notches it forces the clump apart into single lanes.",
  "这就是单位长度":
    "That is the unit notch.",
  "序列一旦确立":
    "Once that sequence is established,",
  "你就不需要再为庞大的未来而焦虑":
    "you no longer have to be anxious about the vast future.",
  "只要站在原点":
    "Stand at the origin,",
  "把注意力倾注在眼前唯一亮起的刻度上":
    "pour your attention onto the single lit notch in front of you,",
  "那些让人崩溃的周末代办事项":
    "and those weekend errands that break people down",
  "只要被排上这根衣尾的时间线":
    "only need to be laid along this one timeline.",
  "一次只踩一个刻度":
    "One notch at a time.",
  "再庞大的混乱也能被稳步滑解":
    "Then even enormous confusion can be steadily unwound.",

  /* ── 004 分数与分工 ─────────────────────────────────────── */
  "三人小组做作业任务往往分不云":
    "When three people do an assignment together, the tasks are often hard to divide.",
  "大家经常卡死在绝对平稳上":
    "The usual place people get stuck is absolute equality.",
  "比如查资料和做演示难度根本不一样":
    "Looking things up and giving the presentation are simply not equally hard,",
  "切不出完全相等的三块":
    "so they will not cut into three exactly equal pieces.",
  "如果硬把任务声硬的继承三等法":
    "If you force the tasks into three equal shares anyway,",
  "只会得到边缘坑八的碎块谁都觉得吃亏":
    "you get ragged pieces that everyone feels cheated by.",
  "破局的核心在于分数的底层逻辑":
    "The way out lies in the underlying logic of fractions.",
  "重新定义单位一":
    "Redefine the unit one.",
  "这允许我们顺应任务的真实属性":
    "That lets us follow the real attributes of the tasks.",
  "把整体精准切分为灵活的比例":
    "and cut the whole into precise, flexible proportions.",
  "擅长查资料的多挑大头":
    "Whoever is good at research takes the larger share,",
  "嘴皮子立做的负责宣讲":
    "whoever is good with words handles the presentation,",
  "没有一个人空砖":
    "and nobody idles.",
  "大小不一的碎块":
    "Unequal pieces,",
  "颜色和缝的卡在一起":
    "fitted tightly together,",
  "照样能拼出满分的一整块":
    "still assemble into a single whole worth full marks.",
  "放下死板的平均主义":
    "Let go of rigid egalitarianism,",
  "用合拍的比例搭火向前走":
    "build with proportions that fit, and move forward together.",
  "不同长短的付出":
    "Contributions of different lengths",
  "照样能拼凑出完美结局":
    "still piece together into a perfect ending.",

  /* ── 005 根号 ───────────────────────────────────────────── */
  "写错一个字就烦躁地撕掉整页纸":
    "Cross out one wrong character and you tear up the whole page in frustration.",
  "总想把一切安排的严丝和缝":
    "You want everything arranged seamlessly,",
  "一旦有点意外就全盘崩溃":
    "and the whole thing collapses the moment anything unexpected happens.",
  "但其实哪怕是最完美的几何图形":
    "But even the most perfect geometric figure",
  "也自带无法消除的瑕疵":
    "carries an imperfection that cannot be removed.",
  "比如一个边长规规矩矩等于1的正方形":
    "Take a square whose side is exactly one.",
  "当你连起它的对角线":
    "Draw its diagonal,",
  "会得到一串永远算不尽的无线小数":
    "and you get a decimal that never resolves.",
  "小用整齐的刻度去卡死这条线":
    "Try to pin that line down with neat notches",
  "只会急得原地打转":
    "and you end up going in circles.",
  "面对除不尽的毛刺":
    "Faced with a roughness that never divides out,",
  "数学家没有撕毁操高纸":
    "the mathematician does not tear up the page.",
  "而是坦然地给他扣上一个巨大的更号":
    "Instead they calmly put a large radical sign on it,",
  "把它当做一个确定的长度":
    "treat it as one definite length,",
  "稳稳地欠进书肘里":
    "and settle it firmly into the formula.",
  "想用完美的数字算尽一切":
    "Trying to compute everything with perfect numbers",
  "只会让你寸步难行":
    "will leave you unable to move a single step.",
  "真正的理性是允许生活有处不尽的遗憾":
    "True rationality allows life its unresolvable regrets,",
  "带着瑕疵勇敢往前走":
    "and lets you walk forward with the flaws intact.",

  /* ── 006 科学计数法 ─────────────────────────────────────── */
  "面对庞大的数字科学技术法能帮你治愈大脑的麻木":
    "Faced with enormous numbers, scientific notation can cure the numbness in your brain.",
  "买15块的奶茶卫生5块钱你甘愿排队半小时":
    "A fifteen-yuan milk tea with a two-yuan topping, and you will happily queue for half an hour.",
  "可买8000块的电脑随手勾选50块的配件你却毫无波澜":
    "But an eight-thousand-yuan laptop, and ticking a fifty-yuan accessory leaves you entirely unmoved.",
  "50块明明是5块的10倍在庞大技术面前却微不足道":
    "Fifty is plainly ten times five, yet against an enormous base it counts for nothing.",
  "伟博费新大定律揭示了一个真相大脑从不看绝对差额":
    "The Weber-Fechner law reveals a truth: the brain never looks at absolute differences.",
  "我们的神经感知天生只依赖成法比例":
    "Our neural perception depends on proportion alone.",
  "原本的技術越龐大就需要更劇烈的刺激才能产生感觉":
    "The larger the base, the more intense the stimulus has to be before anything is felt.",
  "八千块的基底太后直接蒙蔽了你的双眼":
    "A base of eight thousand blinds the eye outright.",
  "而科学技术法能毫不客气的阶段长串虚胖的灵":
    "Scientific notation bluntly cuts through the whole inflated string of zeros,",
  "把他们统统打包压缩变成代表数量级的小小指数":
    "packs them up, and compresses them into one small exponent that stands for the order of magnitude.",
  "这个动作强迫大脑剥离龐大技术的心理干扰":
    "That move forces the brain to strip away the psychological interference of the huge base,",
  "让你把目光死死冒定在前面的系数上":
    "pins your gaze on the coefficient in front,",
  "看清真实比例":
    "and lets you see the true ratio.",
  "现在拨掉8000块的技术伪装你就能精准添谅出那50块的真正分了重新夺回决策主动权":
    "Strip away the eight-thousand disguise and you can read the real value of that fifty, and take your decision back.",

  /* ── 007 质因数分解 ─────────────────────────────────────── */
  "为什么数学里的质因数分解能精准拆解让你崩溃的焦虑":
    "Why prime factorisation can take apart the anxiety that has you falling apart.",
  "面对亲墨烤完蛋你会觉得天都要塌了":
    "Facing an exam you feel the sky is falling in.",
  "因为你错把它当成了一块毫无缝隙的巨大玩时":
    "Because you mistake it for one enormous seamless lump.",
  "就像数字84看似庞杂":
    "Take the number 84. It looks complicated,",
  "但只要拿起颗刀劈开拆出支出2":
    "but take a knife to it: split out a factor of two,",
  "接着再拆出237":
    "then split out two, three and seven.",
  "庞大的数字就被还原成了绝对不可再分的基础积木":
    "and the large number is reduced to basic bricks that cannot be split further.",
  "现实中困难往往裹着这恐惧与情绪噪音":
    "In real life, difficulty is usually wrapped in fear and emotional noise.",
  "这种假象会让你误以为灾难是单一的整体无从下刀":
    "That illusion makes you think the disaster is one solid mass with nowhere to put a blade.",
  "破局的唯一解法就是拨除噪音":
    "The only way through is to strip the noise away.",
  "顺着纹理一刀劈下去":
    "Cut once, along the grain.",
  "期末烤完蛋根本不是一座大山":
    "The final exam was never a mountain.",
  "它只是没睡够和辅助线没链透等客观碎片的拼凑":
    "It is only a pile of objective fragments: not enough sleep, auxiliary lines that were never practised.",
  "当你把复合问题还原为不能再拆的底层事实":
    "Once you reduce a tangled problem to facts that cannot be split further,",
  "那种虚张声势的压迫感就会彻底消失":
    "the inflated sense of threat disappears completely.",
  "因为每一个碎片都能化作可以单独解决的具体动作":
    "Because every fragment can become a concrete action you can solve on its own.",
  "别再去推内作叫做期末考的大山":
    "Stop trying to push the mountain called the final exam.",
  "别再去推内作叫做期末考的大山了":
    "Stop trying to push the mountain called the final exam.",
  "只要拿记笔先去功课辅助线这个基础碎片":
    "Pick up the pen and drill the auxiliary lines first.",
  "整作大山就会自己垮塌":
    "The whole mountain collapses on its own.",

  /* ── 009 最小公倍数 ─────────────────────────────────────── */
  "最小公倍數決定了不同頻率的系統如何實現自發同步":
    "The least common multiple decides how systems of different rates achieve spontaneous synchronisation.",
  "直覺認為邪同就必須強行統一步調":
    "Intuition says that to cooperate you must be forced into a single shared step.",
  "但數學規律說不必如此":
    "The mathematical rule says otherwise.",
  "觀察這兩條獨立的軌道一條不嘗試四另一條試試六":
    "Watch these two independent tracks: one ticks every four, the other every six.",
  "他們互不干擾各自按絕對的周期向前推進":
    "They do not disturb each other, each advancing on its own fixed period.",
  "在前幾個會合中雙方的落腳點完美錯開":
    "For the first several passes their landing points miss each other perfectly.",
  "仿佛永遠無法交會":
    "As if they could never meet.",
  "但只要雙方各自保持固定的不平":
    "But as long as each keeps its own fixed interval,",
  "当树植推进到12的瞬间":
    "the moment the count reaches twelve",
  "两条轨道必然发生精准碰撞":
    "the two tracks collide exactly.",
  "物理学中的自发同步态正是如此":
    "This is exactly how spontaneous synchronisation behaves in physics.",
  "频率相异的节拍器无需改变固有节拍":
    "Metronomes of different frequencies need not change their own beat,",
  "就能在特定节点上整齐化一":
    "to line up neatly at particular points.",
  "高效的系统协作从不在日常锁碎里":
    "Efficient collaboration never demands alignment in everyday details.",
  "强求步步对齐":
    "It does not force step-by-step agreement.",
  "而是各自走稳脚下的不长":
    "Instead, each one keeps its own count steady,",
  "精准算好那个教会的功倍数":
    "and computes the common multiple precisely.",

  /* ── 010 纳什均衡 ───────────────────────────────────────── */
  "那时均衡揭穿了人际冷战的底层逻辑":
    "Nash equilibrium exposes the underlying logic of a human cold war.",
  "为什么两个聪明人会陷入互相折磨的死活动":
    "Why do two clever people fall into a loop that torments each other.",
  "想象你和朋友大吵一架":
    "Picture a fierce argument with a friend.",
  "两人都在犹豫":
    "Both of you hesitate,",
  "要不要先发微信服软":
    "wondering whether to soften first.",
  "理想状态下":
    "In the ideal case,",
  "双方同时开口道歉":
    "both apologise at the same moment,",
  "关系瞬间修复":
    "the relationship repairs itself at once,",
  "总收益最高":
    "and the total payoff is highest.",
  "但你的直觉会报警":
    "But your intuition raises an alarm.",
  "如果我先敌头":
    "What if I make the first move",
  "对方却已读不回呢":
    "and they simply read it and never reply?",
  "那你的眼面将遭受包机":
    "Then you take the hit alone,",
  "单方面沦为最大的数价":
    "and become the biggest loser by yourself.",
  "为了防堵这个最差结局":
    "To guard against that worst outcome,",
  "保持沉默护住底线":
    "staying silent and holding the line",
  "就成了最宝本的策略":
    "becomes the safest strategy.",
  "关键是对方也一样精明":
    "The key is that the other side is equally sharp.",
  "当两个人都选择了宝本防守":
    "When both choose that defensive move,",
  "你们的关系坐标":
    "the coordinates of your relationship",
  "就会直接砸进举证最底部的双书死局":
    "drop straight into the worst cell of the grid.",
  "这就是著名的囚徒困境":
    "This is the famous prisoner's dilemma.",
  "在这个状态下":
    "In that state,",
  "谁先妥协谁承担高风险":
    "whoever concedes first carries the risk.",
  "没有任何人敢单方面改变主意":
    "Nobody dares change their mind alone,",
  "将局被数学规律彻底锁死":
    "and the game is locked solid by the mathematics.",
  "所以回看那场漫无尽头的冷战":
    "So look back at that endless cold war,",
  "别总骂对方脾气太倔":
    "and stop blaming the other side for being stubborn.",
  "你们双双被客观规律死死套牢在了纳什均横里":
    "You were both locked in the Nash equilibrium by the objective rules.",
};

/**
 * 查表。
 *
 * @param {string} zh 中文原句
 * @returns {string | null} 校订后的英文；未命中返回 ``null``
 */
export function lookupEnglish(zh) {
  const key = normalizeZh(zh);
  if (!key) return null;
  if (Object.prototype.hasOwnProperty.call(ENGLISH_OVERRIDES, key)) {
    return ENGLISH_OVERRIDES[key];
  }
  // 增量分卷 —— ``011``–``020`` 的校订条目。
  if (Object.prototype.hasOwnProperty.call(INCREMENTAL_OVERRIDES, key)) {
    return INCREMENTAL_OVERRIDES[key];
  }
  // 增量分卷 —— ``021``–``040`` 的校订条目。
  if (Object.prototype.hasOwnProperty.call(INCREMENTAL_OVERRIDES_021_040, key)) {
    return INCREMENTAL_OVERRIDES_021_040[key];
  }
  // 增量分卷 —— ``041``–``070`` 的校订条目。
  if (Object.prototype.hasOwnProperty.call(INCREMENTAL_OVERRIDES_041_070, key)) {
    return INCREMENTAL_OVERRIDES_041_070[key];
  }
  // 增量分卷 —— 大学的校订条目。
  if (Object.prototype.hasOwnProperty.call(INCREMENTAL_OVERRIDES_UNIVERSITY, key)) {
    return INCREMENTAL_OVERRIDES_UNIVERSITY[key];
  }
  return null;
}

/** 校订条数。 */
export const OVERRIDE_COUNT =
  Object.keys(ENGLISH_OVERRIDES).length +
  Object.keys(INCREMENTAL_OVERRIDES).length +
  Object.keys(INCREMENTAL_OVERRIDES_021_040).length +
  Object.keys(INCREMENTAL_OVERRIDES_041_070).length +
  Object.keys(INCREMENTAL_OVERRIDES_UNIVERSITY).length;