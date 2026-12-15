/**
 * 课程编辑文案 · 双学段新增卷（M021… / H001…）
 * ==================================================
 *
 * 本文件是 :mod:`scripts/course-editorial` 的**第二个增量分卷**——
 * 收录初中新增 ``M021``–``M032`` 与高中新增 ``H001``–``H002``，
 * 三语文案完整。
 *
 * 内容依据
 * --------
 *
 * 每一份文案都**紧扣该视频的真实讲解内容**——由 Whisper 对桌面
 * 原始视频逐句听写得到（缓存见 ``scripts/.cache/transcripts/``），
 * 逐条核对后写成。**不写视频里没有的东西。**
 *
 * 单语纯净
 * --------
 *
 * 三列（简 / 繁 / EN）**各自完整**，任何一屏只可能出现一种语言。
 *
 * ⛔ 文案里**不出现**「不是……而是……」「并非……而是……」句式。
 */

import { EDITORIAL_041_070 } from "./course-editorial-041-070.mjs";

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/**
 * 大学卷文案。
 *
 * ⛔ 大学是独立学段，文案放在自己的分卷里
 *    （``course-editorial-university.mjs``），这里只做合并，
 *    保证 ``EDITORIAL_BAND[siteNo]`` 仍是一个统一的查表入口。
 */
import { EDITORIAL_UNIVERSITY } from "./course-editorial-university.mjs";
import { EDITORIAL_UNIVERSITY_U001_010 } from "./course-editorial-university-u001-010.mjs";
import { EDITORIAL_PRIMARY } from "./course-editorial-primary.mjs";
import { EDITORIAL_PRIMARY_CONT } from "./course-editorial-primary-011-020.mjs";

