module.exports = [
{
      id: "017-q1",
      stem: {
        "zh-CN": "平面直角坐标系由哪两条线构成？",
        "zh-TW": "平面直角座標系由哪兩條線構成？",
        en: "Which two lines make up the Cartesian plane?",
      },
      options: {
        "zh-CN": ["两条互相垂直的数轴", "两条互相平行的数轴", "一条横轴和一条斜线", "一个圆和一条直线"],
        "zh-TW": ["兩條互相垂直的數軸", "兩條互相平行的數軸", "一條橫軸和一條斜線", "一個圓和一條直線"],
        en: ["Two mutually perpendicular number lines", "Two parallel number lines", "A horizontal axis and a slanted line", "A circle and a straight line"],
      },
      answer: 0,
      explain: {
        "zh-CN": "横轴与纵轴互相垂直且都从原点出发。两条轴共同给平面上的点定下坐标。",
        "zh-TW": "橫軸與縱軸互相垂直且都從原點出發。兩條軸共同給平面上的點定下座標。",
        en: "The horizontal and vertical axes meet at right angles and both begin at the origin. Together they fix a coordinate for every point on the plane.",
      },
    },
    {
      id: "017-q2",
      stem: {
        "zh-CN": "点 \(P(3, -2)\) 位于哪个象限？",
        "zh-TW": "點 \(P(3, -2)\) 位於哪個象限？",
        en: "In which quadrant does the point (3, minus 2) lie?",
      },
      options: {
        "zh-CN": ["第一象限", "第二象限", "第三象限", "第四象限"],
        "zh-TW": ["第一象限", "第二象限", "第三象限", "第四象限"],
        en: ["The first quadrant", "The second quadrant", "The third quadrant", "The fourth quadrant"],
      },
      answer: 3,
      explain: {
        "zh-CN": "横坐标为正、纵坐标为负，落在右下方，即第四象限。符号组合直接对应象限。",
        "zh-TW": "橫座標為正、縱座標為負，落在右下方，即第四象限。符號組合直接對應象限。",
        en: "A positive first coordinate and a negative second place the point at the lower right, in the fourth quadrant. The pair of signs maps straight onto the quadrant.",
      },
    },
    {
      id: "017-q3",
      stem: {
        "zh-CN": "点 \(A(-2, 5)\) 关于 \(y\) 轴的对称点坐标是什么？",
        "zh-TW": "點 \(A(-2, 5)\) 關於 \(y\) 軸的對稱點座標是什麼？",
        en: "What are the coordinates of the reflection of the point minus 2, 5 across the y-axis?",
      },
      options: {
        "zh-CN": ["\((2, 5)\)", "\((-2, -5)\)", "\((5, -2)\)", "\((-5, 2)\)"],
        "zh-TW": ["\((2, 5)\)", "\((-2, -5)\)", "\((5, -2)\)", "\((-5, 2)\)"],
        en: ["2, 5", "Minus 2, minus 5", "5, minus 2", "Minus 5, 2"],
      },
      answer: 0,
      explain: {
        "zh-CN": "关于 \(y\) 轴对称只改变横坐标的符号，纵坐标保持不变，所以是 \((2, 5)\)。",
        "zh-TW": "關於 \(y\) 軸對稱只改變橫座標的符號，縱座標保持不變，所以是 \((2, 5)\)。",
        en: "Reflecting across the y-axis changes only the sign of the first coordinate and leaves the second untouched, giving 2, 5.",
      },
    },
    {
      id: "017-q4",
      stem: {
        "zh-CN": "视频强调「两条垂直线如何给平面定下坐标」，核心在什么？",
        "zh-TW": "影片強調「兩條垂直線如何給平面定下座標」，核心在什麼？",
        en: "What does the video identify as the core of how two perpendicular lines fix coordinates on a plane?",
      },
      options: {
        "zh-CN": ["两条线要等长", "两条线各自是一个独立的数轴，两次度量叠加就唯一确定了一个位置", "平面必须画得足够大", "坐标必须是整数"],
        "zh-TW": ["兩條線要等長", "兩條線各自是一個獨立的數軸，兩次度量疊加就唯一確定了一個位置", "平面必須畫得足夠大", "座標必須是整數"],
        en: ["The two lines must be equal in length", "Each line is an independent number line, and stacking two measurements determines a position uniquely", "The plane must be large enough", "Coordinates must be whole numbers"],
      },
      answer: 1,
      explain: {
        "zh-CN": "横向量一次、纵向量一次，两个数字共同锁定一个点。这是坐标最本质的机制。",
        "zh-TW": "橫向量一次、縱向量一次，兩個數字共同鎖定一個點。這是座標最本質的機制。",
        en: "Measure once across and once up, and two numbers together lock a point in place. This is the most essential mechanism behind coordinates.",
      },
    },
    {
      id: "017-q5",
      stem: {
        "zh-CN": "点 \(P(a, b)\) 关于原点对称的点的坐标是什么？",
        "zh-TW": "點 \(P(a, b)\) 關於原點對稱的點的座標是什麼？",
        en: "What are the coordinates of the point symmetric to (a, b) about the origin?",
      },
      options: {
        "zh-CN": ["\((a, b)\)", "\((-a, b)\)", "\((a, -b)\)", "\((-a, -b)\)"],
        "zh-TW": ["\((a, b)\)", "\((-a, b)\)", "\((a, -b)\)", "\((-a, -b)\)"],
        en: ["a, b", "Minus a, b", "a, minus b", "Minus a, minus b"],
      },
      answer: 3,
      explain: {
        "zh-CN": "原点对称需要横纵坐标同时变号，得到 \((-a, -b)\)。点落在相反方向上。",
        "zh-TW": "原點對稱需要橫縱座標同時變號，得到 \((-a, -b)\)。點落在相反方向上。",
        en: "Reflection about the origin flips the sign of both coordinates, giving minus a, minus b. The point lands in the opposite direction.",
      },
    },
    {
      id: "017-q6",
      stem: {
        "zh-CN": "在坐标系中，从原点到点 \(P(3, 4)\) 的距离是多少？",
        "zh-TW": "在座標系中，從原點到點 \(P(3, 4)\) 的距離是多少？",
        en: "In the coordinate plane, what is the distance from the origin to the point 3, 4?",
      },
      options: {
        "zh-CN": ["5", "7", "12", "25"],
        "zh-TW": ["5", "7", "12", "25"],
        en: ["5", "7", "12", "25"],
      },
      answer: 0,
      explain: {
        "zh-CN": "\(\sqrt{3^2 + 4^2} = \sqrt{25} = 5\)。坐标构成直角三角形，勾股定理在这里直接可用。",
        "zh-TW": "\(\sqrt{3^2 + 4^2} = \sqrt{25} = 5\)。座標構成直角三角形，勾股定理在這裡直接可用。",
        en: "The root of 9 plus 16 is the root of 25, which is 5. The coordinates form a right triangle, and the theorem on it applies directly.",
      },
    },
    {
      id: "017-q7",
      stem: {
        "zh-CN": "如果点 \(P(x, y)\) 在 \(x\) 轴上，那么它的坐标满足什么条件？",
        "zh-TW": "如果點 \(P(x, y)\) 在 \(x\) 軸上，那麼它的座標滿足什麼條件？",
        en: "If the point (x, y) lies on the x-axis, what condition does its coordinate satisfy?",
      },
      options: {
        "zh-CN": ["\(x = 0\)", "\(y = 0\)", "\(x = y\)", "\(x + y = 0\)"],
        "zh-TW": ["\(x = 0\)", "\(y = 0\)", "\(x = y\)", "\(x + y = 0\)"],
        en: ["x equals zero", "y equals zero", "x equals y", "x plus y equals zero"],
      },
      answer: 1,
      explain: {
        "zh-CN": "在 \(x\) 轴上意味着到 \(x\) 轴的距离为零，也就是纵坐标为 0。",
        "zh-TW": "在 \(x\) 軸上意味著到 \(x\) 軸的距離為零，也就是縱座標為 0。",
        en: "Lying on the x-axis means the distance to that axis is zero, which is exactly a second coordinate of zero.",
      },
    },
    {
      id: "017-q8",
      stem: {
        "zh-CN": "为什么视频把坐标系与数轴联系起来？",
        "zh-TW": "為什麼影片把座標系與數軸聯繫起來？",
        en: "Why does the video connect the coordinate plane to the number line?",
      },
      options: {
        "zh-CN": ["因为数轴更好画", "因为数轴是坐标系的雏形，加上第二条垂直的轴就得到平面", "因为两者毫无关系", "因为数轴可以表示坐标"],
        "zh-TW": ["因為數軸更好畫", "因為數軸是座標系的雛形，加上第二條垂直的軸就得到平面", "因為兩者毫無關係", "因為數軸可以表示座標"],
        en: ["Because the number line is easier to draw", "Because the number line is the embryo of the coordinate plane, and adding a second perpendicular axis completes it", "Because they are unrelated", "Because the number line can express coordinates"],
      },
      answer: 1,
      explain: {
        "zh-CN": "数轴解决一维定位，坐标系是在此之上的二维扩展。学过数轴，坐标系就是自然的延伸。",
        "zh-TW": "數軸解決一維定位，座標系是在此之上的二維擴展。學過數軸，座標系就是自然的延伸。",
        en: "The number line settles location in one dimension, and the coordinate plane is the two-dimensional extension of it. Once the line is known, the plane follows naturally.",
      },
    },
    {
      id: "017-q9",
      stem: {
        "zh-CN": "点 \(A(1, 2)\)、\(B(3, 6)\) 在同一条过原点的直线上吗？",
        "zh-TW": "點 \(A(1, 2)\)、\(B(3, 6)\) 在同一條過原點的直線上嗎？",
        en: "Do the points 1, 2 and 3, 6 lie on the same straight line through the origin?",
      },
      options: {
        "zh-CN": ["是，因为 \(2/1 = 6/3 = 2\)", "否，因为两点必须重合", "是，因为横坐标不同", "无法判断"],
        "zh-TW": ["是，因為 \(2/1 = 6/3 = 2\)", "否，因為兩點必須重合", "是，因為橫座標不同", "無法判斷"],
        en: ["Yes, because 2 over 1 equals 6 over 3", "No, because two points must coincide", "Yes, because the first coordinates differ", "It cannot be determined"],
      },
      answer: 0,
      explain: {
        "zh-CN": "两个点与原点共线，当且仅当它们的坐标比相等。这里都是 2，所以在直线 \(y = 2x\) 上。",
        "zh-TW": "兩個點與原點共線，當且僅當它們的座標比相等。這裡都是 2，所以在直線 \(y = 2x\) 上。",
        en: "Two points lie on a line through the origin exactly when their coordinate ratios agree. Here both ratios are 2, so both sit on the line y equals 2x.",
      },
    },
    {
      id: "017-q10",
      stem: {
        "zh-CN": "视频认为坐标系的发明解决了什么实际困难？",
        "zh-TW": "影片認為座標系的發明解決了什麼實際困難？",
        en: "What practical difficulty does the video say the invention of coordinates resolved?",
      },
      options: {
        "zh-CN": ["让图形更好看", "让「位置」这件事可以被精确描述、计算和交流", "让测量更方便", "让代数变得简单"],
        "zh-TW": ["讓圖形更好看", "讓「位置」這件事可以被精確描述、計算和交流", "讓測量更方便", "讓代數變得簡單"],
        en: ["It made figures prettier", "It made the business of position something that can be described precisely, computed and communicated", "It made measurement easier", "It made algebra simpler"],
      },
      answer: 1,
      explain: {
        "zh-CN": "在坐标出现之前，说「在这个位置」只能靠指点和比喻。数字让位置成为可以传递的信息。",
        "zh-TW": "在座標出現之前，說「在這個位置」只能靠指點和比喻。數字讓位置成為可以傳遞的資訊。",
        en: "Before coordinates, saying 'over here' could only be done by pointing and by metaphor. Numbers turned position into information that travels.",
      },
    }
];
