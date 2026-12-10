#!/usr/bin/env node
/**
 * 生成证书用的轻量课程索引
 * ==========================
 *
 * ⛔ **为什么需要它**——
 *
 * ``/report`` 是客户端组件。静态导出时，构建期渲染的是**加载骨架**
 * （课程清单靠 ``fetch`` 异步拉取），所以产物
 * ``web/out/report/index.html`` 里**一个证书字都没有**——
 * 搜索引擎与爬虫看到的只是一张空壳。
 *
 * 要让证书**在首屏 HTML 里就真实存在**，就必须有一份**构建期
 * 就能拿到的**课程数据。
 *
 * ⛔ **为什么不直接 import 完整 manifest**——
 *
 * ``courses-manifest.json`` 有 **190 KB**，里面是视频摘要、三道题、
 * 交互蓝图、听写节选……这些跟证书**毫无关系**。
 * 全量打进客户端包会让 ``/report`` 的 JS 体积翻好几倍。
 *
 * 所以这里**裁出一份只含证书所需字段**的索引：
 *
 * - ``id`` / ``no`` —— 课程标识；
 * - ``title`` —— 课程原名（星图与单课凭证要印）；
 * - ``topic`` —— 核心知识点中英名（证书清单要印）。
 *
 * 大约 **10 KB**，却能让整张证书在首屏 HTML 里真实渲染。
 *
 * 用法：
 *
 * .. code-block:: bash
 *
 *    node scripts/build-certificate-index.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const MANIFEST = path.join(REPO, "web", "data", "courses-manifest.json");
const OUTPUT = path.join(REPO, "web", "data", "certificate-index.json");

/* ── 证书上要印的中英知识点名 ────────────────────────────────── */

/**
 * 课程号 → 精致化的中英知识点名。
 *
 * ⛔ 与 ``web/lib/certificate-topics.ts`` 保持同一份语义——
 *    英文用地道、简练的数学术语；中文把清单里过于简短的标签补全。
 */
const REFINEMENTS = {
  "001": { zh: "正负数", tw: "正負數", en: "Signed Numbers" },
  "002": { zh: "绝对值", tw: "絕對值", en: "Absolute Value" },
  "003": { zh: "数轴与时间", tw: "數軸與時間", en: "Number Line" },
  "004": { zh: "分数与分工", tw: "分數與分工", en: "Fractions" },
  "005": { zh: "根号", tw: "根號", en: "Square Roots" },
  "006": { zh: "科学计数法", tw: "科學計數法", en: "Scientific Notation" },
  "007": { zh: "质因数分解", tw: "質因數分解", en: "Prime Factorization" },
  "009": {
    zh: "最小公倍数",
    tw: "最小公倍數",
    en: "Least Common Multiple",
  },
  "010": { zh: "纳什均衡", tw: "納什均衡", en: "Nash Equilibrium" },
  "011": { zh: "等式", tw: "等式", en: "Equations" },
  "012": { zh: "配方法", tw: "配方法", en: "Completing the Square" },
  "013": { zh: "有理数乘方", tw: "有理數乘方", en: "Exponents" },
  "014": { zh: "移项变号", tw: "移項變號", en: "Transposition" },
  "015": { zh: "系数化为一", tw: "係數化為一", en: "Unit Coefficient" },
  "016": { zh: "消元法", tw: "消元法", en: "Elimination" },
  "017": {
    zh: "平面直角坐标系",
    tw: "平面直角座標系",
    en: "Cartesian Coordinates",
  },
  "018": { zh: "对顶角", tw: "對頂角", en: "Vertical Angles" },
  "019": {
    zh: "平行线的性质",
    tw: "平行線的性質",
    en: "Parallel Lines",
  },
  "020": { zh: "三角形内角和", tw: "三角形內角和", en: "Triangle Angle Sum" },
};

/* ── 生成 ───────────────────────────────────────────────────── */

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const courses = manifest.courses ?? [];

if (courses.length === 0) {
  console.error("✗ 课程清单为空——先运行 sync-course-videos.mjs");
  process.exit(1);
}

const index = courses.map((course) => {
  const refined = REFINEMENTS[course.no];
  const tag = course.tags?.[0];
  return {
    id: course.id,
    no: course.no,
    band: course.band ?? "middle",
    subject: course.subject ?? "math",
    title: course.title,
    topic: refined
      ? { "zh-CN": refined.zh, "zh-TW": refined.tw, en: refined.en }
      : {
          "zh-CN": tag?.["zh-CN"] ?? course.no,
          "zh-TW": tag?.["zh-TW"] ?? tag?.["zh-CN"] ?? course.no,
          en: tag?.en ?? course.no,
        },
  };
});

fs.writeFileSync(OUTPUT, `${JSON.stringify(index, null, 2)}\n`, "utf8");

const bytes = fs.statSync(OUTPUT).size;
console.log(`✓ 证书课程索引已生成：${index.length} 门课`);
console.log(`  → ${path.relative(REPO, OUTPUT)} (${(bytes / 1024).toFixed(1)} KB)`);
