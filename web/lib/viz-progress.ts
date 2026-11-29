/**
 * 短片学习进度与证书账本
 * ========================
 *
 * 「观影 → 测验 → 证书」全链路的**唯一真相源**。
 *
 * 持久化
 * ------
 *
 * 纯静态导出没有服务端，所以一切都落在 ``localStorage``。按课程
 * ``id`` 分条记录：
 *
 * - ``videoCompleted`` —— 30 秒短片是否**完播**（播放进度 ≥ 85%）；
 * - ``quizPassed``     —— 三道随堂题是否**答对 ≥ 2**；
 * - ``quizScore``      —— 答对了几道（0–3）；
 * - ``completedAt``    —— 通关时间戳（毫秒）；
 * - ``learnerName``    —— 证书上的学习者姓名。
 *
 * ⛔ **单调**：通关过就是通关过，重测不会把已得的凭证收回去。
 *
 * 两级证书
 * --------
 *
 * 1. **单课通关凭证** —— 任一课程满足「完播 + 测验通过」即解锁；
 * 2. **结课总证书** —— 画廊里**所有已上架课程**都通关后解锁。
 */

/** 一课的学习记录。 */
export interface VizCourseRecord {
  /** 短片已完播。 */
  videoCompleted: boolean;
  /** 测验已通过。 */
  quizPassed: boolean;
  /** 答对题数（0–3）。 */
  quizScore: number;
  /** 通关时间戳（毫秒）。 */
  completedAt: number;
}

/** 整个账本。 */
export interface VizLedger {
  courses: Record<string, VizCourseRecord>;
  /** 证书上的学习者姓名。 */
  learnerName: string;
  updated_at: number;
}

const STORAGE_KEY = "oe:viz-progress";
const UPDATED_EVENT = "oe:viz-progress-updated";

/** 空记录。 */
function emptyRecord(): VizCourseRecord {
  return {
    videoCompleted: false,
    quizPassed: false,
    quizScore: 0,
    completedAt: 0,
  };
}

/** 安全拿 localStorage。 */
function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    const probe = "__oe_viz_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

/** 读账本。 */
export function readVizLedger(): VizLedger {
  const s = store();
  if (!s) {
    return { courses: {}, learnerName: "", updated_at: 0 };
  }
  try {
    const raw = s.getItem(STORAGE_KEY);
    if (!raw) return { courses: {}, learnerName: "", updated_at: 0 };
    const parsed = JSON.parse(raw) as VizLedger;
    if (!parsed || typeof parsed !== "object") {
      return { courses: {}, learnerName: "", updated_at: 0 };
    }
    return {
      courses:
        parsed.courses && typeof parsed.courses === "object"
          ? parsed.courses
          : {},
      learnerName: typeof parsed.learnerName === "string" ? parsed.learnerName : "",
      updated_at: parsed.updated_at ?? 0,
    };
  } catch {
    return { courses: {}, learnerName: "", updated_at: 0 };
  }
}

/** 写账本 + 广播。 */
function write(ledger: VizLedger): void {
  ledger.updated_at = Date.now();
  const s = store();
  if (s) {
    try {
      s.setItem(STORAGE_KEY, JSON.stringify(ledger));
    } catch {
      /* 配额满——忽略 */
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(UPDATED_EVENT));
  }
}

/** 读某一条记录。 */
export function readVizRecord(courseId: string): VizCourseRecord {
  return readVizLedger().courses[courseId] ?? emptyRecord();
}

/**
 * 标记「短片已完播」。
 *
 * ⛔ 单调——已完播不会被熄灭。
 */
export function markVideoCompleted(courseId: string): void {
  const ledger = readVizLedger();
  const prev = readVizRecord(courseId);
  ledger.courses[courseId] = {
    ...prev,
    videoCompleted: true,
    completedAt: prev.completedAt || Date.now(),
  };
  write(ledger);
}

/**
 * 记录测验成绩。
 *
 * @param passed 是否达到通过线（答对 ≥ 2 题）
 */
export function recordVizQuiz(
  courseId: string,
  correct: number,
  passed: boolean,
): void {
  const ledger = readVizLedger();
  const prev = readVizRecord(courseId);
  const now = Date.now();
  const videoCompleted = prev.videoCompleted;
  const quizPassed = prev.quizPassed || passed;
  const quizScore = Math.max(prev.quizScore, correct);
  const completedAt =
    videoCompleted && quizPassed ? prev.completedAt || now : prev.completedAt;
  ledger.courses[courseId] = {
    videoCompleted,
    quizPassed,
    quizScore,
    completedAt,
  };
  write(ledger);
}

/** 设置证书上的学习者姓名。 */
export function setLearnerName(name: string): void {
  const ledger = readVizLedger();
  ledger.learnerName = name;
  write(ledger);
}

/** 读学习者姓名。 */
export function readLearnerName(): string {
  return readVizLedger().learnerName;
}

/**
 * 一课是否**完整通关**（完播 + 测验通过）。
 *
 * 这是**单课通关凭证**的解锁条件。
 */
export function isVizCoursePassed(courseId: string): boolean {
  const record = readVizRecord(courseId);
  return record.videoCompleted && record.quizPassed;
}

/**
 * 结课总证书是否解锁。
 *
 * @param publishedIds 画廊里所有**已上架**课程的 id
 */
export function isFinalCertificateUnlocked(publishedIds: string[]): boolean {
  if (publishedIds.length === 0) return false;
  return publishedIds.every((id) => isVizCoursePassed(id));
}

/** 已通关的课程数量。 */
export function countVizPassed(publishedIds: string[]): number {
  return publishedIds.filter((id) => isVizCoursePassed(id)).length;
}

/**
 * 生成证书编号。
 *
 * 由学习者姓名 + 课程 id 列表 + 完成时间派生——同一份数据永远得到
 * 同一个编号，不同的人得到不同的编号。
 */
export function vizCertificateNumber(
  learnerName: string,
  publishedIds: string[],
  completedAt: number,
): string {
  const seed = `${learnerName}|${[...publishedIds].sort().join(",")}|${completedAt}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const stamp = Math.floor(completedAt / 1000) % 100000;
  return `OE-VIZ-${stamp.toString().padStart(5, "0")}-${hash
    .toString(16)
    .toUpperCase()
    .padStart(8, "0")
    .slice(0, 8)}`;
}

/** 单课凭证编号。 */
export function vizCourseSerial(courseId: string, completedAt: number): string {
  let hash = 0;
  const seed = `${courseId}|${completedAt}`;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const stamp = Math.floor(completedAt / 1000) % 100000;
  return `OE-V${stamp.toString().padStart(5, "0")}-${hash
    .toString(16)
    .toUpperCase()
    .padStart(6, "0")
    .slice(0, 6)}`;
}
