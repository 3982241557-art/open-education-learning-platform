"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  Download,
  GraduationCap,
  Printer,
  Sparkles,
} from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import { DREAM_CLASSROOM } from "@/data/site-config";
import {
  BRAND_TEAM_EN,
  BRAND_TEAM_ZH_CN,
  BRAND_TEAM_ZH_TW,
} from "@/lib/branding";
import ClassiqueLogo from "@/components/ClassiqueLogo";
import { cn } from "@/lib/cn";
import { useCourseLanguage } from "@/lib/course-i18n";
import { loadCourses, type Course } from "@/lib/course-manifest";
import {
  certificateNumber,
  countPassed,
  courseSerial,
  isFinalCertificateUnlocked,
  readCourseRecord,
  readLearnerName,
  setLearnerName,
} from "@/lib/course-progress";

/**
 * 学习成果与证书（/report）
 * ========================
 *
 * 两级证书体系
 * ------------
 *
 * 1. **单课通关凭证** —— 任一课程满足「视频完播 + 测验通过」
 *    即立刻解锁，并给出凭证编号；
 * 2. **结课总证书（Open Education × 梦想课堂）** —— 画廊里所有
 *    已上架课程全部通关后自动解锁，含学习者姓名编辑、课程清单、
 *    证书编号与打印 / 导出 PDF 按钮。
 *
 * 持久化
 * ------
 *
 * ``localStorage`` 按课程 ``id`` 记录 ``videoCompleted`` /
 * ``quizPassed`` / ``quizScore`` / ``completedAt`` / ``learnerName``。
 *
 * PDF
 * ---
 *
 * ⛔ **不引入任何 PDF 库**——浏览器的「打印 → 另存为 PDF」产出的是
 *    **矢量** PDF，文字可选可搜，体积比光栅化截图小一个数量级。
 */