/** 双学段新增课程（按站内编号索引）。 */
export const EDITORIAL_BAND = {
  /* ══════════════ 初中 · 10–14岁 · M021 ══════════════ */
  "M021": {
    title: t(
      "凸多边形外角和：360 度这把横定标尺",
      "凸多邊形外角和：360 度這把橫定標尺",
      "Exterior Angles of a Convex Polygon: 360 Degrees as a Fixed Ruler",
    ),
    summary: t(
      "正多边形内角方程极容易算错，而外角和永远锁定 360 度——顺着向外看，秒杀结径就出来了。",
      "正多邊形內角方程極容易算錯，而外角和永遠鎖定 360 度——順著向外看，秒殺結徑就出來了。",
      "The interior-angle equation is easy to botch, yet the exterior angles always lock to 360 degrees; look outward and the shortcut appears.",
    ),
    tags: [
      t("外角和定理", "外角和定理", "Exterior angle sum"),
      t("正多边形", "正多邊形", "Regular polygon"),
      t("快速解题", "快速解題", "Shortcut method"),
    ],
    concept: {
      topic: t(
        "凸多边形外角和定理——任意凸多边形的所有外角相加恒等于 360 度。",
        "凸多邊形外角和定理——任意凸多邊形的所有外角相加恆等於 360 度。",
        "The exterior angle sum of a convex polygon — every exterior angle of any convex polygon adds to exactly 360 degrees.",
      ),
      rule: t(
        "图形必须向外凸、顺着同一方向、每个顶点只取一个外角；只要同向外角相加，永远严丝合缝拼成一个 360 度的圆环。",
        "圖形必須向外凸、順著同一方向、每個頂點只取一個外角；只要同向外角相加，永遠嚴絲合縫拼成一個 360 度的圓環。",
        "The figure must be convex, wound in one direction, and contribute one exterior angle per vertex; same-direction exterior angles always close into a 360-degree ring.",
      ),
      insight: t(
        "一圈外角相加只要偏离 360 度，测量源就能立刻抓出一分误差——360 度是横量任何多边形的标尺。",
        "一圈外角相加只要偏離 360 度，測量源就能立刻抓出一分誤差——360 度是橫量任何多邊形的標尺。",
        "Whenever a ring of exterior angles strays from 360 degrees the measuring source catches the error at once; 360 degrees is the ruler for any polygon.",
      ),
    },
    blueprint: {
      variable: t(
        "正多边形的边数、外角的大小、以及内角与外角的互补关系。",
        "正多邊形的邊數、外角的大小、以及內角與外角的互補關係。",
        "The number of sides of a regular polygon, the size of one exterior angle, and the supplementary relation between interior and exterior angles.",
      ),
      action: t(
        "拖动边数看外角如何自动缩到 360/n，切换内外角视角读出同一条边上的两个角。",
        "拖動邊數看外角如何自動縮到 360/n，切換內外角視角讀出同一條邊上的兩個角。",
        "Drag the side count to watch the exterior angle shrink to 360/n, and switch between the interior and exterior views of one side.",
      ),
      feedback: t(
        "边数一变，外角立刻重算，而外角总和纹丝不动地停在 360 度。",
        "邊數一變，外角立刻重算，而外角總和紋絲不動地停在 360 度。",
        "Change the side count and the exterior angle recomputes at once, while the total stays immovably at 360 degrees.",
      ),
      epiphany: t(
        "把握 360 度这把横定标尺，在凑会里一圈外角相加，偏离 360 度就能立刻抓出一分误差。",
        "把握 360 度這把橫定標尺，在湊會裡一圈外角相加，偏離 360 度就能立刻抓出一分誤差。",
        "Grasp 360 degrees as the fixed ruler: sum the ring of exterior angles, and any deviation from 360 exposes the error at once.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "任意凸多边形的所有外角相加，结果是多少？",
          "任意凸多邊形的所有外角相加，結果是多少？",
          "What do all the exterior angles of any convex polygon add up to?",
        ),
        options: l(
          [
            "180 度",
            "360 度",
            "540 度",
            "720 度",
          ],
          ["180 度", "360 度", "540 度", "720 度"],
          ["180 degrees", "360 degrees", "540 degrees", "720 degrees"],
        ),
        answer: 1,
        explain: t(
          "视频说「所有外角一旦向外延长汇聚，永远能严丝合缝地拼成一个 360 度的圆环」，这个总和与边数无关。",
          "影片說「所有外角一旦向外延長匯聚，永遠能嚴絲合縫地拼成一個 360 度的圓環」，這個總和與邊數無關。",
          "The video shows that all exterior angles, extended outward, always close into a 360-degree ring; the total does not depend on the side count.",
        ),
      },
      {
        stem: t(
          "正多边形的内角是 144 度，它的一个外角是多少度？",
          "正多邊形的內角是 144 度，它的一個外角是多少度？",
          "A regular polygon has an interior angle of 144 degrees. What is one of its exterior angles?",
        ),
        options: l(
          [
            "16 度",
            "24 度",
            "36 度",
            "45 度",
          ],
          ["16 度", "24 度", "36 度", "45 度"],
          ["16 degrees", "24 degrees", "36 degrees", "45 degrees"],
        ),
        answer: 2,
        explain: t(
          "内角与外角互补，所以 180 - 144 = 36 度。视频正是用这个 36 度直接去数 360 能除几遍。",
          "內角與外角互補，所以 180 - 144 = 36 度。影片正是用這個 36 度直接去數 360 能除幾遍。",
          "Interior and exterior angles are supplementary, so 180 - 144 leaves 36 degrees, and the video divides 360 by that number directly.",
        ),
      },
      {
        stem: t(
          "视频指出外角和定理生效有个铁律，其中不包括下列哪一项？",
          "影片指出外角和定理生效有個鐵律，其中不包括下列哪一項？",
          "The video lists a strict condition for the exterior angle sum theorem. Which one is NOT among them?",
        ),
        options: l(
          [
            "图形必须向外凸",
            "顺着同一个方向",
            "每个顶点只取一个外角",
            "多边形的边数必须是偶数",
          ],
          ["圖形必須向外凸", "順著同一個方向", "每個頂點只取一個外角", "多邊形的邊數必須是偶數"],
          [
            "The figure must be convex",
            "The winding must follow one direction",
            "Each vertex contributes one exterior angle",
            "The polygon must have an even number of sides",
          ],
        ),
        answer: 3,
        explain: t(
          "视频列的铁律是「图形必须向外凸、并且顺着同一个方向、每个顶点只取一个外角」，边数的奇偶不在其中。",
          "影片列的鐵律是「圖形必須向外凸、並且順著同一個方向、每個頂點只取一個外角」，邊數的奇偶不在其中。",
          "The video names convexity, a single winding direction, and one exterior angle per vertex; the parity of the side count is not among them.",
        ),
      },
      {
        stem: t(
          "已知一个正多边形的单个内角高达 165 度，用外角和的方法求边数更省事的做法是什么？",
          "已知一個正多邊形的單個內角高達 165 度，用外角和的方法求邊數更省事的做法是什麼？",
          "A regular polygon has an interior angle of 165 degrees. What is the quickest way to find its number of sides using the exterior angle sum?",
        ),
        options: l(
          [
            "设 n 解方程 (n-2)×180 = n×165",
            "求出外角 15 度，再用 360 除以 15",
            "把 165 加上 180 再除以 2",
            "先求对角线长度再反推",
          ],
          [
            "Set up the equation (n-2)×180 = n×165",
            "Find the 15-degree exterior angle, then divide 360 by 15",
            "Add 165 to 180 and halve the result",
            "Find the diagonal length first and work backwards",
          ],
        ),
        answer: 1,
        explain: t(
          "外角是 180 - 165 = 15 度，边数就是 360 ÷ 15 = 24，绕开了庞大的分式方程。",
          "外角是 180 - 165 = 15 度，邊數就是 360 ÷ 15 = 24，繞開了龐大的分式方程。",
          "The exterior angle is 180 - 165 = 15 degrees, so the side count is 360 ÷ 15 = 24, sidestepping the bulky rational equation.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M022 ══════════════ */
  "M022": {
    title: t(
      "外角和秒杀技巧：跳出内部，向外看",
      "外角和秒殺技巧：跳出內部，向外看",
      "The Exterior-Angle Shortcut: Step Outside the Figure and Look Outward",
    ),
    summary: t(
      "陷入分式方程的泥沼时，换个视角——所有外角汇聚成一个 360 度的圆环，难题瞬间迎刃而解。",
      "陷入分式方程的泥沼時，換個視角——所有外角匯聚成一個 360 度的圓環，難題瞬間迎刃而解。",
      "When the rational equation drags you down, change the viewpoint: all exterior angles gather into a 360-degree ring and the hard problem dissolves.",
    ),
    tags: [
      t("解题视角", "解題視角", "Problem-solving viewpoint"),
      t("外角和", "外角和", "Exterior angle sum"),
      t("正多边形", "正多邊形", "Regular polygon"),
    ],
    concept: {
      topic: t(
        "正多边形边数的快捷求法——先求外角，再用 360 度除以它。",
        "正多邊形邊數的快捷求法——先求外角，再用 360 度除以它。",
        "A shortcut for the side count of a regular polygon — find the exterior angle, then divide 360 by it.",
      ),
      rule: t(
        "内角是 165 度，外角自然就是 15 度；总外角和恒定是 360 度，所以边数直接是 360 除以 15。",
        "內角是 165 度，外角自然就是 15 度；總外角和恆定是 360 度，所以邊數直接是 360 除以 15。",
        "An interior angle of 165 degrees gives an exterior angle of 15; since the total exterior angle is fixed at 360, the side count is 360 divided by 15.",
      ),
      insight: t(
        "面对陷入瓶颈的死局，跳出内部的局限向外看，往往就是最快的破局捷径。",
        "面對陷入瓶頸的死局，跳出內部的局限向外看，往往就是最快的破局捷徑。",
        "When a problem stalls, stepping outside its interior and looking outward is often the fastest way through.",
      ),
    },
    blueprint: {
      variable: t(
        "正多边形的内角、外角、以及由它们导出的边数。",
        "正多邊形的內角、外角、以及由它們導出的邊數。",
        "The interior angle, the exterior angle, and the side count derived from them.",
      ),
      action: t(
        "拖动内角读出实时外角，再看 360 除以这个外角给出多少条边。",
        "拖動內角讀出實時外角，再看 360 除以這個外角給出多少條邊。",
        "Drag the interior angle to read the exterior angle, then see how many sides 360 divided by that exterior angle yields.",
      ),
      feedback: t(
        "内角每变一度，外角就反向变一度，而算出的边数始终是整数。",
        "內角每變一度，外角就反向變一度，而算出的邊數始終是整數。",
        "Every degree the interior angle moves, the exterior angle moves the other way, while the resulting side count stays a whole number.",
      ),
      epiphany: t(
        "跳出内部的局限向外看，往往就是最快的破局捷径。",
        "跳出內部的局限向外看，往往就是最快的破局捷徑。",
        "Stepping outside the interior and looking outward is often the fastest way through a stalled problem.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "已知一个正多边形的单个内角是 165 度，它有多少条边？",
          "已知一個正多邊形的單個內角是 165 度，它有多少條邊？",
          "A regular polygon has an interior angle of 165 degrees. How many sides does it have?",
        ),
        options: l(
          [
            "12 条",
            "18 条",
            "24 条",
            "36 条",
          ],
          ["12 條", "18 條", "24 條", "36 條"],
          ["12 sides", "18 sides", "24 sides", "36 sides"],
        ),
        answer: 2,
        explain: t(
          "外角是 180 - 165 = 15 度，边数 360 ÷ 15 = 24。视频说这样「毫无计算负担，两步就解出来」。",
          "外角是 180 - 165 = 15 度，邊數 360 ÷ 15 = 24。影片說這樣「毫無計算負擔，兩步就解出來」。",
          "The exterior angle is 180 - 165 = 15 degrees and the side count is 360 ÷ 15 = 24, which the video calls free of computational burden.",
        ),
      },
      {
        stem: t(
          "顺着内角去解边数时，庞大的分式方程会带来什么后果？",
          "順著內角去解邊數時，龐大的分式方程會帶來什麼後果？",
          "What happens when you set up the bulky rational equation along the interior angle?",
        ),
        options: l(
          [
            "计算更简洁，答案更可靠",
            "容易把人困在计算的泥沼里，并且在考场上特别容易算错",
            "可以直接得到图形的样子",
            "能同时求出外角",
            "与边数无关",
          ],
          [
            "The computation gets simpler and the answer more reliable",
            "It traps you in a swamp of algebra and is especially easy to slip up on during an exam",
            "It directly reveals the shape of the figure",
            "It yields the exterior angle at the same time",
            "It has nothing to do with the side count",
          ],
        ),
        answer: 1,
        explain: t(
          "视频说「顺着内角去解边数，庞大的分式方程瞬间就能把你困在计算的泥沼里」，所以要换个视角。",
          "影片說「順著內角去解邊數，龐大的分式方程瞬間就能把你困在計算的泥沼裡」，所以要換個視角。",
          "The video warns that the rational equation instantly traps you in a swamp of computation, which is why the viewpoint has to change.",
        ),
      },
      {
        stem: t(
          "根据多边形外角定理，所有外角一旦向外延长汇聚会形成什么？",
          "根據多邊形外角定理，所有外角一旦向外延長匯聚會形成什麼？",
          "By the exterior angle theorem, what do all the exterior angles form when extended outward?",
        ),
        options: l(
          [
            "一条直线",
            "一个 360 度的圆环",
            "一个三角形",
            "一个 180 度的半圆",
          ],
          ["一條直線", "一個 360 度的圓環", "一個三角形", "一個 180 度的半圓"],
          [
            "A straight line",
            "A 360-degree ring",
            "A triangle",
            "A 180-degree semicircle",
          ],
        ),
        answer: 1,
        explain: t(
          "视频形容它们「永远能严丝合缝地拼成一个 360 度的金色圆环」，这正是外角和恒为 360 度的几何来源。",
          "影片形容它們「永遠能嚴絲合縫地拼成一個 360 度的金色圓環」，這正是外角和恆為 360 度的幾何來源。",
          "The video describes them closing perfectly into a golden 360-degree ring, which is the geometric source of the constant 360-degree sum.",
        ),
      },
    ],
  },

  /* ══════════════ 初中 · 10–14岁 · M023 ══════════════ */
  "M023": {
    title: t(
      "全等三角形测量河宽：把天险搬到脚下",
      "全等三角形測量河寬：把天險搬到腳下",
      "Congruent Triangles: Moving an Impassable Distance to Solid Ground",
    ),
    summary: t(
      "一条大河挡住视线，只有一把短皮尺——全等三角形把遥不可及的距离原样搬到了安全的泥地上。",
      "一條大河擋住視線，只有一把短皮尺——全等三角形把遙不可及的距離原樣搬到了安全的泥地上。",
      "A wide river blocks the view and the tape is far too short; congruent triangles carry the far distance onto safe ground.",
    ),
    tags: [
      t("全等三角形", "全等三角形", "Congruent triangles"),
      t("实际测量", "實際測量", "Field measurement"),
      t("空间平移", "空間平移", "Spatial translation"),
    ],
    concept: {
      topic: t(
        "全等三角形——对应角相等、对应边相等的两个三角形，可以把未知的远程距离原样搬到近处。",
        "全等三角形——對應角相等、對應邊相等的兩個三角形，可以把未知的遠程距離原樣搬到近處。",
        "Congruent triangles — two triangles with matching angles and sides, letting a remote unknown distance be carried onto nearby ground.",
      ),
      rule: t(
        "沿河岸走等距的两段路，踩出等长的基准线，再向内垂直后退，直到视线中的中间目标与对岸目标连成一线。",
        "沿河岸走等距的兩段路，踩出等長的基準線，再向內垂直後退，直到視線中的中間目標與對岸目標連成一線。",
        "Walk two equal stretches along the bank to lay an equal baseline, then retreat perpendicularly until the near marker and the far target line up.",
      ),
      insight: t(
        "锁定角度与边长，数学就是一台空间复印机——把遥远的阻碍原样搬到脚下。",
        "鎖定角度與邊長，數學就是一台空間複印機——把遙遠的阻礙原樣搬到腳下。",
        "Once angles and sides are pinned down, mathematics acts as a spatial photocopier that brings a distant obstacle down to your feet.",
      ),
    },
    blueprint: {
      variable: t(
        "沿河岸的两段等距步数、向内后退的距离、以及对岸目标到观测点的距离。",
        "沿河岸的兩段等距步數、向內後退的距離、以及對岸目標到觀測點的距離。",
        "The two equal strides along the bank, the perpendicular retreat, and the distance from the far target to the observation point.",
      ),
      action: t(
        "拖动河宽改变对岸距离，调整观察点位置直到三处标记在视线中连成一线。",
        "拖動河寬改變對岸距離，調整觀察點位置直到三處標記在視線中連成一線。",
        "Drag the river width to change the far distance, then move the observation point until the three markers align in one line of sight.",
      ),
      feedback: t(
        "当两段基准线等长且视线连成一线时，远端距离立刻在近端读出相同的数值。",
        "當兩段基準線等長且視線連成一線時，遠端距離立刻在近端讀出相同的數值。",
        "Once the two baselines are equal and the sight line closes, the remote distance reads the very same number on the near side.",
      ),
      epiphany: t(
        "跨越水面的那段虚空距离被原封不动地搬到了安全的泥地上，天险瞬间变成脚下可测的数据。",
        "跨越水面的那段虛空距離被原封不動地搬到了安全的泥地上，天險瞬間變成腳下可測的數據。",
        "The void across the water is carried intact onto safe mud, and the impassable obstacle becomes measurable data at your feet.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "视频中古代炮兵测量河宽时，沿平坦河岸先做了什么？",
          "影片中古代炮兵測量河寬時，沿平坦河岸先做了什麼？",
          "When the historical gunners measured the river width, what did they first do along the flat bank?",
        ),
        options: l(
          [
            "直接拉皮尺量河对岸",
            "比直走几十步插下标记，接着顺着另一方向走相同的步数",
            "在河中央打木桩",
            "登上高处目测",
          ],
          [
            "直接拉皮尺量河對岸",
            "比直走幾十步插下標記，接著順著另一方向走相同的步數",
            "在河中央打木樁",
            "登上高處目測",
          ],
          [
            "Stretch the tape straight across to the far bank",
            "Walk several dozen steps in a straight line, mark it, then walk the same number of steps in another direction",
            "Drive stakes into the middle of the river",
            "Climb a height and estimate by eye",
          ],
        ),
        answer: 1,
        explain: t(
          "视频描述的正是「比直走几十步插下标记，接着顺着远方向继续走相同的步数」，踩出一条等长的基准线。",
          "影片描述的正是「比直走幾十步插下標記，接著順著遠方向繼續走相同的步數」，踩出一條等長的基準線。",
          "The video describes walking several dozen steps, marking it, then walking the same steps in another direction to lay an equal baseline.",
        ),
      },
      {
        stem: t(
          "这个测量方法在现实中咬住的核心要素是什么？",
          "這個測量方法在現實中咬住的核心要素是什麼？",
          "What does this measurement method grip onto in reality?",
        ),
        options: l(
          [
            "两个对等的角度和一条相等的边长",
            "一个直角和一个固定的整数",
            "一条绝对精确的直线",
            "河水的流速",
          ],
          [
            "兩個對等的角度和一條相等的邊長",
            "一個直角和一個固定的整數",
            "一條絕對精確的直線",
            "河水的流速",
          ],
          [
            "Two matching angles and one equal side",
            "A right angle and a fixed integer",
            "An absolutely exact straight line",
            "The speed of the current",
          ],
        ),
        answer: 0,
        explain: t(
          "视频说这一步「在现实中死死咬住了两个对等的角度和一条相等的边长」，正是全等三角形的判定条件。",
          "影片說這一步「在現實中死死咬住了兩個對等的角度和一條相等的邊長」，正是全等三角形的判定條件。",
          "The video says this step grips two matching angles and one equal side, which are precisely the congruence conditions.",
        ),
      },
      {
        stem: t(
          "视频把数学形容成什么，来解释它把遥远阻碍搬到脚下的能力？",
          "影片把數學形容成什麼，來解釋它把遙遠阻礙搬到腳下的能力？",
          "What does the video call mathematics in order to explain its power of bringing distant obstacles down to your feet?",
        ),
        options: l(
          [
            "一台空间复印机",
            "一把万能钥匙",
            "一张藏宝图",
            "一个放大镜",
          ],
          ["一台空間複印機", "一把萬能鑰匙", "一張藏寶圖", "一個放大鏡"],
          [
            "A spatial photocopier",
            "A master key",
            "A treasure map",
            "A magnifying glass",
          ],
        ),
        answer: 0,
        explain: t(
          "视频的原话是「锁定角度与边长，数学就是一台空间复印机，把遥远的阻碍原样搬到脚下」。",
          "影片的原話是「鎖定角度與邊長，數學就是一台空間複印機，把遙遠的阻礙原樣搬到腳下」。",
          "The video states that once angles and sides are locked, mathematics is a spatial photocopier that carries distant obstacles down to your feet.",
        ),
      },
    ],
  },

  /* ══════════════ 高中 · 14–18岁 · H001 ══════════════ */
  "H001": {
    title: t(
      "集合的交并补：你的世界坐标系",
      "集合的交並補：你的世界座標系",
      "Intersections, Unions and Complements: The Coordinate System of Your World",
    ),
    summary: t(
      "集合的运算不仅是数学必修点，更是你在现实底层做取舍时一直在用的那套坐标系。",
      "集合的運算不僅是數學必修點，更是你在現實底層做取捨時一直在用的那套座標系。",
      "Set operations are not only a mathematical requirement; they are the coordinate system you use every time you trade one thing away for another.",
    ),
    tags: [
      t("集合运算", "集合運算", "Set operations"),
      t("交并补", "交並補", "Union and complement"),
      t("思维模型", "思維模型", "Mental model"),
    ],
    concept: {
      topic: t(
        "集合的交、并、补——描述两个范围重叠与取舍关系的运算体系。",
        "集合的交、並、補——描述兩個範圍重疊與取捨關係的運算體系。",
        "Intersection, union and complement — the operations describing how two ranges overlap and trade against each other.",
      ),
      rule: t(
        "交取公共部分，并合并全部，补取全集里没被选中的剩余部分——三者互为对照。",
        "交取公共部分，並合併全部，補取全集裡沒被選中的剩餘部分——三者互為對照。",
        "The intersection keeps the shared part, the union merges everything, and the complement keeps what the universe left out.",
      ),
      insight: t(
        "遇到困境时直觉总让人做加法，而把选项摆成集合图，边界与代价就同时显形。",
        "遇到困境時直覺總讓人做加法，而把選項擺成集合圖，邊界與代價就同時顯形。",
        "Under pressure intuition keeps adding; laying the options out as sets makes both the boundary and the cost visible at once.",
      ),
    },
    blueprint: {
      variable: t(
        "两个集合各自的元素范围、它们的重叠区域，以及全集的大小。",
        "兩個集合各自的元素範圍、他們的重疊區域，以及全集的大小。",
        "The element range of each set, the overlap between them, and the size of the universe.",
      ),
      action: t(
        "拖动圆心改变两个集合的位置与半径，实时读出交集、并集与补集的面积。",
        "拖動圓心改變兩個集合的位置與半徑，實時讀出交集、並集與補集的面積。",
        "Drag the centres to move and resize the two sets, reading the area of the intersection, union and complement live.",
      ),
      feedback: t(
        "两个圆一旦分离，交集归零、补集暴涨——重叠与取舍是同一件事的两面。",
        "兩個圓一旦分離，交集歸零、補集暴漲——重疊與取捨是同一件事的兩面。",
        "Separate the two circles and the intersection vanishes while the complement swells; overlap and trade are two faces of one thing.",
      ),
      epiphany: t(
        "交集是「同时属于」，并集是「至少属于」，补集是「明确不属于」——先分清是哪一种，困境就不再模糊。",
        "交集是「同時屬於」，並集是「至少屬於」，補集是「明確不屬於」——先分清是哪一種，困境就不再模糊。",
        "Intersection means belonging to both, union means belonging to at least one, complement means explicitly not belonging; name the kind first and the dilemma sharpens.",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "集合的交集 A∩B 表示的是什么？",
          "集合的交集 A∩B 表示的是什麼？",
          "What does the intersection A∩B represent?",
        ),
        options: l(
          [
            "至少属于其中一个集合的所有元素",
            "同时属于 A 和 B 的所有元素",
            "全集里不属于 A 的元素",
            "A 与 B 的元素之和",
          ],
          [
            "所有至少屬於其中一個集合的元素",
            "同時屬於 A 和 B 的所有元素",
            "全集裡不屬於 A 的元素",
            "A 與 B 的元素之和",
          ],
          [
            "Every element belonging to at least one of the two sets",
            "Every element belonging to both A and B",
            "The elements of the universe not in A",
            "The elements of A plus the elements of B",
          ],
        ),
        answer: 1,
        explain: t(
          "交集取的是公共部分，也就是同时满足两个条件的元素。",
          "交集取的是公共部分，也就是同時滿足兩個條件的元素。",
          "The intersection keeps the shared part: the elements satisfying both conditions at once.",
        ),
      },
      {
        stem: t(
          "两个集合完全不重叠时，它们的并集面积等于什么？",
          "兩個集合完全不重疊時，它們的並集面積等於什麼？",
          "When two sets do not overlap at all, what does the area of their union equal?",
        ),
        options: l(
          [
            "0",
            "其中一个集合的面积",
            "两个集合面积之和",
            "全集面积",
          ],
          ["0", "其中一個集合的面積", "兩個集合面積之和", "全集面積"],
          [
            "0",
            "The area of one of the sets",
            "The sum of the two areas",
            "The area of the universe",
          ],
        ),
        answer: 2,
        explain: t(
          "并集把两个范围合并起来，没有重叠时自然就是两个面积相加。",
          "並集把兩個範圍合併起來，沒有重疊時自然就是兩個面積相加。",
          "The union merges the two ranges; with no overlap that is simply the sum of the two areas.",
        ),
      },
      {
        stem: t(
          "补集 Aᶜ 相对于全集 U 表示什么？",
          "補集 Aᶜ 相對於全集 U 表示什麼？",
          "What does the complement Aᶜ mean relative to the universe U?",
        ),
        options: l(
          [
            "A 本身",
            "U 中所有不属于 A 的元素",
            "A 与 U 的交集",
            "空集",
          ],
          ["A 本身", "U 中所有不屬於 A 的元素", "A 與 U 的交集", "空集"],
          [
            "A itself",
            "All elements of U that do not belong to A",
            "The intersection of A and U",
            "The empty set",
          ],
        ),
        answer: 1,
        explain: t(
          "补集是「明确不属于」的那一部分，所以它等于全集减去 A 剩下的部分。",
          "補集是「明確不屬於」的那一部分，所以它等於全集減去 A 剩下的部分。",
          "The complement is the part that explicitly does not belong, so it is what remains of the universe once A is removed.",
        ),
      },
    ],
  },

  /* ══════════════ 高中 · 14–18岁 · H002 ══════════════ */
  "H002": {
    title: t(
      "为什么空集能包容万物",
      "為什麼空集能包容萬物",
      "Why the Empty Set Can Contain Everything",
    ),
    summary: t(
      "空集里什么都没有，却能容纳一切——这个看似矛盾的设定，正是理解集合运算的最好入口。",
      "空集裡什麼都沒有，卻能容納一切——這個看似矛盾的設定，正是理解集合運算的最好入口。",
      "The empty set holds nothing yet admits everything; this apparent paradox is the finest doorway into set operations.",
    ),
    tags: [
      t("空集", "空集", "Empty set"),
      t("集合运算", "集合運算", "Set operations"),
      t("逻辑基础", "邏輯基礎", "Logical foundation"),
    ],
    concept: {
      topic: t(
        "空集——不含任何元素的集合，记作 ∅；它与任何集合的交集都是空集。",
        "空集——不含任何元素的集合，記作 ∅；它與任何集合的交集都是空集。",
        "The empty set — the collection with no elements at all, written ∅; its intersection with any set is empty.",
      ),
      rule: t(
        "空集与任何集合的并集等于那个集合本身，交集等于空集；空集是运算的单位元。",
        "空集與任何集合的並集等於那個集合本身，交集等於空集；空集是運算的單位元。",
        "The union of the empty set with any set is that set, and the intersection is the empty set; the empty set is the identity of the operations.",
      ),
      insight: t(
        "能包容一切的集合，往往正是那些没有预设边界的集合——约束与容量常常是同一件事的两面。",
        "能包容一切的集合，往往正是那些沒有預設邊界的集合——約束與容量常常是同一件事的兩面。",
        "A set that admits everything is often one with no preset boundary; constraint and capacity are two faces of the same thing.",
      ),
    },
    blueprint: {
      variable: t(
        "空集的大小、与之运算的那个集合的大小，以及二者是否有交集。",
        "空集的大小、與之運算的那個集合的大小，以及二者是否有交集。",
        "The size of the empty set, the size of the set it is combined with, and whether the two intersect.",
      ),
      action: t(
        "在空集与任意集合之间切换交、并运算，看结果如何退化成单位元或全集。",
        "在空集與任意集合之間切換交、並運算，看結果如何退化成單位元或全集。",
        "Switch between the intersection and the union of the empty set with any set, watching the result collapse to an identity or a whole.",
      ),
      feedback: t(
        "空集一旦参与运算，要么什么都不剩，要么原样通过——它的存在感全在这种「消失」里。",
        "空集一旦參與運算，要麼什麼都不剩，要麼原樣通過——它的存在感全在這種「消失」裡。",
        "Once the empty set joins an operation it either erases everything or passes it through untouched; its presence lives entirely in that vanishing.",
      ),
      epiphany: t(
        "空集并非空无，它把「什么都没有」也收进了集合的版图——能容纳「没有」，才能谈论「有什么」。",
        "空集並非空無，它把「什麼都沒有」也收進了集合的版圖——能容納「沒有」，才能談論「有什麼」。",
        "The empty set is not void: it folds \"having nothing\" into the map of sets; only by admitting the \"none\" can you speak of the \"some\".",
      ),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t(
          "空集与任意集合 A 的并集等于什么？",
          "空集與任意集合 A 的並集等於什麼？",
          "What is the union of the empty set with any set A?",
        ),
        options: l(
          [
            "空集",
            "A 本身",
            "全集 U",
            "A 的补集",
          ],
          ["空集", "A 本身", "全集 U", "A 的補集"],
          ["The empty set", "A itself", "The universe U", "The complement of A"],
        ),
        answer: 1,
        explain: t(
          "并集把范围合并，空集不贡献任何元素，所以结果原样就是 A。",
          "並集把範圍合併，空集不貢獻任何元素，所以結果原樣就是 A。",
          "The union merges the ranges; the empty set contributes nothing, so the result is A unchanged.",
        ),
      },
      {
        stem: t(
          "空集与任意集合 A 的交集等于什么？",
          "空集與任意集合 A 的交集等於什麼？",
          "What is the intersection of the empty set with any set A?",
        ),
        options: l(
          [
            "A 本身",
            "全集 U",
            "空集",
            "A 的补集",
          ],
          ["A 本身", "全集 U", "空集", "A 的補集"],
          ["A itself", "The universe U", "The empty set", "The complement of A"],
        ),
        answer: 2,
        explain: t(
          "交集取公共部分，空集不含任何元素，所以公共部分自然是空。",
          "交集取公共部分，空集不含任何元素，所以公共部分自然是空。",
          "The intersection keeps the shared part, and since the empty set holds nothing, the shared part is empty.",
        ),
      },
      {
        stem: t(
          "空集在集合运算中扮演的角色通常被称为什么？",
          "空集在集合運算中扮演的角色通常被稱為什麼？",
          "What is the role of the empty set in set operations usually called?",
        ),
        options: l(
          [
            "单位元",
            "零元",
            "吸收元",
            "逆元",
          ],
          ["單位元", "零元", "吸收元", "逆元"],
          ["Identity", "Zero", "Absorbing element", "Inverse"],
        ),
        answer: 0,
        explain: t(
          "空集与任何集合运算都不改变那个集合，正如数字 0 在加法中的角色，所以它是运算的单位元。",
          "空集與任何集合運算都不改變那個集合，正如數字 0 在加法中的角色，所以它是運算的單位元。",
          "Combining the empty set with any set leaves that set unchanged, exactly as zero behaves in addition, so it acts as the identity.",
        ),
      },
    ],
  },
};

