"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  Check,
  Compass,
  Download,
  Medal,
  Printer,
  Star,
  X,
} from "lucide-react";
import ClassiqueLogo from "@/components/ClassiqueLogo";
import BackButton, {
  BACK_HOME_HREF,
  BACK_LABELS,
} from "@/components/layout/BackButton";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import { loadCourses, type Course } from "@/lib/course-manifest";
import {
  certificateNumber,
  courseSerial,
  readCourseRecord,
  readLearnerName,
  setLearnerName,
} from "@/lib/course-progress";
import { MILESTONE_GROUPS } from "@/lib/milestones";

/**
 * 成长与荣誉展厅（/report）
 * ========================
 *
 * 一个**荣誉与进度总览中心**——三层结构，自上而下依次抬升：
 *
 * 1. **顶部成就与星级总览带**——总星数进度、满星精通课数、阶段性
 *    成就勋章墙；
 * 2. **核心宣传舞台**——立体厚纸感的官方结课证书。未达成时以
 *    **高定灰度**陈列全部精致排版，并配颁发标准与总进度条；
 *    全部满星后褪去灰度，解锁正式签发流程；
 * 3. **掌握度星图**——全部 19 课的掌握进度，按状态分组筛选。
 *
 * ⛔ **零开发机制说明**——「本地存储」「题库抽题」「Whisper」这类
 *    内部验收文字一律不出现。
 *
 * PDF
 * ---
 *
 * ⛔ **不引入任何 PDF 库**——浏览器的「打印 → 另存为 PDF」产出的是
 *    **矢量** PDF，文字可选可搜，体积比光栅化截图小一个数量级。
 */

/** 证书纸面颜色——永远保持浅纸底。 */
const PAPER = "#FDFCF9";

/** 每一课的满星上限。 */
const STARS_PER_COURSE = 3;

/** 星图筛选分组。 */
type FilterKey = "all" | "mastered" | "pending" | "untouched";

/** 一课的行数据。 */
interface Row {
  course: Course;
  stars: number;
  mastered: boolean;
  touched: boolean;
  completedAt: number;
}

/**
 * 从里程碑分组里取出某一组课程的全部 id。
 *
 * ⛔ 分组定义在 ``lib/milestones.ts`` 的 ``MILESTONE_GROUPS``——
 *    与课程目录共用同一份真相，勋章解锁条件不会两边跑偏。
 */
function idsOfStage(stageKey: keyof typeof MILESTONE_GROUPS): string[] {
  return [...MILESTONE_GROUPS[stageKey]];
}

