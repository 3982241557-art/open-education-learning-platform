module.exports = [
{
      id: "018-q1",
      stem: {
        "zh-CN": "对顶角的定义是什么？",
        "zh-TW": "對頂角的定義是什麼？",
        en: "What is the definition of vertical angles?",
      },
      options: {
        "zh-CN": ["两条直线相交时，不共用的两个角", "有公共顶点和公共边的两个角", "和为 180 度的两个角", "相等的两个角"],
        "zh-TW": ["兩條直線相交時，不共用的兩個角", "有公共頂點和公共邊的兩個角", "和為 180 度的兩個角", "相等的兩個角"],
        en: ["The two angles formed when two lines cross that share no side", "The two angles that share a vertex and a side", "Two angles that sum to 180 degrees", "Two angles of equal measure"],
      },
      answer: 0,
      explain: {
        "zh-CN": "对顶角由两条直线相交产生，形状像字母 X 的上下或左右那一对角，彼此对顶。",
        "zh-TW": "對頂角由兩條直線相交產生，形狀像字母 X 的上下或左右那一對角，彼此對頂。",
        en: "Vertical angles arise where two lines cross, forming the opposite pair of the X. Each stands opposite the other.",
      },
    },
    {
      id: "018-q2",
      stem: {
        "zh-CN": "如果一个对顶角是 70 度，它的对顶角是多少度？",
        "zh-TW": "如果一個對頂角是 70 度，它的對頂角是多少度？",
        en: "If one vertical angle measures 70 degrees, what does its opposite measure?",
      },
      options: {
        "zh-CN": ["70 度", "110 度", "35 度", "140 度"],
        "zh-TW": ["70 度", "110 度", "35 度", "140 度"],
        en: ["70 degrees", "110 degrees", "35 degrees", "140 degrees"],
      },
      answer: 0,
      explain: {
        "zh-CN": "对顶角相等。两块斜放的路牌上，一个角是 70 度，朝另一方向的角也是 70 度。",
        "zh-TW": "對頂角相等。兩塊斜放的路牌上，一個角是 70 度，朝另一方向的角也是 70 度。",
        en: "Vertical angles are equal. On two leaning signposts, the angle reading 70 degrees reads 70 degrees on the facing side too.",
      },
    },
    {
      id: "018-q3",
      stem: {
        "zh-CN": "邻补角和对顶角的关系是什么？",
        "zh-TW": "鄰補角和對頂角的關係是什麼？",
        en: "What is the relation between a linear pair and a vertical angle?",
      },
      options: {
        "zh-CN": ["两者都等于 90 度", "一对邻补角中，若一个是 \(\alpha\)，与它相邻的对顶角就是 \(180^\circ - \alpha\)", "两者恒相等", "两者互为倍数"],
        "zh-TW": ["兩者都等於 90 度", "一對鄰補角中，若一個是 \(\alpha\)，與它相鄰的對頂角就是 \(180^\circ - \alpha\)", "兩者恆相等", "兩者互為倍數"],
        en: ["Both are always 90 degrees", "In a linear pair, if one angle is alpha then the vertical angle adjacent to it is 180 degrees minus alpha", "They are always equal", "They are multiples of one another"],
      },
      answer: 1,
      explain: {
        "zh-CN": "邻补角和为 180 度，对顶角相等。两个性质合起来就能算出未知角。",
        "zh-TW": "鄰補角和為 180 度，對頂角相等。兩個性質合起來就能算出未知角。",
        en: "A linear pair sums to 180 degrees and vertical angles are equal. Together the two properties settle any unknown angle.",
      },
    },
    {
      id: "018-q4",
      stem: {
        "zh-CN": "视频用「后视镜旁的盲区」来比喻什么？",
        "zh-TW": "影片用「後視鏡旁的盲區」來比喻什麼？",
        en: "What does the video compare to the blind spot beside a rear-view mirror?",
      },
      options: {
        "zh-CN": ["对顶角看不见的一面", "相等的角总有一面被遮挡", "直角的特殊性", "平分线的性质"],
        "zh-TW": ["對頂角看不見的一面", "相等的角總有一面被遮擋", "直角的特殊性", "平分線的性質"],
        en: ["The unseen face of a vertical angle", "That one face of every pair of equal angles is hidden", "The special nature of right angles", "The properties of an angle bisector"],
      },
      answer: 0,
      explain: {
        "zh-CN": "垂直的路牌有一个角正对你，另一个角在背面。看不见的那一面同样真实存在。",
        "zh-TW": "垂直的路牌有一個角正對你，另一個角在背面。看不見的那一面同樣真實存在。",
        en: "Two leaning signposts show one angle facing you and the other turned away. The hidden side is just as real.",
      },
    },
    {
      id: "018-q5",
      stem: {
        "zh-CN": "两条直线相交形成的四个角中，若一个角是直角，则其余三个角各是多少？",
        "zh-TW": "兩條直線相交形成的四個角中，若一個角是直角，則其餘三個角各是多少？",
        en: "Two lines cross to form four angles. If one is a right angle, what are the other three?",
      },
      options: {
        "zh-CN": ["两个锐角一个钝角", "全都是直角", "三个钝角", "无法确定"],
        "zh-TW": ["兩個銳角一個鈍角", "全都是直角", "三個鈍角", "無法確定"],
        en: ["Two acute angles and one obtuse", "All right angles", "Three obtuse angles", "Indeterminate"],
      },
      answer: 1,
      explain: {
        "zh-CN": "对顶角相等，邻补角和为 180。直角的对顶角是直角，其余两个由邻补关系得 90。",
        "zh-TW": "對頂角相等，鄰補角和為 180。直角的對頂角是直角，其餘兩個由鄰補關係得 90。",
        en: "Vertical angles match and linear pairs sum to 180. The opposite of a right angle is a right angle, and the remaining two follow from the linear pair, giving 90.",
      },
    },
    {
      id: "018-q6",
      stem: {
        "zh-CN": "已知两条直线相交，其中一个角是 120 度，与它相邻的角是多少度？",
        "zh-TW": "已知兩條直線相交，其中一個角是 120 度，與它相鄰的角是多少度？",
        en: "Two lines cross and one angle measures 120 degrees. What does the angle adjacent to it measure?",
      },
      options: {
        "zh-CN": ["120 度", "60 度", "90 度", "30 度"],
        "zh-TW": ["120 度", "60 度", "90 度", "30 度"],
        en: ["120 degrees", "60 degrees", "90 degrees", "30 degrees"],
      },
      answer: 1,
      explain: {
        "zh-CN": "邻补角互补，\(180 - 120 = 60\) 度。相邻的两个角共成一条直线。",
        "zh-TW": "鄰補角互補，\(180 - 120 = 60\) 度。相鄰的兩個角共成一條直線。",
        en: "A linear pair is supplementary, so 180 minus 120 leaves 60 degrees. The two adjacent angles together make a straight line.",
      },
    },
    {
      id: "018-q7",
      stem: {
        "zh-CN": "对顶角为什么能够「看见看不见的一面」？",
        "zh-TW": "對頂角為什麼能夠「看見看不見的一面」？",
        en: "How is it that vertical angles let us see the side that faces away?",
      },
      options: {
        "zh-CN": ["因为对顶角更小", "因为对顶角相等，由看得见的那个就能推出看不见的那个", "因为对顶角是直角", "因为对顶角可以测量"],
        "zh-TW": ["因為對頂角更小", "因為對頂角相等，由看得見的那個就能推出看不見的那個", "因為對頂角是直角", "因為對頂角可以測量"],
        en: ["Because vertical angles are the smaller ones", "Because vertical angles are equal, so the one you can see determines the one you cannot", "Because vertical angles are right angles", "Because vertical angles can be measured"],
      },
      answer: 1,
      explain: {
        "zh-CN": "相等的性质让不可见的一侧可推。这是一种用可见推不可见的推理方式。",
        "zh-TW": "相等的性質讓不可見的一側可推。這是一種用可見推不可見的推理方式。",
        en: "The property of equality makes the hidden side deducible. This is a form of reasoning that reads the invisible from the visible.",
      },
    },
    {
      id: "018-q8",
      stem: {
        "zh-CN": "同位角、内错角、同旁内角属于哪种角的关系？",
        "zh-TW": "同位角、內錯角、同旁內角屬於哪種角的關係？",
        en: "Corresponding, alternate interior and co-interior angles are relations of what kind?",
      },
      options: {
        "zh-CN": ["两条直线被第三条直线所截形成的角", "两条直线相交形成的角", "同一个角的两条边", "三角形内部的角"],
        "zh-TW": ["兩條直線被第三條直線所截形成的角", "兩條直線相交形成的角", "同一個角的兩條邊", "三角形內部的角"],
        en: ["Angles formed where a third line cuts two others", "Angles formed where two lines cross", "The two sides of a single angle", "The interior angles of a triangle"],
      },
      answer: 0,
      explain: {
        "zh-CN": "这些角都由「截线」产生。认准哪两条是被截的直线、哪一条是截线，角的类型才判得准。",
        "zh-TW": "這些角都由「截線」產生。認準哪兩條是被截的直線、哪一條是截線，角的類型才判得準。",
        en: "All of them arise from a transversal. Identifying which two lines are cut and which does the cutting is what makes the classification reliable.",
      },
    },
    {
      id: "018-q9",
      stem: {
        "zh-CN": "两条直线相交，其中一个角是 35 度，它的对顶角是多少度？",
        "zh-TW": "兩條直線相交，其中一個角是 35 度，它的對頂角是多少度？",
        en: "Two lines cross and one angle measures 35 degrees. What is the measure of its vertical angle?",
      },
      options: {
        "zh-CN": ["35 度", "145 度", "70 度", "90 度"],
        "zh-TW": ["35 度", "145 度", "70 度", "90 度"],
        en: ["35 degrees", "145 degrees", "70 degrees", "90 degrees"],
      },
      answer: 0,
      explain: {
        "zh-CN": "对顶角相等，所以也是 35 度。这条性质在任何交点都成立。",
        "zh-TW": "對頂角相等，所以也是 35 度。這條性質在任何交點都成立。",
        en: "Vertical angles are equal, so it is 35 degrees as well. The property holds at every crossing.",
      },
    },
    {
      id: "018-q10",
      stem: {
        "zh-CN": "视频认为对顶角这个概念的核心价值在哪里？",
        "zh-TW": "影片認為對頂角這個概念的核心價值在哪裡？",
        en: "Where does the video locate the core value of the concept of vertical angles?",
      },
      options: {
        "zh-CN": ["方便记忆公式", "它把看不见的部分纳入推理，使角度问题可以被完整解决", "它让图形更好看", "它简化了计算"],
        "zh-TW": ["方便記憶公式", "它把看不見的部分納入推理，使角度問題可以被完整解決", "它讓圖形更好看", "它簡化了計算"],
        en: ["It makes a formula easier to remember", "It brings the unseen part into the reasoning, so that angle problems can be solved in full", "It makes the figure prettier", "It simplifies the arithmetic"],
      },
      answer: 1,
      explain: {
        "zh-CN": "只研究看得见的角，很多题会做不下去。这个概念把视野外的部分补齐了。",
        "zh-TW": "只研究看得見的角，很多題會做不下去。這個概念把視野外的部分補齊了。",
        en: "Working only with the angles in view leaves many problems out of reach. The concept completes the picture beyond the field of vision.",
      },
    }
];