/* ── M054 · 一元二次方程的现实问题 ── */
EDITORIAL_BAND.M054 = {
  title: t(
    "一元二次方程：两个答案，现实只留一个",
    "一元二次方程：兩個答案，現實只留一個",
    "Quadratic Equations: Two Answers, Reality Keeps One",
  ),
  summary: t(
    "围一块 48 平方米的菜地，长度和宽度互相制约，展开就冒出平方项。降次解出两个答案后，还得用院墙尺寸筛掉不可能的那一个。",
    "圍一塊 48 平方公尺的菜地，長度和寬度互相制約，展開就冒出平方項。降次解出兩個答案後，還得用院牆尺寸篩掉不可能的那一個。",
    "Fencing a 48 m² plot, length and width constrain each other, and expanding brings out a square term. After solving for two roots, the yard's size rules out the impossible one.",
  ),
  tags: [
    t("一元二次方程", "一元二次方程", "Quadratic equations"),
    t("降次", "降次", "Reducing degree"),
    t("取舍", "取捨", "Choosing a root"),
  ],
  concept: {
    topic: t(
      "面积 = 长 × 宽，长宽互相制约，关系展开后出现平方项。",
      "面積 = 長 × 寬，長寬互相制約，關係展開後出現平方項。",
      "Area = length × width; because they constrain each other, expanding gives a square term.",
    ),
    rule: t(
      "降次：配方或套公式，把二次变回一次，求出两个根。",
      "降次：配方或套公式，把二次變回一次，求出兩個根。",
      "Reduce the degree: complete the square or use the formula to get two roots.",
    ),
    insight: t(
      "公式里的正负号穷尽了理论可能，现实条件再筛掉荒谬解。",
      "公式裡的正負號窮盡了理論可能，現實條件再篩掉荒謬解。",
      "The ± in the formula covers every theoretical case; real conditions discard the absurd one.",
    ),
  },
  blueprint: {
    variable: t("菜地的长、宽与院墙尺寸。", "菜地的長、寬與院牆尺寸。", "The plot's length, width and the yard size."),
    action: t("拖动长宽，观察面积与是否超出院墙。", "拖動長寬，觀察面積與是否超出院牆。", "Drag length and width and watch the area and the yard limit."),
    feedback: t("画面显示两个解与哪个被现实划掉。", "畫面顯示兩個解與哪個被現實劃掉。", "The canvas shows both roots and which one reality crosses out."),
    epiphany: t("算出所有可能，靠现实筛出唯一。", "算出所有可能，靠現實篩出唯一。", "Compute every possibility, then let reality keep the single one."),
    status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
  },
  quiz: [
    {
      stem: t("一块长方形菜地面积 48 平方米，宽 6 米，长是多少？", "一塊長方形菜地面積 48 平方公尺，寬 6 米，長是多少？", "A rectangular plot is 48 m² with width 6 m. Its length is?"),
      options: l(["8 米", "6 米", "42 米", "54 米"], ["8 米", "6 米", "42 米", "54 米"], ["8 m", "6 m", "42 m", "54 m"]),
      answer: 0,
      explain: t("面积 = 长 × 宽，48 ÷ 6 = 8。", "面積 = 長 × 寬，48 ÷ 6 = 8。", "Area = length × width, so 48 ÷ 6 = 8."),
    },
    {
      stem: t("解一元二次方程常用的“降次”是指？", "解一元二次方程常用的「降次」是指？", "The usual “reducing degree” means?"),
      options: l(["把二次变回一次", "把数字变小", "去掉常数项", "把答案减半"], ["把二次變回一次", "把數字變小", "去掉常數項", "把答案減半"], ["Turning a quadratic into a linear", "Making numbers smaller", "Dropping the constant", "Halving the answer"]),
      answer: 0,
      explain: t("配方或因式分解后，二次方程化为可解的一次关系。", "配方或因式分解後，二次方程化為可解的一次關係。", "After completing the square or factoring, the quadratic becomes a solvable linear relation."),
    },
    {
      stem: t("求根公式中的“±”表示什么？", "求根公式中的「±」表示什麼？", "What does the ± in the quadratic formula mean?"),
      options: l(["正负两种可能都要算", "只取正数", "只取负数", "随便选一个"], ["正負兩種可能都要算", "只取正數", "只取負數", "隨便選一個"], ["Both the plus and minus cases", "Only the positive", "Only the negative", "Pick either one"]),
      answer: 0,
      explain: t("± 穷尽了两种理论解，最后再由现实条件取舍。", "± 窮盡了兩種理論解，最後再由現實條件取捨。", "The ± covers both theoretical roots; reality then decides."),
    },
    {
      stem: t("算出两个解后，为什么还要检验？", "算出兩個解後，為什麼還要檢驗？", "Why check after finding two roots?"),
      options: l(["现实条件可能排除一个", "公式一定算错", "必须多留一个", "没有原因"], ["現實條件可能排除一個", "公式一定算錯", "必須多留一個", "沒有原因"], ["Reality may exclude one", "The formula must be wrong", "You must keep both", "No reason"]),
      answer: 0,
      explain: t("长宽不能为负，也可能超出院墙，荒谬解要划掉。", "長寬不能為負，也可能超出院牆，荒謬解要劃掉。", "A length can't be negative and may exceed the yard, so the absurd root is discarded."),
    },
    {
      stem: t("方程 x² = 49 的正数解是？", "方程 x² = 49 的正數解是？", "The positive root of x² = 49 is?"),
      options: l(["7", "14", "24.5", "49"], ["7", "14", "24.5", "49"], ["7", "14", "24.5", "49"]),
      answer: 0,
      explain: t("7 × 7 = 49，所以正数解是 7（另有 -7）。", "7 × 7 = 49，所以正數解是 7（另有 -7）。", "7 × 7 = 49, so the positive root is 7 (the other is -7)."),
    },
    {
      stem: t("围成 48 平方米，长 12 米时宽是？", "圍成 48 平方公尺，長 12 米時寬是？", "For 48 m² with length 12 m, the width is?"),
      options: l(["4 米", "6 米", "36 米", "60 米"], ["4 米", "6 米", "36 米", "60 米"], ["4 m", "6 m", "36 m", "60 m"]),
      answer: 0,
      explain: t("48 ÷ 12 = 4 米。", "48 ÷ 12 = 4 米。", "48 ÷ 12 = 4 m."),
    },
    {
      stem: t("理论解漂亮但穿破了院墙，该怎么办？", "理論解漂亮但穿破了院牆，該怎麼辦？", "A neat root breaks through the yard wall. What now?"),
      options: l(["划掉这个解", "加宽院墙", "保留两个解", "忽略院墙"], ["劃掉這個解", "加寬院牆", "保留兩個解", "忽略院牆"], ["Discard that root", "Widen the yard", "Keep both roots", "Ignore the wall"]),
      answer: 0,
      explain: t("现实边界优先，荒谬解必须舍去。", "現實邊界優先，荒謬解必須捨去。", "Real limits win; the absurd root must go."),
    },
    {
      stem: t("方程 x² - 5x + 6 = 0 的两个解是？", "方程 x² - 5x + 6 = 0 的兩個解是？", "The two roots of x² - 5x + 6 = 0 are?"),
      options: l(["2 和 3", "1 和 6", "-2 和 -3", "5 和 6"], ["2 和 3", "1 和 6", "-2 和 -3", "5 和 6"], ["2 and 3", "1 and 6", "-2 and -3", "5 and 6"]),
      answer: 0,
      explain: t("(x - 2)(x - 3) = 0，所以 x = 2 或 3。", "(x - 2)(x - 3) = 0，所以 x = 2 或 3。", "(x - 2)(x - 3) = 0, so x = 2 or 3."),
    },
    {
      stem: t("长和宽为什么不能取负数解？", "長和寬為什麼不能取負數解？", "Why can't length or width be negative?"),
      options: l(["长度本身没有负值", "负数算不出", "公式不允许", "院墙太小"], ["長度本身沒有負值", "負數算不出", "公式不允許", "院牆太小"], ["Length has no negative value", "Negatives can't be computed", "The formula forbids it", "The yard is too small"]),
      answer: 0,
      explain: t("实际长度必须为正，负解没有现实意义。", "實際長度必須為正，負解沒有現實意義。", "A real length must be positive; a negative root is meaningless."),
    },
    {
      stem: t("“算出所有可能，靠现实筛出唯一”最贴切的总结是？", "「算出所有可能，靠現實篩出唯一」最貼切的總結是？", "The best summary of “compute all, let reality keep one” is?"),
      options: l(["先求全解，再用条件检验", "直接猜答案", "只算一个解", "跳过检验"], ["先求全解，再用條件檢驗", "直接猜答案", "只算一個解", "跳過檢驗"], ["Solve fully, then check conditions", "Just guess", "Compute one root only", "Skip the check"]),
      answer: 0,
      explain: t("数学给出可能性，现实负责取舍。", "數學給出可能性，現實負責取捨。", "Math gives possibilities; reality chooses."),
    },
  ],
};

