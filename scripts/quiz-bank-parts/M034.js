module.exports = [
  {
    id: "M034-q1",
    stem: { "zh-CN": "视频用 1.5 米杆子和影子测树高，核心依据是什么？", "zh-TW": "影片用 1.5 米桿子和影子測樹高，核心依據是什麼？", en: "Measuring a tree with a 1.5-metre pole and shadows rests on what?" },
    options: {
      "zh-CN": ["面积公式","相似三角形对应边成比例","勾股定理","圆周角定理"],
      "zh-TW": ["面積公式","相似三角形對應邊成比例","勾股定理","圓周角定理"],
      en: ["Area formula","Similar triangles with proportional sides","Pythagorean theorem","Inscribed angle theorem"],
    },
    answer: 1,
    explain: { "zh-CN": "树和杆都垂直地面、同一时刻太阳光平行，形成相等角，于是两个三角形相似，对应边按同一倍数缩放。", "zh-TW": "樹和桿都垂直地面、同一時刻太陽光平行，形成相等角，於是兩個三角形相似，對應邊按同一倍數縮放。", en: "Both stand perpendicular to the ground under parallel sunlight, giving equal angles; the triangles are similar and sides scale by the same factor." },
  },
  {
    id: "M034-q2",
    stem: { "zh-CN": "杆影 1 米、树影 8 米，1.5 米的杆推算出树高是多少？", "zh-TW": "桿影 1 米、樹影 8 米，1.5 米的桿推算出樹高是多少？", en: "Pole shadow 1 m, tree shadow 8 m, pole 1.5 m: what is the tree height?" },
    options: {
      "zh-CN": ["12 米","16 米","10 米","8 米"],
      "zh-TW": ["12 米","16 米","10 米","8 米"],
      en: ["12 m","16 m","10 m","8 m"],
    },
    answer: 0,
    explain: { "zh-CN": "8 ÷ 1 = 8 倍放大，1.5 × 8 = 12 米，视频正是这样换算的。", "zh-TW": "8 ÷ 1 = 8 倍放大，1.5 × 8 = 12 米，影片正是這樣換算的。", en: "An 8-fold enlargement: 1.5 × 8 = 12 metres, exactly as the video computes." },
  },
  {
    id: "M034-q3",
    stem: { "zh-CN": "用「两边和一角」判定相似时，有什么陷阱？", "zh-TW": "用「兩邊和一角」判定相似時，有什麼陷阱？", en: "What is the trap when judging similarity by two sides and one angle?" },
    options: {
      "zh-CN": ["角必须是直角","两边必须相等","角必须夹在两条已知边之间","不能用于三角形"],
      "zh-TW": ["角必須是直角","兩邊必須相等","角必須夾在兩條已知邊之間","不能用於三角形"],
      en: ["The angle must be a right angle","The two sides must be equal","The angle must lie between the two given sides","It cannot be used for triangles"],
    },
    answer: 2,
    explain: { "zh-CN": "视频说这个角必须死死卡在两条边的中间，一旦角跑到边外侧，形状就会彻底变形。", "zh-TW": "影片說這個角必須死死卡在兩條邊的中間，一旦角跑到邊外側，形狀就會徹底變形。", en: "The video says the angle must sit between the two sides; outside them, the shape deforms entirely." },
  },
  {
    id: "M034-q4",
    stem: { "zh-CN": "为什么树和杆都需要垂直于地面？", "zh-TW": "為什麼樹和桿都需要垂直於地面？", en: "Why must both the tree and the pole stand perpendicular to the ground?" },
    options: {
      "zh-CN": ["为了好看","为了影子更长","为了让它们各自的三角形都有一个直角，便于建立相似","为了让太阳移动"],
      "zh-TW": ["為了好看","為了影子更長","為了讓它們各自的三角形都有一個直角，便於建立相似","為了讓太陽移動"],
      en: ["For looks","To lengthen the shadows","So each triangle has a right angle, making similarity easy to establish","To move the sun"],
    },
    answer: 2,
    explain: { "zh-CN": "垂直地面保证各有一个直角，加上平行的太阳光带来的相等倾角，两组角相等就锁定了相似。", "zh-TW": "垂直地面保證各有一個直角，加上平行的太陽光帶來的相等傾角，兩組角相等就鎖定了相似。", en: "Perpendicularity gives each a right angle; with the equal slant from parallel sunlight, two equal angles lock in similarity." },
  },
  {
    id: "M034-q5",
    stem: { "zh-CN": "「形状被锁定」在相似三角形里意味着什么？", "zh-TW": "「形狀被鎖定」在相似三角形裡意味著什麼？", en: "What does 'the shape is locked' mean for similar triangles?" },
    options: {
      "zh-CN": ["角度会变化","所有边长按同一倍数同步缩放","所有边都相等","面积不变"],
      "zh-TW": ["角度會變化","所有邊長按同一倍數同步縮放","所有邊都相等","面積不變"],
      en: ["The angles change","All sides scale by the same factor","All sides are equal","The area is unchanged"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说只要凑齐两个相等的角，形状就彻底锁定，所有边长都按同一倍数同步缩放。", "zh-TW": "影片說只要湊齊兩個相等的角，形狀就徹底鎖定，所有邊長都按同一倍數同步縮放。", en: "With two equal angles the shape is fixed and every side scales by the same factor." },
  },
  {
    id: "M034-q6",
    stem: { "zh-CN": "投影仪为什么也用到相似三角形？", "zh-TW": "投影儀為什麼也用到相似三角形？", en: "Why does a projector involve similar triangles?" },
    options: {
      "zh-CN": ["胶片怕热","镜头是圆的","屏幕是白的","光线交叉穿过镜头，形成一对顶角相等的相似三角形"],
      "zh-TW": ["膠片怕熱","鏡頭是圓的","屏幕是白的","光線交叉穿過鏡頭，形成一對頂角相等的相似三角形"],
      en: ["Film fears heat","The lens is round","The screen is white","Light crosses through the lens, forming similar triangles with equal vertical angles"],
    },
    answer: 3,
    explain: { "zh-CN": "视频说光线交叉穿过镜头形成一对对顶角相等的相似三角形，距离拉远两百倍，3 厘米胶片就成了 6 米屏幕。", "zh-TW": "影片說光線交叉穿過鏡頭形成一對對頂角相等的相似三角形，距離拉遠兩百倍，3 厘米膠片就成了 6 米屏幕。", en: "Light crossing the lens forms similar triangles with equal vertical angles; at 200× the distance a 3-cm frame fills a 6-m screen." },
  },
  {
    id: "M034-q7",
    stem: { "zh-CN": "相似三角形与全等三角形的区别是什么？", "zh-TW": "相似三角形與全等三角形的區別是什麼？", en: "How do similar and congruent triangles differ?" },
    options: {
      "zh-CN": ["两者完全一样","全等只要求角相等","相似只保证形状相同、边长成比例；全等还要求边长完全相等","相似要求边长相等"],
      "zh-TW": ["兩者完全一樣","全等只要求角相等","相似只保證形狀相同、邊長成比例；全等還要求邊長完全相等","相似要求邊長相等"],
      en: ["They are identical","Congruent only requires equal angles","Similar keeps shape with proportional sides; congruent also requires equal sides","Similar requires equal sides"],
    },
    answer: 2,
    explain: { "zh-CN": "全等是相似比为 1 的特例；相似只锁定形状，边长按同一倍数缩放。", "zh-TW": "全等是相似比為 1 的特例；相似只鎖定形狀，邊長按同一倍數縮放。", en: "Congruence is similarity with ratio 1; similarity fixes the shape while sides scale." },
  },
  {
    id: "M034-q8",
    stem: { "zh-CN": "如果两次测量不在同一时刻做，太阳光不平行，会怎样？", "zh-TW": "如果兩次測量不在同一時刻做，太陽光不平行，會怎樣？", en: "What if the two measurements are not simultaneous, so sunlight is not parallel?" },
    options: {
      "zh-CN": ["树会变矮","没有影响","结果更准","影子倾角不同，相似关系不再成立，结果出错"],
      "zh-TW": ["樹會變矮","沒有影響","結果更準","影子傾角不同，相似關係不再成立，結果出錯"],
      en: ["The tree shrinks","No effect","The result gets more accurate","The shadow angles differ, similarity breaks, and the result is wrong"],
    },
    answer: 3,
    explain: { "zh-CN": "相似依赖相同的倾斜角，太阳位置变了，倾角就不同，比例推断便失真。", "zh-TW": "相似依賴相同的傾斜角，太陽位置變了，傾角就不同，比例推斷便失真。", en: "Similarity needs the same slant; a moved sun changes it and distorts the ratio." },
  },
  {
    id: "M034-q9",
    stem: { "zh-CN": "视频那句总结想传达的核心是什么？", "zh-TW": "影片那句總結想傳達的核心是什麼？", en: "What is the core of the video's closing line?" },
    options: {
      "zh-CN": ["只能用激光","大树无法测量","必须爬上去","只要角相等，摸不到的大树也能用一把短尺算清"],
      "zh-TW": ["只能用雷射","大樹無法測量","必須爬上去","只要角相等，摸不到的大樹也能用一把短尺算清"],
      en: ["Only a laser works","A big tree cannot be measured","You must climb it","With equal angles, even an untouchable tree yields to one short ruler"],
    },
    answer: 3,
    explain: { "zh-CN": "视频收尾说：只要找准相等的角度，哪怕连树枝都摸不到的大树，靠一把短尺也能算清高度。", "zh-TW": "影片收尾說：只要找準相等的角度，哪怕連樹枝都摸不到的大樹，靠一把短尺也能算清高度。", en: "It closes by saying that with equal angles, even an untouchable tree is measured with one short ruler." },
  },
  {
    id: "M034-q10",
    stem: { "zh-CN": "把「隔空测高」抽象出来，本质是在比较什么？", "zh-TW": "把「隔空測高」抽象出來，本質是在比較什麼？", en: "Abstracted, what does 'measuring from afar' really compare?" },
    options: {
      "zh-CN": ["两个体积","两个面积","两个形状相同的图形的对应边长之比","两个时间"],
      "zh-TW": ["兩個體積","兩個面積","兩個形狀相同的圖形的對應邊長之比","兩個時間"],
      en: ["Two volumes","Two areas","The ratio of matching sides of two similar figures","Two times"],
    },
    answer: 2,
    explain: { "zh-CN": "隔空测高就是用一个已知的小图形去度量一个未知的大图形，靠的正是相似形的对应边比例。", "zh-TW": "隔空測高就是一個已知的小圖形去度量一個未知的大圖形，靠的正是相似形的對應邊比例。", en: "It measures an unknown big figure with a known small one, relying on proportional corresponding sides." },
  },
];
