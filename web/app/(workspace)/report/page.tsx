"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  Check,
  Compass,
  Download,
  ImageDown,
  Loader2,
  Medal,
  Printer,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import BackButton, {
  BACK_HOME_HREF,
  BACK_LABELS,
} from "@/components/layout/BackButton";
import CertificateCanvas from "@/components/certificate/CertificateCanvas";
import CourseCredentialCard from "@/components/certificate/CourseCredentialCard";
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
import { CERTIFICATE_INDEX } from "@/lib/certificate-index";
import { certTextFor, type CertText } from "@/lib/certificate-builder";
import { SAMPLE_CERT_COURSES } from "@/lib/certificate-topics";
import { certTopicOf } from "@/lib/certificate-topics";
import {
  downloadCertificatePng,
  downloadCourseCredentialPng,
  type CertificateCourse,
  type CertificatePayload,
  type CourseCredentialPayload,
} from "@/lib/certificateExporter";

/**
 * 成长与荣誉展厅（/report）
 * ========================
 *
 * 一个**荣誉与进度总览中心**——三层结构，自上而下依次抬升：
 *
 * 1. **首屏主舞台 · 左右黄金双栏**——左边是**全彩纯白香槟金
 *    A4 竖版中英双语证书**（完整可见从顶部金环到底部日期），
 *    右边是**荣誉控制台**（核心指标、颁证与下载、成就勋章）；
 * 2. **全宽掌握度星图**——全部 19 课的蓝星进度，按状态筛选；
 * 3. **单课通关凭证**——满星课程可展开竖版迷你双语凭证并下载。
 *
 * ⛔ **零灰化**——证书永远全彩。进度不够只是**少印几门课**，
 *    绝不把证书涂成灰色。灰化会让第一眼观感变成「残次品」。
 *
 * ⛔ **零开发机制说明**——「本地存储」「题库抽题」「Whisper」这类
 *    内部验收文字一律不出现。
 */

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

/** 下载中 / 已下载的微反馈状态。 */
type ExportState = "idle" | "working" | "done";

