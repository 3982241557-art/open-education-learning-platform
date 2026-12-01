"use client";

import LearningPathMap from "@/components/LearningPathMap";

/**
 * 学习链路（/map）
 * ================
 *
 * 全站**唯一**允许横向滚动的页面。其余页面严格 100vh 一屏。
 *
 * 这里不再是平铺的卡片网格——而是一张**从左向右生长的课程知识
 * 思维导图**。课程按国内现行中小学数学教材的真实年级顺序分成
 * 五个学段阶段，前置知识与后续分叉之间用平滑贝塞尔曲线相连。
 *
 * ⛔ 只有这张图的画布允许向右滑动（触控板 / 滚轮 / 拖拽都支持）。
 *    纵向依旧一屏装下，不制造多余的滚动条。
 */
export default function MapPage() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-x-auto overflow-y-hidden">
      <LearningPathMap />
    </div>
  );
}
