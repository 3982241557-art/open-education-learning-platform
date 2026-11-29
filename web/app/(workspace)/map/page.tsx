"use client";

import CourseGallery from "@/components/course/CourseGallery";
import { useCourseLanguage } from "@/lib/course-i18n";

/**
 * 课程画廊（/map）
 * ================
 *
 * 全站**唯一**可内部滚动的页面。其余页面严格 100vh 一屏。
 *
 * 它是**全课程视觉画廊**的入口——一张干净的响应式卡片网格，
 * 每张卡片带一张从真实视频里自动截取的高清封面。
 *
 * ⛔ 旧的链状树图、因果连线与旧节点 JSON 已全部移除。这里**不再**
 *    画任何交叉线——几何只在每张卡的封面里出现。
 */
export default function MapPage() {
  const { isEn, locale } = useCourseLanguage();

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto">
      <CourseGallery
        title={
          isEn
            ? "Course Gallery"
            : locale === "zh-TW"
              ? "課程畫廊"
              : "课程画廊"
        }
      />
    </div>
  );
}
