"use client";

import Link from "next/link";
import { Award, Compass } from "lucide-react";
import CourseGallery from "@/components/viz/CourseGallery";
import { useVizLanguage } from "@/lib/viz-i18n";

/**
 * 学习地图（/map）
 * ================
 *
 * 全站**唯一**可内部滚动的页面。其余页面严格 100vh 一屏。
 *
 * 它现在是**全课程视觉画廊**的入口——一张干净的响应式卡片网格，
 * 每张卡片带一张深色底实时绘制的专属微型几何缩略图。
 *
 * ⛔ 旧的链状树图、因果连线与旧节点 JSON 已全部移除。这里**不再**
 *    画任何交叉线——几何只在每张卡的缩略图里出现。
 */
export default function MapPage() {
  const { isEn, tw } = useVizLanguage();

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto">
      <CourseGallery
        title={isEn ? "Mathematical Visualisation Gallery" : tw("数学可视化课程画廊")}
      />

      {/* 证书入口浮条 */}
      <div className="pointer-events-none absolute top-3 right-5 z-30">
        <Link
          href="/report"
          className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0B162C] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-[#152a4d]"
        >
          <Compass size={12} strokeWidth={2.4} />
          {isEn ? "Certificates" : tw("证书")}
          <Award size={12} strokeWidth={2.4} />
        </Link>
      </div>
    </div>
  );
}