export default function ReportPage() {
  const { isEn, locale, pick } = useCourseLanguage();
  const { displayName } = useProfile();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);
  const [name, setName] = useState("");
  const [nameSaved, setNameSaved] = useState(false);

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
    window.addEventListener("oe:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("oe:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  useEffect(() => {
    const stored = readLearnerName();
    setName(stored || displayName || "");
  }, [displayName]);

  const labels = useMemo(() => {
    const tw = locale === "zh-TW";
    const done = countPassed(
      courses.map((course) => course.id),
    );
    return {
      brand: isEn
        ? "Open Education × Dream Classroom"
        : tw
          ? "開放教育 × 夢想課堂"
          : "开放教育 × 梦想课堂",
      title: isEn
        ? "Credentials & Certificates"
        : tw
          ? "學習憑證與證書"
          : "学习凭证与证书",
      print: isEn ? "Print" : tw ? "列印" : "打印",
      gallery: isEn ? "Gallery" : tw ? "課程畫廊" : "课程画廊",
      credentials: isEn
        ? "Course credentials"
        : tw
          ? "單課通關憑證"
          : "单课通关凭证",
      credentialsHint: isEn
        ? "A course credential unlocks the moment the video is watched through and at least two of the three in-class questions are answered correctly."
        : tw
          ? "影片完播且三道隨堂題答對至少 2 道，本課憑證即刻解鎖。"
          : "视频完播且三道随堂题答对至少 2 道，本课凭证即刻解锁。",
      unlocked: isEn ? "Unlocked" : tw ? "已解鎖" : "已解锁",
      continue: isEn ? "Continue" : tw ? "去完成" : "去完成",
      final: isEn
        ? "Certificate of Completion"
        : tw
          ? "結課總證書"
          : "结课总证书",
      everything: isEn ? "Everything is Math" : tw ? "一切皆數學" : "一切皆数学",
      certifies: isEn ? "This certifies that" : tw ? "茲證明" : "兹证明",
      namePlaceholder: isEn
        ? "Your name on the certificate"
        : tw
          ? "證書上的姓名"
          : "证书上的姓名",
      saved: isEn ? "Saved" : tw ? "已儲存" : "已保存",
      saveHint: isEn
        ? "Edit the name, then click outside to save"
        : tw
          ? "可編輯姓名，點擊空白處儲存"
          : "可编辑姓名，点击空白处保存",
      completes: isEn
        ? `has completed all ${courses.length} published course lectures — each one a real recorded lesson with an English subtitle track — and passed the in-class assessment of every one of them.`
        : tw
          ? `已完成全部 ${courses.length} 門已上架的課程講解——每一課都是真實錄製並附英文字幕——且每一門的隨堂測驗均已通過。`
          : `已完成全部 ${courses.length} 门已上架的课程讲解——每一课都是真实录制并附英文字幕——且每一门的随堂测验均已通过。`,
      number: isEn ? "Certificate No." : tw ? "證書編號" : "证书编号",
      issued: isEn ? "Issued" : tw ? "頒發日期" : "颁发日期",
      unlockHint: isEn
        ? `Complete every published course — the video watched through and the quiz passed — to unlock the final certificate. ${done} of ${courses.length} done.`
        : tw
          ? `完成全部已上架課程（影片完播 + 測驗通過）即可解鎖結課總證書。目前已完成 ${done} / ${courses.length} 課。`
          : `完成全部已上架课程（视频完播 + 测验通过）即可解锁结课总证书。目前已完成 ${done} / ${courses.length} 课。`,
      how: isEn
        ? "How the credential works"
        : tw
          ? "憑證機制說明"
          : "凭证机制说明",
      howBody: isEn
        ? "Every course is a real recorded lecture synchronised from the production folder: the tail watermark is trimmed, a poster frame is captured, and the English subtitle track is generated from a timestamped transcription of the actual narration."
        : tw
          ? "每一課都是從製作資料夾同步而來的真實錄製講解：片尾浮水印已裁切、封面畫面自動擷取、英文字幕則依據真實口播的逐句時間戳生成。"
          : "每一课都是从制作文件夹同步而来的真实录制讲解：片尾水印已裁切、封面画面自动截取、英文字幕则依据真实口播的逐句时间戳生成。",
      howBody2: isEn
        ? "Progress is stored per course id in this browser only. Nothing is uploaded."
        : tw
          ? "學習進度只按課程 id 存放在本機瀏覽器裡，不會上傳到任何伺服器。"
          : "学习进度只按课程 id 存放在本机浏览器里，不会上传到任何服务器。",
      stillNeed: isEn ? "Still needed" : tw ? "尚待完成" : "还差",
      needVideo: isEn
        ? "Watch the video through"
        : tw
          ? "看完本課影片"
          : "完成本课视频",
      needQuiz: isEn
        ? "Pass the in-class quiz"
        : tw
          ? "通過本課隨堂測驗"
        : "完成本课测验",
    };
  }, [isEn, locale, courses.length]);

  const rows = useMemo(
    () =>
      courses.map((course) => {
        const record = readCourseRecord(course.id);
        return {
          course,
          record,
          passed: record.videoCompleted && record.quizPassed,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [courses, tick],
  );

  const publishedIds = useMemo(() => rows.map((r) => r.course.id), [rows]);
  const completed = useMemo(
    () => countPassed(publishedIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [publishedIds, tick],
  );
  const finalUnlocked = useMemo(
    () => isFinalCertificateUnlocked(publishedIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [publishedIds, tick],
  );

  const completedAt = useMemo(() => {
    const times = rows
      .filter((r) => r.passed)
      .map((r) => r.record.completedAt)
      .filter((t) => t > 0);
    return times.length > 0 ? Math.max(...times) : Date.now();
  }, [rows]);

  const certId = useMemo(
    () => certificateNumber(name || "learner", publishedIds, completedAt),
    [name, publishedIds, completedAt],
  );

  const saveName = useCallback(() => {
    setLearnerName(name.trim());
    setNameSaved(true);
    window.setTimeout(() => setNameSaved(false), 1800);
  }, [name]);

  if (!loaded) {
    return (
      <div className="flex h-full items-center justify-center bg-[var(--background)]">
        <span
          aria-busy="true"
          className="block h-6 w-6 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--ink-inverse)]"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[var(--background)]">
      {/* ── 顶部条 ── */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--card)] px-6 py-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium tracking-[0.18em] text-[var(--muted-foreground)] uppercase">
            {labels.brand}
          </p>
          <h1 className="mt-0.5 truncate font-serif text-[19px] leading-tight text-[var(--foreground)]">
            {labels.title}
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)]">
            {certId}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 text-[11.5px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--background)]"
          >
            <Printer size={12} strokeWidth={2.2} />
            {labels.print}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 text-[11.5px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--background)]"
          >
            <Download size={12} strokeWidth={2.2} />
            PDF
          </button>
          <Link
            href="/courses"
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0B162C] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-[#152a4d]"
          >
            {labels.gallery}
          </Link>
        </div>
      </header>

      {/* ── 主体 ── */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)]">
        {/* 左：单课凭证 */}
        <section className="flex min-h-0 flex-col gap-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
            {/* 单课凭证抬头 —— 主品牌 + 教育理念 */}
            <div className="flex items-center gap-3">
              <ClassiqueLogo tone="on-light" width={104} />
              <span className="font-[family-name:var(--font-display)] text-[8.5px] leading-tight font-medium tracking-[0.28em] text-[var(--muted-foreground)] uppercase">
                Open Education
              </span>
            </div>
            <h2 className="mt-3.5 text-[14px] font-semibold text-[var(--foreground)]">
              {labels.credentials}
              <span className="ml-1.5 text-[12px] font-normal text-[var(--muted-foreground)]">
                ({completed}/{publishedIds.length})
              </span>
            </h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
              {labels.credentialsHint}
            </p>

            <div className="mt-3.5 space-y-2">
              {rows.map(({ course, record, passed }) => (
                <div
                  key={course.id}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5",
                    passed ? "border-[var(--gold)] bg-[var(--gold-soft)]" : "border-[var(--border)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-[12.5px] font-medium text-[var(--foreground)]">
                        <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                          {course.no}
                        </span>
                        {pick(course.title)}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[var(--muted-foreground)]">
                        {isEn
                          ? `video ${record.videoCompleted ? "✓" : "—"} · quiz ${record.quizPassed ? "✓" : "—"} · ${record.quizScore}/3`
                          : locale === "zh-TW"
                            ? `影片 ${record.videoCompleted ? "✓" : "—"} · 測驗 ${record.quizPassed ? "✓" : "—"} · 答對 ${record.quizScore}/3`
                            : `视频 ${record.videoCompleted ? "✓" : "—"} · 测验 ${record.quizPassed ? "✓" : "—"} · 答对 ${record.quizScore}/3`}
                      </p>
                    </div>
                    {passed ? (
                      <span className="shrink-0 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--gold)] bg-[var(--card)] px-2 py-0.5 text-[10px] font-medium text-[var(--gold-deep)]">
                          <Award size={9} strokeWidth={2.8} />
                          {labels.unlocked}
                        </span>
                        <span className="mt-1 block font-mono text-[9.5px] text-[var(--gold-deep)]">
                          {courseSerial(course.id, record.completedAt)}
                        </span>
                      </span>
                    ) : (
                      <span className="no-print flex shrink-0 flex-col items-end gap-1">
                        {!record.videoCompleted ? (
                          <span className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                            {labels.needVideo}
                          </span>
                        ) : null}
                        {!record.quizPassed ? (
                          <span className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                            {labels.needQuiz}
                          </span>
                        ) : null}
                        <Link
                          href={`/lab?course=${encodeURIComponent(course.id)}`}
                          className="inline-flex h-7 items-center rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 text-[10.5px] font-medium text-[#0B162C] transition-colors hover:bg-[var(--background)]"
                        >
                          {labels.continue}
                        </Link>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 右：结课总证书 */}
        <section className="flex min-h-0 flex-col gap-4">
          <div
            data-oe-final-certificate
            className={cn(
              "overflow-hidden rounded-2xl border bg-[var(--card)]",
              finalUnlocked ? "border-[var(--ink-inverse)]" : "border-[var(--border)]",
            )}
          >
            {/* 证书头 */}
            <div className="relative bg-[#0B162C] px-7 py-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {/*
                   * 主品牌抬头 —— 深色版 CLASSIQUE® 商标。
                   *
                   * ⛔ 证书纸张**始终保持适合打印的经典典雅浅色纸质
                   *    排版**，配深色版商标。所以这里用 ``on-light``
                   *    强制深色版，不跟随屏幕主题。
                   */}
                  <div className="flex items-center gap-3">
                    <ClassiqueLogo tone="on-light" width={132} />
                    {/* 教育理念副标——克制的大写字距 */}
                    <span className="font-[family-name:var(--font-display)] text-[9px] leading-tight font-medium tracking-[0.28em] text-white/55 uppercase">
                      Open Education
                    </span>
                  </div>
                  <p className="mt-3 text-[10px] tracking-[0.24em] text-white/55 uppercase">
                    {labels.final}
                  </p>
                  <p className="mt-1 font-serif text-[22px] leading-tight">
                    {labels.everything}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/55">
                    {DREAM_CLASSROOM.name}
                    {isEn
                      ? " (Dream Classroom)"
                      : locale === "zh-TW"
                        ? `（${DREAM_CLASSROOM.hqLabel}）`
                        : `（${DREAM_CLASSROOM.hqLabel}）`}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]">
                  <GraduationCap size={22} strokeWidth={2} />
                </span>
              </div>
            </div>

            <div className="px-7 py-5">
              {!finalUnlocked ? (
                /* ── 未解锁：进度条 ── */
                <div>
                  <p className="text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                    {labels.unlockHint}
                  </p>
                  <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-[var(--muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-700"
                      style={{
                        width: `${
                          publishedIds.length > 0
                            ? (completed / publishedIds.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {rows.map(({ course, passed }) => (
                      <span
                        key={course.id}
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[10px]",
                          passed
                            ? "border-[var(--primary)]/35 bg-[var(--primary)]/8 text-[var(--primary)]"
                            : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]",
                        )}
                      >
                        {course.no} {pick(course.title)}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                /* ── 已解锁：正式证书 ── */
                <div>
                  <p className="text-[11.5px] text-[var(--muted-foreground)]">
                    {labels.certifies}
                  </p>

                  {/* 学习者姓名 */}
                  <div className="no-print mt-1.5">
                    <input
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        setNameSaved(false);
                      }}
                      onBlur={saveName}
                      placeholder={labels.namePlaceholder}
                      className="w-full border-b border-dashed border-[var(--border)] bg-transparent pb-1 font-serif text-[21px] leading-tight text-[var(--foreground)] outline-none transition-colors focus:border-[var(--ink-inverse)]"
                    />
                    <p className="mt-1 text-[10.5px] text-[var(--muted-foreground)]">
                      {nameSaved ? labels.saved : labels.saveHint}
                    </p>
                  </div>

                  <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted-foreground)]">
                    {labels.completes}
                  </p>

                  {/* 课程清单 */}
                  <ul className="mt-3.5 space-y-1">
                    {rows.map(({ course, record }) => (
                      <li
                        key={course.id}
                        className="flex items-center gap-2 border-b border-[var(--muted)] pb-1 text-[11.5px] text-[var(--muted-foreground)] last:border-0"
                      >
                        <Sparkles
                          size={10}
                          strokeWidth={2.6}
                          className="text-[var(--gold)]"
                        />
                        <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                          {course.no}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {pick(course.title)}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                          {record.quizScore}/3
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* 编号与日期 */}
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--border)] pt-3">
                    <div>
                      <p className="text-[9.5px] tracking-[0.16em] text-[var(--muted-foreground)] uppercase">
                        {labels.number}
                      </p>
                      <p className="mt-0.5 font-mono text-[12px] text-[var(--foreground)]">
                        {certId}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9.5px] tracking-[0.16em] text-[var(--muted-foreground)] uppercase">
                        {labels.issued}
                      </p>
                      <p className="mt-0.5 font-mono text-[12px] text-[var(--foreground)]">
                        {new Date(completedAt).toISOString().slice(0, 10)}
                      </p>
                    </div>
                  </div>

                  {/*
                   * 落款 —— 发起团队。
                   *
                   * ⛔ 打印排版要**清晰居中不截断**，所以这里留足
                   *    行高与间距，不做任何压缩。
                   */}
                  <div className="mt-5 border-t border-[var(--border)] pt-3.5 text-center">
                    <p className="font-[family-name:var(--font-serif-sc)] text-[12.5px] font-semibold tracking-[0.02em] text-[var(--foreground)]">
                      {isEn
                        ? BRAND_TEAM_EN
                        : locale === "zh-TW"
                          ? BRAND_TEAM_ZH_TW
                          : BRAND_TEAM_ZH_CN}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-[8.5px] tracking-[0.28em] text-[var(--muted-foreground)] uppercase">
                      Open Education
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 数据来源 */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
            <h2 className="text-[12.5px] font-semibold text-[var(--foreground)]">
              {labels.how}
            </h2>
            <p className="mt-1 text-[11px] leading-relaxed text-[var(--muted-foreground)]">
              {labels.howBody}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted-foreground)]">
              {labels.howBody2}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
