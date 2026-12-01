module.exports = [
{
      id: "012-q1",
      stem: {
        "zh-CN": "配方法要处理的一般形式是什么？",
        "zh-TW": "配方法要處理的一般形式是什麼？",
        en: "What general form does completing the square address?",
      },
      options: {
        "zh-CN": ["\(x^2 + bx + c\)", "\(x^3 + c\)", "\(ax + b\)", "\(x^2 - b^2\)"],
        "zh-TW": ["\(x^2 + bx + c\)", "\(x^3 + c\)", "\(ax + b\)", "\(x^2 - b^2\)"],
        en: ["x squared plus bx plus c", "x cubed plus c", "ax plus b", "x squared minus b squared"],
      },
      answer: 0,
      explain: {
        "zh-CN": "视频处理的是含一次项的二次式。目标是把一次项消化掉，让式子变成完全平方。",
        "zh-TW": "影片處理的是含一次項的二次式。目標是把一次項消化掉，讓式子變成完全平方。",
        en: "The video works with quadratic expressions carrying a linear term. The aim is to absorb that term and leave a perfect square.",
      },
    },
    {
      id: "012-q2",
      stem: {
        "zh-CN": "配方时补上的那一块是什么？",
        "zh-TW": "配方時補上的那一塊是什麼？",
        en: "What is the piece added when completing the square?",
      },
      options: {
        "zh-CN": ["\(b\)", "\(b^2\)", "\((b/2)^2\)", "\(c\)"],
        "zh-TW": ["\(b\)", "\(b^2\)", "\((b/2)^2\)", "\(c\)"],
        en: ["b", "b squared", "the square of b over 2", "c"],
      },
      answer: 2,
      explain: {
        "zh-CN": "补上的是 \((b/2)^2 = b^2/4\)。它恰好填满那个缺角，让边长 \(x + b/2\) 的正方形闭合。",
        "zh-TW": "補上的是 \((b/2)^2 = b^2/4\)。它恰好填滿那個缺角，讓邊長 \(x + b/2\) 的正方形閉合。",
        en: "The added piece is the square of b over 2, which is b squared over 4. It fills the missing corner exactly, closing a square of side x plus b over 2.",
      },
    },
    {
      id: "012-q3",
      stem: {
        "zh-CN": "为什么视频用「几何面积」来讲配方？",
        "zh-TW": "為什麼影片用「幾何面積」來講配方？",
        en: "Why does the video teach completing the square through geometric area?",
      },
      options: {
        "zh-CN": ["因为面积比代数更简单", "因为补上缺角这件事在几何上一眼可见，代数符号只是它的翻译", "因为几何不需要计算", "因为代数无法表达配方"],
        "zh-TW": ["因為面積比代數更簡單", "因為補上缺角這件事在幾何上一眼可見，代數符號只是它的翻譯", "因為幾何不需要計算", "因為代數無法表達配方"],
        en: ["Because area is simpler than algebra", "Because filling a missing corner is visible at a glance in geometry, and the algebraic notation is merely its translation", "Because geometry involves no computation", "Because algebra cannot express completion"],
      },
      answer: 1,
      explain: {
        "zh-CN": "先看清缺的那一块有多大，再把它翻译成 \(b^2/4\)。理解的顺序很重要。",
        "zh-TW": "先看清缺的那一塊有多大，再把它翻譯成 \(b^2/4\)。理解的順序很重要。",
        en: "First see how large the missing corner is, then translate it into b squared over 4. The order of understanding matters.",
      },
    },
    {
      id: "012-q4",
      stem: {
        "zh-CN": "把 \(x^2 + 6x\) 配成完全平方，结果是什么？",
        "zh-TW": "把 \(x^2 + 6x\) 配成完全平方，結果是什麼？",
        en: "What is x squared plus 6x when written as a perfect square?",
      },
      options: {
        "zh-CN": ["\((x + 3)^2\)", "\((x + 6)^2\)", "\((x - 3)^2\)", "\((x + 3)^2 - 9\)"],
        "zh-TW": ["\((x + 3)^2\)", "\((x + 6)^2\)", "\((x - 3)^2\)", "\((x + 3)^2 - 9\)"],
        en: ["The square of x plus 3", "The square of x plus 6", "The square of x minus 3", "The square of x plus 3, minus 9"],
      },
      answer: 0,
      explain: {
        "zh-CN": "6 的一半是 3，补上 9，所以 \(x^2 + 6x = (x + 3)^2 - 9\)。等式右边才是完全平方形式。",
        "zh-TW": "6 的一半是 3，補上 9，所以 \(x^2 + 6x = (x + 3)^2 - 9\)。等式右邊才是完全平方形式。",
        en: "Half of 6 is 3, and adding 9 gives x squared plus 6x equals the square of x plus 3, minus 9. Only the right side is a perfect square.",
      },
    },
    {
      id: "012-q5",
      stem: {
        "zh-CN": "为什么说「补角」的动作让式子变得更结构化？",
        "zh-TW": "為什麼說「補角」的動作讓式子變得更結構化？",
        en: "Why does adding the corner piece make the expression more structured?",
      },
      options: {
        "zh-CN": ["因为式子变短了", "因为原本分散的两项被整合成一个可开方的整体，结构信息就此显性化", "因为数值变大了", "因为可以直接算出答案"],
        "zh-TW": ["因為式子變短了", "因為原本分散的兩項被整合成一個可開方的整體，結構資訊就此顯性化", "因為數值變大了", "因為可以直接算出答案"],
        en: ["Because the expression grows shorter", "Because two scattered terms are consolidated into a single square-rootable whole, making the structure explicit", "Because the value grows larger", "Because the answer can be read off directly"],
      },
      answer: 1,
      explain: {
        "zh-CN": "补角之后，式子里藏着的对称结构显露出来。方法的收益在于结构，与数值无关。",
        "zh-TW": "補角之後，式子裡藏著的對稱結構顯露出來。方法的收益在於結構，與數值無關。",
        en: "After the corner is filled, the symmetry hidden in the expression comes to light. The gain of the method is structural rather than numerical.",
      },
    },
    {
      id: "012-q6",
      stem: {
        "zh-CN": "配方法在解一元二次方程中有什么作用？",
        "zh-TW": "配方法在解一元二次方程中有什麼作用？",
        en: "What role does completing the square play in solving quadratic equations?",
      },
      options: {
        "zh-CN": ["它把二次方程化为一元一次方程", "它把二次方程变成关于平方的简单结构，从而可以直接开方求根", "它保证方程一定有整数解", "它用来验证答案"],
        "zh-TW": ["它把二次方程化為一元一次方程", "它把二次方程變成關於平方的簡單結構，從而可以直接開方求根", "它保證方程一定有整數解", "它用來驗證答案"],
        en: ["It reduces a quadratic to a linear equation", "It reshapes the quadratic into a simple structure in the square, so roots can be read off directly", "It guarantees integer solutions", "It serves to verify answers"],
      },
      answer: 1,
      explain: {
        "zh-CN": "配方之后方程两边都是完全平方，开方就得到根。这是求根公式的来源。",
        "zh-TW": "配方之後方程兩邊都是完全平方，開方就得到根。這是求根公式的來源。",
        en: "Once both sides are perfect squares, taking square roots yields the roots directly. This is where the quadratic formula comes from.",
      },
    },
    {
      id: "012-q7",
      stem: {
        "zh-CN": "如果 \(x^2 + 4x + 1 = 0\)，配方后应该等于什么？",
        "zh-TW": "如果 \(x^2 + 4x + 1 = 0\)，配方後應該等於什麼？",
        en: "If x squared plus 4x plus 1 equals zero, what does the completed-square form give?",
      },
      options: {
        "zh-CN": ["\((x + 2)^2 = 3\)", "\((x + 2)^2 = 5\)", "\((x + 4)^2 = 15\)", "\((x - 2)^2 = 3\)"],
        "zh-TW": ["\((x + 2)^2 = 3\)", "\((x + 2)^2 = 5\)", "\((x + 4)^2 = 15\)", "\((x - 2)^2 = 3\)"],
        en: ["The square of x plus 2 equals 3", "The square of x plus 2 equals 5", "The square of x plus 4 equals 15", "The square of x minus 2 equals 3"],
      },
      answer: 0,
      explain: {
        "zh-CN": "4 的一半是 2，补上 4，方程变成 \((x + 2)^2 = 3\)。开方即得两个根。",
        "zh-TW": "4 的一半是 2，補上 4，方程變成 \((x + 2)^2 = 3\)。開方即得兩個根。",
        en: "Half of 4 is 2, and adding 4 turns the equation into the square of x plus 2 equals 3. Taking square roots then yields the two roots.",
      },
    },
    {
      id: "012-q8",
      stem: {
        "zh-CN": "视频认为配方法体现了一种什么样的思维方式？",
        "zh-TW": "影片認為配方法體現了一種什麼樣的思維方式？",
        en: "What way of thinking does the video see completing the square as embodying?",
      },
      options: {
        "zh-CN": ["追求最快路径", "面对不完整的结构时主动补全缺失部分，让问题变得可解", "追求计算量最小", "依赖计算器"],
        "zh-TW": ["追求最快路徑", "面對不完整的結構時主動補全缺失部分，讓問題變得可解", "追求計算量最小", "依賴計算器"],
        en: ["Pursuing the fastest route", "Actively completing a deficient structure so that the problem becomes solvable", "Minimising the amount of arithmetic", "Deferring to a calculator"],
      },
      answer: 1,
      explain: {
        "zh-CN": "视频把补角讲成一种主动的结构干预：先看出缺了什么，再把它补上。这与现实中的问题修补是同一种思路。",
        "zh-TW": "影片把補角講成一種主動的結構干預：先看出缺了什麼，再把它補上。這與現實中的問題修補是同一種思路。",
        en: "The video treats filling the corner as an active intervention on structure: spot what is missing, then supply it. This is the same thinking that repairs problems in the real world.",
      },
    },
    {
      id: "012-q9",
      stem: {
        "zh-CN": "把 \(x^2 - 8x\) 配成完全平方，需要补上多少？",
        "zh-TW": "把 \(x^2 - 8x\) 配成完全平方，需要補上多少？",
        en: "How much must be added to x squared minus 8x to complete the square?",
      },
      options: {
        "zh-CN": ["4", "16", "64", "8"],
        "zh-TW": ["4", "16", "64", "8"],
        en: ["4", "16", "64", "8"],
      },
      answer: 1,
      explain: {
        "zh-CN": "8 的一半是 4，平方得 16。补上 16 后得到 \((x - 4)^2\)。",
        "zh-TW": "8 的一半是 4，平方得 16。補上 16 後得到 \((x - 4)^2\)。",
        en: "Half of 8 is 4, and squaring gives 16. Adding 16 produces the square of x minus 4.",
      },
    },
    {
      id: "012-q10",
      stem: {
        "zh-CN": "配方补上的那一块，为什么有时在等式两边要「一加一减」？",
        "zh-TW": "配方補上的那一塊，為什麼有時在等式兩邊要「一加一減」？",
        en: "Why is the added piece sometimes added to one side and subtracted from the other?",
      },
      options: {
        "zh-CN": ["为了好看", "为了让等式保持成立，同时把目标式变成完全平方", "为了减少计算量", "为了让 x 变大"],
        "zh-TW": ["為了好看", "為了讓等式保持成立，同時把目標式變成完全平方", "為了減少計算量", "為了讓 x 變大"],
        en: ["For appearance", "To keep the equation true while turning the target expression into a perfect square", "To cut down the arithmetic", "To make x larger"],
      },
      answer: 1,
      explain: {
        "zh-CN": "一加一减是等量变形，两边差值不变。这样才能在保持平衡的前提下改造式子。",
        "zh-TW": "一加一減是等量變形，兩邊差值不變。這樣才能在保持平衡的前提下改造式子。",
        en: "Adding one and subtracting the other is an equivalent transformation, leaving the difference between the sides intact. It is what allows the expression to be reshaped while the balance holds.",
      },
    }
];
