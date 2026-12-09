module.exports = [
{
      id: "M021-q1",
      stem: {
        "zh-CN": "任意凸多边形的所有外角相加，结果是多少？",
        "zh-TW": "任意凸多邊形的所有外角相加，結果是多少？",
        en: "What do all the exterior angles of any convex polygon add up to?",
      },
      options: {
        "zh-CN": ["180 度", "360 度", "540 度", "720 度"],
        "zh-TW": ["180 度", "360 度", "540 度", "720 度"],
        en: ["180 degrees", "360 degrees", "540 degrees", "720 degrees"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频说所有外角一旦向外延长汇聚，永远能严丝合缝地拼成一个 360 度的圆环，这个总和与边数无关。",
        "zh-TW": "影片說所有外角一旦向外延長匯聚，永遠能嚴絲合縫地拼成一個 360 度的圓環，這個總和與邊數無關。",
        en: "The video shows that all exterior angles, extended outward, always close into a 360-degree ring; the total does not depend on the side count.",
      },
    },
    {
      id: "M021-q2",
      stem: {
        "zh-CN": "正多边形的内角是 144 度，它的一个外角是多少度？",
        "zh-TW": "正多邊形的內角是 144 度，它的一個外角是多少度？",
        en: "A regular polygon has an interior angle of 144 degrees. What is one of its exterior angles?",
      },
      options: {
        "zh-CN": ["16 度", "24 度", "36 度", "45 度"],
        "zh-TW": ["16 度", "24 度", "36 度", "45 度"],
        en: ["16 degrees", "24 degrees", "36 degrees", "45 degrees"],
      },
      answer: 2,
      explain: {
        "zh-CN": "内角与外角互补，所以 180 - 144 = 36 度。视频正是用这个 36 度直接去数 360 能除几遍。",
        "zh-TW": "內角與外角互補，所以 180 - 144 = 36 度。影片正是用這個 36 度直接去數 360 能除幾遍。",
        en: "Interior and exterior angles are supplementary, so 180 - 144 leaves 36 degrees, and the video divides 360 by that number directly.",
      },
    },
    {
      id: "M021-q3",
      stem: {
        "zh-CN": "视频指出外角和定理生效有个铁律，其中不包括下列哪一项？",
        "zh-TW": "影片指出外角和定理生效有個鐵律，其中不包括下列哪一項？",
        en: "The video lists a strict condition for the exterior angle sum theorem. Which one is NOT among them?",
      },
      options: {
        "zh-CN": ["图形必须向外凸", "顺着同一个方向", "每个顶点只取一个外角", "多边形的边数必须是偶数"],
        "zh-TW": ["圖形必須向外凸", "順著同一個方向", "每個頂點只取一個外角", "多邊形的邊數必須是偶數"],
        en: ["The figure must be convex", "The winding must follow one direction", "Each vertex contributes one exterior angle", "The polygon must have an even number of sides"],
      },
      answer: 3,
      explain: {
        "zh-CN": "视频列的铁律是图形必须向外凸、并且顺着同一个方向、每个顶点只取一个外角，边数的奇偶不在其中。",
        "zh-TW": "影片列的鐵律是圖形必須向外凸、並且順著同一個方向、每個頂點只取一個外角，邊數的奇偶不在其中。",
        en: "The video names convexity, a single winding direction, and one exterior angle per vertex; the parity of the side count is not among them.",
      },
    },
    {
      id: "M021-q4",
      stem: {
        "zh-CN": "正六边形的每个外角是多少度？",
        "zh-TW": "正六邊形的每個外角是多少度？",
        en: "What is one exterior angle of a regular hexagon?",
      },
      options: {
        "zh-CN": ["50 度", "60 度", "90 度", "120 度"],
        "zh-TW": ["50 度", "60 度", "90 度", "120 度"],
        en: ["50 degrees", "60 degrees", "90 degrees", "120 degrees"],
      },
      answer: 1,
      explain: {
        "zh-CN": "360 度除以 6 条边得 60 度。这是外角和定理最直接的用法。",
        "zh-TW": "360 度除以 6 條邊得 60 度。這是外角和定理最直接的用法。",
        en: "Three hundred and sixty degrees divided by six sides gives 60 degrees, the most direct use of the exterior angle sum.",
      },
    },
    {
      id: "M021-q5",
      stem: {
        "zh-CN": "一个正多边形的内角是 120 度，它有多少条边？",
        "zh-TW": "一個正多邊形的內角是 120 度，它有多少條邊？",
        en: "A regular polygon has an interior angle of 120 degrees. How many sides does it have?",
      },
      options: {
        "zh-CN": ["4 条", "6 条", "9 条", "12 条"],
        "zh-TW": ["4 條", "6 條", "9 條", "12 條"],
        en: ["4 sides", "6 sides", "9 sides", "12 sides"],
      },
      answer: 1,
      explain: {
        "zh-CN": "外角是 180 - 120 = 60 度，边数是 360 ÷ 60 = 6。",
        "zh-TW": "外角是 180 - 120 = 60 度，邊數是 360 ÷ 60 = 6。",
        en: "The exterior angle is 180 - 120 = 60 degrees, so the side count is 360 ÷ 60 = 6.",
      },
    },
    {
      id: "M021-q6",
      stem: {
        "zh-CN": "视频说「此刻内角方程很容易算错」，指的是哪种解法的问题？",
        "zh-TW": "影片說「此刻內角方程很容易算錯」，指的是哪種解法的問題？",
        en: "The video warns that the interior-angle equation is easy to get wrong. Which method does this concern?",
      },
      options: {
        "zh-CN": ["用外角和直接除", "顺着内角设 n 列方程", "画辅助线延长", "测量边长"],
        "zh-TW": ["用外角和直接除", "順著內角設 n 列方程", "畫輔助線延長", "測量邊長"],
        en: ["Dividing directly by the exterior angle sum", "Setting up an equation in n along the interior angle", "Drawing an auxiliary extension", "Measuring side lengths"],
      },
      answer: 1,
      explain: {
        "zh-CN": "顺着内角去解边数要列一个庞大的分式方程，视频正是在这个环节提醒容易出错。",
        "zh-TW": "順著內角去解邊數要列一個龐大的分式方程，影片正是在這個環節提醒容易出錯。",
        en: "Working along the interior angle demands a bulky rational equation, and it is exactly there that the video warns of slips.",
      },
    },
    {
      id: "M021-q7",
      stem: {
        "zh-CN": "如果一圈外角相加的结果是 350 度而不是 360 度，说明什么？",
        "zh-TW": "如果一圈外角相加的結果是 350 度而不是 360 度，說明什麼？",
        en: "If a ring of exterior angles sums to 350 degrees instead of 360, what does that indicate?",
      },
      options: {
        "zh-CN": ["多边形的边数是奇数", "测量或取角环节出现了一分误差", "多边形必须是凹的", "内角和也变成了 350 度"],
        "zh-TW": ["多邊形的邊數是奇數", "測量或取角環節出現了一分誤差", "多邊形必須是凹的", "內角和也變成了 350 度"],
        en: ["The polygon has an odd number of sides", "The measuring or angle-picking step slipped by a degree", "The polygon must be concave", "The interior sum also became 350 degrees"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频说只要偏离 360 度，测量源就能立刻抓出一分误差。",
        "zh-TW": "影片說只要偏離 360 度，測量源就能立刻抓出一分誤差。",
        en: "The video notes that any departure from 360 degrees lets the measuring source catch the error at once.",
      },
    },
    {
      id: "M021-q8",
      stem: {
        "zh-CN": "凸多边形外角和定理中的「凸」字在几何上指的是什么？",
        "zh-TW": "凸多邊形外角和定理中的「凸」字在幾何上指的是什麼？",
        en: "In the exterior angle sum theorem, what does the word convex mean geometrically?",
      },
      options: {
        "zh-CN": ["边长全部相等", "每个内角都小于 180 度", "顶点数目是偶数", "图形左右对称"],
        "zh-TW": ["邊長全部相等", "每個內角都小於 180 度", "頂點數目是偶數", "圖形左右對稱"],
        en: ["All side lengths are equal", "Every interior angle is less than 180 degrees", "The number of vertices is even", "The figure is left-right symmetric"],
      },
      answer: 1,
      explain: {
        "zh-CN": "凸意味着图形向外凸，每个内角都小于 180 度，外角才可以同向累加成 360 度。",
        "zh-TW": "凸意味著圖形向外凸，每個內角都小於 180 度，外角才可以同向累加成 360 度。",
        en: "Convex means the figure bulges outward with every interior angle below 180 degrees, which is what lets the exterior angles accumulate to 360.",
      },
    },
    {
      id: "M021-q9",
      stem: {
        "zh-CN": "关于正多边形，下列哪一种说法与视频的结论一致？",
        "zh-TW": "關於正多邊形，下列哪一種說法與影片的結論一致？",
        en: "Which statement about regular polygons agrees with the conclusion of the video?",
      },
      options: {
        "zh-CN": ["边数越多，每个内角越大", "边数越多，每个外角越小", "边数越多，每个外角越大", "内角与边数无关"],
        "zh-TW": ["邊數越多，每個內角越大", "邊數越多，每個外角越小", "邊數越多，每個外角越大", "內角與邊數無關"],
        en: ["The more sides, the larger each interior angle", "The more sides, the smaller each exterior angle", "The more sides, the larger each exterior angle", "The interior angle is independent of the side count"],
      },
      answer: 1,
      explain: {
        "zh-CN": "外角是 360 除以边数，边数越多外角越小，而总和恒为 360 度。",
        "zh-TW": "外角是 360 除以邊數，邊數越多外角越小，而總和恆為 360 度。",
        en: "The exterior angle is 360 divided by the side count, so more sides means smaller exterior angles while the total stays 360.",
      },
    },
    {
      id: "M021-q10",
      stem: {
        "zh-CN": "视频把 360 度称作衡量多边形的什么？",
        "zh-TW": "影片把 360 度稱作衡量多邊形的什麼？",
        en: "What does the video call 360 degrees when measuring a polygon?",
      },
      options: {
        "zh-CN": ["一把横定标尺", "一个陷阱", "一条任意曲线", "一个近似值"],
        "zh-TW": ["一把橫定標尺", "一個陷阱", "一條任意曲線", "一個近似值"],
        en: ["A fixed ruler", "A trap", "An arbitrary curve", "An approximation"],
      },
      answer: 0,
      explain: {
        "zh-CN": "视频说「握紧 360 度这把横定标尺」，用它在凑会里一圈外角相加。",
        "zh-TW": "影片說「握緊 360 度這把橫定標尺」，用它在一圈外角相加時做檢驗。",
        en: "The video calls 360 degrees a fixed ruler to hold on to when summing a ring of exterior angles.",
      },
    },
];
