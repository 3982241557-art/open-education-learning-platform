/**
 * 每课个人备注
 * ============
 *
 * 学习者可以在**思维导图**的课程节点上、或**课程学习页**的伴学栏
 * 里写下一条私人备注。两处共用**同一份数据**，实时同步、刷新不丢。
 *
 * 存储
 * ----
 *
 * ⛔ 键名是 ``oe_course_notes``——**这是需求里指定的名字**，保留
 *    原样（与站内其它 ``classique.`` 前缀键并存，互不干扰）。
 *
 * 值是一个 JSON 对象：``{ "<课程 id>": "<备注正文>" }``。
 *
 * ⛔ **纯静态部署**没有后端，所以一切落在 ``localStorage``。
 *
 * 同步
 * ----
 *
 * 保存时广播 ``classique:course-notes-updated`` 事件。导图与学习页
 * 都订阅它——所以**在任意一侧写入，另一侧立刻更新**，不需要刷新。
 *
 * 同时也监听原生 ``storage`` 事件——这样**同一个浏览器的另一个标签
 * 页**改了备注，当前页也会跟着更新。
 */

/** 存储键——需求指定的键名。 */
export const NOTES_STORAGE_KEY = "oe_course_notes";

/** 更新事件名。 */
export const NOTES_UPDATED_EVENT = "classique:course-notes-updated";

/** 备注表：课程 id → 备注正文。 */
export type CourseNotes = Record<string, string>;

/**
 * 带时间戳的备注记录。
 *
 * ⛔ **向后兼容**——旧数据是裸字符串 ``{"<id>": "正文"}``，
 *    新数据是 ``{"<id>": {"text": "正文", "updatedAt": 123}}``。
 *    读取时两种都认，写入时统一用新形状。
 */
function parseEntry(value: unknown): { text: string; updatedAt: number } | null {
  if (typeof value === "string") {
    return value.trim() ? { text: value, updatedAt: 0 } : null;
  }
  if (value && typeof value === "object") {
    const record = value as { text?: unknown; updatedAt?: unknown };
    const text = typeof record.text === "string" ? record.text : "";
    if (!text.trim()) return null;
    return {
      text,
      updatedAt: typeof record.updatedAt === "number" ? record.updatedAt : 0,
    };
  }
  return null;
}

/** 一条带元信息的备注。 */
export interface NoteEntry {
  courseId: string;
  text: string;
  /** 更新时间（毫秒）。旧数据没有时间戳时为 0。 */
  updatedAt: number;
}

/** 读全部备注（带时间戳），按更新时间倒序。 */
export function readNoteEntries(): NoteEntry[] {
  const s = store();
  if (!s) return [];
  try {
    const raw = s.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return [];
    const out: NoteEntry[] = [];
    for (const [courseId, value] of Object.entries(
      parsed as Record<string, unknown>,
    )) {
      const entry = parseEntry(value);
      if (entry) out.push({ courseId, ...entry });
    }
    return out.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

/** 安全拿 localStorage。 */
function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    const probe = "__oe_course_notes_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

/** 读全部备注。 */
export function readAllNotes(): CourseNotes {
  const s = store();
  if (!s) return {};
  try {
    const raw = s.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: CourseNotes = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      const entry = parseEntry(value);
      if (entry) out[id] = entry.text;
    }
    return out;
  } catch {
    return {};
  }
}

/** 读某一课的备注（空字符串表示没有）。 */
export function readCourseNote(courseId: string): string {
  return readAllNotes()[courseId] ?? "";
}

/**
 * 写某一课的备注。
 *
 * @param text 备注正文。**空串会删除**该课的备注。
 */
export function writeCourseNote(courseId: string, text: string): void {
  const s = store();
  if (s) {
    const all = readAllNotes();
    const trimmed = text.trim();
    /*
     * ⛔ 保留其它课程的原始条目（可能是带时间戳的新形状，
     *    也可能是旧的裸字符串）——只改当前这一课。
     */
    let raw: Record<string, unknown> = {};
    try {
      raw = JSON.parse(s.getItem(NOTES_STORAGE_KEY) || "{}") ?? {};
    } catch {
      raw = {};
    }
    for (const [id, value] of Object.entries(all)) {
      if (raw[id] === undefined) raw[id] = value;
    }
    if (trimmed) {
      raw[courseId] = { text, updatedAt: Date.now() };
    } else {
      delete raw[courseId];
    }
    try {
      s.setItem(NOTES_STORAGE_KEY, JSON.stringify(raw));
    } catch {
      /* 配额满——忽略 */
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(NOTES_UPDATED_EVENT));
  }
}

/** 删除某一课的备注。 */
export function clearCourseNote(courseId: string): void {
  writeCourseNote(courseId, "");
}

/**
 * 订阅备注变化。
 *
 * @returns 取消订阅的函数。
 */
export function subscribeNotes(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener(NOTES_UPDATED_EVENT, handler);
  // 同一浏览器的另一个标签页改了 → 当前页也更新。
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(NOTES_UPDATED_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
