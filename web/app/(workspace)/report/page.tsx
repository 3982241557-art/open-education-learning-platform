"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Award, Check, Download, Printer, X } from "lucide-react";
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
 * 荣誉展厅（/report）
 * ==================
 *
 * 一间沉静的展厅：中央陈列一张馆藏级的纸质主证书，下方是已获单课
 * 通关勋章的展架。
 *
 * 与旧版结构的区别
 * ----------------
 *
 * 旧版是**左右双栏 + 19 行课程清单**：左边把每一课都列一遍（不管
 * 通没通关），右边塞进一张深蓝抬头的大证书，底下还压着一段
 * 「凭证机制说明」。信息密度高得喘不过气，而且深蓝抬头配黑色商标
 * 几乎看不见字。
 *
 * 现在：
 *
 * 1. **单列居中**——一个视口，一件展品；
 * 2. **主证书始终是浅纸底**——无论网页处于浅色还是深色模式，
 *    纸面都保持 ``#FDFCF9`` 的微暖美术纸白，保证尊贵感与打印
 *    准确性。抬头用**深色版**商标，黑字贴浅纸，一眼清晰；
 * 3. **未通关只盖一枚状态徽印**——不再铺开密密麻麻的未学清单；
 * 4. **下方展架只陈列已解锁的成就**——没通关任何一课时，只留一
 *    句温和的留白提示和一个入口按钮；
 * 5. **零开发机制说明**——「文件夹同步」「裁切水印」「自动截封面」
 *    「Whisper」「本地存储」这类内部验收文字全部删除。
 *
 * PDF
 * ---
 *
 * ⛔ **不引入任何 PDF 库**——浏览器的「打印 → 另存为 PDF」产出的是
 *    **矢量** PDF，文字可选可搜，体积比光栅化截图小一个数量级。
 */

