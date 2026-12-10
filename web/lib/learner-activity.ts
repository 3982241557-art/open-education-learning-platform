/**
 * 学习活跃记录
 * ============
 *
 * 「学习者中心」要按**最近学习时间**排序展示「近期已学 / 满星课程」。
 *
 * ⛔ 进度账本 ``classique:course-progress`` 只记「是否完播 / 星数 /
 *    完成时间」，**不记「什么时候打开过」**——所以这里单独记一条
 *    轻量的活跃时间表：
 *
 * .. code-block:: json
 *
 *    { "course-M033": 1765324800000, "course-H001": 1765324900000 }
 *
 * 打开课程页、看完视频、通过测验时都会刷新对应课程的时间戳。
 * 它只用于**排序与展示**，不参与星数或证书判定。
 */

import type { Course } from "@/lib/course-manifest";

/** 存储键。 */
export const ACTIVITY_KEY = "classique:course-activity";

/** 更新事件名。 */
export const ACTIVITY_EVENT = "classique:course-activity-updated";

/** 课程 id → 最近活跃时间（毫秒）。 */
export type CourseActivity = Record<string, number>;

function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** 读活跃时间表。 */
export function readActivity(): CourseActivity {
  const s = store();
  if (!s) return {};
  try {
    const raw = s.getItem(ACTIVITY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: CourseActivity = {};
    for (const [id, at] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof at === "number" && at > 0) out[id] = at;
    }
    return out;
  } catch {
    return {};
  }
}

/** 记一次活跃（同一课程取较晚的时间）。 */
export function touchCourse(courseId: string): void {
  const s = store();
  if (!s || !courseId) return;
  const all = readActivity();
  all[courseId] = Date.now();
  try {
    s.setItem(ACTIVITY_KEY, JSON.stringify(all));
  } catch {
    /* 配额满——忽略 */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(ACTIVITY_EVENT));
  }
}

/** 便捷写法：按课程对象记活跃。 */
export function touchCourseEntry(course: Course): void {
  touchCourse(course.id);
}

/** 订阅变化。@returns 取消订阅函数。 */
export function subscribeActivity(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener(ACTIVITY_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(ACTIVITY_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
