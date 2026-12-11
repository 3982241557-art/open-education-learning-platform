/**
 * 上一次学习的课程
 * ================
 *
 * 「课程学习」默认页与「学习者中心」都用它展示「继续学习」。
 *
 * 存储
 * ----
 *
 * ``localStorage`` 键 ``lastWatchedCourse``（需求指定的名字），值：
 *
 * .. code-block:: json
 *
 *    {
 *      "courseId": "course-M033",
 *      "no": "M033",
 *      "title": { "zh-CN": "…", "zh-TW": "…", "en": "…" },
 *      "subject": "math",
 *      "band": "middle",
 *      "watchedAt": 1765324800000
 *    }
 *
 * ⛔ **纯静态部署**没有后端，所以落在本地。
 * ⛔ 写入后广播 ``classique:last-watched-updated``，
 *    同一页面的其它卡片实时更新。
 */

import type { Course } from "@/lib/course-manifest";

/** 存储键——需求指定的键名。 */
export const LAST_WATCHED_KEY = "lastWatchedCourse";

/** 更新事件名。 */
export const LAST_WATCHED_EVENT = "classique:last-watched-updated";

/** 记录形状。 */
export interface LastWatchedCourse {
  courseId: string;
  no: string;
  title: Course["title"];
  subject: "math" | "language";
  band: "primary" | "middle" | "high" | "university";
  /** 观看时间（毫秒时间戳）。 */
  watchedAt: number;
}

/** 安全拿 localStorage。 */
function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** 读记录（没有则返回 null）。 */
export function readLastWatched(): LastWatchedCourse | null {
  const s = store();
  if (!s) return null;
  try {
    const raw = s.getItem(LAST_WATCHED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LastWatchedCourse;
    if (!parsed || typeof parsed !== "object" || !parsed.courseId) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** 记下「刚刚看了这一课」。 */
export function recordLastWatched(course: Course): void {
  const s = store();
  if (!s) return;
  const entry: LastWatchedCourse = {
    courseId: course.id,
    no: course.no,
    title: course.title,
    subject: course.subject === "language" ? "language" : "math",
    band:
      course.band === "university"
        ? "university"
        : course.band === "high"
          ? "high"
          : course.band === "primary"
            ? "primary"
            : "middle",
    watchedAt: Date.now(),
  };
  try {
    s.setItem(LAST_WATCHED_KEY, JSON.stringify(entry));
  } catch {
    /* 配额满——忽略 */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(LAST_WATCHED_EVENT));
  }
}

/** 订阅变化。@returns 取消订阅函数。 */
export function subscribeLastWatched(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener(LAST_WATCHED_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(LAST_WATCHED_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
