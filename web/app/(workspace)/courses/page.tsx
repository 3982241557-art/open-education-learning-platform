"use client";

import { redirect } from "next/navigation";

/**
 * 课程画廊（旧路由 /courses）
 * ==========================
 *
 * 课程已经统一收拢到**课程目录**（``/map``）。这条旧路由保留下来
 * 是为了不破坏已经分享出去的外链，直接重定向过去即可。
 *
 * ⛔ 不再维护第二套课程列表——两处入口指向同一份数据，避免出现
 *    「画廊里的课」和「目录里的课」对不上的情况。
 */
export default function CoursesPage() {
  redirect("/map");
}
