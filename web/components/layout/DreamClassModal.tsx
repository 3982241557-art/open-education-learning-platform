"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import ClassiqueLogo from "@/components/ClassiqueLogo";

/**
 * 居中弹窗
 * =========
 *
 * 首页底部「DreamClass」展带的两个入口共用它。
 *
 * 行为
 * ----
 *
 * - **ESC** 关闭；
 * - 点击**遮罩**关闭；
 * - 右上角关闭按钮；
 * - 打开时把焦点移进弹窗，并锁住背景滚动。
 *
 * 视觉 · 严格跟随明暗主题
 * -----------------------
 *
 * ⛔ **浅色模式下弹窗必须是纯净白纸感卡片**——
 *    ``bg-white text-slate-900 border border-slate-200/90 shadow-2xl``，
 *    配柔亮浅色遮罩。上一版面板写死深午夜蓝 ``#0B162C``，浅色
 *    页面里弹出深蓝黑底，割裂感极重。
 *
 * ⛔ **深色模式才切换为深邃暗蓝卡片** ``bg-[#0F172A] text-slate-100``，
 *    与当前网页浑然一体，零割裂感。
 *
 * 弹窗里的商标也跟着走：浅色用深色版、深色用纯白版。
 */
export interface DreamClassModalProps {
  /** 是否打开。 */
  open: boolean;
  /** 关闭回调。 */
  onClose: () => void;
  /** 弹窗标题。 */
  title: string;
  /** 标题下方的眉标。 */
  eyebrow?: string;
  /** 面板内容。 */
  children: ReactNode;
}

export default function DreamClassModal({
  open,
  onClose,
  title,
  eyebrow,
  children,
}: DreamClassModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  /* ESC 关闭。 */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  /* 锁住背景滚动 + 聚焦面板。 */
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      data-oe-modal
      className="fixed inset-0 z-[80] flex items-center justify-center p-5 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/*
       * 遮罩——点击关闭。
       *
       * ⛔ 浅色模式用**柔亮浅色**遮罩（白雾感），深色模式才用
       *    深色遮罩。绝不在浅色页面里盖一层黑纱。
       */}
      <button
        type="button"
        aria-label="close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-white/80 dark:bg-[#060d1c]/82"
      />

      {/* 面板。 */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "relative flex max-h-full w-full max-w-[860px] flex-col overflow-hidden outline-none",
          "rounded-2xl shadow-2xl",
          // 浅色：纯净白纸感卡片。
          "border border-slate-200/90 bg-white text-slate-900",
          // 深色：深邃暗蓝卡片。
          "dark:border-[#2B3E63] dark:bg-[#0F172A] dark:text-slate-100",
        )}
      >
        {/* 顶部：眉标 + 标题 + 关闭。 */}
        <header className="flex shrink-0 items-start justify-between gap-6 border-b border-slate-200/80 px-7 py-5 dark:border-[#22304D]">
          <div className="min-w-0">
            {/*
             * 主品牌标识 —— 随主题切换商标版本：
             * 浅色底用深色版、深色底用纯白版。
             */}
            <ClassiqueLogo tone="auto" width={112} />
            {eyebrow ? (
              <p className="mt-3 text-[10px] font-medium tracking-[0.22em] text-[#1D4ED8] uppercase dark:text-[var(--gold)]">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-1.5 font-[family-name:var(--font-serif-sc)] text-[clamp(19px,2.6vw,27px)] leading-tight font-semibold text-slate-900 dark:text-white">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-[#2B3E63] dark:text-[#9FB0CC] dark:hover:bg-[#16243F] dark:hover:text-white"
          >
            <X size={15} strokeWidth={2.2} />
          </button>
        </header>

        {/* 内容区——内部滚动。 */}
        <div className="min-h-0 flex-1 overflow-y-auto px-7 py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
