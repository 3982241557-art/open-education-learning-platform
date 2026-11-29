"use client";

import Link from "next/link";
import { Award } from "lucide-react";
import CourseGallery from "@/components/viz/CourseGallery";
import { useVizLanguage } from "@/lib/viz-i18n";

/**
 * 课程画廊（/courses）
 * ===================
 *
 * 与 ``/map`` 同一套视觉画廊组件——两张路由共享同一份数据与交互，
 * 只是入口语境不同：
 *
 * - ``/map`` —— 从侧栏「学习地图」进入，是探索式入口；
 * - ``/courses`` —— 从短片播放器内部「返回画廊」进入，是回访式入口。
 */
export default function CoursesPage() {
  const { isEn, tw } = useVizLanguage();

  return (
    <CourseGallery
      title={isEn ? "Course Gallery" : tw("课程画廊")}
      extra={
        <Link
          href="/report"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[#0B162C] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-[#152a4d]"
        >
          {isEn ? "Certificates" : tw("证书")}
          <Award size={12} strokeWidth={2.4} />
        </Link>
      }
    />
  );
}