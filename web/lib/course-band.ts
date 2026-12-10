/**
 * 课程学段归属
 * ============
 *
 * ⛔ **全站唯一的「这门课属于哪个学段」真相源**——
 *
 *    目录 Tab、课程年龄胶囊、证书徽章、申请文案、
 *    全勤校验都用它。
 *
 * 规则
 * ----
 *
 * 1. **清单里的 ``band`` 字段说了算**——
 *    ``"middle"`` / ``"high"`` / ``"university"``；
 * 2. **旧课程没有这个字段**——它们一律属于**初中**
 *    （``001–020`` 是当初按初中建库的）。
 *
 * ⛔ **各学段的编号空间彼此独立**——
 *    初中 ``001–020`` + ``M021…``，高中 ``H001…``，
 *    大学 ``U001…``。
 */

import type { Course } from "./course-manifest";
import type { SubjectId } from "./curriculum";

/** 学段 id。 */
export type CourseBandId = "primary" | "middle" | "high" | "university";

/**
 * 一门课属于哪个学科。
 *
 * ⛔ **缺省即数学**——旧课程没有 ``subject`` 字段，
 *    它们全部来自《万物皆数学》。
 */
export function courseSubject(course: Course): SubjectId {
  return course.subject === "language" ? "language" : "math";
}

/** 按学科筛课。 */
export function coursesInSubject(
  courses: Course[],
  subject: SubjectId,
): Course[] {
  return courses.filter((course) => courseSubject(course) === subject);
}

/** 学段年龄标签。 */
export const BAND_AGE: Record<CourseBandId, string> = {
  primary: "6–10",
  middle: "10–14",
  high: "14–18",
  university: "18+",
};

/** 全部学段（按年龄从小到大）。 */
export const COURSE_BAND_IDS: CourseBandId[] = [
  "primary",
  "middle",
  "high",
  "university",
];

/**
 * 一门课属于哪个学段。
 *
 * ⛔ **缺省即初中**——旧课程没有 ``band`` 字段，
 *    它们当初就是按「10–14岁 初中」建的。
 */
export function courseBand(course: Course): CourseBandId {
  if (course.band === "university") return "university";
  if (course.band === "high") return "high";
  if (course.band === "primary") return "primary";
  return "middle";
}

/** 按学段筛课。 */
export function coursesInBand(
  courses: Course[],
  band: CourseBandId,
): Course[] {
  return courses.filter((course) => courseBand(course) === band);
}

/**
 * 按「学科 + 学段」双重筛课。
 *
 * ⛔ 目录 Tab 计数与课程列表**必须**用它——
 *    禁止直接统计全局或数学课程数组，否则切到语文会串用。
 */
export function coursesInSubjectBand(
  courses: Course[],
  subject: SubjectId,
  band: CourseBandId,
): Course[] {
  return courses.filter(
    (course) => courseSubject(course) === subject && courseBand(course) === band,
  );
}

/** 各学段的课数。 */
export function bandCourseCounts(courses: Course[]): Record<
  CourseBandId,
  number
> {
  const counts: Record<CourseBandId, number> = {
    primary: 0,
    middle: 0,
    high: 0,
    university: 0,
  };
  for (const course of courses) {
    counts[courseBand(course)] += 1;
  }
  return counts;
}

/**
 * 某学段的全勤课数。
 *
 * ⛔ **证书全勤校验按学段算**——
 *    选了初中就按初中的课数校验，选了大学就按大学的。
 */
export function bandTotal(courses: Course[], band: CourseBandId): number {
  return coursesInBand(courses, band).length;
}
