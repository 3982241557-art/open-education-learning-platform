"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import ClassiqueLogo from "@/components/ClassiqueLogo";

/**
 * 居中毛玻璃弹窗
 * ==============
 *
 * 首页底部「DreamClass」栏的两个入口共用它。
 *
 * 行为
 * ----
 *
 * - **ESC** 关闭；
 * - 点击**遮罩**关闭；
 * - 右上角关闭按钮；
 * - 打开时把焦点移进弹窗，并锁住背景滚动。
 *
 * 视觉
 * ----
 *
 * 深午夜蓝的**毛玻璃**面板：背景模糊 + 半透明深色 + 极细金蓝描边，
 * 与站点的克制高级感一致。内容区可**内部滚动**，弹窗本身始终在视口中央。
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
      {/* 遮罩——点击关闭。 */}
      <button
        type="button"
        aria-label="close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#060d1c]"
      />

      {/* 面板。 */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "relative flex max-h-full w-full max-w-[860px] flex-col overflow-hidden outline-none",
          "rounded-2xl border border-[#2B3E63] bg-[#0B162C] shadow-[0_32px_90px_-24px_rgba(4,10,22,0.85)]",
        )}
      >
        {/* 顶部：眉标 + 标题 + 关闭。 */}
        <header className="flex shrink-0 items-start justify-between gap-6 border-b border-[#22304D] px-7 py-5">
          <div className="min-w-0">
            {/*
             * 主品牌标识 —— 纯白版 CLASSIQUE®。
             *
             * ⛔ 弹窗面板是**固定的深午夜蓝**，所以强制 ``on-dark``
             *    纯白版商标，不跟随屏幕主题。
             */}
            <ClassiqueLogo tone="on-dark" width={112} />
            {eyebrow ? (
              <p className="mt-3 text-[10px] font-medium tracking-[0.22em] text-[var(--gold)] uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-1.5 font-[family-name:var(--font-serif-sc)] text-[clamp(19px,2.6vw,27px)] leading-tight font-semibold text-white">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2B3E63] text-[#9FB0CC] transition-colors hover:bg-[#16243F] hover:text-white"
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
