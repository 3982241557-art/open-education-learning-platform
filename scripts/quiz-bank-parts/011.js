module.exports = [
{
      id: "011-q1",
      stem: {
        "zh-CN": "视频用「天平」来比喻等式，这个比喻强调了什么？",
        "zh-TW": "影片用「天平」來比喻等式，這個比喻強調了什麼？",
        en: "What does the video's balance-scale metaphor for an equation emphasise?",
      },
      options: {
        "zh-CN": ["等式两边必须完全相同", "等式描述的是一种平衡状态，任何一边变化另一边必须补偿", "等式只用来比较大小", "等式一定有正数解"],
        "zh-TW": ["等式兩邊必須完全相同", "等式描述的是一種平衡狀態，任何一邊變化另一邊必須補償", "等式只用來比較大小", "等式一定有正數解"],
        en: ["Both sides must be word-for-word identical", "An equation describes a state of balance, where any change on one side must be compensated on the other", "Equations serve only to compare magnitudes", "An equation always has a positive solution"],
      },
      answer: 1,
      explain: {
        "zh-CN": "天平的两端必须等高。改变一端的重量，另一端必须加上相应的重量才能重新平衡。",
        "zh-TW": "天平的兩端必須等高。改變一端的重量，另一端必須加上相應的重量才能重新平衡。",
        en: "The two pans of a scale must sit level. Change the load on one side and the other must receive a matching load to restore the balance.",
      },
    },
    {
      id: "011-q2",
      stem: {
        "zh-CN": "等式 \(2x + 3 = 11\) 的解是多少？",
        "zh-TW": "等式 \(2x + 3 = 11\) 的解是多少？",
        en: "What is the solution of the equation 2x plus 3 equals 11?",
      },
      options: {
        "zh-CN": ["4", "5", "7", "14"],
        "zh-TW": ["4", "5", "7", "14"],
        en: ["4", "5", "7", "14"],
      },
      answer: 0,
      explain: {
        "zh-CN": "两边同时减 3 得 \(2x = 8\)，再除以 2 得 \(x = 4\)。代回原式 11 = 11 成立。",
        "zh-TW": "兩邊同時減 3 得 \(2x = 8\)，再除以 2 得 \(x = 4\)。代回原式 11 = 11 成立。",
        en: "Subtracting 3 from both sides gives 2x equals 8, and dividing by 2 gives x equals 4. Substituting back, 11 equals 11, and the solution checks out.",
      },
    },
    {
      id: "011-q3",
      stem: {
        "zh-CN": "什么性质保证了一个等式可以解出唯一的答案？",
        "zh-TW": "什麼性質保證了一個等式可以解出唯一的答案？",
        en: "What property guarantees that an equation yields a single answer?",
      },
      options: {
        "zh-CN": ["等式两边都是数字", "在未知数上做等量变形不改变解的性质，且每步可逆", "等式很长", "解一定是整数"],
        "zh-TW": ["等式兩邊都是數字", "在未知數上做等量變形不改變解的性質，且每步可逆", "等式很長", "解一定是整數"],
        en: ["Both sides are numbers", "Equivalent transformations preserve the solution set, and every step is reversible", "The equation is long", "The solution is an integer"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两边同时加减乘除同一个量，解集不变。这种可逆性保证不会漏解或引入假解。",
        "zh-TW": "兩邊同時加減乘除同一個量，解集不變。這種可逆性保證不會漏解或引入假解。",
        en: "Adding, subtracting, multiplying or dividing both sides by the same quantity leaves the solution set untouched. This reversibility rules out losing solutions or inventing false ones.",
      },
    },
    {
      id: "011-q4",
      stem: {
        "zh-CN": "等式两边同时除以一个数时，这个数必须满足什么条件？",
        "zh-TW": "等式兩邊同時除以一個數時，這個數必須滿足什麼條件？",
        en: "What condition must a number satisfy when it is used to divide both sides of an equation?",
      },
      options: {
        "zh-CN": ["必须大于零", "必须不等于零", "必须是整数", "必须是负数"],
        "zh-TW": ["必須大於零", "必須不等於零", "必須是整數", "必須是負數"],
        en: ["It must be greater than zero", "It must not be zero", "It must be an integer", "It must be negative"],
      },
      answer: 1,
      explain: {
        "zh-CN": "除以 0 没有定义。这条限制既保护运算本身，也提示了一个常见错误来源。",
        "zh-TW": "除以 0 沒有定義。這條限制既保護運算本身，也提示了一個常見錯誤來源。",
        en: "Division by zero is undefined. The restriction protects the operation and marks a common source of error.",
      },
    },
    {
      id: "011-q5",
      stem: {
        "zh-CN": "视频说天平「衡量你与现实的平衡」，这里的「现实」指什么？",
        "zh-TW": "影片說天平「衡量你與現實的平衡」，這裡的「現實」指什麼？",
        en: "In the video's phrase, weighing you against reality, what does reality denote?",
      },
      options: {
        "zh-CN": ["抽象的自然法则", "题目所描述的那个具体情境", "老师或家长", "课本"],
        "zh-TW": ["抽象的自然法則", "題目所描述的那個具體情境", "老師或家長", "課本"],
        en: ["Abstract natural law", "The concrete situation the problem describes", "The teacher or the parents", "The textbook"],
      },
      answer: 1,
      explain: {
        "zh-CN": "等式两边对应现实中的两股力量。求出解，就是找出让两股力量恰好抵消的那个条件。",
        "zh-TW": "等式兩邊對應現實中的兩股力量。求出解，就是找出讓兩股力量恰好抵消的那個條件。",
        en: "The two sides stand for two forces at work in the situation. Solving means finding the condition under which they exactly cancel.",
      },
    },
    {
      id: "011-q6",
      stem: {
        "zh-CN": "方程 \(x + 5 = x + 8\) 的解是什么？",
        "zh-TW": "方程 \(x + 5 = x + 8\) 的解是什麼？",
        en: "What are the solutions of x plus 5 equals x plus 8?",
      },
      options: {
        "zh-CN": ["\(x = 3\)", "无解", "\(x = 13\)", "\(x = 0\)"],
        "zh-TW": ["\(x = 3\)", "無解", "\(x = 13\)", "\(x = 0\)"],
        en: ["x equals 3", "There is no solution", "x equals 13", "x equals zero"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两边同时减 \(x\) 得 5 = 8，这显然不成立，所以原等式没有解。天平两端永远无法配平。",
        "zh-TW": "兩邊同時減 \(x\) 得 5 = 8，這顯然不成立，所以原等式沒有解。天平兩端永遠無法配平。",
        en: "Subtracting x from both sides gives 5 equals 8, which plainly fails, so the equation has no solution. The two pans can never be balanced.",
      },
    },
    {
      id: "011-q7",
      stem: {
        "zh-CN": "为什么视频强调解完方程要代回原式检验？",
        "zh-TW": "為什麼影片強調解完方程要代回原式檢驗？",
        en: "Why does the video insist on substituting the answer back into the original equation?",
      },
      options: {
        "zh-CN": ["为了凑够步骤", "为了确认这个值确实让天平保持水平", "为了求出更多解", "为了证明自己没做错"],
        "zh-TW": ["為了湊夠步驟", "為了確認這個值確實讓天平保持水平", "為了求出更多解", "為了證明自己沒做錯"],
        en: ["To pad out the working", "To confirm that this value genuinely leaves the scale level", "To find further solutions", "To prove that no mistake was made"],
      },
      answer: 1,
      explain: {
        "zh-CN": "代回是直接面对原始情境的检验。数值对不对，只有放回天平才知道。",
        "zh-TW": "代回是直接面對原始情境的檢驗。數值對不對，只有放回天平才知道。",
        en: "Substitution checks the answer directly against the original situation. Whether a value is right can only be known by setting it back on the scale.",
      },
    },
    {
      id: "011-q8",
      stem: {
        "zh-CN": "若 \(3(x - 2) = 12\)，那么 \(x\) 等于多少？",
        "zh-TW": "若 \(3(x - 2) = 12\)，那麼 \(x\) 等於多少？",
        en: "If 3 times the quantity x minus 2 equals 12, what is x?",
      },
      options: {
        "zh-CN": ["2", "4", "6", "10"],
        "zh-TW": ["2", "4", "6", "10"],
        en: ["2", "4", "6", "10"],
      },
      answer: 2,
      explain: {
        "zh-CN": "两边同时除以 3 得 \(x - 2 = 4\)，两边加 2 得 \(x = 6\)。代回验算 3 × 4 = 12 成立。",
        "zh-TW": "兩邊同時除以 3 得 \(x - 2 = 4\)，兩邊加 2 得 \(x = 6\)。代回驗算 3 × 4 = 12 成立。",
        en: "Dividing both sides by 3 gives x minus 2 equals 4, and adding 2 gives x equals 6. Substituting back, 3 times 4 equals 12, which holds.",
      },
    },
    {
      id: "011-q9",
      stem: {
        "zh-CN": "视频认为「会解方程」的核心能力是什么？",
        "zh-TW": "影片認為「會解方程」的核心能力是什麼？",
        en: "What does the video identify as the core skill behind solving equations?",
      },
      options: {
        "zh-CN": ["记住大量公式", "识别平衡关系并施加等量变形", "快速心算", "记住标准答案"],
        "zh-TW": ["記住大量公式", "識別平衡關係並施加等量變形", "快速心算", "記住標準答案"],
        en: ["Recalling a large stock of formulas", "Recognising the balance and applying equivalent transformations", "Fast mental arithmetic", "Memorising standard answers"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频把解方程讲成维护平衡的手艺。任何一步变形都要求两边付出同样的代价。",
        "zh-TW": "影片把解方程講成維護平衡的手藝。任何一步變形都要求兩邊付出同樣的代價。",
        en: "The video frames solving as the craft of keeping a balance. Every transformation demands the same price from both sides.",
      },
    },
    {
      id: "011-q10",
      stem: {
        "zh-CN": "一个等式两边同时乘以 \(-1\)，等式还成立吗？",
        "zh-TW": "一個等式兩邊同時乘以 \(-1\)，等式還成立嗎？",
        en: "If both sides of an equation are multiplied by minus one, does the equation still hold?",
      },
      options: {
        "zh-CN": ["成立，因为两边同时变化", "不成立，因为左边变号了", "不成立，因为右边必须是正数", "只有当 x 为正数时才成立"],
        "zh-TW": ["成立，因為兩邊同時變化", "不成立，因為左邊變號了", "不成立，因為右邊必須是正數", "只有當 x 為正數時才成立"],
        en: ["Yes, because both sides change together", "No, because the left side changes sign", "No, because the right side must be positive", "Only when x is positive"],
      },
      answer: 0,
      explain: {
        "zh-CN": "等量变形的原则是两边做完全相同的操作。乘 \(-1\) 让两边一起翻号，平衡关系保持不变。",
        "zh-TW": "等量變形的原則是兩邊做完全相同的操作。乘 \(-1\) 讓兩邊一起翻號，平衡關係保持不變。",
        en: "The principle of equivalent transformation is that both sides receive the identical operation. Multiplying by minus one flips both, and the balance holds.",
      },
    }
];
