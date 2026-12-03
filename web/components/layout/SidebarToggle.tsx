"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { useLocale } from "@/context/LocaleContext";
import { useTraditional } from "@/lib/use-bilingual";
import { cn } from "@/lib/cn";

/**
 * 侧栏开关 · 悬浮按钮
 * ====================
 *
 * 两枚按钮分工明确：
 *
 * 1. **收起按钮**——在侧栏**内部**右上角（深色底上的克制小方块），
 *    点它把侧栏滑走；
 * 2. **展开按钮**——侧栏收起后，出现在**主内容区左上角**，
 *    半透明细边框、悬停才显形，点它把侧栏滑回来。
 *
 * 主题适配
 * --------
 *
 * 展开按钮悬浮在**页面内容之上**，所以必须同时适配明暗两套主题——
 * 用 ``var(--card)`` / ``var(--border)`` / ``var(--foreground)`` 这类
 * **语义变量**，而不是写死颜色。深色模式下它自动变成深色卡片，
 * 浅色模式下自动变成浅色卡片。
 *
 * 三语
 * ----
 *
 * 提示语跟随全局语言：``隐藏边栏`` / ``隱藏邊欄`` / ``Hide Sidebar``，
 * 展开时变成 ``展开边栏`` / ``展開邊欄`` / ``Show Sidebar``。
 */
export default function SidebarFloatingToggle() {
  const { collapsed, toggle } = useSidebar();
  const { locale } = useLocale();
  const tw = useTraditional();
  const isEn = locale === "en";

  if (!collapsed) return null;

  const label = isEn ? "Show Sidebar" : tw("展开边栏");

  return (
    <button
      type="button"
      data-oe-sidebar-expand
      onClick={toggle}
      title={label}
      aria-label={label}
      className={cn(
        "fixed top-3 left-3 z-40 flex h-8 w-8 items-center justify-center rounded-lg",
        "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]/70",
        "shadow-[0_4px_14px_-8px_rgba(11,22,44,0.5)]",
        "transition-all duration-200 hover:border-[var(--primary)]",
        "hover:text-[var(--foreground)] focus-visible:opacity-100 focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40",
      )}
    >
      <PanelLeftOpen size={15} strokeWidth={2.1} />
    </button>
  );
}

/**
 * 侧栏内部 · 收起按钮
 * =====================
 *
 * 极简克制的小方块，与品牌商标**同行**放在侧栏顶部右侧。
 *
 * ⛔ **不再绝对定位**——之前它 ``absolute top-3 right-2.5`` 浮在
 *    商标上方，而商标总宽（``width × 1.045``）超出了 ``px-5`` 下的
 *    可用宽度，导致 ``CLASSIQUE®`` 的 ``®`` 与这个按钮**重叠**。
 *    现在它只是顶部条里的一个 ``shrink-0`` 兄弟节点，
 *    商标在左侧容器内自行收缩，两者之间永远有清晰间距。
 */
export function SidebarCollapseButton() {
  const { toggle } = useSidebar();
  const { locale } = useLocale();
  const tw = useTraditional();
  const isEn = locale === "en";

  const label = isEn ? "Hide Sidebar" : tw("隐藏边栏");

  return (
    <button
      type="button"
      data-oe-sidebar-collapse
      onClick={toggle}
      title={label}
      aria-label={label}
      className={cn(
        "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
        "text-white/45 transition-colors hover:bg-white/10 hover:text-white",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
      )}
    >
      <PanelLeftClose size={14} strokeWidth={2.1} />
    </button>
  );
}
