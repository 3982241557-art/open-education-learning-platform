/**
 * 荣誉里程碑分组
 * ==============
 *
 * 「成长与荣誉」展厅里的**阶段勋章**解锁条件。
 *
 * ⛔ **与课程目录共用同一份真相**——分组里的课程 id 直接对应
 *    ``courses-manifest.json`` 的 id，勋章的达成条件不会因为
 *    目录改版而跑偏。
 *
 * ⛔ 分组按**数学学科的主题脉络**划分，不按学年划分——
 *    平台面向全球华人，跨越不同学制，「算术筑基」「方程大师」
 *    「空间几何」比「某年级上/下」更普适。
 */

/** 里程碑分组。 */
export const MILESTONE_GROUPS = {
  /** 算术筑基三课 —— 004 / 007 / 009。 */
  arithmetic: ["course-004", "course-007", "course-009"],
  /** 方程与数轴主干 —— 003 / 001 / 002 / 006 / 013 / 011 / 014 / 015。 */
  equation: [
    "course-003",
    "course-001",
    "course-002",
    "course-006",
    "course-013",
    "course-011",
    "course-014",
    "course-015",
  ],
  /** 空间与几何主干 —— 005 / 016 / 017 / 018 / 019 / 020。 */
  geometry: [
    "course-005",
    "course-016",
    "course-017",
    "course-018",
    "course-019",
    "course-020",
  ],
} as const;

/** 分组键。 */
export type MilestoneKey = keyof typeof MILESTONE_GROUPS;

/** 取某一分组的全部课程 id。 */
export function idsOfStage(stageKey: MilestoneKey): string[] {
  return [...MILESTONE_GROUPS[stageKey]];
}