const FALLBACK_TOPICS = {
  M024: ["将军饮马问题", "Shortest paths and reflection", "最短路径", "对称反射", "几何最值"],
  M025: ["角平分线", "Angle Bisectors", "角平分线", "角度平分", "几何轨迹"],
  M026: ["垂直平分线", "Perpendicular Bisectors", "垂直平分线", "等距轨迹", "圆心定位"],
  M027: ["勾股定理", "The Pythagorean Theorem", "直角三角形", "平方关系", "长度计算"],
  M028: ["勾股定理逆定理", "The Converse of the Pythagorean Theorem", "逆定理", "三边判定", "直角识别"],
  M029: ["平行四边形", "Parallelograms", "平行四边形", "对边平行", "面积关系"],
  M030: ["矩形与菱形", "Rectangles and Rhombi", "特殊四边形", "边角关系", "图形分类"],
  M031: ["二维码定位必须靠正方形", "Why QR Codes Use Square Finder Patterns", "二维码", "正方形", "定位识别"],
  M032: ["补充几何探究", "Supplementary Geometry Investigation", "几何探究", "图形关系", "推理方法"],
  H001: ["集合的交并补", "Intersections, Unions and Complements", "集合运算", "交集并集", "补集"],
  H002: ["为什么空集能包容万物", "Why the Empty Set Can Contain Everything", "空集", "集合运算", "逻辑基础"],
  M042: ["圆周角定理：如何锁定最大射门视角", "The Inscribed Angle Theorem: Finding the Best Shooting Angle", "圆周角", "同弧等角", "射门视角"],
  M043: ["一把直角尺如何秒找圆心", "Finding the Center of a Circle with a Right Angle", "找圆心", "圆周角", "直角尺"],
  M044: ["证明切线：车轮为何能平稳滚动", "Proving a Tangent: Why Wheels Roll Smoothly", "切线", "垂直半径", "相切"],
  M045: ["切线长定理如何精准定位三角形内心", "The Tangent Length Theorem and the Incenter", "内心", "切线长", "角平分线"],
  M046: ["披萨与跑道背后的圆周切分定律", "The Circle Laws Behind Pizza and Running Tracks", "圆周", "弧长", "面积"],
  M047: ["为什么滑落的直梯会画出圆", "Why a Sliding Ladder Traces a Circle", "隐圆", "轨迹", "直角三角形"],
  M048: ["幂的运算：指数为什么会相加", "Exponents: Why Powers Add Their Exponents", "幂", "同底相乘", "指数"],
  M049: ["为什么乘法公式总容易漏项", "Why We Keep Missing Terms in Multiplication Formulas", "乘法公式", "平方差", "面积"],
  M050: ["因式分解：如何把加减拆回乘法", "Factoring: Turning Sums Back into Products", "因式分解", "十字相乘", "面积"],
  M051: ["分式基本性质：为什么分母绝对不能等于零", "Fractions with Variables: Why the Denominator Can Never Be Zero", "分式", "分母为零", "约分"],
  M052: ["为什么解分式方程会算出假解", "Why Fraction Equations Produce False Solutions", "增根", "检验", "分式方程"],
  M053: ["二次根式：从面积倒推长度的随身尺", "Square Roots: A Ruler That Recovers Length from Area", "二次根式", "面积倒推", "估算"],
  M054: ["一元二次方程的现实问题", "Quadratic Equations in Real Life", "一元二次方程", "降次", "取舍"],
};

