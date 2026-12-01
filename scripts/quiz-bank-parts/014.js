module.exports = [
{
      id: "014-q1",
      stem: {
        "zh-CN": "把项移到等号另一边时，为什么必须变号？",
        "zh-TW": "把項移到等號另一邊時，為什麼必須變號？",
        en: "Why must a term change sign when it is moved to the other side of the equal sign?",
      },
      options: {
        "zh-CN": ["为了美观", "为了保持等式成立，因为减法与加法互为逆运算", "为了统一书写格式", "为了让 x 的系数变大"],
        "zh-TW": ["為了美觀", "為了保持等式成立，因為減法與加法互為逆運算", "為了統一書寫格式", "為了讓 x 的係數變大"],
        en: ["For tidiness", "To keep the equation true, since subtraction and addition are inverse operations", "To standardise the notation", "To enlarge the coefficient of x"],
      },
      answer: 1,
      explain: {
        "zh-CN": "从两边同时减去这个项，等式不变。移项的本质就是「两边同时做同一个动作」。",
        "zh-TW": "從兩邊同時減去這個項，等式不變。移項的本質就是「兩邊同時做同一個動作」。",
        en: "Subtracting the term from both sides leaves the equation true. Moving a term is exactly the act of performing the same operation on both sides.",
      },
    },
    {
      id: "014-q2",
      stem: {
        "zh-CN": "解方程 \(3x + 5 = 20\)，第一步应该做什么？",
        "zh-TW": "解方程 \(3x + 5 = 20\)，第一步應該做什麼？",
        en: "When solving 3x plus 5 equals 20, what is the first step?",
      },
      options: {
        "zh-CN": ["两边同时减 5", "两边同时除以 3", "两边同时加 5", "两边同时乘以 3"],
        "zh-TW": ["兩邊同時減 5", "兩邊同時除以 3", "兩邊同時加 5", "兩邊同時乘以 3"],
        en: ["Subtract 5 from both sides", "Divide both sides by 3", "Add 5 to both sides", "Multiply both sides by 3"],
      },
      answer: 0,
      explain: {
        "zh-CN": "先消掉没有未知数的常数项，得 \(3x = 15\)，再除以 3 得 \(x = 5\)。",
        "zh-TW": "先消掉沒有未知數的常數項，得 \(3x = 15\)，再除以 3 得 \(x = 5\)。",
        en: "Clear the constant term first to get 3x equals 15, then divide by 3 to get x equals 5.",
      },
    },
    {
      id: "014-q3",
      stem: {
        "zh-CN": "视频把移项变号比作什么？",
        "zh-TW": "影片把移項變號比作什麼？",
        en: "What does the video compare moving a term and changing its sign to?",
      },
      options: {
        "zh-CN": ["跨过一条河", "把天平一端的砝码搬到另一端，秤杆会翘起，所以必须调回水平", "换一支笔", "翻过一页书"],
        "zh-TW": ["跨過一條河", "把天平一端的砝碼搬到另一端，秤桿會翹起，所以必須調回水平", "換一支筆", "翻過一頁書"],
        en: ["Crossing a river", "Moving a weight to the other pan of a scale tips the beam, so the level must be restored", "Swapping a pen", "Turning a page"],
      },
      answer: 1,
      explain: {
        "zh-CN": "搬动砝码改变了天平的配平，秤杆一端下沉。要恢复水平，就得在另一端补上或减去对应的重量，这就是变号。",
        "zh-TW": "搬動砝碼改變了天平的配平，秤桿一端下沉。要恢復水平，就得在另一端補上或減去對應的重量，這就是變號。",
        en: "Moving the weight disturbs the balance and one end of the beam sinks. Restoring the level demands an equal weight on the other side, and that is precisely the sign change.",
      },
    },
    {
      id: "014-q4",
      stem: {
        "zh-CN": "解方程 \(2x - 7 = x + 5\)，\(x\) 等于多少？",
        "zh-TW": "解方程 \(2x - 7 = x + 5\)，\(x\) 等於多少？",
        en: "Solving 2x minus 7 equals x plus 5, what is x?",
      },
      options: {
        "zh-CN": ["2", "12", "6", "24"],
        "zh-TW": ["2", "12", "6", "24"],
        en: ["2", "12", "6", "24"],
      },
      answer: 1,
      explain: {
        "zh-CN": "把 \(x\) 移过去、把 −7 移过去得 \(x = 12\)。移项后 \(2x - x = 5 + 7\)，即 \(x = 12\)。",
        "zh-TW": "把 \(x\) 移過去、把 −7 移過去得 \(x = 12\)。移項後 \(2x - x = 5 + 7\)，即 \(x = 12\)。",
        en: "Moving x across and moving minus 7 across gives x equals 12, because 2x minus x equals 5 plus 7.",
      },
    },
    {
      id: "014-q5",
      stem: {
        "zh-CN": "如果移项时忘记变号，会出现什么后果？",
        "zh-TW": "如果移項時忘記變號，會出現什麼後果？",
        en: "What follows from forgetting to change the sign when moving a term?",
      },
      options: {
        "zh-CN": ["解出的值偏大或偏小", "会得到一个完全无关的数", "解仍然正确", "方程会变成不等式"],
        "zh-TW": ["解出的值偏大或偏小", "會得到一個完全無關的數", "解仍然正確", "方程會變成不等式"],
        en: ["The value obtained is too large or too small", "An entirely unrelated number results", "The solution stays correct", "The equation turns into an inequality"],
      },
      answer: 0,
      explain: {
        "zh-CN": "等式被悄悄改动，天平倾斜了。数值往往接近但偏离正确值，错解就是这样溜过去的。",
        "zh-TW": "等式被悄悄改動，天平傾斜了。數值往往接近但偏離正確值，錯解就是這樣溜過去的。",
        en: "The equation has been quietly altered and the scale tips. The value often lands near the truth while missing it, and that is how wrong solutions slip through.",
      },
    },
    {
      id: "014-q6",
      stem: {
        "zh-CN": "为什么视频说移项变号是「跨过等号时必须付出的真实代价」？",
        "zh-TW": "為什麼影片說移項變號是「跨過等號時必須付出的真實代價」？",
        en: "Why does the video call the sign change the real cost of crossing the equal sign?",
      },
      options: {
        "zh-CN": ["因为计算更繁琐", "因为等号两边代表不同的作用方向，换边就意味着方向反转", "因为移项会消耗算力", "因为移项后 x 一定变大"],
        "zh-TW": ["因為計算更繁瑣", "因為等號兩邊代表不同的作用方向，換邊就意味著方向反轉", "因為移項會消耗算力", "因為移項後 x 一定變大"],
        en: ["Because the arithmetic grows more elaborate", "Because the two sides stand for opposite directions of effect, and changing sides reverses that direction", "Because moving terms consumes computing power", "Because x always grows after a move"],
      },
      answer: 1,
      explain: {
        "zh-CN": "左边是「加进来」，右边是「拿走」。跨过等号就是掉头，掉头必须变号。",
        "zh-TW": "左邊是「加進來」，右邊是「拿走」。跨過等號就是掉頭，掉頭必須變號。",
        en: "The left side is where things are added and the right side is where they are taken away. Crossing the sign means turning round, and turning round requires a sign change.",
      },
    },
    {
      id: "014-q7",
      stem: {
        "zh-CN": "解方程 \(\frac{x}{2} - 3 = 4\)，\(x\) 等于多少？",
        "zh-TW": "解方程 \(\frac{x}{2} - 3 = 4\)，\(x\) 等於多少？",
        en: "Solving x over 2 minus 3 equals 4, what is x?",
      },
      options: {
        "zh-CN": ["1", "7", "11", "14"],
        "zh-TW": ["1", "7", "11", "14"],
        en: ["1", "7", "11", "14"],
      },
      answer: 2,
      explain: {
        "zh-CN": "两边加 3 得 \(\frac{x}{2} = 7\)，两边乘以 2 得 \(x = 14\)。",
        "zh-TW": "兩邊加 3 得 \(\frac{x}{2} = 7\)，兩邊乘以 2 得 \(x = 14\)。",
        en: "Adding 3 to both sides gives x over 2 equals 7, and multiplying both sides by 2 gives x equals 14.",
      },
    },
    {
      id: "014-q8",
      stem: {
        "zh-CN": "移项规则对不等式是否同样成立？",
        "zh-TW": "移項規則對不等式是否同樣成立？",
        en: "Does the rule for moving terms apply to inequalities in the same way?",
      },
      options: {
        "zh-CN": ["完全相同", "不成立，两边同时乘除负数时不等号方向要改变", "不成立，移项只适用于等式", "成立，但结果要取绝对值"],
        "zh-TW": ["完全相同", "不成立，兩邊同時乘除負數時不等號方向要改變", "不成立，移項只適用於等式", "成立，但結果要取絕對值"],
        en: ["Exactly the same", "No, multiplying or dividing both sides by a negative number reverses the direction of the inequality", "No, moving terms applies only to equations", "Yes, but the result must be made positive"],
      },
      answer: 1,
      explain: {
        "zh-CN": "等式两边乘负数仍然相等，不等式两边乘负数则大小颠倒。视频用这个差别提醒谨慎。",
        "zh-TW": "等式兩邊乘負數仍然相等，不等式兩邊乘負數則大小顛倒。影片用這個差別提醒謹慎。",
        en: "Multiplying both sides of an equation by a negative number keeps them equal, while multiplying both sides of an inequality swaps which side is larger. The video flags the difference as a point for care.",
      },
    },
    {
      id: "014-q9",
      stem: {
        "zh-CN": "把方程 \(5x + 3 = 4x + 10\) 整理成标准形式，结果是什么？",
        "zh-TW": "把方程 \(5x + 3 = 4x + 10\) 整理成標準形式，結果是什麼？",
        en: "What is the equation 5x plus 3 equals 4x plus 10 in standard form?",
      },
      options: {
        "zh-CN": ["\(x = 7\)", "\(x + 13 = 0\)", "\(x = 13\)", "\(9x = 13\)"],
        "zh-TW": ["\(x = 7\)", "\(x + 13 = 0\)", "\(x = 13\)", "\(9x = 13\)"],
        en: ["x equals 7", "x plus 13 equals zero", "x equals 13", "9x equals 13"],
      },
      answer: 0,
      explain: {
        "zh-CN": "把 \(4x\) 与 \(3\) 移到右边得 \(x = 10 - 3 = 7\)。这里要留意移动后符号的正确处理，答案是 \(x = 7\)。",
        "zh-TW": "把 \(4x\) 與 \(3\) 移到右邊得 \(x = 10 - 3 = 7\)。這裡要留意移動後符號的正確處理，答案是 \(x = 7\)。",
        en: "Moving 4x and 3 across gives x equals 10 minus 3, which is 7. The sign handling on the move deserves attention, and the answer is x equals 7.",
      },
    },
    {
      id: "014-q10",
      stem: {
        "zh-CN": "视频认为移项变号这一规则背后，体现的是哪种数学思想？",
        "zh-TW": "影片認為移項變號這一規則背後，體現的是哪種數學思想？",
        en: "What mathematical idea does the video see behind the rule of moving terms and changing signs?",
      },
      options: {
        "zh-CN": ["分类讨论", "等量代换——把一个整体换成它的等价表达式", "数形结合", "分类加总"],
        "zh-TW": ["分類討論", "等量代換——把一個整體換成它的等價表達式", "數形結合", "分類加總"],
        en: ["Case analysis", "Equivalent substitution, replacing a whole by an expression equal to it", "Linking algebra with shape", "Summing over categories"],
      },
      answer: 1,
      explain: {
        "zh-CN": "移项没有改变任何数量，只是换了一种写法。理解这一点，就不必死记硬背符号规则。",
        "zh-TW": "移項沒有改變任何數量，只是換了一種寫法。理解這一點，就不必死記硬背符號規則。",
        en: "Moving a term changes nothing in quantity, only in notation. Grasping that removes the need to memorise the sign rules by rote.",
      },
    }
];
