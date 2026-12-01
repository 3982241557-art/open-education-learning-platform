module.exports = [
{
      id: "019-q1",
      stem: {
        "zh-CN": "平行线最重要的判定性质是什么？",
        "zh-TW": "平行線最重要的判定性質是什麼？",
        en: "What is the most important defining property of parallel lines?",
      },
      options: {
        "zh-CN": ["它们长度相同", "它们永不相交", "它们互相垂直", "它们的角度是直角"],
        "zh-TW": ["它們長度相同", "它們永不相交", "它們互相垂直", "它們的角度是直角"],
        en: ["They are the same length", "They never meet", "They are perpendicular to each other", "They meet at right angles"],
      },
      answer: 1,
      explain: {
        "zh-CN": "在同一平面内永不相交的两条直线互相平行。这是全部性质的总源头。",
        "zh-TW": "在同一平面內永不相交的兩條直線互相平行。這是全部性質的總源頭。",
        en: "Two lines in the same plane that never meet are parallel. Every other property traces back to this one.",
      },
    },
    {
      id: "019-q2",
      stem: {
        "zh-CN": "两条平行线被第三条直线所截，同位角有什么关系？",
        "zh-TW": "兩條平行線被第三條直線所截，同位角有什麼關係？",
        en: "When a transversal cuts two parallel lines, what relation holds between corresponding angles?",
      },
      options: {
        "zh-CN": ["相等", "互补", "和为 180 度的余角", "没有关系"],
        "zh-TW": ["相等", "互補", "和為 180 度的餘角", "沒有關係"],
        en: ["They are equal", "They are supplementary", "They are complementary", "There is no relation"],
      },
      answer: 0,
      explain: {
        "zh-CN": "平行线被截，同位角相等。这是「平行」这一条件带来的直接结果。",
        "zh-TW": "平行線被截，同位角相等。這是「平行」這一條件帶來的直接結果。",
        en: "Corresponding angles formed by a transversal across parallel lines are equal. This follows directly from the condition of parallelism.",
      },
    },
    {
      id: "019-q3",
      stem: {
        "zh-CN": "视频提到用一根木杆量出地球周长，用的是什么原理？",
        "zh-TW": "影片提到用一根木桿量出地球周長，用的是什麼原理？",
        en: "Which principle does the video invoke in measuring the earth's circumference with a single rod?",
      },
      options: {
        "zh-CN": ["圆周率公式", "平行线与截线形成的角度关系在地球各处相同", "重心原理", "对称性"],
        "zh-TW": ["圓周率公式", "平行線與截線形成的角度關係在地球各處相同", "重心原理", "對稱性"],
        en: ["The formula for the circumference of a circle", "The angle relation between a parallel and a transversal is the same everywhere on the earth", "The principle of the centre of gravity", "Symmetry"],
      },
      answer: 1,
      explain: {
        "zh-CN": "把地球想成一个球面，水平放置的木杆在各处与经线的夹角相同。这个「处处相同」正是平行线性质。",
        "zh-TW": "把地球想成一個球面，水平放置的木桿在各處與經線的夾角相同。這個「處處相同」正是平行線性質。",
        en: "Treat the earth as a sphere: a rod held level meets every meridian at the same angle. That sameness everywhere is exactly the property of parallel lines.",
      },
    },
    {
      id: "019-q4",
      stem: {
        "zh-CN": "同旁内角与平行线的关系是什么？",
        "zh-TW": "同旁內角與平行線的關係是什麼？",
        en: "What is the relation between co-interior angles and parallel lines?",
      },
      options: {
        "zh-CN": ["相等", "互补", "互余", "无法判断"],
        "zh-TW": ["相等", "互補", "互餘", "無法判斷"],
        en: ["They are equal", "They are supplementary", "They are complementary", "It cannot be determined"],
      },
      answer: 1,
      explain: {
        "zh-CN": "两直线平行时，同旁内角互补，和为 180 度。这是判定平行线的重要依据。",
        "zh-TW": "兩直線平行時，同旁內角互補，和為 180 度。這是判定平行線的重要依據。",
        en: "When the lines are parallel the co-interior angles are supplementary, summing to 180 degrees. This is a standard test for parallelism.",
      },
    },
    {
      id: "019-q5",
      stem: {
        "zh-CN": "已知两条平行线被截，一对同位角中一个角是 70 度，同位角中的另一个是多少？",
        "zh-TW": "已知兩條平行線被截，一對同位角中一個角是 70 度，同位角中的另一個是多少？",
        en: "A transversal cuts two parallel lines and one of a pair of corresponding angles measures 70 degrees. What is the other?",
      },
      options: {
        "zh-CN": ["70 度", "110 度", "20 度", "140 度"],
        "zh-TW": ["70 度", "110 度", "20 度", "140 度"],
        en: ["70 degrees", "110 degrees", "20 degrees", "140 degrees"],
      },
      answer: 0,
      explain: {
        "zh-CN": "平行线被截，同位角相等，所以也是 70 度。同位角在截线的同一侧、同一位置。",
        "zh-TW": "平行線被截，同位角相等，所以也是 70 度。同位角在截線的同一側、同一位置。",
        en: "Corresponding angles across parallel lines are equal, so it too measures 70 degrees. They sit on the same side of the transversal in matching positions.",
      },
    },
    {
      id: "019-q6",
      stem: {
        "zh-CN": "内错角与同位角在图形位置上有什么区别？",
        "zh-TW": "內錯角與同位角在圖形位置上有什麼區別？",
        en: "How do alternate interior angles differ in position from corresponding angles?",
      },
      options: {
        "zh-CN": ["内错角在截线两侧，同位角在截线同侧", "内错角在截线同侧，同位角在截线两侧", "两者位置完全相同", "内错角都在两条平行线之间，同位角都在外侧"],
        "zh-TW": ["內錯角在截線兩側，同位角在截線同側", "內錯角在截線同側，同位角在截線兩側", "兩者位置完全相同", "內錯角都在兩條平行線之間，同位角都在外側"],
        en: ["Alternate interior angles fall on opposite sides of the transversal while corresponding angles fall on the same side", "Alternate interior angles fall on the same side and corresponding angles on opposite sides", "They occupy identical positions", "Alternate interior angles lie between the parallels and corresponding angles lie outside"],
      },
      answer: 0,
      explain: {
        "zh-CN": "内错角在两条平行线之间、截线两侧；同位角在截线同侧。位置决定名称。",
        "zh-TW": "內錯角在兩條平行線之間、截線兩側；同位角在截線同側。位置決定名稱。",
        en: "Alternate interior angles sit between the parallels on opposite sides of the transversal, whereas corresponding angles sit on the same side. Position determines the name.",
      },
    },
    {
      id: "019-q7",
      stem: {
        "zh-CN": "如果同旁内角之和是 180 度，可以得出什么结论？",
        "zh-TW": "如果同旁內角之和是 180 度，可以得出什麼結論？",
        en: "What follows when a pair of co-interior angles sums to 180 degrees?",
      },
      options: {
        "zh-CN": ["两直线垂直", "两直线平行", "两直线相交", "无法得出结论"],
        "zh-TW": ["兩直線垂直", "兩直線平行", "兩直線相交", "無法得出結論"],
        en: ["The lines are perpendicular", "The lines are parallel", "The lines intersect", "No conclusion follows"],
      },
      answer: 1,
      explain: {
        "zh-CN": "这是判定两直线平行的标准方法。条件充分，不必另行验证。",
        "zh-TW": "這是判定兩直線平行的標準方法。條件充分，不必另行驗證。",
        en: "This is the standard test for two lines being parallel. The condition is sufficient, and no further verification is needed.",
      },
    },
    {
      id: "019-q8",
      stem: {
        "zh-CN": "为什么视频认为「处处相同」是一个极有力量的性质？",
        "zh-TW": "為什麼影片認為「處處相同」是一個極有力量的性質？",
        en: "Why does the video regard the sameness everywhere as a remarkably powerful property?",
      },
      options: {
        "zh-CN": ["因为它看起来整齐", "因为局部的一致性可以推出全球的结论", "因为它测量方便", "因为它总是直角"],
        "zh-TW": ["因為它看起來整齊", "因為局部的一致性可以推出全球的結論", "因為它測量方便", "因為它總是直角"],
        en: ["Because it looks tidy", "Because consistency in one place licenses a conclusion about the whole", "Because it is convenient to measure", "Because it always yields right angles"],
      },
      answer: 1,
      explain: {
        "zh-CN": "在一处测出的角度，可以用来推断整个星球的形状。这是从局部到全局的推理。",
        "zh-TW": "在一處測出的角度，可以用來推斷整個星球的形狀。這是從局部到全局的推理。",
        en: "An angle measured in one place helps determine the shape of the whole planet. This is reasoning that travels from the local to the global.",
      },
    },
    {
      id: "019-q9",
      stem: {
        "zh-CN": "两条直线平行，内错角中的一个角是 100 度，另一个是多少度？",
        "zh-TW": "兩條直線平行，內錯角中的一個角是 100 度，另一個是多少度？",
        en: "Two lines are parallel and one of a pair of alternate interior angles measures 100 degrees. What does the other measure?",
      },
      options: {
        "zh-CN": ["100 度", "80 度", "50 度", "180 度"],
        "zh-TW": ["100 度", "80 度", "50 度", "180 度"],
        en: ["100 degrees", "80 degrees", "50 degrees", "180 degrees"],
      },
      answer: 0,
      explain: {
        "zh-CN": "平行线被截，内错角相等，所以也是 100 度。它们一个钝一个锐的说法只适用于非同位的情况。",
        "zh-TW": "平行線被截，內錯角相等，所以也是 100 度。它們一個鈍一個銳的說法只適用於非同位的情況。",
        en: "Alternate interior angles across parallel lines are equal, so it too measures 100 degrees. The claim that one is obtuse and one acute applies to a different pair.",
      },
    },
    {
      id: "019-q10",
      stem: {
        "zh-CN": "视频用什么来说明平行线在现实中无处不在？",
        "zh-TW": "影片用什麼來說明平行線在現實中無處不在？",
        en: "What does the video invoke to show that parallel lines are everywhere in the real world?",
      },
      options: {
        "zh-CN": ["铁轨", "经线与赤道", "书页边缘", "窗框"],
        "zh-TW": ["鐵軌", "經線與赤道", "書頁邊緣", "窗框"],
        en: ["Railway tracks", "Meridians and the equator", "The edges of a book", "Window frames"],
      },
      answer: 1,
      explain: {
        "zh-CN": "地球上的每条经线都是等距的平行线。它们之间的角度关系处处相同。",
        "zh-TW": "地球上的每條經線都是等距的平行線。它們之間的角度關係處處相同。",
        en: "Every meridian on the earth is a parallel line, equally spaced from its neighbours, and the angles among them are identical everywhere.",
      },
    }
];
