/**
 * 证书课程名映射 · 中英双语
 * ==========================
 *
 * 证书上要印的**不是课程标题**（那些标题很长，带副标题），
 * 而是每门课**最核心的那一个数学知识点**——
 * 短、准、地道，双语并置。
 *
 * ⛔ **数据来源**——``courses-manifest.json`` 的 ``tags[0]``。
 *    那是课程作者自己写的第一个标签，天然就是核心知识点。
 *    所以这里**不维护第二份课程清单**，只做「精致化」：
 *
 *    - 英文：用**地道、简练的数学术语**（``Signed Numbers`` 而不是
 *      ``Positive and Negative Numbers``）；
 *    - 中文：把清单里过于简短的标签补全成
 *      证书上该有的样子（``数轴`` → ``数轴与时间``）。
 *
 * ⛔ **未来加课自动扩展**——新课程的 ``tags[0]`` 直接生效，
 *    不需要在这里登记。查不到时回落到清单原文。
 */

import type { Course } from "@/lib/course-manifest";

/** 课程号 → 精致化的中英知识点名。 */
const REFINEMENTS: Record<
  string,
  { zh: string; tw: string; en: string }
> = {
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

/** 证书上印的一门课。 */
export interface CertTopic {
  /** 课程编号。 */
  no: string;
  /** 中文知识点名。 */
  zh: string;
  /** 繁体中文知识点名。 */
  tw: string;
  /** 英文知识点名。 */
  en: string;
}

/**
 * 取一门课在证书上要印的中英知识点名。
 *
 * ⛔ 查不到精致化版本时**回落到清单里的 ``tags[0]``**——
 *    这样未来加课不需要改这里，证书上照样有名字。
 */
export function certTopicOf(course: Course): CertTopic {
  const refined = REFINEMENTS[course.no];
  if (refined) {
    return { no: course.no, ...refined };
  }

  const tag = course.tags?.[0];
  return {
    no: course.no,
    zh: tag?.["zh-CN"] ?? course.no,
    tw: tag?.["zh-TW"] ?? tag?.["zh-CN"] ?? course.no,
    en: tag?.en ?? course.no,
  };
}

/** 全部课程在证书上的中英知识点名（按清单顺序）。 */
export function allCertTopics(courses: Course[]): CertTopic[] {
  return courses.map(certTopicOf);
}

/**
 * 0 课时时的 3 门核心代表课样张。
 *
 * ⛔ **样张状态只体现在右侧控制面板**——
 *    证书纸面本身保持 100% 干净，绝不印系统灰字。
 */
export const SAMPLE_CERT_COURSES = [
  { zh: "正负数", tw: "正負數", en: "Signed Numbers" },
  { zh: "等式", tw: "等式", en: "Equations" },
  { zh: "平面直角坐标系", tw: "平面直角座標系", en: "Cartesian Coordinates" },
] as const;
