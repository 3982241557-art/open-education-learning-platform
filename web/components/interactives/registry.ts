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
import {
  ReflectedPathLab,
  ExteriorAngleSumLab,
  ExteriorAngleShortcutLab,
  CongruentRiverLab,
  AngleBisectorLab,
  PerpendicularBisectorLab,
  SetOperationsLab,
  EmptySetLab,
  GeometryExplorationLab,
} from "@/components/interactives/labs-e";
import {
  ProportionTransferLab,
  ShadowMeasureLab,
  AreaSquareLab,
  SkeletonSpotterLab,
  TowerMeasureLab,
  TrigRatioLab,
  AltitudeDropLab,
  SurveyToolkitLab,
  PerpendicularChordLab,
  ChainRuleGearsLab,
  LHopitalLab,
  TimeOverdraftLab,
  SurvivorFractionLab,
} from "@/components/interactives/labs-f";
import {
  ScoreLadderLab,
  EffortDistanceLab,
  TaskTimelineLab,
  FairShareLab,
  AreaSideLab,
  InscribedAngleLab,
  RightAngleCentreLab,
  TangentDistanceLab,
  InradiusLab,
  CircleScalingLab,
  LadderLocusLab,
  ExponentRulesLab,
  SquareFormulaLab,
  FactorPairLab,
  FractionDomainLab,
  ExtraneousRootLab,
  RadicalEstimateLab,
  PlaceValueLab,
  ChangeMoneyLab,
  CutFillAreaLab,
  DecimalShiftLab,
  FractionUnitLab,
} from "@/components/interactives/labs-g";
import {
  VietaLab,
  FunctionMachineLab,
  LinearCrossLab,
  InverseWorkloadLab,
  ProfitVertexLab,
  VertexFormLab,
  SafetyBandLab,
  PiecewiseHeatLab,
  ShiftSymmetryLab,
  InequalityCrossLab,
  ExtremumWallLab,
  ExponentialStepLab,
  LogRulerLab,
  MovingPointLab,
  TrendLineLab,
  ConfounderLab,
  MeanMedianLab,
} from "@/components/interactives/labs-h";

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
  "course-M021": ExteriorAngleSumLab,
  "course-M022": ExteriorAngleShortcutLab,
  "course-M023": CongruentRiverLab,
  "course-M024": ReflectedPathLab,
  "course-M025": AngleBisectorLab,
  "course-M026": PerpendicularBisectorLab,
  "course-M027": GeometryExplorationLab,
  "course-M028": GeometryExplorationLab,
  "course-M029": GeometryExplorationLab,
  "course-M030": GeometryExplorationLab,
  "course-M031": GeometryExplorationLab,
  "course-M032": GeometryExplorationLab,
  "course-H001": SetOperationsLab,
  "course-H002": EmptySetLab,
  "course-M033": ProportionTransferLab,
  "course-M034": ShadowMeasureLab,
  "course-M035": AreaSquareLab,
  "course-M036": SkeletonSpotterLab,
  "course-M037": TowerMeasureLab,
  "course-M038": TrigRatioLab,
  "course-M039": AltitudeDropLab,
  "course-M040": SurveyToolkitLab,
  "course-M041": PerpendicularChordLab,
  "course-U001": ChainRuleGearsLab,
  "course-U002": LHopitalLab,
  "course-U003": TimeOverdraftLab,
  "course-U004": SurvivorFractionLab,
  "course-P001": ScoreLadderLab,
  "course-P002": EffortDistanceLab,
  "course-P003": TaskTimelineLab,
  "course-P004": FairShareLab,
  "course-P005": AreaSideLab,
  "course-P006": PlaceValueLab,
  "course-P007": ChangeMoneyLab,
  "course-P008": CutFillAreaLab,
  "course-P009": DecimalShiftLab,
  "course-P010": FractionUnitLab,
  "course-M042": InscribedAngleLab,
  "course-M043": RightAngleCentreLab,
  "course-M044": TangentDistanceLab,
  "course-M045": InradiusLab,
  "course-M046": CircleScalingLab,
  "course-M047": LadderLocusLab,
  "course-M048": ExponentRulesLab,
  "course-M049": SquareFormulaLab,
  "course-M050": FactorPairLab,
  "course-M051": FractionDomainLab,
  "course-M052": ExtraneousRootLab,
  "course-M053": RadicalEstimateLab,
  "course-M055": VietaLab,
  "course-M056": FunctionMachineLab,
  "course-M057": LinearCrossLab,
  "course-M058": InverseWorkloadLab,
  "course-M059": ProfitVertexLab,
  "course-M060": VertexFormLab,
  "course-M061": SafetyBandLab,
  "course-M062": PiecewiseHeatLab,
  "course-M063": ShiftSymmetryLab,
  "course-M064": InequalityCrossLab,
  "course-M065": ExtremumWallLab,
  "course-M066": ExponentialStepLab,
  "course-M067": LogRulerLab,
  "course-M068": MovingPointLab,
  "course-M069": TrendLineLab,
  "course-M070": ConfounderLab,
  "course-M071": MeanMedianLab,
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