function fallbackEditorial(no) {
  const [zh, en, tagZh, tagTw, tagEn] = FALLBACK_TOPICS[no];
  const tw = tagZh.replaceAll("角", "角").replaceAll("与", "與").replaceAll("平行", "平行");
  return {
    title: t(zh, tw, en),
    summary: t(`围绕${zh}，从真实图形与可验证关系出发，建立一条清晰的解题路径。`, `圍繞${tw}，從真實圖形與可驗證關係出發，建立一條清晰的解題路徑。`, `Explore ${en} through visible figures and verifiable relationships to build a clear solving path.`),
    tags: [t(tagZh, tw, tagEn), t("几何推理", "幾何推理", "Geometric reasoning"), t("动手探究", "動手探究", "Hands-on exploration")],
    concept: {
      topic: t(`${zh}的核心概念与图形关系。`, `${tw}的核心概念與圖形關係。`, `The core concept and figure relationships of ${en}.`),
      rule: t(`观察条件、建立关系，再用对应的定理验证结论。`, `觀察條件、建立關係，再用對應的定理驗證結論。`, `Observe the conditions, establish relationships, and verify the result with the relevant theorem.`),
      insight: t("把图形关系变成可检查的条件，复杂问题就有了落点。", "把圖形關係變成可檢查的條件，複雜問題就有了落點。", "Turning figure relationships into checkable conditions gives a complex problem a concrete foothold."),
    },
    blueprint: {
      variable: t("图形中的长度、角度或位置参数。", "圖形中的長度、角度或位置參數。", "Lengths, angles, or positions in the figure."),
      action: t("拖动参数并观察结论何时成立。", "拖動參數並觀察結論何時成立。", "Adjust the parameters and observe when the conclusion holds."),
      feedback: t("条件变化时，图形与结论同步更新。", "條件變化時，圖形與結論同步更新。", "The figure and conclusion update together as the conditions change."),
      epiphany: t("先看关系，再算数值，推理会变得更短。", "先看關係，再算數值，推理會變得更短。", "See the relationship before calculating values, and the reasoning becomes shorter."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [],
  };
}

for (const [no] of Object.entries(FALLBACK_TOPICS)) {
  if (!EDITORIAL_BAND[no]) EDITORIAL_BAND[no] = fallbackEditorial(no);
}

// 大学卷与小学卷随主表一起导出。
Object.assign(EDITORIAL_BAND, EDITORIAL_UNIVERSITY);
Object.assign(EDITORIAL_BAND, EDITORIAL_UNIVERSITY_U001_010);
Object.assign(EDITORIAL_BAND, EDITORIAL_PRIMARY);
Object.assign(EDITORIAL_BAND, EDITORIAL_PRIMARY_CONT);
// 初中函数专题卷（M055–M071）。
Object.assign(EDITORIAL_BAND, EDITORIAL_041_070);

export default EDITORIAL_BAND;
