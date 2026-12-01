module.exports = [
{
      id: "020-q1",
      stem: {
        "zh-CN": "平面上的三角形内角和是多少度？",
        "zh-TW": "平面上的三角形內角和是多少度？",
        en: "What is the sum of the interior angles of a triangle on a plane?",
      },
      options: {
        "zh-CN": ["180 度", "360 度", "270 度", "90 度"],
        "zh-TW": ["180 度", "360 度", "270 度", "90 度"],
        en: ["180 degrees", "360 degrees", "270 degrees", "90 degrees"],
      },
      answer: 0,
      explain: {
        "zh-CN": "任意形状的平面三角形，内角和恒为 180 度。这个性质与三角形的形状和大小无关。",
        "zh-TW": "任意形狀的平面三角形，內角和恆為 180 度。這個性質與三角形的形狀和大小無關。",
        en: "For any triangle drawn on a plane the interior angles sum to 180 degrees, a property independent of the triangle's shape and size.",
      },
    },
    {
      id: "020-q2",
      stem: {
        "zh-CN": "视频说「纸上的 180 度与球上的 270 度」，球面三角形的内角和是多少？",
        "zh-TW": "影片說「紙上的 180 度與球上的 270 度」，球面三角形的內角和是多少？",
        en: "The video speaks of 180 degrees on paper and 270 on a sphere. What is the interior angle sum of a triangle on a sphere?",
      },
      options: {
        "zh-CN": ["180 度", "小于 180 度", "大于 180 度", "等于 360 度"],
        "zh-TW": ["180 度", "小於 180 度", "大於 180 度", "等於 360 度"],
        en: ["180 degrees", "Less than 180 degrees", "More than 180 degrees", "Exactly 360 degrees"],
      },
      answer: 2,
      explain: {
        "zh-CN": "球面是弯曲的，三角形的三条边各自是弧线，所以内角和超过 180 度。曲率正是这样被感知到的。",
        "zh-TW": "球面是彎曲的，三角形的三條邊各自是弧線，所以內角和超過 180 度。曲率正是這樣被感知到的。",
        en: "A sphere is curved and the three sides of the triangle are arcs, so the angles sum to more than 180 degrees. This is how curvature becomes perceptible.",
      },
    },
    {
      id: "020-q3",
      stem: {
        "zh-CN": "一个三角形的两个内角分别是 50 度和 60 度，第三个内角是多少？",
        "zh-TW": "一個三角形的兩個內角分別是 50 度和 60 度，第三個內角是多少？",
        en: "Two angles of a triangle measure 50 and 60 degrees. What is the third?",
      },
      options: {
        "zh-CN": ["70 度", "80 度", "110 度", "130 度"],
        "zh-TW": ["70 度", "80 度", "110 度", "130 度"],
        en: ["70 degrees", "80 degrees", "110 degrees", "130 degrees"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(180 - 50 - 60 = 70\) 度。三角形内角和这条恒等式让第三个角唯一确定。",
        "zh-TW": "\(180 - 50 - 60 = 70\) 度。三角形內角和這條恆等式讓第三個角唯一確定。",
        en: "One hundred and eighty minus fifty minus sixty leaves 70 degrees. The constant sum fixes the third angle uniquely.",
      },
    },
    {
      id: "020-q4",
      stem: {
        "zh-CN": "如果一个三角形有两个角相等，那么它具有什么性质？",
        "zh-TW": "如果一個三角形有兩個角相等，那麼它具有什麼性質？",
        en: "If a triangle has two equal angles, what property does it possess?",
      },
      options: {
        "zh-CN": ["它有两边相等", "它有一个直角", "它是等边三角形", "它的周长最大"],
        "zh-TW": ["它有兩邊相等", "它有一個直角", "它是等邊三角形", "它的周長最大"],
        en: ["It has two equal sides", "It has a right angle", "It is equilateral", "It has the largest perimeter"],
      },
      answer: 0,
      explain: {
        "zh-CN": "等角对等边，这个性质让角的大小信息可以转化为边的长度信息。",
        "zh-TW": "等角對等邊，這個性質讓角的大小資訊可以轉化為邊的長度資訊。",
        en: "Equal angles stand opposite equal sides, which lets information about angles be converted into information about lengths.",
      },
    },
    {
      id: "020-q5",
      stem: {
        "zh-CN": "视频用「把三角形撕开再拼」来说明什么？",
        "zh-TW": "影片用「把三角形撕開再拼」來說明什麼？",
        en: "What does the video illustrate by tearing a triangle apart and reassembling it?",
      },
      options: {
        "zh-CN": ["三角形的面积公式", "三个角合起来恰好摊平成一个平角", "三角形不稳定", "边长可以任意拉伸"],
        "zh-TW": ["三角形的面積公式", "三個角合起來恰好攤平成一個平角", "三角形不穩定", "邊長可以任意拉伸"],
        en: ["The area formula for a triangle", "That the three angles together spread out into exactly a straight angle", "That triangles are unstable", "That sides can be stretched freely"],
      },
      answer: 1,
      explain: {
        "zh-CN": "把三个角挪到一点拼合，正好填满一个平角。这给出了 180 度这个数的直观来源。",
        "zh-TW": "把三個角挪到一點拼合，正好填滿一個平角。這給出了 180 度這個數的直觀來源。",
        en: "Bringing the three angles together to a common point fills a straight angle exactly. This is the intuitive source of the number 180.",
      },
    },
    {
      id: "020-q6",
      stem: {
        "zh-CN": "为什么平面三角形的内角和是 180 度，而球面三角形不是？",
        "zh-TW": "為什麼平面三角形的內角和是 180 度，而球面三角形不是？",
        en: "Why is the interior angle sum of a plane triangle 180 degrees when that of a spherical triangle is not?",
      },
      options: {
        "zh-CN": ["因为球面三角形更大", "因为平面上没有额外的角可以留下，而曲面上三角形的边是弧线，弧线之间的夹角更大", "因为球面没有顶点", "因为平面上的角更小"],
        "zh-TW": ["因為球面三角形更大", "因為平面上沒有額外的角可以留下，而曲面上三角形的邊是弧線，弧線之間的夾角更大", "因為球面沒有頂點", "因為平面上的角更小"],
        en: ["Because a spherical triangle is larger", "Because on a plane no surplus angle is left over, whereas on a curved surface the sides are arcs and the angles between arcs open wider", "Because a sphere has no vertices", "Because angles on a plane are smaller"],
      },
      answer: 1,
      explain: {
        "zh-CN": "超出 180 度的那个部分，恰好度量了曲率。这是把几何与真实世界连接起来的一步。",
        "zh-TW": "超出 180 度的那个部分，恰好度量了曲率。這是把幾何與真實世界連接起來的一步。",
        en: "The amount by which the sum exceeds 180 degrees measures the curvature precisely. This is the step that connects geometry to the real world.",
      },
    },
    {
      id: "020-q7",
      stem: {
        "zh-CN": "一个三角形的三个内角分别是 30 度、60 度和 90 度，这是什么三角形？",
        "zh-TW": "一個三角形的三個內角分別是 30 度、60 度和 90 度，這是什麼三角形？",
        en: "A triangle has angles of 30, 60 and 90 degrees. What kind of triangle is it?",
      },
      options: {
        "zh-CN": ["钝角三角形", "直角三角形", "锐角三角形", "等边三角形"],
        "zh-TW": ["鈍角三角形", "直角三角形", "銳角三角形", "等邊三角形"],
        en: ["An obtuse triangle", "A right triangle", "An acute triangle", "An equilateral triangle"],
      },
      answer: 1,
      explain: {
        "zh-CN": "存在一个 90 度的角，所以是直角三角形。三个角都小于 90 才是锐角三角形。",
        "zh-TW": "存在一個 90 度的角，所以是直角三角形。三個角都小於 90 才是銳角三角形。",
        en: "The presence of a 90 degree angle makes it a right triangle. An acute triangle requires all three angles to fall below 90.",
      },
    },
    {
      id: "020-q8",
      stem: {
        "zh-CN": "视频认为「球上的 270 度」这一对照揭示了什么？",
        "zh-TW": "影片認為「球上的 270 度」這一對照揭示了什麼？",
        en: "What does the video say the contrast between 180 and 270 degrees reveals?",
      },
      options: {
        "zh-CN": ["几何公式会因地点而失效", "平面上的 180 度其实只是弯曲度为零时的特例，地球的弯曲真实存在", "球面三角形没有规则", "角度只是约定"],
        "zh-TW": ["幾何公式會因地點而失效", "平面上的 180 度其實只是彎曲度為零時的特例，地球的彎曲真實存在", "球面三角形沒有規則", "角度只是約定"],
        en: ["Geometric formulas fail in different places", "The 180 degrees of the plane is merely the special case of zero curvature, and the earth's curvature genuinely exists", "Spherical triangles have no rules", "Angles are only conventions"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频把平面看成「极度弯曲的球」的极限情形。这个视角让抽象的曲率变得具体。",
        "zh-TW": "影片把平面看成「極度彎曲的球」的極限情形。這個視角讓抽象的曲率變得具體。",
        en: "The video treats a plane as the limiting case of an extremely curved sphere. The viewpoint renders an abstract curvature concrete.",
      },
    },
    {
      id: "020-q9",
      stem: {
        "zh-CN": "在一个球面上画一个三角形，其内角和大约是 270 度，这个多出的 90 度说明了什么？",
        "zh-TW": "在一個球面上畫一個三角形，其內角和大約是 270 度，這個多出的 90 度說明了什麼？",
        en: "A triangle drawn on a sphere has an interior angle sum of about 270 degrees. What does the surplus of 90 degrees indicate?",
      },
      options: {
        "zh-CN": ["球面上有直角三角形", "这个球面存在明显的正曲率", "三角形画错了", "角度无法确定"],
        "zh-TW": ["球面上有直角三角形", "這個球面存在明顯的正曲率", "三角形畫錯了", "角度無法確定"],
        en: ["There are right triangles on the sphere", "The sphere carries a clear positive curvature", "The triangle was drawn incorrectly", "The angles cannot be determined"],
      },
      answer: 1,
      explain: {
        "zh-CN": "多出的角度等于曲率乘以三角形面积（球面角盈余公式）。多出 90 度，说明这个三角形覆盖了可观的球面面积。",
        "zh-TW": "多出的角度等於曲率乘以三角形面積（球面角盈餘公式）。多出 90 度，說明這個三角形覆蓋了可觀的球面面積。",
        en: "The surplus angle equals the curvature multiplied by the area of the triangle. A surplus of 90 degrees means the triangle covers a substantial portion of the sphere.",
      },
    },
    {
      id: "020-q10",
      stem: {
        "zh-CN": "三角形内角和这个性质在实际中有什么用处？",
        "zh-TW": "三角形內角和這個性質在實際中有什麼用處？",
        en: "What practical use does the interior angle sum of a triangle have?",
      },
      options: {
        "zh-CN": ["只能用来做数学题", "可以用来测量无法直接测量的角度，比如根据两条已知边推断第三处", "可以让三角形更稳固", "没有实际用途"],
        "zh-TW": ["只能用來做數學題", "可以用來測量無法直接測量的角度，比如根據兩條已知邊推斷第三處", "可以讓三角形更穩固", "沒有實際用途"],
        en: ["Only for doing sums in exercises", "It lets angles that cannot be measured directly be inferred, for instance at a third point from two known sides", "It makes triangles sturdier", "It has no practical use"],
      },
      answer: 1,
      explain: {
        "zh-CN": "只要测到其中两个角，第三个角就被确定。测量工作因此可以少做一处，却多知一个结果。",
        "zh-TW": "只要測到其中兩個角，第三個角就被確定。測量工作因此可以少做一處，卻多知一個結果。",
        en: "Measure two angles and the third is settled. One measurement is saved while an extra result is gained.",
      },
    }
];