/** 证书纸面颜色——永远保持浅纸底。 */
const PAPER = "#FDFCF9";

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
    setName(readLearnerName());
  }, []);

  const L = useMemo(
    () => ({
      title: isEn
        ? "Hall of Honour"
        : tw
          ? "榮譽廳"
          : "荣誉展厅",
      subtitle: isEn
        ? "Every credential below was earned by finishing a lesson and passing its assessment."
        : tw
          ? "下方每一枚憑證，都是完整看完一課並通過隨堂測驗而得。"
          : "下方每一枚凭证，都是完整看完一课并通过随堂测验而得。",
      nameLabel: isEn
        ? "Your name"
        : tw
          ? "你的姓名"
          : "你的姓名",
      namePlaceholder: isEn
        ? "Enter your name"
        : tw
          ? "請輸入姓名"
          : "请输入姓名",
      saved: isEn ? "Saved" : tw ? "已儲存" : "已保存",
      saveHint: isEn
        ? "Your name is written on the certificate above."
        : tw
          ? "姓名會即時同步到上方證書抬頭。"
          : "姓名会即时同步到上方证书抬头。",
      print: isEn ? "Print / Export PDF" : tw ? "列印 / 匯出 PDF" : "打印 / 导出 PDF",
      certTitle: isEn
        ? "Certificate of Completion · Everything is Mathematics"
        : tw
          ? "一切皆數學 · 修學結課證書"
          : "一切皆数学 · 修学结课证书",
      certifies: isEn
        ? "This certifies that"
        : tw
          ? "茲證明"
          : "兹证明",
      certBody: isEn
        ? "has completed every course in the Open Education learning path, finishing each lesson and passing the in-class assessment of every one."
        : tw
          ? "已完成開放教育學習鏈路中的全部課程，完整看完每一課並通過每一課的隨堂測驗。"
          : "已完成开放教育学习链路中的全部课程，完整看完每一课并通过每一课的随堂测验。",
      inProgress: isEn
        ? "In progress"
        : tw
          ? "修學進行中"
          : "修学进行中",
      achieved: isEn
        ? "Achievement unlocked"
        : tw
          ? "成就達成"
          : "成就达成",
      issueDate: isEn ? "Date of Issue" : tw ? "頒發日期" : "颁发日期",
      certNo: isEn ? "Certificate No." : tw ? "證書編號" : "证书编号",
      medals: isEn
        ? "Course Credentials"
        : tw
          ? "單課通關憑證"
          : "单课通关凭证",
      medalsEmpty: isEn
        ? "Nothing on the wall yet. Finish a lesson and pass its assessment, and the first credential will appear here."
        : tw
          ? "展架上還空著。完整看完一課並通過隨堂測驗，第一枚憑證就會出現在這裡。"
          : "展架上还空着。完整看完一课并通过随堂测验，第一枚凭证就会出现在这里。",
      startFirst: isEn
        ? "Go to the learning path and begin the first course →"
        : tw
          ? "前往學習鏈路開始第一課 →"
          : "前往学习链路开始第一课 →",
      unlockDate: isEn ? "Achieved" : tw ? "達成日期" : "达成日期",
      close: isEn ? "Close" : tw ? "關閉" : "关闭",
      printOne: isEn ? "Print" : tw ? "列印" : "打印",
      coursePass: isEn
        ? "Course Credential"
        : tw
          ? "單課通關憑證"
          : "单课通关凭证",
      coursePassBody: isEn
        ? "has completed the lesson and passed the in-class assessment."
        : tw
          ? "已完成本課講解並通過隨堂測驗。"
          : "已完成本课讲解并通过随堂测验。",
      brand: isEn ? "DreamClass" : tw ? "DreamClass 夢想課堂" : "DreamClass 梦想课堂",
    }),
    [isEn, tw],
  );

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

  /** 已解锁的单课凭证——展架上只陈列这些。 */
  const earned = useMemo(() => rows.filter((r) => r.passed), [rows]);

  const completedAt = useMemo(() => {
    const times = earned.map((r) => r.record.completedAt).filter((t) => t > 0);
    return times.length > 0 ? Math.max(...times) : Date.now();
  }, [earned]);

  const certId = useMemo(
    () => certificateNumber(name || "learner", publishedIds, completedAt),
    [name, publishedIds, completedAt],
  );

  const saveName = useCallback(() => {
    setLearnerName(name.trim());
    setNameSaved(true);
    window.setTimeout(() => setNameSaved(false), 1800);
  }, [name]);

  /** 打印当前预览的单课凭证。 */
  const printPreview = useCallback(() => {
    window.print();
  }, []);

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

  const progressPct =
    publishedIds.length > 0 ? (completed / publishedIds.length) * 100 : 0;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-[var(--background)]">
      {/* ══════════════ 顶部极简荣誉条 ══════════════ */}
      <header className="no-print sticky top-0 z-30 flex shrink-0 flex-wrap items-center gap-4 border-b border-[var(--border)] bg-[var(--background)] px-6 py-3.5">
        {/* 标题 */}
        <div className="min-w-0">
          <h1 className="font-[family-name:var(--font-serif-sc)] text-[19px] leading-tight font-semibold text-[var(--foreground)]">
            {L.title}
          </h1>
          <p className="mt-0.5 text-[11.5px] text-[var(--muted-foreground)]">
            {L.subtitle}
          </p>
        </div>

        <div className="flex-1" />

        {/* 学习者姓名输入 */}
        <label className="flex items-center gap-2">
          <span className="text-[11.5px] whitespace-nowrap text-[var(--muted-foreground)]">
            {L.nameLabel}
          </span>
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setNameSaved(false);
            }}
            onBlur={saveName}
            placeholder={L.namePlaceholder}
            className="w-[150px] rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[12.5px] text-[var(--foreground)] outline-none transition-colors focus:border-[var(--primary)]"
          />
        </label>

        {/* 进度条 */}
        <div className="flex min-w-[150px] flex-1 items-center gap-2.5 sm:max-w-[240px]">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--muted)]">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[11.5px] whitespace-nowrap text-[var(--muted-foreground)]">
            {isEn
              ? `${completed} / ${publishedIds.length}`
              : tw
                ? `已通關 ${completed} / ${publishedIds.length}`
                : `已通关 ${completed} / ${publishedIds.length}`}
          </span>
        </div>

        {/* 打印主按钮 */}
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-[12.5px] font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 hover:shadow-[0_10px_24px_-12px_rgba(29,78,216,0.6)]"
        >
          <Printer size={13} strokeWidth={2.2} />
          {L.print}
        </button>
      </header>

      {/* ══════════════ 展厅主体 ══════════════ */}
      <main className="mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center gap-10 px-6 py-10">
        {/* ── 主证书 ── */}
        <section
          data-oe-final-certificate
          className="w-full"
          style={{ color: "#0F172A" }}
        >
          <div
            className="relative overflow-hidden rounded-[3px] px-9 py-10 shadow-[0_28px_70px_-30px_rgba(11,22,44,0.45)] sm:px-14 sm:py-12"
            style={{ backgroundColor: PAPER }}
          >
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
                className={cn(
                  "pointer-events-none absolute h-5 w-5",
                  pos,
                )}
                style={{ borderColor: "rgba(197,155,56,0.6)" }}
              />
            ))}

            <div className="relative">
              {/* ── 抬头 ── */}
              <header className="flex flex-col items-center text-center">
                {/* ⛔ 深色版商标——黑字贴浅纸，永远清晰。 */}
                <ClassiqueLogo tone="on-light" width={196} />
                <p className="mt-2 font-[family-name:var(--font-display)] text-[9.5px] leading-none font-medium tracking-[0.34em] text-[#0F172A]/55 uppercase">
                  Open Education
                </p>

                <div className="mt-7 flex h-px w-24 items-center">
                  <span className="h-px flex-1 bg-[#0F172A]/25" />
                  <span className="ml-1 h-px w-6 bg-[#C59B38]" />
                </div>

                <h2 className="mt-5 font-[family-name:var(--font-serif-sc)] text-[clamp(19px,3vw,27px)] leading-tight font-semibold tracking-tight text-[#0F172A]">
                  {L.certTitle}
                </h2>
              </header>

              {/* ── 主体 ── */}
              <div className="mt-8 text-center">
                <p className="text-[11px] tracking-[0.22em] text-[#0F172A]/50 uppercase">
                  {L.certifies}
                </p>

                {/* 姓名——可编辑，实时同步 */}
                <div className="no-print mx-auto mt-2 max-w-[420px]">
                  <input
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setNameSaved(false);
                    }}
                    onBlur={saveName}
                    placeholder={L.namePlaceholder}
                    className="w-full border-b border-dashed border-[#0F172A]/25 bg-transparent pb-1.5 text-center font-[family-name:var(--font-serif-sc)] text-[26px] leading-tight text-[#0F172A] outline-none transition-colors focus:border-[#C59B38]"
                  />
                  <p className="mt-1.5 text-[10.5px] text-[#0F172A]/45">
                    {nameSaved ? L.saved : L.saveHint}
                  </p>
                </div>

                {/* 打印时显示纯文本姓名 */}
                <p className="hidden font-[family-name:var(--font-serif-sc)] text-[26px] leading-tight text-[#0F172A] print:block">
                  {name || "—"}
                </p>

                <p className="mx-auto mt-6 max-w-[560px] font-[family-name:var(--font-serif-sc)] text-[14px] leading-[1.9] text-[#0F172A]/72">
                  {L.certBody}
                </p>
              </div>

              {/* ── 状态徽印 ── */}
              <div className="mt-8 flex flex-col items-center">
                {finalUnlocked ? (
                  <div className="flex flex-col items-center gap-2.5">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2"
                      style={{
                        backgroundColor: "rgba(197,155,56,0.14)",
                        border: "1px solid rgba(197,155,56,0.5)",
                      }}
                    >
                      <Check
                        size={14}
                        strokeWidth={2.8}
                        className="text-[#8A6A20]"
                      />
                      <span className="text-[12px] font-medium tracking-[0.1em] text-[#8A6A20]">
                        {L.achieved}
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
                   * ⛔ 未通关时只盖**一枚**克制的半透明状态徽印——
                   *    绝不铺开密密麻麻的未学课程大列表。
                   */
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2"
                    style={{
                      backgroundColor: "rgba(15,23,42,0.05)",
                      border: "1px solid rgba(15,23,42,0.14)",
                    }}
                  >
                    <span
                      className="block h-1.5 w-1.5 rounded-full bg-[#0F172A]/35"
                    />
                    <span className="text-[12px] font-medium tracking-[0.1em] text-[#0F172A]/55">
                      {L.inProgress} · {completed} / {publishedIds.length}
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
        </section>

        {/* ══════════════ 单课通关勋章展架 ══════════════ */}
        <section className="w-full" data-oe-medals>
          <h2 className="font-[family-name:var(--font-serif-sc)] text-[16px] font-semibold text-[var(--foreground)]">
            {L.medals}
          </h2>

          {earned.length === 0 ? (
            /* 一句温和优雅的留白提示 + 一个入口按钮。 */
            <div className="mt-4 flex flex-col items-center gap-5 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center">
              <p className="max-w-[440px] text-[13px] leading-[1.9] text-[var(--muted-foreground)]">
                {L.medalsEmpty}
              </p>
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-[12.5px] font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 hover:shadow-[0_10px_24px_-12px_rgba(29,78,216,0.6)]"
              >
                {L.startFirst}
              </Link>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {earned.map(({ course, record }) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setPreview(course)}
                  className="group flex flex-col items-start rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 text-left transition-all hover:border-[var(--primary)] hover:shadow-[0_14px_34px_-18px_rgba(11,22,44,0.4)]"
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="font-mono text-[10.5px] tracking-[0.1em] text-[var(--muted-foreground)]">
                      {course.no}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-medium"
                      style={{
                        backgroundColor: "rgba(197,155,56,0.14)",
                        color: "var(--gold-deep)",
                      }}
                    >
                      <Award size={9} strokeWidth={2.8} />
                      {isEn ? "Passed" : tw ? "已通關" : "已通关"}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 font-[family-name:var(--font-serif-sc)] text-[13px] leading-snug font-semibold text-[var(--foreground)]">
                    {pick(course.title)}
                  </p>
                  <p className="mt-2 text-[10.5px] text-[var(--muted-foreground)]">
                    {L.unlockDate} ·{" "}
                    <span className="font-mono">
                      {new Date(record.completedAt).toISOString().slice(0, 10)}
                    </span>
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* ══════════════ 单课凭证预览弹窗 ══════════════ */}
      {preview ? (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[rgba(7,13,25,0.72)] p-6"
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
                <ClassiqueLogo tone="on-light" width={150} />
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
                    {L.unlockDate} ·{" "}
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
                {L.printOne}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
