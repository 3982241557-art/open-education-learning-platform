module.exports = [
{
      id: "016-q1",
      stem: {
        "zh-CN": "消元法的核心思想是什么？",
        "zh-TW": "消元法的核心思想是什麼？",
        en: "What is the central idea of the elimination method?",
      },
      options: {
        "zh-CN": ["把两个方程相加或相减，消去一个未知数", "把两个方程相乘", "把一个方程代入另一个", "把两个方程画成图"],
        "zh-TW": ["把兩個方程相加或相減，消去一個未知數", "把兩個方程相乘", "把一個方程代入另一個", "把兩個方程畫成圖"],
        en: ["Add or subtract the two equations so that one unknown disappears", "Multiply the two equations together", "Substitute one equation into the other", "Draw the two equations as graphs"],
      },
      answer: 0,
      explain: {
        "zh-CN": "两个方程同时减去同一个未知数项，那个变量就被消掉了，系统降为一次方程。",
        "zh-TW": "兩個方程同時減去同一個未知數項，那個變數就被消掉了，系統降為一次方程。",
        en: "Subtracting the same unknown term from both equations eliminates that variable and reduces the system to a single equation.",
      },
    },
    {
      id: "016-q2",
      stem: {
        "zh-CN": "解方程组 \(\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}\)，两式相加得什么？",
        "zh-TW": "解方程組 \(\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}\)，兩式相加得什麼？",
        en: "For the system x plus y equals 5 and x minus y equals 1, what does adding the two equations give?",
      },
      options: {
        "zh-CN": ["\(2x = 6\)", "\(2y = 6\)", "\(x + y = 6\)", "\(x = 5\)"],
        "zh-TW": ["\(2x = 6\)", "\(2y = 6\)", "\(x + y = 6\)", "\(x = 5\)"],
        en: ["2x equals 6", "2y equals 6", "x plus y equals 6", "x equals 5"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(y\) 与 \(-y\) 相消得 \(2x = 6\)，即 \(x = 3\)。再代回任一式得 \(y = 2\)。",
        "zh-TW": "\(y\) 與 \(-y\) 相消得 \(2x = 6\)，即 \(x = 3\)。再代回任一式得 \(y = 2\)。",
        en: "The y and minus y cancel, leaving 2x equals 6 and so x equals 3. Substituting back into either equation gives y equals 2.",
      },
    },
    {
      id: "016-q3",
      stem: {
        "zh-CN": "什么情况下可以直接相加消元？",
        "zh-TW": "什麼情況下可以直接相加消元？",
        en: "When can the equations simply be added to eliminate a variable?",
      },
      options: {
        "zh-CN": ["总是可以", "当被消去的那个未知数在两式中的系数互为相反数时", "当两式右端相等时", "当 x 的系数都是 1 时"],
        "zh-TW": ["總是可以", "當被消去的那個未知數在兩式中的係數互為相反數時", "當兩式右端相等時", "當 x 的係數都是 1 時"],
        en: ["Always", "When the coefficients of the variable being eliminated are opposite numbers in the two equations", "When the right-hand sides are equal", "When the coefficients of x are both one"],
      },
      answer: 1,
      explain: {
        "zh-CN": "系数互为相反数，相加恰好抵消。否则要先乘一个倍数把系数配成相反数。",
        "zh-TW": "係數互為相反數，相加恰好抵消。否則要先乘一個倍數把係數配成相反數。",
        en: "Opposite coefficients cancel exactly on addition. Otherwise one side must first be multiplied to make the coefficients opposite.",
      },
    },
    {
      id: "016-q4",
      stem: {
        "zh-CN": "在方程组 \(\begin{cases} 2x + y = 7 \\ x + y = 4 \end{cases}\) 中，应该如何消元？",
        "zh-TW": "在方程組 \(\begin{cases} 2x + y = 7 \\ x + y = 4 \end{cases}\) 中，應該如何消元？",
        en: "In the system 2x plus y equals 7 and x plus y equals 4, how should elimination proceed?",
      },
      options: {
        "zh-CN": ["两式相加", "两式相减，\(y\) 被消去", "两式相乘", "把第一式代入第二式"],
        "zh-TW": ["兩式相加", "兩式相減，\(y\) 被消去", "兩式相乘", "把第一式代入第二式"],
        en: ["Add the two equations", "Subtract them, so that the y terms cancel", "Multiply the two equations", "Substitute the first into the second"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两式的 \(y\) 系数都是 1，相减时 \(y - y = 0\) 被消去，得 \(x = 3\)。",
        "zh-TW": "兩式的 \(y\) 係數都是 1，相減時 \(y - y = 0\) 被消去，得 \(x = 3\)。",
        en: "Both equations carry a y coefficient of one, so subtracting cancels them and leaves x equals 3.",
      },
    },
    {
      id: "016-q5",
      stem: {
        "zh-CN": "消元之后还需要做什么？",
        "zh-TW": "消元之後還需要做什麼？",
        en: "What remains to be done after a variable has been eliminated?",
      },
      options: {
        "zh-CN": ["重新列方程组", "求出被消去的变量，再代回原方程组求另一个", "把系数化为一", "画图验证"],
        "zh-TW": ["重新列方程組", "求出被消去的變數，再代回原方程組求另一個", "把係數化為一", "畫圖驗證"],
        en: ["Rewrite the system", "Find the eliminated variable, then substitute back to find the other", "Normalise the coefficient", "Verify with a graph"],
      },
      answer: 1,
      explain: {
        "zh-CN": "消元只解决了其中一个未知数。代回这一步验证了答案，也确认两式确实同时成立。",
        "zh-TW": "消元只解決了其中一個未知數。代回這一步驗證了答案，也確認兩式確實同時成立。",
        en: "Elimination settles only one unknown. Substituting back both verifies the answer and confirms that both equations hold at once.",
      },
    },
    {
      id: "016-q6",
      stem: {
        "zh-CN": "视频把消元法类比成什么现实场景？",
        "zh-TW": "影片把消元法類比成什麼現實場景？",
        en: "What real situation does the video compare the elimination method to?",
      },
      options: {
        "zh-CN": ["两个人在拔河", "剪掉绳子上互相缠绕的两股", "把书按顺序排列", "拧开瓶盖"],
        "zh-TW": ["兩個人在拔河", "剪掉繩子上互相纏繞的兩股", "把書按順序排列", "擰開瓶蓋"],
        en: ["Two people pulling a rope", "Cutting two tangled strands apart in a rope", "Arranging books in order", "Unscrewing a bottle cap"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两个纠缠的变量像缠绕的两股绳。做一次等量代换，把它们理顺，未知数就解开了。",
        "zh-TW": "兩個糾纏的變數像纏繞的兩股繩。做一次等量代換，把它們理順，未知數就解開了。",
        en: "Two entangled variables resemble strands twisted together in a rope. One equal substitution straightens them, and the unknowns come apart.",
      },
    },
    {
      id: "016-q7",
      stem: {
        "zh-CN": "解方程组 \(\begin{cases} 3x + 2y = 12 \\ 3x - 2y = 6 \end{cases}\)，两式相减得什么？",
        "zh-TW": "解方程組 \(\begin{cases} 3x + 2y = 12 \\ 3x - 2y = 6 \end{cases}\)，兩式相減得什麼？",
        en: "For the system 3x plus 2y equals 12 and 3x minus 2y equals 6, what does subtracting give?",
      },
      options: {
        "zh-CN": ["\(4y = 6\)", "\(6x = 18\)", "\(6y = 18\)", "\(x = 3\)"],
        "zh-TW": ["\(4y = 6\)", "\(6x = 18\)", "\(6y = 18\)", "\(x = 3\)"],
        en: ["4y equals 6", "6x equals 18", "6y equals 18", "x equals 3"],
      },
      answer: 1,
      explain: {
        "zh-CN": "\(2y\) 与 \(-2y\) 相消，剩下 \(6x = 18\)，即 \(x = 3\)。",
        "zh-TW": "\(2y\) 與 \(-2y\) 相消，剩下 \(6x = 18\)，即 \(x = 3\)。",
        en: "The 2y and minus 2y cancel, leaving 6x equals 18 and so x equals 3.",
      },
    },
    {
      id: "016-q8",
      stem: {
        "zh-CN": "消元法与代入法的根本区别是什么？",
        "zh-TW": "消元法與代入法的根本區別是什麼？",
        en: "What is the fundamental difference between elimination and substitution?",
      },
      options: {
        "zh-CN": ["消元更快", "消元通过加减消去一个未知数，代入法通过把一个未知数换成另一个", "代入法只能用于二元", "消元不能处理分数"],
        "zh-TW": ["消元更快", "消元通過加減消去一個未知數，代入法通過把一個未知數換成另一個", "代入法只能用於二元", "消元不能處理分數"],
        en: ["Elimination is quicker", "Elimination cancels a variable by addition or subtraction, while substitution replaces one unknown with another", "Substitution works only on two variables", "Elimination cannot handle fractions"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两条路径通向同一解。消元更直观，代入在方程复杂时更省力。视频讲的就是前一条路。",
        "zh-TW": "兩條路徑通向同一解。消元更直觀，代入在方程複雜時更省力。影片講的就是前一條路。",
        en: "Both routes reach the same solution. Elimination is more direct, while substitution saves effort when the equations grow complex. The video takes the former route.",
      },
    },
    {
      id: "016-q9",
      stem: {
        "zh-CN": "如果两个方程的 \(x\) 系数分别是 2 和 3，如何消去 \(x\)？",
        "zh-TW": "如果兩個方程的 \(x\) 係數分別是 2 和 3，如何消去 \(x\)？",
        en: "If the coefficients of x in two equations are 2 and 3, how can x be eliminated?",
      },
      options: {
        "zh-CN": ["直接相加", "一式乘以 3，另一式乘以 2，再相减", "一式乘以 2，另一式乘以 3，再相加", "先除以 2"],
        "zh-TW": ["直接相加", "一式乘以 3，另一式乘以 2，再相減", "一式乘以 2，另一式乘以 3，再相加", "先除以 2"],
        en: ["Add them directly", "Multiply one by 3 and the other by 2, then subtract", "Multiply one by 2 and the other by 3, then add", "Divide one by 2 first"],
      },
      answer: 1,
      explain: {
        "zh-CN": "乘以 3 和乘以 2 之后，两式的 \(x\) 系数都是 6，相减正好抵消。这个步骤叫「配系数」。",
        "zh-TW": "乘以 3 和乘以 2 之後，兩式的 \(x\) 係數都是 6，相減正好抵消。這個步驟叫「配係數」。",
        en: "After multiplying by 3 and by 2, both equations carry an x coefficient of 6, and subtracting cancels them exactly. This step is called matching the coefficients.",
      },
    },
    {
      id: "016-q10",
      stem: {
        "zh-CN": "视频认为消元法最显著的优点是什么？",
        "zh-TW": "影片認為消元法最顯著的優點是什麼？",
        en: "What does the video regard as the most notable advantage of elimination?",
      },
      options: {
        "zh-CN": ["步骤最少", "把二元纠缠转为一元，每一步都清晰可控", "适用范围最广", "不需要回代"],
        "zh-TW": ["步驟最少", "把二元糾纏轉為一元，每一步都清晰可控", "適用範圍最廣", "不需要回代"],
        en: ["It has the fewest steps", "It converts a tangled two-variable problem into a single one, with every step clear and controllable", "It applies most widely", "It needs no substitution back"],
      },
      answer: 1,
      explain: {
        "zh-CN": "每做一次运算都只针对一个变量，方向始终明确。这种「每次只动一处」的可控性最难得。",
        "zh-TW": "每做一次運算都只針對一個變數，方向始終明確。這種「每次只動一處」的可控性最難得。",
        en: "Each operation touches only one variable, so the direction stays clear at every step. That control of touching one thing at a time is what is hardest to come by.",
      },
    }
];
