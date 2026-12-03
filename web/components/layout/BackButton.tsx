"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useSidebar } from "@/context/SidebarContext";
import { HOME_HREF } from "@/lib/home-href";
import { cn } from "@/lib/cn";

/**
 * 返回键
 * ======
 *
 * 全站二级页面顶部的**统一返回控件**。
 *
 * ⛔ **确定性层级路由**——不依赖浏览器历史。
 *
 *    直接打开链接（复制粘贴、搜索引擎、外部站点跳转）时，
 *    ``router.back()`` 可能是空操作或退到站外。返回键必须
 *    **永远有一件确定的事可做**：跳到指定的上一级路由。
 *
 * ⛔ **收起边栏时的防重叠**
 *
 *    侧栏收起后，左上角会出现一枚悬浮的「展开边栏」按钮
 *    （``SidebarFloatingToggle``，``fixed top-3 left-3``，占
 *    32×32px）。返回键如果也贴在页面最左上角，两者会**叠
 *    在一起**。
 *
 *    做法：本组件通过 ``useSidebar()`` 读侧栏状态——
 *
 *    - 侧栏**展开**时：返回键贴在页面左上角，正常位置；
 *    - 侧栏**收起**时：返回键整体向右让开 **48px** 安全边距
 *      （展开按钮 32px + 12px 呼吸间隙），两者绝对不重叠。
 *
 *    用的是**同一套语义色变量**，所以明暗主题自动适配。
 */
export interface BackButtonProps {
  /**
   * 跳转目标。
   *
   * 可以是固定路径，也可以是**点击时求值**的函数——后者用于需要
   * 读取当前 URL query 的场景（比如「返回课程目录并还原学科 / 学段」）。
   *
   * ⛔ 用函数形式可以绕开 ``useSearchParams``——那会让整棵子树
   *    变成动态渲染，静态导出时首屏 HTML 里就没有这个按钮了。
   *    改成点击时读 ``window.location.search``，行为完全一致，
   *    但首屏就能渲染出返回键。
   */
  href: string | (() => string);
  /** 按钮文案（简体）。 */
  labelZh: string;
  /** 按钮文案（繁体）。 */
  labelTw: string;
  /** 按钮文案（英文）。 */
  labelEn: string;
  /** 额外类名。 */
  className?: string;
  /** 紧凑模式 —— 只显示箭头，不显示文字。 */
  compact?: boolean;
}

/**
 * 三语文案表 —— 把「返回哪里」这件事集中在一处。
 *
 * ⛔ 每个页面都从这里取文案，避免同一个意思在不同页面
 *    写成两种说法。
 */
export const BACK_LABELS = {
  home: { zh: "返回首页", tw: "返回首頁", en: "Back to Home" },
  curriculum: {
    zh: "返回课程目录",
    tw: "返回課程目錄",
    en: "Back to Curriculum",
  },
} as const;

/**
 * 「返回首页」的目标地址。
 *
 * ⛔ 指向 ``/?home=1`` 而不是裸 ``/``——``SmartEntryRedirect`` 会把
 *    老用户从裸 ``/`` 静默送到 ``/map``；``?home=1`` 才是「用户明确
 *    要回品牌首页」的信号。
 */
export const BACK_HOME_HREF = HOME_HREF;

export default function BackButton({
  href,
  labelZh,
  labelTw,
  labelEn,
  className,
  compact = false,
}: BackButtonProps) {
  const router = useRouter();
  const { locale } = useLocale();
  const { collapsed } = useSidebar();
  const isEn = locale === "en";
  const isTw = locale === "zh-TW";

  const label = isEn ? labelEn : isTw ? labelTw : labelZh;

  /**
   * 解析跳转目标。
   *
   * ⛔ 函数形式在**点击时**才求值——那时 ``window`` 一定存在，
   *    可以安全读 ``window.location.search``。
   */
  const resolveHref = (): string =>
    typeof href === "function" ? href() : href;

  return (
    <button
      type="button"
      data-oe-back-button
      data-oe-back-href={typeof href === "function" ? "dynamic" : href}
      data-oe-back-collapsed={collapsed ? "true" : undefined}
      onClick={() => router.push(resolveHref())}
      title={label}
      aria-label={label}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg",
        "border border-[var(--border)] bg-[var(--card)] pl-2.5",
        "text-[11.5px] font-medium text-[var(--muted-foreground)]",
        "transition-all duration-200",
        "hover:border-[var(--primary)]/45 hover:bg-[var(--muted)]",
        "hover:text-[var(--foreground)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40",
        compact ? "w-8 justify-center pr-0" : "pr-3",
        // ⛔ **侧栏收起时整体右移**——给左上角那枚悬浮的「展开边栏」
        //    按钮让出安全边距（32px 按钮 + 16px 呼吸间隙 = 48px）。
        //    展开按钮是 ``fixed top-3 left-3``，所以这里用同样的
        //    ``top-3`` 基线，两者永远在同一水平线上、互不遮挡。
        collapsed && "ml-12",
        className,
      )}
    >
      <ArrowLeft size={13} strokeWidth={2.2} className="shrink-0" />
      {compact ? null : <span className="whitespace-nowrap">{label}</span>}
    </button>
  );
}
