module.exports = [
{
      id: "001-q1",
      stem: {
        "zh-CN": "视频里说「完全取决于你选定的基准原点」。这说明基准的作用是什么？",
        "zh-TW": "影片裡說「完全取決於你選定的基準原點」。這說明基準的作用是什麼？",
        en: "The video says the reading depends entirely on the baseline you choose. What does the baseline determine?",
      },
      options: {
        "zh-CN": ["它决定数值的大小", "它决定数值变成正数还是负数", "它决定数值是否为零", "它决定数轴的总长度"],
        "zh-TW": ["它決定數值的大小", "它決定數值變成正數還是負數", "它決定數值是否為零", "它決定數軸的總長度"],
        en: ["The size of the value", "Whether the value reads positive or negative", "Whether the value is zero", "The total length of the number line"],
      },
      answer: 1,
      explain: {
        "zh-CN": "基准原点决定「零在哪里」，也就是决定哪些变化记为正、哪些记为负；数值本身的绝对大小由位移决定。",
        "zh-TW": "基準原點決定「零在哪裡」，也就是決定哪些變化記為正、哪些記為負；數值本身的絕對大小由位移決定。",
        en: "The origin sets where zero sits, and therefore which changes are logged as positive and which as negative; the size of the change itself is fixed by the displacement.",
      },
    },
    {
      id: "001-q2",
      stem: {
        "zh-CN": "按视频的说法，把「你一直在朝正方向大步走」放在一个不断右移的基准上，会看到什么？",
        "zh-TW": "按影片的說法，把「你一直在朝正方向大步走」放在一個不斷右移的基準上，會看到什麼？",
        en: "If you keep walking in the positive direction while the baseline keeps sliding right, what do you see?",
      },
      options: {
        "zh-CN": ["读数越来越大", "读数保持不变", "读数可能一直是负数", "读数必定等于零"],
        "zh-TW": ["讀數越來越大", "讀數保持不變", "讀數可能一直是負數", "讀數必定等於零"],
        en: ["The reading grows without bound", "The reading stays the same", "The reading can stay negative", "The reading must equal zero"],
      },
      answer: 2,
      explain: {
        "zh-CN": "基准右移得比人走得快，每一步的位移就都是负的。这正是视频用来解释「努力却感觉在退步」的机制。",
        "zh-TW": "基準右移得比人走得快，每一步的位移就都是負的。這正是影片用來解釋「努力卻感覺在退步」的機制。",
        en: "When the baseline slides right faster than the walker advances, every single step is negative. That is the mechanism the video uses to explain the feeling of losing ground.",
      },
    },
    {
      id: "001-q3",
      stem: {
        "zh-CN": "视频结尾说「成绩单只是数字」。按这段讲解，应当如何理解一份成绩单？",
        "zh-TW": "影片結尾說「成績單只是數字」。按這段講解，應當如何理解一份成績單？",
        en: "The video closes by saying a report card is only numbers. How should a report card be read, according to it?",
      },
      options: {
        "zh-CN": ["它直接衡量一个人", "它必须结合被选定的基准一起读", "它只有及格与不及格两档", "它和努力程度完全无关"],
        "zh-TW": ["它直接衡量一個人", "它必須結合被選定的基準一起讀", "它只有及格與不及格兩檔", "它和努力程度完全無關"],
        en: ["It measures a person directly", "It must be read together with the baseline it was set against", "It only has two levels, pass and fail", "It is entirely unrelated to effort"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频反复强调读数依赖基准。脱离基准去评价一个人，得到的是「位置」，缺少的是「变化」。",
        "zh-TW": "影片反覆強調讀數依賴基準。脫離基準去評價一個人，得到的是「位置」，缺少的是「變化」。",
        en: "The video insists repeatedly that a reading depends on its baseline. Judging someone without one captures position rather than change.",
      },
    },
    {
      id: "001-q4",
      stem: {
        "zh-CN": "已知 A 站在数轴上 3 的位置，B 站在数轴上 5 的位置。以 4 为基准原点时，A 的读数是多少？",
        "zh-TW": "已知 A 站在數軸上 3 的位置，B 站在數軸上 5 的位置。以 4 為基準原點時，A 的讀數是多少？",
        en: "A stands at 3 on the number line and B stands at 5. Taking 4 as the origin, what is A's reading?",
      },
      options: {
        "zh-CN": ["3", "1", "-1", "-3"],
        "zh-TW": ["3", "1", "-1", "-3"],
        en: ["3", "1", "-1", "-3"],
      },
      answer: 2,
      explain: {
        "zh-CN": "读数等于「所在位置减基准原点」，即 3 − 4 = −1。同一时刻同一位置，换个基准读数就翻号。",
        "zh-TW": "讀數等於「所在位置減基準原點」，即 3 − 4 = −1。同一時刻同一位置，換個基準讀數就翻號。",
        en: "A reading is position minus origin, so 3 minus 4 equals minus one. The same position on the same clock flips sign the moment the origin moves.",
      },
    },
    {
      id: "001-q5",
      stem: {
        "zh-CN": "一个学生这次的数学成绩比上次高了 8 分。若把「上次成绩」选作基准，这次成绩的读数是多少？",
        "zh-TW": "一個學生這次的數學成績比上次高了 8 分。若把「上次成績」選作基準，這次成績的讀數是多少？",
        en: "A student's maths mark rose by 8 points. Taking last time's mark as the origin, what is this time's reading?",
      },
      options: {
        "zh-CN": ["8", "-8", "0", "16"],
        "zh-TW": ["8", "-8", "0", "16"],
        en: ["8", "-8", "0", "16"],
      },
      answer: 0,
      explain: {
        "zh-CN": "读数是相对基准的「变化量」。往正方向变化记为正，所以读数是 +8。",
        "zh-TW": "讀數是相對基準的「變化量」。往正方向變化記為正，所以讀數是 +8。",
        en: "A reading measures change relative to the baseline. Movement in the positive direction reads positive, so the reading is plus eight.",
      },
    },
    {
      id: "001-q6",
      stem: {
        "zh-CN": "「温度零下三度」这句话里，「零下」的作用是什么？",
        "zh-TW": "「溫度零下三度」這句話裡，「零下」的作用是什麼？",
        en: "In the phrase 'three degrees below zero', what is the job of 'below zero'?",
      },
      options: {
        "zh-CN": ["它表示数值比零小", "它表示数值比零大", "它表示数值是三的倍数", "它表示温度的单位"],
        "zh-TW": ["它表示數值比零小", "它表示數值比零大", "它表示數值是三的倍數", "它表示溫度的單位"],
        en: ["It says the value is smaller than zero", "It says the value is larger than zero", "It says the value is a multiple of three", "It names the unit of temperature"],
      },
      answer: 0,
      explain: {
        "zh-CN": "「零下」就是负方向的说明，把读数放到零的左侧。它只描述方向，不改变偏离零点的距离。",
        "zh-TW": "「零下」就是負方向的說明，把讀數放到零的左側。它只描述方向，不改變偏離零點的距離。",
        en: "'Below zero' places the reading on the negative side of the origin. It states direction only, leaving the distance from zero untouched.",
      },
    },
    {
      id: "001-q7",
      stem: {
        "zh-CN": "视频用「跑步机」比喻基准移动。若跑步机的履带比你跑得快，你在履带上的读数会怎样？",
        "zh-TW": "影片用「跑步機」比喻基準移動。若跑步機的履帶比你跑得快，你在履帶上的讀數會怎樣？",
        en: "The video compares a moving baseline to a treadmill. If the belt moves faster than you run, what happens to your reading on the belt?",
      },
      options: {
        "zh-CN": ["读数为正且越来越大", "读数为负", "读数保持为零", "读数无法确定"],
        "zh-TW": ["讀數為正且越來越大", "讀數為負", "讀數保持為零", "讀數無法確定"],
        en: ["It stays positive and grows", "It becomes negative", "It stays at zero", "It cannot be determined"],
      },
      answer: 1,
      explain: {
        "zh-CN": "读数取决于你与基准的相对位置。基准跑得更快，你相对它就在后退，读数为负。",
        "zh-TW": "讀數取決於你與基準的相對位置。基準跑得更快，你相對它就在後退，讀數為負。",
        en: "A reading depends on your position relative to the baseline. A faster baseline means you are moving backwards with respect to it, and the reading is negative.",
      },
    },
    {
      id: "001-q8",
      stem: {
        "zh-CN": "已知 \(x = -5\)。把基准原点从 0 移到 −5 后，同一个 \(x\) 的读数变成多少？",
        "zh-TW": "已知 \(x = -5\)。把基準原點從 0 移到 −5 後，同一個 \(x\) 的讀數變成多少？",
        en: "Given x equals minus five, moving the origin from zero to minus five changes the reading of that same x to what?",
      },
      options: {
        "zh-CN": ["-5", "0", "5", "10"],
        "zh-TW": ["-5", "0", "5", "10"],
        en: ["Minus five", "Zero", "Five", "Ten"],
      },
      answer: 1,
      explain: {
        "zh-CN": "新读数等于旧位置减新原点，即 −5 − (−5) = 0。位置本身从未改变，改变的是零点的位置。",
        "zh-TW": "新讀數等於舊位置減新原點，即 −5 − (−5) = 0。位置本身從未改變，改變的是零點的位置。",
        en: "The new reading is position minus new origin, so minus five minus minus five equals zero. The position never moved; the zero did.",
      },
    },
    {
      id: "001-q9",
      stem: {
        "zh-CN": "为什么视频反对「只看分数高低」这种评价方式？",
        "zh-TW": "為什麼影片反對「只看分數高低」這種評價方式？",
        en: "Why does the video push back on judging by score level alone?",
      },
      options: {
        "zh-CN": ["因为分数的计算经常出现偏差", "因为分数完全无法体现努力程度", "因为分数只是相对基准下的读数，脱离基准便失去了意义", "因为分数范围太窄"],
        "zh-TW": ["因為分數計算經常出錯", "因為分數沒有體現任何努力", "因為分數只是相對基準下的讀數，脫離基準沒有意義", "因為分數範圍太窄"],
        en: ["Because scores are frequently miscalculated", "Because scores capture no effort at all", "Because a score is only a reading against a baseline and means little without one", "Because the score range is too narrow"],
      },
      answer: 2,
      explain: {
        "zh-CN": "同一个 80 分，放在不同基准下含义完全不同。视频主张把读数和基准一起看，评价才成立。",
        "zh-TW": "同一個 80 分，放在不同基準下含義完全不同。影片主張把讀數和基準一起看，評價才成立。",
        en: "The same 80 means quite different things against different baselines. The video argues that a reading and its baseline must be read together for any judgement to hold.",
      },
    },
    {
      id: "001-q10",
      stem: {
        "zh-CN": "若把「去年同期水平」选作基准，而今年数值比去年下降了，那么今年读数的符号是什么？",
        "zh-TW": "若把「去年同期水平」選作基準，而今年數值比去年下降了，那麼今年讀數的符號是什麼？",
        en: "Taking last year's level as the origin, and this year's figure has fallen, what is the sign of this year's reading?",
      },
      options: {
        "zh-CN": ["正", "负", "零", "无法判断"],
        "zh-TW": ["正", "負", "零", "無法判斷"],
        en: ["Positive", "Negative", "Zero", "Indeterminate"],
      },
      answer: 1,
      explain: {
        "zh-CN": "相对基准下降，说明朝负方向变化，读数为负。视频用这个模型解释「退步感」从何而来。",
        "zh-TW": "相對基準下降，說明朝負方向變化，讀數為負。影片用這個模型解釋「退步感」從何而來。",
        en: "A fall against the baseline is movement in the negative direction, so the reading is negative. This is the model the video uses to locate the feeling of regression.",
      },
    }
];