export default function ReportPage() {
  const { isEn, locale, pick } = useCourseLanguage();
  const tw = locale === "zh-TW";

  /*
   * ⛔ **课程清单以「构建期静态索引」为真相源**——
   *
   * 原来这里靠 ``fetch`` 异步拉 ``courses-manifest.json``，
   * 于是静态导出时构建期渲染出来的**只是加载骨架**——
   * 产物 ``web/out/report/index.html`` 里一个证书字都没有。
   *
   * 现在用 ``CERTIFICATE_INDEX``——它由
   * ``scripts/build-certificate-index.mjs`` 在构建期从完整清单裁出，
   * 只有证书需要的字段（约 8 KB）。
   *
   * ⛔ **首屏就是完整证书**——爬虫与搜索引擎看到的是真东西。
   */
  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);
  const [name, setName] = useState("");

  /** 打开的单课凭证预览。 */
  const [preview, setPreview] = useState<Course | null>(null);
  /** 正式签发的姓名确认弹窗。 */
  const [issueOpen, setIssueOpen] = useState(false);
  /** 未满星时点击主按钮弹出的进度提示。 */
  const [progressOpen, setProgressOpen] = useState(false);
  /** 正式签发弹窗里的临时姓名。 */
  const [issueName, setIssueName] = useState("");
  /** 已正式签发。 */
  const [issued, setIssued] = useState(false);
  /** 星图筛选。 */
  const [filter, setFilter] = useState<FilterKey>("all");
  /** 高清下载的微反馈。 */
  const [exportState, setExportState] = useState<ExportState>("idle");

  /*
   * ⛔ **首屏课程清单来自构建期索引**——不依赖任何网络请求。
   */
  const seedCourses = useMemo<Course[]>(
    () =>
      CERTIFICATE_INDEX.map((entry) => ({
        id: entry.id,
        no: entry.no,
        order: Number(entry.no) || 0,
        title: entry.title,
        summary: entry.topic,
        tags: [entry.topic],
        concept: {
          topic: entry.topic,
          rule: entry.topic,
          insight: entry.topic,
        },
        blueprint: {
          variable: entry.topic,
          action: entry.topic,
          feedback: entry.topic,
          epiphany: entry.topic,
          status: entry.topic,
        },
        quiz: [],
        duration: 0,
        sourceDuration: 0,
        videoPath: `/videos/${entry.no}.mp4`,
        posterPath: `/videos/posters/${entry.no}.jpg`,
        enSubtitlePath: `/videos/subtitles/${entry.no}.en.vtt`,
        hasEnglishSubtitle: true,
        transcriptExcerpt: [],
      })),
    [],
  );

  useEffect(() => {
    let alive = true;
    /*
     * ⛔ **后台补齐完整清单**——首屏用静态索引已经能渲染证书，
     *    这里再拉一次完整数据，把视频时长、摘要、随堂题补上。
     *    拉失败也不影响首屏。
     */
    loadCourses().then((list) => {
      if (!alive) return;
      if (list.length > 0) {
        setCourses(list);
      } else {
        setCourses(seedCourses);
      }
      setLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, [seedCourses]);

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
      title: isEn ? "Growth & Honours" : tw ? "成長與榮譽" : "成长与荣誉",
      subtitle: isEn
        ? "Mastery stars, milestones and the official certificate of completion."
        : tw
          ? "掌握星數、階段里程碑與官方認證證書。"
          : "掌握星数、阶段里程碑与官方认证证书。",
      totalStars: isEn ? "Stars earned" : tw ? "總星數" : "总星数",
      masteredCount: isEn ? "Courses mastered" : tw ? "滿星精通" : "满星精通",
      milestones: isEn ? "Milestones" : tw ? "階段勳章" : "阶段勋章",
      goCurriculum: isEn
        ? "Go to Curriculum"
        : tw
          ? "前往課程目錄"
          : "前往课程目录",

      /* ── 荣誉控制台 ── */
      consoleTitle: isEn
        ? "Honour Console"
        : tw
          ? "榮譽控制台"
          : "荣誉控制台",
      consoleSubtitle: isEn
        ? "Issue your official certificate and download it in print resolution."
        : tw
          ? "正式簽發官方證書，並以印刷級解析度下載。"
          : "正式签发官方证书，并以印刷级解析度下载。",
      issueAndDownload: isEn
        ? "Issue & Download HD Certificate"
        : tw
          ? "正式簽發並一鍵下載高清證書"
          : "正式签发并一键下载高清证书",
      downloadPreview: isEn
        ? "Download Sample Preview (PNG)"
        : tw
          ? "下載樣張預覽（PNG）"
          : "下载样张预览（PNG）",
      downloadOfficial: isEn
        ? "Download HD Certificate (PNG)"
        : tw
          ? "一鍵下載高清證書（PNG）"
          : "一键下载高清证书（PNG）",
      downloading: isEn ? "Rendering…" : tw ? "生成中…" : "生成中…",
      downloaded: isEn ? "Saved" : tw ? "已下載" : "已下载",
      print: isEn ? "Print / Save as PDF" : tw ? "列印 / 存為 PDF" : "打印 / 存为 PDF",

      /* ── 进度提示弹窗 ── */
      progressTitle: isEn
        ? "Certificate in progress"
        : tw
          ? "證書進行中"
          : "证书进行中",
      progressHint: isEn
        ? `Mastered ${"${X}"} / ${"${N}"} courses with full stars. Reach full mastery in every course to enter your name and issue the certificate.`
        : tw
          ? "已完成 ${X} / ${N} 課滿 3 星，達成全部滿星即可輸入姓名正式簽發。"
          : "已完成 ${X} / ${N} 课满 3 星，达成全部满星即可输入姓名正式签发。",
      progressOk: isEn ? "Go to Curriculum" : tw ? "前往課程目錄" : "前往课程目录",

      /* ── 姓名确认弹窗 ── */
      nameLabel: isEn ? "Your name" : tw ? "受證人姓名" : "受证人姓名",
      namePlaceholder: isEn
        ? "Enter your full name"
        : tw
          ? "請輸入您的姓名"
          : "请输入您的姓名",
      confirmIssue: isEn ? "Confirm and issue" : tw ? "確認並簽發" : "确认并签发",
      confirmHint: isEn
        ? "Your name will be engraved on the official certificate."
        : tw
          ? "您的姓名將正式印上官方證書。"
          : "您的姓名将正式印上官方证书。",
      close: isEn ? "Close" : tw ? "關閉" : "关闭",

      /* ── 里程碑 ── */
      reached: isEn ? "Reached" : tw ? "達成" : "达成",
      locked: isEn ? "Locked" : tw ? "未解鎖" : "未解锁",

      /* ── 星图 ── */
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
      coursePass: isEn ? "Course Credential" : tw ? "單課通關憑證" : "单课通关凭证",
      credentialDownload: isEn
        ? "Download HD Credential (PNG)"
        : tw
          ? "下載高清憑證（PNG）"
          : "下载高清凭证（PNG）",
      credentialStars: isEn ? "Full mastery" : tw ? "滿星精通" : "满星精通",

      /* ── 语文预告 ── */
      languageCertTitle: isEn
        ? "Certificate of Mastery · Language Is the World"
        : tw
          ? "語言即世界 · 榮譽證書"
          : "语言即世界 · 荣誉证书",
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

      brand: isEn
        ? "DreamClass"
        : tw
          ? "DreamClass 夢想課堂"
          : "DreamClass 梦想课堂",
    }),
    [isEn, tw],
  );

  /* ── 行数据 ───────────────────────────────────────────────── */
  /*
   * ⛔ **行数据以「课程源 + 已加载标志」为准**——
   *
   * 首屏（构建期 / SSR）用静态索引，客户端拿到完整清单后切换。
   * 进度账本始终从 ``localStorage`` 读——SSR 阶段读不到，
   * 所以首屏的星数是 0，这正是「未通关」的真实初始态。
   */
  const rows = useMemo<Row[]>(
    () =>
      (loaded && courses.length > 0 ? courses : seedCourses).map((course) => {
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
    [courses, seedCourses, loaded, tick],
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
        title: isEn ? "Arithmetic Foundation" : tw ? "算術筑基" : "算术筑基",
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
        title: isEn ? "Full-Star Scholar" : tw ? "全星學者" : "全星学者",
        condition: isEn
          ? "Master all 19 courses"
          : tw
            ? "全部 19 課滿星精通"
            : "全部 19 课满星精通",
        reached: allOf(allIds),
      },
    ];
  }, [rows, masteredCount, isEn, tw]);

  /* ── 证书编号与日期 ───────────────────────────────────────── */
  const completedAt = useMemo(() => {
    const times = rows.map((r) => r.completedAt).filter((t) => t > 0);
    return times.length > 0 ? Math.max(...times) : Date.now();
  }, [rows]);

  const certId = useMemo(
    () =>
      certificateNumber(
        name || "learner",
        rows.map((r) => r.course.id),
        completedAt,
      ),
    [name, rows, completedAt],
  );

  const issueDate = useMemo(
    () => new Date(completedAt).toISOString().slice(0, 10),
    [completedAt],
  );

  /* ── 证书文案 · 中英双语恒定 ─────────────────────────────── */
  const certText = useMemo<CertText>(
    () => certTextFor(tw, isEn),
    [tw, isEn],
  );

  /* ── 证书上的课程清单（只印已满星的） ─────────────────────── */
  const certCourses = useMemo<CertificateCourse[]>(
    () =>
      rows
        .filter((r) => r.mastered)
        .map((r) => {
          const topic = certTopicOf(r.course);
          return {
            zh: tw ? topic.tw : topic.zh,
            en: topic.en,
          };
        }),
    [rows, tw],
  );

  /*
   * ⛔ **0 课时展示 3 门核心代表课样张**——
   *
   *    样张状态**只体现在右侧控制面板**（见下），
   *    证书纸面本身保持 100% 干净——不印任何系统灰字。
   */
  const isSample = certCourses.length === 0;

  /*
   * ⛔ **网页预览与 PNG 导出共用同一份 payload**——
   *
   *    这一个对象既喂给屏幕上的 ``<canvas>``，
   *    也喂给「一键下载」时新建的 canvas。
   *    所以两者**必然**像素级一致。
   */
  const certPayload = useMemo<CertificatePayload>(
    () => ({
      recipient: issued ? name : "",
      date: issueDate,
      serial: certId,
      courses: isSample
        ? SAMPLE_CERT_COURSES.map((sample) => ({
            zh: tw ? sample.tw : sample.zh,
            en: sample.en,
          }))
        : certCourses,
      serialLabel: certText.serialLabel,
      brand: certText.brand,
      traditional: tw,
    }),
    [
      issued,
      name,
      issueDate,
      certId,
      isSample,
      certCourses,
      certText,
      tw,
    ],
  );

  /* ── 操作 ─────────────────────────────────────────────────── */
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

  /** 主按钮——按当前状态分派。 */
  const handlePrimaryAction = useCallback(() => {
    if (!allMastered) {
      setProgressOpen(true);
      return;
    }
    openIssue();
  }, [allMastered, openIssue]);

  /** 一键下载高清证书。 */
  const handleDownload = useCallback(async () => {
    if (exportState === "working") return;
    setExportState("working");
    try {
      const who = issued && name.trim() ? name.trim() : "Preview";
      await downloadCertificatePng(
        certPayload,
        `CLASSIQUE-Certificate-${who}-${issueDate}`,
      );
      setExportState("done");
      window.setTimeout(() => setExportState("idle"), 2200);
    } catch {
      setExportState("idle");
    }
  }, [exportState, issued, name, certPayload, issueDate]);

  /** 星图筛选。 */
  const filteredRows = useMemo(() => {
    if (filter === "mastered") return rows.filter((r) => r.mastered);
    if (filter === "pending") return rows.filter((r) => r.touched && !r.mastered);
    if (filter === "untouched") return rows.filter((r) => !r.touched);
    return rows;
  }, [rows, filter]);

  /*
   * ⛔ **不再有「加载骨架」这道门**——
   *
   * 原来这里在 ``!loaded`` 时直接返回一张转圈骨架，于是静态导出
   * 产物 ``web/out/report/index.html`` 里**一个证书字都没有**。
   *
   * 现在课程清单来自**构建期静态索引**，首屏就能渲染完整证书；
   * 后台再拉完整清单补齐视频时长与随堂题。
   *
   * 返回键因此也**永远在场**——不会再出现「数据没到货就没有退路」。
   */

  const starPct = maxStars > 0 ? (totalStars / maxStars) * 100 : 0;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-[var(--background)]">
      {/* ══════════════ 顶部返回栏 ══════════════ */}
      <header
        data-oe-achievement-band
        className="no-print shrink-0 border-b border-[var(--border)] bg-[var(--card)] px-6 py-4"
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3">
          {/*
           * ⛔ **返回键在标题栏最前方**——全站统一的返回控件。
           *
           * ⛔ 侧栏收起时返回键自动右移 48px——给左上角那枚悬浮的
           *    「展开边栏」按钮让出安全边距，两者绝不重叠。
           */}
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
      </header>

      {/* ══════════════ 首屏主舞台 · 左右黄金双栏 ══════════════ */}
      <main className="mx-auto w-full max-w-[1440px] px-6 py-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* ── 左栏 · 证书主舞台 ── */}
          <section
            data-oe-final-certificate
            className="lg:col-span-7"
          >
            {/*
             * ⛔ **纯白香槟金 · 全彩 · 绝不灰化**——
             *    进度不够只是「少印几门课」，纸面永远是高定成品。
             *
             * ⛔ **直接挂载高分辨率 `<canvas>`**——
             *    与「一键下载高清证书」调用**同一个**
             *    ``renderCertificateToCanvas()``，
             *    所以屏幕所见 = 下载所得，像素级一致。
             *    任何屏幕宽度下缩放，文字都不会错行或挤压。
             */}
            <div className="flex justify-center">
              <CertificateCanvas
                payload={certPayload}
                className="w-full max-w-[720px] shadow-2xl"
              />
            </div>
          </section>

          {/* ── 右栏 · 荣誉控制台 ── */}
          <section className="lg:col-span-5" data-oe-honour-console>
            <div className="flex flex-col gap-5">
              {/* 标题 */}
              <div>
                <h1 className="font-[family-name:var(--font-serif-sc)] text-[22px] leading-tight font-semibold text-[var(--foreground)]">
                  {L.title}
                </h1>
                <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">
                  {L.subtitle}
                </p>
              </div>

              {/* 核心指标卡 */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  data-oe-total-stars
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3.5"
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

                <div
                  data-oe-mastered-count
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3.5"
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

              {/* 进度条 */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--muted)]">
                <div
                  className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-700"
                  style={{ width: `${starPct}%` }}
                />
              </div>

              {/* 颁证与下载区 */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-5 py-5">
                <p className="text-[10px] tracking-[0.2em] text-[var(--muted-foreground)] uppercase">
                  {L.consoleTitle}
                </p>
                <p className="mt-2 font-[family-name:var(--font-serif-sc)] text-[13px] leading-[1.85] text-[var(--foreground)]">
                  {L.consoleSubtitle}
                </p>

                {/*
                 * ⛔ **样张状态提示放在这里，不放在证书纸面上**——
                 *    证书必须 100% 干净（像参考图那样）。
                 *    「当前展示的是样张」这类系统提示归控制台管。
                 */}
                {isSample ? (
                  <p
                    data-oe-certificate-sample-hint
                    className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[11px] leading-relaxed text-[var(--muted-foreground)]"
                  >
                    {isEn
                      ? "The certificate currently shows a 3-course sample. Your completed courses are written in as soon as each one reaches full mastery."
                      : tw
                        ? "證書目前展示 3 門核心課樣張。每門課達到滿星精通後，即時寫入所學課程。"
                        : "证书目前展示 3 门核心课样张。每门课达到满星精通后，即时写入所学课程。"}
                  </p>
                ) : null}

                <div className="mt-4 flex flex-col gap-2.5">
                  {/* 主按钮 */}
                  <button
                    type="button"
                    data-oe-issue-and-download
                    onClick={handlePrimaryAction}
                    className={cn(
                      "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-[13px] font-medium transition-all",
                      allMastered
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_12px_28px_-14px_rgba(29,78,216,0.7)] hover:opacity-92"
                        : "border border-[var(--primary)]/45 bg-[var(--primary)]/10 text-[var(--primary)] hover:bg-[var(--primary)]/16",
                    )}
                  >
                    <Award size={15} strokeWidth={2.2} />
                    {L.issueAndDownload}
                  </button>

                  {/* 下载区 */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-oe-download-hd
                      onClick={handleDownload}
                      disabled={exportState === "working"}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-[12.5px] font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 disabled:cursor-wait disabled:opacity-60"
                    >
                      {exportState === "working" ? (
                        <Loader2 size={14} strokeWidth={2.4} className="animate-spin" />
                      ) : exportState === "done" ? (
                        <Check size={14} strokeWidth={2.8} />
                      ) : (
                        <ImageDown size={14} strokeWidth={2.2} />
                      )}
                      {exportState === "working"
                        ? L.downloading
                        : exportState === "done"
                          ? L.downloaded
                          : L.downloadOfficial}
                    </button>
                    <button
                      type="button"
                      data-oe-download-sample
                      onClick={handleDownload}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-[12.5px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/45 hover:text-[var(--foreground)]"
                    >
                      <Download size={13} strokeWidth={2.2} />
                      {L.downloadPreview}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-[12.5px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/45 hover:text-[var(--foreground)]"
                    >
                      <Printer size={13} strokeWidth={2.2} />
                      {L.print}
                    </button>
                  </div>
                </div>
              </div>

              {/* 阶段性成就勋章区 */}
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[var(--muted-foreground)] uppercase">
                  {L.milestones}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {milestones.map((m) => (
                    <div
                      key={m.key}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 transition-colors",
                        m.reached
                          ? "border-[var(--primary)]/45 bg-[var(--primary)]/8"
                          : "border-[var(--border)] bg-[var(--card)]",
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

              {/* 语文认证预告卡 */}
              <div
                data-oe-language-certificate
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-5 py-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--muted)]">
                    <Sparkles size={14} strokeWidth={2.1} className="text-[var(--muted-foreground)]" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-[family-name:var(--font-serif-sc)] text-[13px] font-semibold text-[var(--foreground)]">
                      {L.languageCertTitle}
                    </p>
                    <p className="mt-0.5 truncate text-[10.5px] text-[var(--muted-foreground)]">
                      {L.languageCertSubtitle}
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] text-[var(--muted-foreground)]">
                  {L.languageCertPreparing}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* ══════════════ 下方全宽 · 掌握度星图 ══════════════ */}
        <section className="mt-12 w-full" data-oe-star-map>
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

      {/* ══════════════ 进度提示弹窗 · 未满星时点主按钮 ══════════════ */}
      {progressOpen ? (
        <div
          className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(7,13,25,0.72)] p-6"
          onClick={() => setProgressOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-[440px] rounded-2xl border border-slate-200/90 bg-white px-7 py-7 text-slate-900 shadow-2xl dark:border-[#2B3E63] dark:bg-[#0F172A] dark:text-slate-100"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-5">
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.22em] text-[#1D4ED8] uppercase dark:text-[var(--gold)]">
                  {L.consoleTitle}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-serif-sc)] text-[19px] leading-tight font-semibold">
                  {L.progressTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProgressOpen(false)}
                aria-label={L.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-[#2B3E63] dark:text-[#9FB0CC] dark:hover:bg-[#16243F] dark:hover:text-white"
              >
                <X size={15} strokeWidth={2.2} />
              </button>
            </div>

            <p className="mt-4 text-[12.5px] leading-[1.85] text-slate-600 dark:text-[#A8B7CE]">
              {L.progressHint
                .replace("${X}", String(masteredCount))
                .replace("${N}", String(rows.length))}
            </p>

            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#16243F]">
              <div
                className="h-full rounded-full bg-[#1D4ED8]"
                style={{ width: `${starPct}%` }}
              />
            </div>
            <p className="mt-3 text-[12px] text-slate-500 dark:text-[#A8B7CE]">
              {L.filters.pending} {remaining} {isEn ? "courses" : tw ? "課" : "课"}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setProgressOpen(false)}
                className="inline-flex h-10 items-center rounded-xl border border-slate-200/90 px-4 text-[12.5px] font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-[#2B3E63] dark:text-[#9FB0CC] dark:hover:bg-[#16243F]"
              >
                {L.close}
              </button>
              <Link
                href="/map"
                onClick={() => setProgressOpen(false)}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-[12.5px] font-medium text-white transition-opacity hover:opacity-92"
              >
                <Compass size={14} strokeWidth={2.2} />
                {L.progressOk}
              </Link>
            </div>
          </div>
        </div>
      ) : null}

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
          className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(7,13,25,0.78)] p-6"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-[420px]"
            onClick={(event) => event.stopPropagation()}
          >
            {(() => {
              const topic = certTopicOf(preview);
              const record = readCourseRecord(preview.id);
              const serial = courseSerial(preview.id, record.completedAt);
              const date = new Date(record.completedAt)
                .toISOString()
                .slice(0, 10);
              const credentialLabels = {
                titleEn: "COURSE CREDENTIAL",
                titleZh: "单课通关凭证",
                titleTw: "單課通關憑證",
                leadEn:
                  "has completed the lesson and mastered its assessment",
                starsLabel: L.credentialStars,
                serialLabel: isEn ? "Serial" : tw ? "編號" : "编号",
                dateLabel: isEn ? "Date" : tw ? "日期" : "日期",
                brand: L.brand,
              };

              /*
               * ⛔ **预览与下载共用同一份 payload**——
               *    屏幕上的 canvas 与导出的 PNG 必然一致。
               */
              const credentialPayload: CourseCredentialPayload = {
                no: preview.no,
                titleZh: pick(preview.title),
                titleEn: preview.title.en,
                topicZh: tw ? topic.tw : topic.zh,
                topicEn: topic.en,
                stars: 3,
                serial,
                date,
                traditional: tw,
                labels: credentialLabels,
              };

              return (
                <>
                  <CourseCredentialCard
                    payload={credentialPayload}
                    className="w-full shadow-2xl"
                  />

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
                      onClick={async () => {
                        await downloadCourseCredentialPng(
                          credentialPayload,
                          `CLASSIQUE-Credential-${preview.no}-${date}`,
                        );
                      }}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-4 text-[12.5px] font-medium text-[#0B162C] transition-opacity hover:opacity-90"
                    >
                      <ImageDown size={13} strokeWidth={2.2} />
                      {L.credentialDownload}
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      ) : null}
    </div>
  );
}
