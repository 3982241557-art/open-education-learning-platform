"use client";

import type { ComponentType } from "react";
import {
  PositiveNegativeLab,
  AbsoluteValueLab,
  NumberLineTimeLab,
  FractionLab,
  SquareRootLab,
} from "@/components/interactives/labs-a";
import {
  ScientificNotationLab,
  PrimeFactorLab,
  LcmLab,
  NashLab,
  EquationScaleLab,
  CompletingSquareLab,
} from "@/components/interactives/labs-b";
import {
  RationalPowerLab,
  MovingTermsLab,
  NormalizeCoefficientLab,
  EliminationLab,
  CartesianLab,
} from "@/components/interactives/labs-c";
import {
  VerticalAnglesLab,
  ParallelLinesLab,
  TriangleAngleSumLab,
} from "@/components/interactives/labs-d";

/**
 * 互动实验注册表
 * ===============
 *
 * 每一课对应**一个**互动实验组件。没有实验的课程会退化到
 * 「蓝图」面板，绝不出现空壳占位。
 */

/** 注册表。 */
export const INTERACTIVE_LABS: Record<string, ComponentType> = {
  "course-001": PositiveNegativeLab,
  "course-002": AbsoluteValueLab,
  "course-003": NumberLineTimeLab,
  "course-004": FractionLab,
  "course-005": SquareRootLab,
  "course-006": ScientificNotationLab,
  "course-007": PrimeFactorLab,
  "course-009": LcmLab,
  "course-010": NashLab,
  "course-011": EquationScaleLab,
  "course-012": CompletingSquareLab,
  "course-013": RationalPowerLab,
  "course-014": MovingTermsLab,
  "course-015": NormalizeCoefficientLab,
  "course-016": EliminationLab,
  "course-017": CartesianLab,
  "course-018": VerticalAnglesLab,
  "course-019": ParallelLinesLab,
  "course-020": TriangleAngleSumLab,
};

/** 拿到某一课的实验组件。 */
export function getInteractiveLab(
  courseId: string,
): ComponentType | undefined {
  return INTERACTIVE_LABS[courseId];
}

/** 已有实验的课程 id。 */
export function interactiveLabCourseIds(): string[] {
  return Object.keys(INTERACTIVE_LABS);
}