export default function ReportPage() {
  const { isEn, locale, pick } = useCourseLanguage();
  const tw = locale === "zh-TW";

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);
  const [name, setName] = useState("");
  const [nameSaved, setNameSaved] = useState(false);

  /** 打开的单课凭证预览。 */
  const [preview, setPreview] = useState<Course | null>(null);
  /** 正式签发的姓名确认弹窗。 */
  const [issueOpen, setIssueOpen] = useState(false);
  /** 正式签发弹窗里的临时姓名。 */
  const [issueName, setIssueName] = useState("");
  /** 已正式签发。 */
  const [issued, setIssued] = useState(false);
  /** 星图筛选。 */
  const [filter, setFilter] = useState<FilterKey>("all");

  useEffect(() => {
    let alive = true;
    loadCourses().then((list) => {
      if (!alive) return;
      setCourses(list);
      setLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    window.addEventListener("classique:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("classique:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  useEffect(() => {
    setName(readLearnerName());
  }, []);

  /* ── 三语文案 ─────────────────────────────────────────────── */
  const L = useMemo(
    () => ({
      title: isEn
        ? "Growth & Honours"
        : tw
          ? "成長與榮譽"
          : "成长与荣誉",
      subtitle: isEn
        ? "Mastery stars, milestones and the official certificate of completion."
        : tw
          ? "掌握星數、階段里程碑與官方結課證書。"
          : "掌握星数、阶段里程碑与官方结课证书。",
      totalStars: isEn ? "Stars earned" : tw ? "總星數" : "总星数",
      masteredCount: isEn ? "Courses mastered" : tw ? "滿星精通" : "满星精通",
      milestones: isEn ? "Milestones" : tw ? "階段勳章" : "阶段勋章",
      /** 顶部快捷入口 —— 前往课程目录。 */
      goCurriculum: isEn
        ? "Go to Curriculum"
        : tw
          ? "前往課程目錄"
          : "前往课程目录",
      certTitle: isEn
        ? "Certificate of Mastery · Everything Is Mathematics"
        : tw
          ? "萬物皆數學 · 修學榮譽證書"
          : "万物皆数学 · 修学荣誉证书",
      certSubtitle: isEn
        ? "Ages 14–18 · High School | Every Chinese Mind Is a Mathematician"
        : tw
          ? "14–18歲 · 高中階段 ｜ 每一個華人都是數學家"
          : "14–18岁 · 高中阶段 ｜ 每一个华人都是数学家",
      certifies: isEn ? "This certifies that" : tw ? "茲證明" : "兹证明",
      certBody: isEn
        ? "has completed every course in Everything Is Mathematics, finishing each lesson and earning full mastery stars in every one."
        : tw
          ? "已完成萬物皆數學中的全部課程，完整看完每一課並在每一課都斬獲滿星精通。"
          : "已完成万物皆数学中的全部课程，完整看完每一课并在每一课都斩获满星精通。",
      /* ── 语文荣誉证书 · 灰度预告 ── */
      languageCertTitle: isEn
        ? "Certificate of Mastery · Language Is the World"
        : tw
          ? "語言即世界 · 修學榮譽證書"
          : "语言即世界 · 修学荣誉证书",
      languageCertSubtitle: isEn
        ? "Every Chinese Mind Is a Philosopher"
        : tw
          ? "每一個華人都是哲學家"
          : "每一个华人都是哲学家",
      languageCertPreparing: isEn
        ? "Curriculum in preparation · Independently awarded once open"
        : tw
          ? "課程籌備中 · 開放後獨立頒證"
          : "课程筹备中 · 开放后独立颁证",
      issueNow: isEn
        ? "Issue my official certificate"
        : tw
          ? "正式簽發我的官方證書"
          : "正式签发我的官方证书",
      issueLocked: isEn
        ? "Complete all 19 courses and earn full mastery stars in each, then this official honour can be issued."
        : tw
          ? "需完成全部 19 課視頻修學，並在每一課都斬獲滿星精通，方可正式簽發本官方榮譽證書。"
          : "需完成全部 19 课视频修学，并在每一课都斩获满星精通，方可正式签发本官方荣誉证书。",
      remaining: isEn
        ? "Courses left to full mastery"
        : tw
          ? "距正式頒證還差"
          : "距正式颁证还差",
      remainingUnit: isEn ? "courses" : tw ? "課" : "课",
      issueDate: isEn ? "Date of Issue" : tw ? "頒發日期" : "颁发日期",
      certNo: isEn ? "Certificate No." : tw ? "證書編號" : "证书编号",
      issued: isEn ? "Issued" : tw ? "已簽發" : "已签发",
      inProgress: isEn ? "In progress" : tw ? "修學進行中" : "修学进行中",
      achieved: isEn
        ? "Achievement unlocked"
        : tw
          ? "成就達成"
          : "成就达成",
      nameLabel: isEn ? "Your name" : tw ? "受證人姓名" : "受证人姓名",
      namePlaceholder: isEn
        ? "Enter your full name"
        : tw
          ? "請輸入您的姓名"
          : "请输入您的姓名",
      confirmIssue: isEn
        ? "Confirm and issue"
        : tw
          ? "確認並簽發"
          : "确认并签发",
      confirmHint: isEn
        ? "Your name will be engraved on the official certificate."
        : tw
          ? "您的姓名將正式印上官方證書。"
          : "您的姓名将正式印上官方证书。",
      close: isEn ? "Close" : tw ? "關閉" : "关闭",
      print: isEn ? "Print / Export PDF" : tw ? "列印 / 匯出 PDF" : "打印 / 导出 PDF",
      starMap: isEn
        ? "Mastery Map · Everything Is Mathematics (Ages 14–18)"
        : tw
          ? "掌握度星圖 · 萬物皆數學（14–18歲）"
          : "掌握度星图 · 万物皆数学（14–18岁）",
      filters: {
        all: isEn ? "All" : tw ? "全部" : "全部",
        mastered: isEn ? "Mastered" : tw ? "已滿星" : "已满星",
        pending: isEn ? "In progress" : tw ? "待衝擊滿星" : "待冲击满星",
        untouched: isEn ? "Not started" : tw ? "未開始" : "未开始",
      },
      mastered: isEn ? "Mastered" : tw ? "已精通" : "已精通",
      tryAgain: isEn
        ? "New questions for 3 stars →"
        : tw
          ? "換新題衝擊 3 星 →"
          : "换新题冲击 3 星 →",
      startCourse: isEn ? "Start learning →" : tw ? "開始學習 →" : "开始学习 →",
      coursePass: isEn
        ? "Course Credential"
        : tw
          ? "單課通關憑證"
          : "单课通关凭证",
      coursePassBody: isEn
        ? "has completed the lesson and mastered its assessment."
        : tw
          ? "已完成本課講解並在隨堂測驗中達到滿星精通。"
          : "已完成本课讲解并在随堂测验中达到满星精通。",
      brand: isEn
        ? "DreamClass"
        : tw
          ? "DreamClass 夢想課堂"
          : "DreamClass 梦想课堂",
      reached: isEn ? "Reached" : tw ? "達成" : "达成",
      locked: isEn ? "Locked" : tw ? "未解鎖" : "未解锁",
    }),
    [isEn, tw],
  );

  /* ── 行数据 ───────────────────────────────────────────────── */
  const rows = useMemo<Row[]>(
    () =>
      courses.map((course) => {
        const record = readCourseRecord(course.id);
        const stars = Math.max(
          0,
          Math.min(STARS_PER_COURSE, record.bestStars ?? 0),
        );
        const mastered = record.videoCompleted && stars >= STARS_PER_COURSE;
        return {
          course,
          stars,
          mastered,
          touched: record.videoCompleted || stars > 0,
          completedAt: record.completedAt,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [courses, tick],
  );

  const totalStars = useMemo(
    () => rows.reduce((sum, r) => sum + r.stars, 0),
    [rows],
  );
  const maxStars = rows.length * STARS_PER_COURSE;
  const masteredCount = useMemo(
    () => rows.filter((r) => r.mastered).length,
    [rows],
  );
  const allMastered = rows.length > 0 && masteredCount === rows.length;
  const remaining = rows.length - masteredCount;

  /* ── 阶段勋章墙 ───────────────────────────────────────────── */
  const milestones = useMemo(() => {
    const primaryIds = idsOfStage("arithmetic");
    const g7aIds = idsOfStage("equation");
    const g7bIds = idsOfStage("geometry");
    const allIds = rows.map((r) => r.course.id);

    const allOf = (ids: string[]) =>
      ids.length > 0 &&
      ids.every((id) => rows.find((r) => r.course.id === id)?.mastered);

    return [
      {
        key: "first",
        title: isEn ? "First Light" : tw ? "初探基準" : "初探基准",
        condition: isEn
          ? "Master the very first course"
          : tw
            ? "首課滿星精通"
            : "首课满星精通",
        reached: masteredCount > 0,
      },
      {
        key: "arithmetic",
        title: isEn
          ? "Arithmetic Foundation"
          : tw
            ? "算術筑基"
            : "算术筑基",
        condition: isEn
          ? "Master all three arithmetic courses"
          : tw
            ? "算術銜接三課全滿星"
            : "算术衔接三课全满星",
        reached: allOf(primaryIds),
      },
      {
        key: "equation",
        title: isEn ? "Equation Master" : tw ? "方程大師" : "方程大师",
        condition: isEn
          ? "Master every equation and number-line course"
          : tw
            ? "方程與數軸主幹全部滿星"
            : "方程与数轴主干全部满星",
        reached: allOf(g7aIds),
      },
      {
        key: "geometry",
        title: isEn ? "Spatial Mind" : tw ? "空間幾何" : "空间几何",
        condition: isEn
          ? "Master every geometry and coordinate course"
          : tw
            ? "空間與幾何主幹全部滿星"
            : "空间与几何主干全部满星",
        reached: allOf(g7bIds),
      },
      {
        key: "scholar",
        title: isEn
          ? "Full-Star Scholar"
          : tw
            ? "全星學者"
            : "全星学者",
        condition: isEn
          ? "Master all 19 courses"
          : tw
            ? "全部 19 課滿星精通"
            : "全部 19 课满星精通",
        reached: allOf(allIds),
      },
    ];
  }, [rows, masteredCount, isEn, tw]);

  /* ── 证书编号 ─────────────────────────────────────────────── */
  const completedAt = useMemo(() => {
    const times = rows.map((r) => r.completedAt).filter((t) => t > 0);
    return times.length > 0 ? Math.max(...times) : Date.now();
  }, [rows]);

  const certId = useMemo(
    () => certificateNumber(name || "learner", rows.map((r) => r.course.id), completedAt),
    [name, rows, completedAt],
  );

  /* ── 操作 ─────────────────────────────────────────────────── */
  const saveName = useCallback(() => {
    setLearnerName(name.trim());
    setNameSaved(true);
    window.setTimeout(() => setNameSaved(false), 1800);
  }, [name]);

  const confirmIssue = useCallback(() => {
    const trimmed = issueName.trim();
    if (!trimmed) return;
    setLearnerName(trimmed);
    setName(trimmed);
    setIssued(true);
    setIssueOpen(false);
  }, [issueName]);

  const openIssue = useCallback(() => {
    setIssueName(name || readLearnerName());
    setIssueOpen(true);
  }, [name]);

  const printPreview = useCallback(() => {
    window.print();
  }, []);

  /* ── 星图筛选 ─────────────────────────────────────────────── */
  const filteredRows = useMemo(() => {
    if (filter === "mastered") return rows.filter((r) => r.mastered);
    if (filter === "pending") return rows.filter((r) => r.touched && !r.mastered);
    if (filter === "untouched") return rows.filter((r) => !r.touched);
    return rows;
  }, [rows, filter]);

  if (!loaded) {
    return (
      <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-[var(--background)]">
        {/*
         * ⛔ **载入态也要留一条退路**——课程清单是客户端异步拉取的，
         *    静态导出时首屏 HTML 里内容区是空的。如果返回键也在这道
         *    门后面，用户在数据到货前就**没有任何退路**。
         *    所以这里先渲染顶部操作栏，再渲染加载指示。
         */}
        <header className="no-print shrink-0 border-b border-[var(--border)] bg-[var(--card)] px-6 py-5">
          <div className="mx-auto w-full max-w-[1080px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <BackButton
                href={BACK_HOME_HREF}
                labelZh={BACK_LABELS.home.zh}
                labelTw={BACK_LABELS.home.tw}
                labelEn={BACK_LABELS.home.en}
              />
              <Link
                href="/map"
                data-oe-report-to-curriculum
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[11.5px] font-medium text-[var(--muted-foreground)] transition-all duration-200 hover:border-[var(--primary)]/45 hover:bg-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
              >
                <Compass size={13} strokeWidth={2.1} />
                {L.goCurriculum}
              </Link>
            </div>
          </div>
        </header>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <span
            aria-busy="true"
            className="block h-6 w-6 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--ink-inverse)]"
          />
        </div>
      </div>
    );
  }

  const starPct = maxStars > 0 ? (totalStars / maxStars) * 100 : 0;
  const locked = !allMastered;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-[var(--background)]">
      {/* ══════════════ 顶部成就与星级总览带 ══════════════ */}
      <header
        data-oe-achievement-band
        className="no-print shrink-0 border-b border-[var(--border)] bg-[var(--card)] px-6 py-5"
      >
        <div className="mx-auto w-full max-w-[1080px]">
          {/*
           * ══ 顶部操作栏 · 返回 ══
           *
           * ⛔ **返回键在标题栏最前方**——全站统一的返回控件。
           *
           * ⛔ 左侧是「返回首页」，右侧是「前往课程目录」快捷入口——
           *    两条确定性的出站路径，不依赖浏览器历史。
           *
           * ⛔ 侧栏收起时返回键自动右移 48px——给左上角那枚悬浮的
           *    「展开边栏」按钮让出安全边距，两者绝不重叠。
           */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <BackButton
              href={BACK_HOME_HREF}
              labelZh={BACK_LABELS.home.zh}
              labelTw={BACK_LABELS.home.tw}
              labelEn={BACK_LABELS.home.en}
            />
            <Link
              href="/map"
              data-oe-report-to-curriculum
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[11.5px] font-medium text-[var(--muted-foreground)] transition-all duration-200 hover:border-[var(--primary)]/45 hover:bg-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
            >
              <Compass size={13} strokeWidth={2.1} />
              {L.goCurriculum}
            </Link>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            {/* 标题 */}
            <div className="min-w-0">
              <h1 className="font-[family-name:var(--font-serif-sc)] text-[22px] leading-tight font-semibold text-[var(--foreground)]">
                {L.title}
              </h1>
              <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">
                {L.subtitle}
              </p>
            </div>

            {/* 两项核心数据 */}
            <div className="flex items-stretch gap-3">
              {/* 总星数 */}
              <div
                data-oe-total-stars
                className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]/12">
                  <Star
                    size={19}
                    strokeWidth={2}
                    className="fill-[var(--primary)] text-[var(--primary)]"
                  />
                </span>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[var(--muted-foreground)] uppercase">
                    {L.totalStars}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-serif-sc)] text-[19px] leading-none font-semibold tabular-nums text-[var(--foreground)]">
                    {totalStars}
                    <span className="ml-1 text-[12px] font-normal text-[var(--muted-foreground)]">
                      / {maxStars} ★
                    </span>
                  </p>
                </div>
              </div>

              {/* 满星精通课数 */}
              <div
                data-oe-mastered-count
                className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]/12">
                  <Medal
                    size={19}
                    strokeWidth={2}
                    className="text-[var(--primary)]"
                  />
                </span>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[var(--muted-foreground)] uppercase">
                    {L.masteredCount}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-serif-sc)] text-[19px] leading-none font-semibold tabular-nums text-[var(--foreground)]">
                    {masteredCount}
                    <span className="ml-1 text-[12px] font-normal text-[var(--muted-foreground)]">
                      / {rows.length} {isEn ? "courses" : tw ? "課" : "课"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 总星数进度条 */}
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--muted)]">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-700"
              style={{ width: `${starPct}%` }}
            />
          </div>

          {/* 阶段性成就勋章墙 */}
          <div className="mt-5">
            <p className="text-[10px] tracking-[0.2em] text-[var(--muted-foreground)] uppercase">
              {L.milestones}
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {milestones.map((m) => (
                <div
                  key={m.key}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 transition-colors",
                    m.reached
                      ? "border-[var(--primary)]/45 bg-[var(--primary)]/8"
                      : "border-[var(--border)] bg-[var(--background)]",
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <Award
                      size={13}
                      strokeWidth={2.2}
                      className={cn(
                        m.reached
                          ? "text-[var(--primary)]"
                          : "text-[var(--muted-foreground)]/45",
                      )}
                    />
                    <p
                      className={cn(
                        "truncate text-[11.5px] font-semibold",
                        m.reached
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted-foreground)]",
                      )}
                    >
                      {m.title}
                    </p>
                  </div>
                  <p className="mt-1 truncate text-[9.5px] text-[var(--muted-foreground)]">
                    {m.condition}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[9px] tracking-[0.14em] uppercase",
                      m.reached
                        ? "text-[var(--primary)]"
                        : "text-[var(--muted-foreground)]/60",
                    )}
                  >
                    {m.reached ? L.reached : L.locked}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ══════════════ 展厅主体 ══════════════ */}
      <main className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col items-center gap-12 px-6 py-10">
        {/* ── 核心宣传舞台 · 立体厚纸感官方结课证书 ── */}
        <section data-oe-final-certificate className="w-full">
          <div
            className={cn(
              "relative overflow-hidden rounded-[3px] px-9 py-11 transition-[filter] duration-700 sm:px-16 sm:py-14",
              "shadow-[0_34px_80px_-34px_rgba(11,22,44,0.55)]",
            )}
            style={{
              backgroundColor: PAPER,
              color: "#0F172A",
              // ⛔ 未达成时整张证书呈**高定灰度**，排版与厚度感保留。
              filter: locked ? "grayscale(0.72) contrast(0.94)" : "none",
            }}
          >
            {/* 多层叠纸厚度 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 translate-y-[3px] rounded-[3px]"
              style={{ backgroundColor: "rgba(15,23,42,0.10)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20 translate-y-[6px] rounded-[3px]"
              style={{ backgroundColor: "rgba(15,23,42,0.06)" }}
            />

            {/* 双层细边框 + 四角纹饰 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14px] border"
              style={{ borderColor: "rgba(15,23,42,0.16)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[19px] border"
              style={{ borderColor: "rgba(197,155,56,0.32)" }}
            />
            {[
              "left-[14px] top-[14px] border-l border-t",
              "right-[14px] top-[14px] border-r border-t",
              "bottom-[14px] left-[14px] border-b border-l",
              "bottom-[14px] right-[14px] border-b border-r",
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={cn("pointer-events-none absolute h-5 w-5", pos)}
                style={{ borderColor: "rgba(197,155,56,0.6)" }}
              />
            ))}

            <div className="relative">
              {/* ── 抬头 ── */}
              <header className="flex flex-col items-center text-center">
                {/* ⛔ 深色版商标——黑字贴浅纸，永远清晰。 */}
                <ClassiqueLogo tone="on-light" width={460} />
                <p className="mt-2 font-[family-name:var(--font-display)] text-[9.5px] leading-none font-medium tracking-[0.34em] text-[#0F172A]/55 uppercase">
                  Open Education
                </p>

                <div className="mt-7 flex h-px w-24 items-center">
                  <span className="h-px flex-1 bg-[#0F172A]/25" />
                  <span className="ml-1 h-px w-6 bg-[#C59B38]" />
                </div>

                <h2 className="mt-5 font-[family-name:var(--font-serif-sc)] text-[clamp(19px,3vw,28px)] leading-tight font-semibold tracking-tight text-[#0F172A]">
                  {L.certTitle}
                </h2>

                {/* 副行 —— 学段 + 学科专属主张 */}
                <p className="mt-2.5 text-[11px] tracking-[0.08em] text-[#0F172A]/58">
                  {L.certSubtitle}
                </p>
              </header>

              {/* ── 主体 ── */}
              <div className="mt-9 text-center">
                <p className="text-[11px] tracking-[0.22em] text-[#0F172A]/50 uppercase">
                  {L.certifies}
                </p>

                {/* 受证人姓名——已签发才印上 */}
                <p className="mx-auto mt-3 max-w-[460px] font-[family-name:var(--font-serif-sc)] text-[28px] leading-tight text-[#0F172A]">
                  {name || "—"}
                </p>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-1 h-px w-full max-w-[460px]"
                  style={{ backgroundColor: "rgba(15,23,42,0.18)" }}
                />

                <p className="mx-auto mt-7 max-w-[580px] font-[family-name:var(--font-serif-sc)] text-[14px] leading-[1.9] text-[#0F172A]/72">
                  {L.certBody}
                </p>
              </div>

              {/* ── 状态徽印 ── */}
              <div className="mt-9 flex flex-col items-center">
                {allMastered ? (
                  <div className="flex flex-col items-center gap-2.5">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2"
                      style={{
                        backgroundColor: "rgba(197,155,56,0.14)",
                        border: "1px solid rgba(197,155,56,0.5)",
                      }}
                    >
                      <Check size={14} strokeWidth={2.8} className="text-[#8A6A20]" />
                      <span className="text-[12px] font-medium tracking-[0.1em] text-[#8A6A20]">
                        {issued ? L.issued : L.achieved}
                      </span>
                    </span>
                    <p className="text-[11px] text-[#0F172A]/50">
                      {L.issueDate} ·{" "}
                      <span className="font-mono">
                        {new Date(completedAt).toISOString().slice(0, 10)}
                      </span>
                    </p>
                  </div>
                ) : (
                  /*
                   * ⛔ 未达成时只盖**一枚**克制的状态徽印——绝不铺开
                   *    密密麻麻的未学课程大列表。
                   */
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2"
                    style={{
                      backgroundColor: "rgba(15,23,42,0.05)",
                      border: "1px solid rgba(15,23,42,0.14)",
                    }}
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-[#0F172A]/35" />
                    <span className="text-[12px] font-medium tracking-[0.1em] text-[#0F172A]/55">
                      {L.inProgress} · {masteredCount} / {rows.length}
                    </span>
                  </span>
                )}
              </div>

              {/* ── 底部落款 ── */}
              <footer className="mt-9 flex flex-col items-center border-t border-[#0F172A]/12 pt-6 text-center">
                <p className="font-[family-name:var(--font-serif-sc)] text-[14px] font-semibold tracking-tight text-[#0F172A]">
                  {L.brand}
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-[8.5px] tracking-[0.3em] text-[#0F172A]/45 uppercase">
                  Open Education
                </p>
                <p className="mt-3 font-mono text-[10.5px] text-[#0F172A]/55">
                  {L.certNo} {certId}
                </p>
              </footer>
            </div>
          </div>

          {/* ── 颁发标准与正式签发 ── */}
          <div className="no-print mt-6">
            {locked ? (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-6">
                <p className="max-w-[720px] font-[family-name:var(--font-serif-sc)] text-[14px] leading-[1.9] text-[var(--foreground)]">
                  {L.issueLocked}
                </p>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--muted)]">
                  <div
                    className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-700"
                    style={{ width: `${starPct}%` }}
                  />
                </div>
                <p className="mt-3 text-[12px] text-[var(--muted-foreground)]">
                  {L.remaining} {remaining} {L.remainingUnit}
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--primary)]/35 bg-[var(--primary)]/6 px-6 py-5">
                <p className="max-w-[520px] font-[family-name:var(--font-serif-sc)] text-[13.5px] leading-[1.85] text-[var(--foreground)]">
                  {L.confirmHint}
                </p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={openIssue}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-[12.5px] font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 hover:shadow-[0_10px_26px_-12px_rgba(29,78,216,0.65)]"
                  >
                    <Award size={14} strokeWidth={2.2} />
                    {L.issueNow}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-5 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
                  >
                    <Printer size={13} strokeWidth={2.2} />
                    {L.print}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ══════════════ 语文荣誉证书 · 灰度预告展卡 ══════════════ */}
        {/*
         * ⛔ **双学科独立颁证的完整格局**
         *
         * 数学证书已经可以正式签发，语文课程仍在筹备——但这**不应**
         * 让语文在荣誉体系里彻底缺席。这张克制典雅的灰度预告展卡
         * 说明：语文有**自己的**独立证书，开放后独立颁证，
         * 与数学互不影响。
         *
         * ⛔ 绝不出现廉价自填姓名框——未开放就是未开放。
         */}
        <section data-oe-language-certificate className="w-full">
          <div
            className="relative overflow-hidden rounded-[3px] px-9 py-10 sm:px-14 sm:py-12"
            style={{
              backgroundColor: PAPER,
              color: "#0F172A",
              // ⛔ 整张卡片呈**高定灰度**——与未达成的数学证书同源语言。
              filter: "grayscale(0.78) contrast(0.94)",
            }}
          >
            {/* 多层叠纸厚度 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 translate-y-[3px] rounded-[3px]"
              style={{ backgroundColor: "rgba(15,23,42,0.08)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20 translate-y-[6px] rounded-[3px]"
              style={{ backgroundColor: "rgba(15,23,42,0.05)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14px] border"
              style={{ borderColor: "rgba(15,23,42,0.14)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[19px] border"
              style={{ borderColor: "rgba(197,155,56,0.26)" }}
            />

            <div className="relative text-center">
              {/* 抬头 */}
              <ClassiqueLogo tone="on-light" width={400} />
              <p className="mt-2 font-[family-name:var(--font-display)] text-[9.5px] leading-none font-medium tracking-[0.34em] text-[#0F172A]/55 uppercase">
                Open Education
              </p>

              <div className="mx-auto mt-6 flex h-px w-24 items-center">
                <span className="h-px flex-1 bg-[#0F172A]/25" />
                <span className="ml-1 h-px w-6 bg-[#C59B38]" />
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-serif-sc)] text-[clamp(17px,2.5vw,23px)] leading-tight font-semibold tracking-tight text-[#0F172A]">
                {L.languageCertTitle}
              </h2>
              <p className="mt-2 text-[11px] tracking-[0.08em] text-[#0F172A]/55">
                {L.languageCertSubtitle}
              </p>

              {/* 预告徽印 */}
              <div className="mt-7 flex flex-col items-center">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2"
                  style={{
                    backgroundColor: "rgba(15,23,42,0.05)",
                    border: "1px solid rgba(15,23,42,0.14)",
                  }}
                >
                  <span className="block h-1.5 w-1.5 rounded-full bg-[#0F172A]/35" />
                  <span className="text-[12px] font-medium tracking-[0.1em] text-[#0F172A]/55">
                    {L.languageCertPreparing}
                  </span>
                </span>
              </div>

              {/* 落款 */}
              <footer className="mt-8 border-t border-[#0F172A]/10 pt-5">
                <p className="font-[family-name:var(--font-serif-sc)] text-[13px] font-semibold tracking-tight text-[#0F172A]">
                  {L.brand}
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[8.5px] tracking-[0.3em] text-[#0F172A]/45 uppercase">
                  Open Education
                </p>
              </footer>
            </div>
          </div>
        </section>
        <section className="w-full" data-oe-star-map>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-[family-name:var(--font-serif-sc)] text-[17px] font-semibold text-[var(--foreground)]">
              {L.starMap}
            </h2>

            {/* 分组筛选 */}
            <div className="no-print flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] p-1">
              {(
                [
                  ["all", L.filters.all],
                  ["mastered", L.filters.mastered],
                  ["pending", L.filters.pending],
                  ["untouched", L.filters.untouched],
                ] as [FilterKey, string][]
              ).map(([key, text]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-[11px] whitespace-nowrap transition-colors",
                    filter === key
                      ? "bg-[var(--primary)] font-medium text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]",
                  )}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRows.map((row) => {
              const href = `/lab?course=${row.course.id}`;
              return (
                <div
                  key={row.course.id}
                  className={cn(
                    "flex flex-col rounded-2xl border px-4 py-3.5 transition-all",
                    row.mastered
                      ? "border-[var(--primary)]/45 bg-[var(--card)]"
                      : row.touched
                        ? "border-[var(--border)] bg-[var(--card)]"
                        : "border-[var(--border)] bg-[var(--background)] opacity-75",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--muted-foreground)]">
                      {row.course.no}
                    </span>
                    {row.mastered ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-2 py-0.5 text-[9px] font-medium text-white">
                        <Check size={9} strokeWidth={3} />
                        {L.mastered}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 line-clamp-2 font-[family-name:var(--font-serif-sc)] text-[13px] leading-snug font-semibold text-[var(--foreground)]">
                    {pick(row.course.title)}
                  </p>

                  {/* 3 颗星 */}
                  <div className="mt-2.5 flex items-center gap-1">
                    {[0, 1, 2].map((index) => (
                      <Star
                        key={index}
                        size={13}
                        strokeWidth={2}
                        className={
                          index < row.stars
                            ? "fill-[var(--primary)] text-[var(--primary)]"
                            : "fill-transparent text-[var(--muted-foreground)]/35"
                        }
                      />
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    {row.mastered ? (
                      <button
                        type="button"
                        onClick={() => setPreview(row.course)}
                        className="text-[10.5px] font-medium text-[var(--primary)] hover:underline"
                      >
                        {L.coursePass}
                      </button>
                    ) : row.touched ? (
                      <Link
                        href={href}
                        className="text-[10.5px] font-medium text-[var(--primary)] hover:underline"
                      >
                        {L.tryAgain}
                      </Link>
                    ) : (
                      <Link
                        href={href}
                        className="text-[10.5px] font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline"
                      >
                        {L.startCourse}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* ══════════════ 正式签发 · 姓名确认弹窗 ══════════════ */}
      {issueOpen ? (
        <div
          className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(7,13,25,0.72)] p-6"
          onClick={() => setIssueOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-[460px] rounded-2xl border border-slate-200/90 bg-white px-7 py-7 text-slate-900 shadow-2xl dark:border-[#2B3E63] dark:bg-[#0F172A] dark:text-slate-100"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-5">
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.22em] text-[#1D4ED8] uppercase dark:text-[var(--gold)]">
                  {isEn ? "Official Issue" : tw ? "正式簽發" : "正式签发"}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-serif-sc)] text-[19px] leading-tight font-semibold">
                  {L.nameLabel}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIssueOpen(false)}
                aria-label={L.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-[#2B3E63] dark:text-[#9FB0CC] dark:hover:bg-[#16243F] dark:hover:text-white"
              >
                <X size={15} strokeWidth={2.2} />
              </button>
            </div>

            <p className="mt-4 text-[12.5px] leading-[1.85] text-slate-600 dark:text-[#A8B7CE]">
              {L.confirmHint}
            </p>

            <input
              value={issueName}
              onChange={(event) => setIssueName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") confirmIssue();
              }}
              placeholder={L.namePlaceholder}
              autoFocus
              className="mt-4 w-full rounded-xl border border-slate-200/90 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-[#1D4ED8] dark:border-[#2B3E63] dark:bg-[#0B1220] dark:text-slate-100"
            />

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIssueOpen(false)}
                className="inline-flex h-10 items-center rounded-xl border border-slate-200/90 px-4 text-[12.5px] font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-[#2B3E63] dark:text-[#9FB0CC] dark:hover:bg-[#16243F]"
              >
                {L.close}
              </button>
              <button
                type="button"
                onClick={confirmIssue}
                disabled={!issueName.trim()}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-[12.5px] font-medium text-white transition-opacity hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Award size={14} strokeWidth={2.2} />
                {L.confirmIssue}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* ══════════════ 单课凭证预览弹窗 ══════════════ */}
      {preview ? (
        <div
          className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(7,13,25,0.72)] p-6"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-[520px]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* 弹窗本体——浅纸底 */}
            <div
              className="relative overflow-hidden rounded-[3px] px-9 py-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]"
              style={{ backgroundColor: PAPER, color: "#0F172A" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[11px] border"
                style={{ borderColor: "rgba(15,23,42,0.16)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[15px] border"
                style={{ borderColor: "rgba(197,155,56,0.3)" }}
              />

              <div className="relative text-center">
                <ClassiqueLogo tone="on-light" width={300} />
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-[8px] tracking-[0.3em] text-[#0F172A]/50 uppercase">
                  Open Education
                </p>

                <p className="mt-6 text-[10px] tracking-[0.22em] text-[#0F172A]/48 uppercase">
                  {L.coursePass}
                </p>
                <p className="mt-2 font-[family-name:var(--font-serif-sc)] text-[19px] leading-tight font-semibold text-[#0F172A]">
                  {pick(preview.title)}
                </p>
                <p className="mt-3 font-[family-name:var(--font-serif-sc)] text-[12.5px] leading-[1.9] text-[#0F172A]/65">
                  {L.coursePassBody}
                </p>

                <div className="mt-6 flex items-center justify-center gap-5 border-t border-[#0F172A]/12 pt-4 text-[10.5px] text-[#0F172A]/55">
                  <span>
                    {L.issueDate} ·{" "}
                    <span className="font-mono">
                      {new Date(
                        readCourseRecord(preview.id).completedAt,
                      )
                        .toISOString()
                        .slice(0, 10)}
                    </span>
                  </span>
                  <span className="font-mono">
                    {courseSerial(
                      preview.id,
                      readCourseRecord(preview.id).completedAt,
                    )}
                  </span>
                </div>

                <p className="mt-4 font-[family-name:var(--font-serif-sc)] text-[12px] font-semibold text-[#0F172A]">
                  {L.brand}
                </p>
              </div>
            </div>

            {/* 弹窗操作 */}
            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 px-4 text-[12.5px] font-medium text-white/85 transition-colors hover:bg-white/10"
              >
                <X size={13} strokeWidth={2.2} />
                {L.close}
              </button>
              <button
                type="button"
                onClick={printPreview}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-4 text-[12.5px] font-medium text-[#0B162C] transition-opacity hover:opacity-90"
              >
                <Download size={13} strokeWidth={2.2} />
                {isEn ? "Print" : tw ? "列印" : "打印"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
