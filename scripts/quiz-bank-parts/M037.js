module.exports = [
  {
    id: "M037-q1",
    stem: { "zh-CN": "没影子时，视频用什么办法量古塔高度？", "zh-TW": "沒影子時，影片用什麼辦法量古塔高度？", en: "With no shadow, how does the video measure the old tower?" },
    options: {
      "zh-CN": ["视线测角配合相似或三角函数","直接爬上去","听声音","用尺子量照片"],
      "zh-TW": ["視線測角配合相似或三角函數","直接爬上去","聽聲音","用尺子量照片"],
      en: ["Sighting angles combined with similarity or trigonometry","Climb it","Listen to echoes","Measure a photo"],
    },
    answer: 0,
    explain: { "zh-CN": "视频说太阳不够用时，可以靠视线、镜子反射、位似等办法，绕开影子的限制。", "zh-TW": "影片說太陽不夠用時，可以靠視線、鏡子反射、位似等辦法，繞開影子的限制。", en: "When the sun will not cooperate, sighting lines, mirror reflections and homothety bypass the shadow." },
  },
  {
    id: "M037-q2",
    stem: { "zh-CN": "用镜子测高时，依据的物理规律是什么？", "zh-TW": "用鏡子測高時，依據的物理規律是什麼？", en: "What law underlies measuring with a mirror?" },
    options: {
      "zh-CN": ["万有引力","牛顿第一定律","入射角等于反射角","浮力定律"],
      "zh-TW": ["萬有引力","牛頓第一定律","入射角等於反射角","浮力定律"],
      en: ["Gravity","Newton's first law","Angle of incidence equals angle of reflection","Buoyancy"],
    },
    answer: 2,
    explain: { "zh-CN": "镜面反射使入射角等于反射角，配合两个竖直物体，得到一对相似的直角三角形。", "zh-TW": "鏡面反射使入射角等於反射角，配合兩個豎直物體，得到一對相似的直角三角形。", en: "Specular reflection equates the angles, and with two vertical objects gives a pair of similar right triangles." },
  },
  {
    id: "M037-q3",
    stem: { "zh-CN": "位似图形与相似三角形的关系是什么？", "zh-TW": "位似圖形與相似三角形的關係是什麼？", en: "How do homothetic figures relate to similar triangles?" },
    options: {
      "zh-CN": ["两者无关","位似是带一个固定中心的相似，边界对应点连线过交点","位似只适用于圆","位似一定全等"],
      "zh-TW": ["兩者無關","位似是帶一個固定中心的相似，邊界對應點連線過交點","位似只適用於圓","位似一定全等"],
      en: ["Unrelated","Homothety is similarity with a fixed centre, matching points aligned through it","Only for circles","Homothety is always congruent"],
    },
    answer: 1,
    explain: { "zh-CN": "视频说把塔缩放到笔尖大小就是位似，对应点都在从中心出发的放射线上。", "zh-TW": "影片說把塔縮放到筆尖大小就是位似，對應點都在從中心出發的放射線上。", en: "Shrinking the tower to pen-tip size is homothety: matching points lie on rays from the centre." },
  },
  {
    id: "M037-q4",
    stem: { "zh-CN": "没有影子又隔着围墙时，为什么视线法更可靠？", "zh-TW": "沒有影子又隔著圍牆時，為什麼視線法更可靠？", en: "Why is the sighting method more reliable with no shadow and a wall in between?" },
    options: {
      "zh-CN": ["它不需要眼睛","它靠声音","它只依赖角度与距离，不依赖地��上的影子","它能穿过围墙"],
      "zh-TW": ["它不需要眼睛","它靠聲音","它只依賴角度與距離，不依賴地面上的影子","它能穿過圍牆"],
      en: ["It needs no eyes","It uses sound","It relies only on angles and distances, not on a ground shadow","It passes through walls"],
    },
    answer: 2,
    explain: { "zh-CN": "影子会被围墙切断，而视线法靠角度和水平距离即可，不受地面遮挡影响。", "zh-TW": "影子會被圍牆切斷，而視線法靠角度和水平距離即可，不受地面遮擋影響。", en: "A wall cuts the shadow, but angles plus horizontal distance do not depend on ground access." },
  },
  {
    id: "M037-q5",
    stem: { "zh-CN": "用仰角 θ 和到塔的水平距离 d，塔高公式是什么？", "zh-TW": "用仰角 θ 和到塔的水平距離 d，塔高公式是什麼？", en: "With elevation angle θ and horizontal distance d, what is the height?" },
    options: {
      "zh-CN": ["d·tanθ","d/cosθ","d·sinθ","d·θ"],
      "zh-TW": ["d·tanθ","d/cosθ","d·sinθ","d·θ"],
      en: ["d·tanθ","d/cosθ","d·sinθ","d·θ"],
    },
    answer: 0,
    explain: { "zh-CN": "视线、竖直高和水平距离构成直角三角形，tanθ = 高/水平距离，所以高 = d·tanθ。", "zh-TW": "視線、豎直高和水平距離構成直角三角形，tanθ = 高/水平距離，所以高 = d·tanθ。", en: "Sight line, height and distance form a right triangle: tanθ = height/d, so height = d·tanθ." },
  },
  {
    id: "M037-q6",
    stem: { "zh-CN": "如果测量者眼睛离地有高度，塔高要怎么修正？", "zh-TW": "如果測量者眼睛離地有高度，塔高要怎麼修正？", en: "If the observer's eye is above the ground, how is the height corrected?" },
    options: {
      "zh-CN": ["加上眼睛高度","乘以眼睛高度","不用管","减去眼睛高度"],
      "zh-TW": ["加上眼睛高度","乘以眼睛高度","不用管","減去眼睛高度"],
      en: ["Add the eye height","Multiply by it","Ignore it","Subtract the eye height"],
    },
    answer: 0,
    explain: { "zh-CN": "视线测出的只是从眼睛到塔顶的部分，真正的塔高还要加回眼睛到地面的高度。", "zh-TW": "視線測出的只是從眼睛到塔頂的部分，真正的塔高還要加回眼睛到地面的高度。", en: "The sighting gives only the part above eye level, so add the eye's height back to get the full height." },
  },
  {
    id: "M037-q7",
    stem: { "zh-CN": "为什么古塔高度不能靠单一阴影法直接得到？", "zh-TW": "為什麼古塔高度不能靠單一陰影法直接得到？", en: "Why can't a single shadow method just give the tower height?" },
    options: {
      "zh-CN": ["塔太高","没有太阳、没有平地、又被围墙挡住，影子不可用","尺子不够长","阴影太短"],
      "zh-TW": ["塔太高","沒有太陽、沒有平地、又被圍牆擋住，影子不可用","尺子不夠長","陰影太短"],
      en: ["The tower is too tall","No sun, no flat ground, blocked by walls, so the shadow is unusable","The ruler is too short","The shadow is too short"],
    },
    answer: 1,
    explain: { "zh-CN": "影子的前提是有阳光、有平地，而现实里这些条件往往不成立，所以要想别的办法。", "zh-TW": "影子的前提是有陽光、有平地，而現實裡這些條件往往不成立，所以要想別的辦法。", en: "The shadow needs sun and flat ground, which reality often denies, so alternatives are required." },
  },
  {
    id: "M037-q8",
    stem: { "zh-CN": "位似法里「中心」的作用是什么？", "zh-TW": "位似法裡「中心」的作用是什麼？", en: "What does the centre do in the homothety method?" },
    options: {
      "zh-CN": ["让原图和像的对应点都在同一条过中心的直线上","保证全等","确定颜色","测量重量"],
      "zh-TW": ["讓原圖和像的對應點都在同一條過中心的直線上","保證全等","確定顏色","測量重量"],
      en: ["It puts matching points of figure and image on the same rays through it","It guarantees congruence","It sets the colour","It measures weight"],
    },
    answer: 0,
    explain: { "zh-CN": "位似中心是缩放的发源地，对应点沿从中心出发的放射线一一对应，比例恒定。", "zh-TW": "位似中心是縮放的發源地，對應點沿從中心出發的放射線一一對應，比例恆定。", en: "The centre is the origin of scaling; matching points lie on its rays with a constant ratio." },
  },
  {
    id: "M037-q9",
    stem: { "zh-CN": "这几种测高方法共同的核心思想是什么？", "zh-TW": "這幾種測高方法共同的核心思想是什麼？", en: "What core idea do all these methods share?" },
    options: {
      "zh-CN": ["用更长的尺子","多次平均","凭经验估计","把无法直接测量的高度转化可测的角度和距离"],
      "zh-TW": ["用更長的尺子","多次平均","憑經驗估計","把無法直接測量的高度轉化可測的角度和距離"],
      en: ["Use a longer ruler","Average repeats","Guess from experience","Turn an unmeasurable height into measurable angles and distances"],
    },
    answer: 3,
    explain: { "zh-CN": "无论影子、镜子还是视线，本质都是用可测的量去推算不可直接触及的高度。", "zh-TW": "無論影子、鏡子還是視線，本質都是用可測的量去推算不可直接觸及的高度。", en: "Shadow, mirror or sighting all infer an inaccessible height from quantities you can measure." },
  },
  {
    id: "M037-q10",
    stem: { "zh-CN": "从「没影子」到「隔空量塔」，这节课最能说明什么？", "zh-TW": "從「沒影子」到「隔空量塔」，這節課最能說明什麼？", en: "From 'no shadow' to 'measuring across space', what does the lesson best show?" },
    options: {
      "zh-CN": ["塔无法测量","限制条件变了，但几何工具能灵活替换","只能等有太阳","方法越多越乱"],
      "zh-TW": ["塔無法測量","限制條件變了，但幾何工具能靈活替換","只能等有太陽","方法越多越亂"],
      en: ["The tower cannot be measured","Constraints change, but geometric tools can be swapped flexibly","Just wait for sun","More methods mean more chaos"],
    },
    answer: 1,
    explain: { "zh-CN": "同一次测高任务，影子没了就换镜子、换视线、换位似，体现的是工具的灵活性。", "zh-TW": "同一次測高任務，影子沒了就換鏡子、換視線、換位似，體現的是工具的靈活性。", en: "For one task you swap shadow for mirror, sighting or homothety, showing how flexible the tools are." },
  },
];
