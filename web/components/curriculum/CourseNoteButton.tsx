"use client";

import { useEffect, useRef, useState } from "react";
import { StickyNote, Trash2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  clearCourseNote,
  readAllNotes,
  subscribeNotes,
  writeCourseNote,
  type CourseNotes,
} from "@/lib/course-notes";
import { cn } from "@/lib/cn";

/**
 * 目录项 · 备注浮卡
 * ==================
 *
 * 课程目录里每一条目录项右上角的便签按钮点开后弹出的浮卡。
 *
 * ⛔ **与学习页共用同一份数据**——写入 ``oe_course_notes``，
 *    通过 ``classique:course-notes-updated`` 事件实时同步。
 *    在这里写下的备注，切到课程学习页立刻能看到；反之亦然。
 *
 * ⛔ **已有备注时按钮高亮**——图标变成主色实心，
 *    一眼知道这课写过东西。
 */
export interface CourseNoteButtonProps {
  /** 课程 id。 */
  courseId: string;
  /** 课程标题——浮卡头部显示。 */
  courseTitle: string;
  /** 课程编号——浮卡头部显示。 */
  courseNo: string;
  /** 备注表（父级统一管理，避免每条目录项各开一次订阅）。 */
  notes: CourseNotes;
}

export default function CourseNoteButton({
  courseId,
  courseTitle,
  courseNo,
  notes,
}: CourseNoteButtonProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const isTw = locale === "zh-TW";

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const existing = notes[courseId] ?? "";
  const hasNote = existing.trim().length > 0;

  /* ── 打开时载入现有备注并聚焦 ───────────────────────────── */
  useEffect(() => {
    if (!open) return;
    setDraft(existing);
    const raf = requestAnimationFrame(() => {
      textareaRef.current?.focus();
      textareaRef.current?.select();
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* ── 点击浮卡外部关闭 ───────────────────────────────────── */
  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      const el = wrapRef.current;
      if (el && !el.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const save = () => {
    writeCourseNote(courseId, draft);
    setOpen(false);
  };

  const clear = () => {
    clearCourseNote(courseId);
    setDraft("");
    setOpen(false);
  };

  const labels = {
    open: isEn ? "My notes" : isTw ? "我的備註" : "我的备注",
    openWith: isEn ? "Edit your note" : isTw ? "編輯備註" : "编辑备注",
    placeholder: isEn
      ? "Write a private note for this course…"
      : isTw
        ? "為這一課寫下一條私人備註……"
        : "为这一课写下一条私人备注……",
    save: isEn ? "Save" : isTw ? "儲存" : "保存",
    clear: isEn ? "Clear" : isTw ? "清除" : "清空",
    cancel: isEn ? "Cancel" : isTw ? "取消" : "取消",
    empty: isEn ? "No note yet" : isTw ? "尚無備註" : "尚无备注",
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        data-oe-curriculum-note
        data-oe-curriculum-note-has={hasNote ? "true" : undefined}
        onClick={(event) => {
          event.stopPropagation();
          event.preventDefault();
          setOpen((v) => !v);
        }}
        title={hasNote ? labels.openWith : labels.open}
        aria-label={hasNote ? labels.openWith : labels.open}
        aria-expanded={open}
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors",
          hasNote
            ? "text-[#1D4ED8] dark:text-[#60A5FA]"
            : "text-[var(--muted-foreground)]/45 hover:text-[var(--primary)]",
          "hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40",
        )}
      >
        <StickyNote size={13} strokeWidth={2.1} />
      </button>

      {open ? (
        <div
          data-oe-curriculum-note-pop
          onClick={(event) => event.stopPropagation()}
          className="absolute right-0 z-30 w-[280px] rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5 text-left shadow-[0_18px_44px_-16px_rgba(11,22,44,0.42)]"
        >
          {/* 头部：编号 + 标题 */}
          <div className="mb-2.5 flex items-start gap-2">
            <span className="mt-px shrink-0 rounded bg-[var(--ink-inverse)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-inverse-foreground)]">
              {courseNo}
            </span>
            <p className="line-clamp-2 text-[12px] leading-snug font-medium text-[var(--foreground)]">
              {courseTitle}
            </p>
          </div>

          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={labels.placeholder}
            rows={4}
            className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 text-[12px] leading-relaxed text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]/55 focus:border-[var(--primary)]"
          />

          {/* 字数 + 操作 */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-[var(--muted-foreground)]/70">
              {draft.length}
            </span>
            <div className="flex items-center gap-1.5">
              {hasNote ? (
                <button
                  type="button"
                  onClick={clear}
                  className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  <Trash2 size={11} strokeWidth={2.1} />
                  {labels.clear}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1 text-[11px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              >
                {labels.cancel}
              </button>
              <button
                type="button"
                onClick={save}
                disabled={!draft.trim()}
                className="rounded-md bg-[var(--primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--primary-foreground)] transition-opacity disabled:opacity-40"
              >
                {labels.save}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * 订阅备注变化。
 *
 * ⛔ 抽出来是因为**整页只需要一个订阅**——目录里有 19 条目录项，
 *    每条各开一次订阅既浪费又难清理。
 */
export function useCourseNotes(): [CourseNotes, () => void] {
  const [notes, setNotes] = useState<CourseNotes>({});
  useEffect(() => {
    setNotes(readAllNotes());
    return subscribeNotes(() => setNotes(readAllNotes()));
  }, []);
  return [notes, () => setNotes(readAllNotes())];
}
