module.exports = [
{
      id: "010-q1",
      stem: {
        "zh-CN": "纳什均衡的定义是什么？",
        "zh-TW": "納什均衡的定義是什麼？",
        en: "What is the definition of a Nash equilibrium?",
      },
      options: {
        "zh-CN": ["双方的收益都达到最大", "任何一方单独改变策略都不会让自己变得更好", "双方收益相同", "双方轮流让步"],
        "zh-TW": ["雙方的收益都達到最大", "任何一方單獨改變策略都不會讓自己變得更好", "雙方收益相同", "雙方輪流讓步"],
        en: ["Both players reach their highest possible payoff", "Neither player can improve by changing strategy alone", "Both players receive the same payoff", "The players alternate concessions"],
      },
      answer: 1,
      explain: {
        "zh-CN": "纳什均衡是「单方无利可图」的状态。它不要求双方都满意，只要求没有人能靠单方面变动获利。",
        "zh-TW": "納什均衡是「單方無利可圖」的狀態。它不要求雙方都滿意，只要求沒有人能靠單方面變動獲利。",
        en: "A Nash equilibrium is a state in which unilateral deviation brings no gain. It asks no one's satisfaction, only that nobody can profitably move alone.",
      },
    },
    {
      id: "010-q2",
      stem: {
        "zh-CN": "在收益矩阵中，一个策略成为「占优策略」的条件是什么？",
        "zh-TW": "在收益矩陣中，一個策略成為「占優策略」的條件是什麼？",
        en: "In a payoff matrix, when does a strategy become dominant?",
      },
      options: {
        "zh-CN": ["无论对方选什么，它都给自己更高的收益", "它比另一个策略收益高一次", "它被对方选中", "双方都选它时收益最大"],
        "zh-TW": ["無論對方選什麼，它都給自己更高的收益", "它比另一個策略收益高一次", "它被對方選中", "雙方都選它時收益最大"],
        en: ["It yields a higher payoff for its player whatever the opponent chooses", "It beats the other strategy by a single point", "It is the one the opponent picks", "It pays best when both players choose it"],
      },
      answer: 0,
      explain: {
        "zh-CN": "占优策略要压倒对方的所有选择。这比纳什均衡更强，是最稳的位置。",
        "zh-TW": "占優策略要壓倒對方的所有選擇。這比納什均衡更強，是最穩的位置。",
        en: "A dominant strategy must beat every choice available to the opponent. That is a stronger position than a Nash equilibrium and the safest one available.",
      },
    },
    {
      id: "010-q3",
      stem: {
        "zh-CN": "视频用哪种人际情境来说明「人际冷战」？",
        "zh-TW": "影片用哪種人際情境來說明「人際冷戰」？",
        en: "What interpersonal situation does the video use to illustrate a cold war between people?",
      },
      options: {
        "zh-CN": ["两人同时选择合作或不合作", "两人争夺一个位置", "两人赛跑", "两人分摊费用"],
        "zh-TW": ["兩人同時選擇合作或不合作", "兩人爭奪一個位置", "兩人賽跑", "兩人分攤費用"],
        en: ["Two people each choosing to cooperate or not", "Two people contesting a single position", "Two people running a race", "Two people splitting a bill"],
      },
      answer: 0,
      explain: {
        "zh-CN": "视频用合作与背叛的二元选择建模。矩阵里的四格，就是四种可能的组合。",
        "zh-TW": "影片用合作與背叛的二元選擇建模。矩陣裡的四格，就是四種可能的組合。",
        en: "The video models the situation as a binary choice between cooperating and defecting. The four cells of the matrix are the four possible pairings.",
      },
    },
    {
      id: "010-q4",
      stem: {
        "zh-CN": "在经典的囚徒困境矩阵中，两人都是「不合作」时，各自的收益如何？",
        "zh-TW": "在經典的囚徒困境矩陣中，兩人都是「不合作」時，各自的收益如何？",
        en: "In the classic prisoner's dilemma, what does each player get when both defect?",
      },
      options: {
        "zh-CN": ["双方都拿到最优结果", "双方都拿到次差的结果，比单方背叛更差", "一方最优一方次差", "双方收益相同且中等"],
        "zh-TW": ["雙方都拿到最優結果", "雙方都拿到次差的結果，比單方背叛更差", "一方最優一方次差", "雙方收益相同且中等"],
        en: ["Both receive the best possible outcome", "Both receive the second-worst outcome, worse than either defection alone", "One gets the best and one the second best", "Both receive the same middling payoff"],
      },
      answer: 1,
      explain: {
        "zh-CN": "双方都背叛是双输，比任何一方单独背叛的结果都差。这正是这个模型令人不安的地方。",
        "zh-TW": "雙方都背叛是雙輸，比任何一方單獨背叛的結果都差。這正是這個模型令人不安的地方。",
        en: "Mutual defection is the worst outcome for both, worse than either defection alone. That is exactly what makes the model unsettling.",
      },
    },
    {
      id: "010-q5",
      stem: {
        "zh-CN": "为什么说纳什均衡能解释「冷战」式的僵持？",
        "zh-TW": "為什麼說納什均衡能解釋「冷戰」式的僵持？",
        en: "Why does the Nash equilibrium account for a standoff of the cold-war kind?",
      },
      options: {
        "zh-CN": ["因为双方都实力相当", "因为任何一方单独行动都会让自己受损，所以谁都不先动", "因为双方缺乏沟通渠道", "因为收益与行动无关"],
        "zh-TW": ["因為雙方都實力相當", "因為任何一方單獨行動都會讓自己受損，所以誰都不先動", "因為雙方缺乏溝通渠道", "因為收益與行動無關"],
        en: ["Because both parties are evenly matched", "Because any unilateral move would leave its own mover worse off, so neither moves first", "Because the parties lack a channel for communication", "Because payoffs are independent of actions"],
      },
      answer: 1,
      explain: {
        "zh-CN": "僵持的本质是「先动者受损」。这与囚徒困境的结构一致，一方无法单方面打破平衡。",
        "zh-TW": "僵持的本質是「先動者受損」。這與囚徒困境的結構一致，一方無法單方面打破平衡。",
        en: "A standoff rests on the first mover suffering. That matches the structure of the prisoner's dilemma, and no party can break the balance alone.",
      },
    },
    {
      id: "010-q6",
      stem: {
        "zh-CN": "视频如何区分「帕累托改进」与「零和」这两种情形？",
        "zh-TW": "影片如何區分「帕累托改進」與「零和」這兩種情形？",
        en: "How does the video distinguish a Pareto improvement from a zero-sum situation?",
      },
      options: {
        "zh-CN": ["帕累托改进让所有人的收益都不下降，零和情形里一方多得必然另一方少得", "两者没有区别", "帕累托改进指总量增加", "零和情形指双方收益相同"],
        "zh-TW": ["帕累托改進讓所有人的收益都不下降，零和情形裡一方多得必然另一方少得", "兩者沒有區別", "帕累托改進指總量增加", "零和情形指雙方收益相同"],
        en: ["A Pareto improvement leaves everyone's payoff no worse, while in a zero-sum situation what one side gains the other must lose", "There is no distinction between them", "A Pareto improvement means the total rises", "A zero-sum situation means both parties earn the same"],
      },
      answer: 0,
      explain: {
        "zh-CN": "帕累托改进允许双赢，只要没人变差。零和则是固定蛋糕的切分，一方的增量就是另一方的减量。",
        "zh-TW": "帕累托改進允許雙贏，只要沒人變差。零和則是固定蛋糕的切分，一方的增量就是另一方的減量。",
        en: "A Pareto improvement permits everyone to gain, provided nobody loses. A zero-sum situation divides a fixed cake, so one side's gain is the other's loss.",
      },
    },
    {
      id: "010-q7",
      stem: {
        "zh-CN": "在收益矩阵中如何找出纳什均衡？",
        "zh-TW": "在收益矩陣中如何找出納什均衡？",
        en: "How is a Nash equilibrium located in a payoff matrix?",
      },
      options: {
        "zh-CN": ["找到双方都选择「无论对方怎么选都不吃亏」的那一格", "找到收益最大的那一格", "找到双方收益之和最大的那一格", "找到被最多人选的那一格"],
        "zh-TW": ["找到雙方都選擇「無論對方怎麼選都不吃虧」的那一格", "找到收益最大的那一格", "找到雙方收益之和最大的那一格", "找到被最多人選的那一格"],
        en: ["Locate the cell where each player is best off regardless of the other's move", "Locate the cell with the largest payoff", "Locate the cell with the largest combined payoff", "Locate the cell chosen by the most players"],
      },
      answer: 0,
      explain: {
        "zh-CN": "找两行两列各取一次最优响应的交点。这个交点就是双方都无法单方面改善的位置。",
        "zh-TW": "找兩行兩列各取一次最優響應的交點。這個交點就是雙方都無法單方面改善的位置。",
        en: "Take the best response in each row and each column and find where they intersect. That crossing is the position neither side can improve alone.",
      },
    },
    {
      id: "010-q8",
      stem: {
        "zh-CN": "如果一个博弈同时存在多个纳什均衡，会发生什么？",
        "zh-TW": "如果一個博弈同時存在多個納什均衡，會發生什麼？",
        en: "What happens if a game has more than one Nash equilibrium?",
      },
      options: {
        "zh-CN": ["结果完全随机", "均衡本身无法决定会落到哪一个，需要额外的选择机制", "所有均衡会同时出现", "博弈失去意义"],
        "zh-TW": ["結果完全隨機", "均衡本身無法決定會落到哪一個，需要額外的選擇機制", "所有均衡會同時出現", "博弈失去意義"],
        en: ["The outcome is entirely random", "The equilibria alone do not determine which one obtains, and some further selection mechanism is needed", "Every equilibrium occurs at once", "The game loses all meaning"],
      },
      answer: 1,
      explain: {
        "zh-CN": "多个均衡意味着结构本身无法收敛。制度、约定或历史路径提供了额外的选择依据。",
        "zh-TW": "多個均衡意味著結構本身無法收斂。制度、約定或歷史路徑提供了額外的選擇依據。",
        en: "Several equilibria mean the structure alone fails to converge. Institutions, conventions or historical path supply the extra basis for selection.",
      },
    },
    {
      id: "010-q9",
      stem: {
        "zh-CN": "视频认为重复博弈为什么改变了结果？",
        "zh-TW": "影片認為重複博弈為什麼改變了結果？",
        en: "Why does the video hold that repeated play changes the outcome?",
      },
      options: {
        "zh-CN": ["因为总收益变大", "因为未来的互动被纳入了当期的考量，背叛开始带有成本", "因为参与者变聪明了", "因为规则被简化了"],
        "zh-TW": ["因為總收益變大", "因為未來的互動被納入了當期的考量，背叛開始帶有成本", "因為參與者變聰明了", "因為規則被簡化了"],
        en: ["Because the total payoff grows", "Because future interactions enter the present calculation, and defection acquires a cost", "Because the participants grow wiser", "Because the rules are simplified"],
      },
      answer: 1,
      explain: {
        "zh-CN": "一次博弈中背叛有利，多次博弈中今天的背叛会改变对方明天的行为。未来的影子改变了当下的算计。",
        "zh-TW": "一次博弈中背叛有利，多次博弈中今天的背叛會改變對方明天的行為。未來的影子改變了當下的算計。",
        en: "In a single encounter defection pays. Across repeated encounters today's defection changes what the other party does tomorrow, and the shadow of the future alters the present calculation.",
      },
    },
    {
      id: "010-q10",
      stem: {
        "zh-CN": "纳什均衡理论对「理性人」假设提出了什么批评？",
        "zh-TW": "納什均衡理論對「理性人」假設提出了什麼批評？",
        en: "What criticism does Nash equilibrium theory bring against the rational-agent assumption?",
      },
      options: {
        "zh-CN": ["人完全不做推理", "理性地追求自身利益有时会产出对所有人都不利的均衡", "人的偏好无法测量", "人的行为完全随机"],
        "zh-TW": ["人完全不做推理", "理性地追求自身利益有時會產出對所有人都不利的均衡", "人的偏好無法測量", "人的行為完全隨機"],
        en: ["People never reason at all", "Rationally pursuing one's own interest can produce an equilibrium that serves nobody well", "Human preferences cannot be measured", "Human conduct is entirely random"],
      },
      answer: 1,
      explain: {
        "zh-CN": "囚徒困境就是最著名的反例。全都理性，反倒走进双输。这动摇的是「追求自身利益必然带来好结果」的假设。",
        "zh-TW": "囚徒困境就是最著名的反例。全都理性，反倒走進雙輸。這動搖的是「追求自身利益必然帶來好結果」的假設。",
        en: "The prisoner's dilemma is the classic counterexample: universal rationality leads everyone into a mutual loss. What it unsettles is the assumption that self-interest must yield good outcomes.",
      },
    }
];
