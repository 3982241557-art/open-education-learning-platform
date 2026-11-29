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
import { cn } from "@/lib/cn";
import { useVizLanguage } from "@/lib/viz-i18n";
import { loadVizCourses, type VizCourse } from "@/lib/viz-courses";
import {
  countVizPassed,
  isFinalCertificateUnlocked,
  readLearnerName,
  readVizRecord,
  setLearnerName,
  vizCertificateNumber,
  vizCourseSerial,
} from "@/lib/viz-progress";

/**
 * 学习成果与证书（/report）
 * ========================
 *
 * 两级证书体系
 * ------------
 *
 * 1. **单课通关凭证** —— 任一课程满足「30 秒短片完播 + 测验通过」
 *    即立刻解锁，并给出证书编号；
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
  const { isEn, pick, tw } = useVizLanguage();
  const { displayName } = useProfile();

  const [courses, setCourses] = useState<VizCourse[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);
  const [name, setName] = useState("");
  const [nameSaved, setNameSaved] = useState(false);

  useEffect(() => {
    let alive = true;
    loadVizCourses().then((list) => {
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
    window.addEventListener("oe:viz-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("oe:viz-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  useEffect(() => {
    const stored = readLearnerName();
    setName(stored || displayName || "");
  }, [displayName]);

  const rows = useMemo(
    () =>
      courses.map((course) => {
        const record = readVizRecord(course.id);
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
    () => countVizPassed(publishedIds),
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
    () => vizCertificateNumber(name || "learner", publishedIds, completedAt),
    [name, publishedIds, completedAt],
  );

  const saveName = useCallback(() => {
    setLearnerName(name.trim());
    setNameSaved(true);
    window.setTimeout(() => setNameSaved(false), 1800);
  }, [name]);

  if (!loaded) {
    return (
      <div className="flex h-full items-center justify-center bg-[#F8FAFC]">
        <span
          aria-busy="true"
          className="block h-6 w-6 animate-spin rounded-full border-2 border-[#E2E8F0] border-t-[#0B162C]"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[#F8FAFC]">
      {/* ── 顶部条 ── */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-6 py-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium tracking-[0.18em] text-[#94A3B8] uppercase">
            {isEn ? "Open Education × Dream Classroom" : tw("开放教育 × 梦想课堂")}
          </p>
          <h1 className="mt-0.5 truncate font-serif text-[19px] leading-tight text-[#0F172A]">
            {isEn ? "Credentials & Certificates" : tw("学习凭证与证书")}
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] text-[#334155]">
            {certId}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-2.5 text-[11.5px] text-[#334155] transition-colors hover:bg-[#F8FAFC]"
          >
            <Printer size={12} strokeWidth={2.2} />
            {isEn ? "Print" : tw("打印")}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-2.5 text-[11.5px] text-[#334155] transition-colors hover:bg-[#F8FAFC]"
          >
            <Download size={12} strokeWidth={2.2} />
            PDF
          </button>
          <Link
            href="/courses"
            className="no-print inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0B162C] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-[#152a4d]"
          >
            {isEn ? "Gallery" : tw("课程画廊")}
          </Link>
        </div>
      </header>

      {/* ── 主体 ── */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)]">
        {/* 左：单课凭证 */}
        <section className="flex min-h-0 flex-col gap-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <h2 className="text-[14px] font-semibold text-[#0F172A]">
              {isEn ? "Course Credentials" : tw("单课通关凭证")}
              <span className="ml-1.5 text-[12px] font-normal text-[#64748B]">
                ({completed}/{publishedIds.length})
              </span>
            </h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#64748B]">
              {isEn
                ? "A course credential unlocks the moment the 30-second film is completed and at least two of the three situational questions are answered correctly."
                : tw(
                    "短片完播且三道情境题答对至少 2 道，本课凭证即刻解锁。",
                  )}
            </p>

            <div className="mt-3.5 space-y-2">
              {rows.map(({ course, record, passed }) => (
                <div
                  key={course.id}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5",
                    passed ? "border-[#D9AA4C] bg-[#FDF8EC]" : "border-[#E2E8F0]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-[12.5px] font-medium text-[#0F172A]">
                        <span className="font-mono text-[10.5px] text-[#94A3B8]">
                          {course.no}
                        </span>
                        {pick(course.title)}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#94A3B8]">
                        {isEn
                          ? `film ${record.videoCompleted ? "✓" : "—"} · quiz ${record.quizPassed ? "✓" : "—"} · ${record.quizScore}/3`
                          : tw(
                              `短片 ${record.videoCompleted ? "✓" : "—"} · 测验 ${record.quizPassed ? "✓" : "—"} · 答对 ${record.quizScore}/3`,
                            )}
                      </p>
                    </div>
                    {passed ? (
                      <span className="shrink-0 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D9AA4C] bg-white px-2 py-0.5 text-[10px] font-medium text-[#8A6A20]">
                          <Award size={9} strokeWidth={2.8} />
                          {isEn ? "Unlocked" : tw("已解锁")}
                        </span>
                        <span className="mt-1 block font-mono text-[9.5px] text-[#A98B45]">
                          {vizCourseSerial(course.id, record.completedAt)}
                        </span>
                      </span>
                    ) : (
                      <Link
                        href={`/lab?course=${encodeURIComponent(course.id)}`}
                        className="no-print inline-flex h-7 shrink-0 items-center rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-[10.5px] font-medium text-[#0B162C] transition-colors hover:bg-[#F8FAFC]"
                      >
                        {isEn ? "Continue" : tw("去完成")}
                      </Link>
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
              "overflow-hidden rounded-2xl border bg-white",
              finalUnlocked ? "border-[#0B162C]" : "border-[#E2E8F0]",
            )}
          >
            {/* 证书头 */}
            <div className="relative bg-[#0B162C] px-7 py-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.24em] text-white/55 uppercase">
                    {isEn
                      ? "Certificate of Completion"
                      : tw("结课总证书")}
                  </p>
                  <p className="mt-1 font-serif text-[22px] leading-tight">
                    {isEn ? "Everything is Math" : tw("一切皆数学")}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/55">
                    {DREAM_CLASSROOM.name}
                    {isEn
                      ? " (Dream Classroom)"
                      : tw(`（${DREAM_CLASSROOM.hqLabel}）`)}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8]">
                  <GraduationCap size={22} strokeWidth={2} />
                </span>
              </div>
            </div>

            <div className="px-7 py-5">
              {!finalUnlocked ? (
                /* ── 未解锁：进度条 ── */
                <div>
                  <p className="text-[12.5px] leading-relaxed text-[#334155]">
                    {isEn
                      ? `Complete every published course — the film watched through and the quiz passed — to unlock the final certificate. ${completed} of ${publishedIds.length} done.`
                      : tw(
                          `完成全部已上架课程（短片完播 + 测验通过）即可解锁结课总证书。当前已完成 ${completed} / ${publishedIds.length} 课。`,
                        )}
                  </p>
                  <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-[#F1F5F9]">
                    <div
                      className="h-full rounded-full bg-[#52A9C7] transition-[width] duration-700"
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
                            ? "border-[#52A9C7] bg-[#52A9C7]/8 text-[#1F6E86]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]",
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
                  <p className="text-[11.5px] text-[#334155]">
                    {isEn ? "This certifies that" : tw("兹证明")}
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
                      placeholder={
                        isEn ? "Your name on the certificate" : tw("证书上的姓名")
                      }
                      className="w-full border-b border-dashed border-[#CBD5E1] bg-transparent pb-1 font-serif text-[21px] leading-tight text-[#0F172A] outline-none transition-colors focus:border-[#0B162C]"
                    />
                    <p className="mt-1 text-[10.5px] text-[#94A3B8]">
                      {nameSaved
                        ? isEn
                          ? "Saved"
                          : tw("已保存")
                        : isEn
                          ? "Edit the name, then click outside to save"
                          : tw("可编辑姓名，点击空白处保存")}
                    </p>
                  </div>

                  <p className="mt-3 text-[12px] leading-relaxed text-[#334155]">
                    {isEn
                      ? `has completed all ${publishedIds.length} published 30-second mathematical visualisation courses — each rendered entirely in code with a live synthesised score — and passed the situational assessment of every one of them.`
                      : tw(
                          `已完成全部 ${publishedIds.length} 门已上架的 30 秒数学可视化课程——每一集都由代码完整渲染并配实时合成音乐——且每一门的情境测验均已通过。`,
                        )}
                  </p>

                  {/* 课程清单 */}
                  <ul className="mt-3.5 space-y-1">
                    {rows.map(({ course, record }) => (
                      <li
                        key={course.id}
                        className="flex items-center gap-2 border-b border-[#F1F5F9] pb-1 text-[11.5px] text-[#334155] last:border-0"
                      >
                        <Sparkles size={10} strokeWidth={2.6} className="text-[#D9AA4C]" />
                        <span className="font-mono text-[10px] text-[#94A3B8]">
                          {course.no}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {pick(course.title)}
                        </span>
                        <span className="font-mono text-[10px] text-[#94A3B8]">
                          {record.quizScore}/3
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* 编号与日期 */}
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-[#E2E8F0] pt-3">
                    <div>
                      <p className="text-[9.5px] tracking-[0.16em] text-[#94A3B8] uppercase">
                        {isEn ? "Certificate No." : tw("证书编号")}
                      </p>
                      <p className="mt-0.5 font-mono text-[12px] text-[#0F172A]">
                        {certId}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9.5px] tracking-[0.16em] text-[#94A3B8] uppercase">
                        {isEn ? "Issued" : tw("颁发日期")}
                      </p>
                      <p className="mt-0.5 font-mono text-[12px] text-[#0F172A]">
                        {new Date(completedAt).toISOString().slice(0, 10)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 数据来源 */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <h2 className="text-[12.5px] font-semibold text-[#0F172A]">
              {isEn ? "How the credential works" : tw("凭证机制说明")}
            </h2>
            <p className="mt-1 text-[11px] leading-relaxed text-[#334155]">
              {isEn
                ? "Every film is rendered live by Canvas 2D from a deterministic timeline — there is no MP4 file and no external engine. The soundtrack is synthesised in real time by the Web Audio API, and the audio events are driven by the same timeline as the picture, so scrubbing the progress bar keeps sound and image aligned."
                : tw(
                    "每一集短片都由 Canvas 2D 依据确定性时间轴实时渲染——没有 MP4 文件，也没有外部引擎。配乐由 Web Audio API 实时合成，音频事件与画面共用同一条时间轴，所以拖动进度条时声画始终对齐。",
                  )}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#334155]">
              {isEn
                ? "Progress is stored per course id in this browser only. Nothing is uploaded."
                : tw(
                    "学习进度只按课程 id 存放在本机浏览器里，不会上传到任何服务器。",
                  )}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
