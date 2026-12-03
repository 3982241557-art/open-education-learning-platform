"use client";

import { useLocale } from "@/context/LocaleContext";
import {
  BRAND_TAGLINE_EN,
  BRAND_TAGLINE_ZH_CN,
  BRAND_TAGLINE_ZH_TW,
} from "@/lib/branding";
import { cn } from "@/lib/cn";

/**
 * 核心理念标语
 * ============
 *
 * 全站**唯一**呈现「天下华人皆一家」这句话的地方——首页大标语。
 *
 * ⛔ **破折号后的重点词做克制强调**
 *
 * 标语由「前缀 + 破折号 + 重点词」三段组成：
 *
 * ============= ============================== ==================
 * 语言          前缀                            重点词
 * ============= ============================== ==================
 * 简体          ``天下华人皆一家——``            ``大家``
 * 繁体          ``天下華人皆一家——``            ``大家``
 * 英文          ``Global Chinese is one mind. —`` ``Master mind``
 * ============= ============================== ==================
 *
 * 重点词用**主色**（浅色模式深牛津蓝 ``#1D4ED8``，深色模式
 * ``#60A5FA``）+ **微增字重**突出——一眼传递「大咖 / 大师」的
 * 气度，但不喧宾夺主，也不加任何解释长句。
 *
 * ⛔ 破折号本身留在前缀里——这样渲染时只需在高亮词**之前**
 *    切一刀，前后的空格与标点完全保持原样。
 */
export interface BrandTaglineProps {
  /** 附加类名。 */
  className?: string;
  /** 字号 —— 默认随视口缩放。 */
  sizeClassName?: string;
}

/** 拆分标语：前缀（含破折号）与重点词。 */
function splitTagline(locale: "zh-CN" | "zh-TW" | "en"): {
  lead: string;
  emphasis: string;
} {
  if (locale === "en") {
    return {
      lead: "Global Chinese is one mind. —",
      emphasis: "Master mind",
    };
  }
  return {
    lead: locale === "zh-TW" ? "天下華人皆一家——" : "天下华人皆一家——",
    emphasis: "大家",
  };
}

export default function BrandTagline({
  className,
  sizeClassName = "text-[clamp(20px,2.4vw,31px)]",
}: BrandTaglineProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";

  /**
   * ⛔ **页面语言只有一个来源**——``locale`` 本身。
   *
   * 之前这里用了 ``tw ? a : b`` 判断繁体，但 ``tw`` 是**函数**，
   * 永远为真——繁体分支永远走不到。
   */
  const resolved: "zh-CN" | "zh-TW" | "en" = isEn
    ? "en"
    : locale === "zh-TW"
      ? "zh-TW"
      : "zh-CN";

  const { lead, emphasis } = splitTagline(resolved);

  return (
    <p
      data-oe-brand-tagline
      data-oe-tagline-locale={resolved}
      className={cn(
        "max-w-[36rem] font-[family-name:var(--font-serif-sc)] leading-[1.42]",
        sizeClassName,
        className,
      )}
    >
      {lead}
      {/*
       * 重点词 —— 主色 + 微增字重。
       *
       * ⛔ 深色模式用 ``#60A5FA``（亮蓝）——深底上需要更亮的
       *    颜色才够分量；浅色模式用 ``#1D4ED8``（深牛津蓝）。
       *    这两个值跟随全局主题自动切换，无需 JS 判断。
       */}
      <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
        {emphasis}
      </span>
    </p>
  );
}

/**
 * 纯文本版标语 —— 供 ``<title>`` / 元数据 / 无障碍标签使用。
 */
export function brandTaglineText(locale: string): string {
  if (locale === "en") return BRAND_TAGLINE_EN;
  if (locale === "zh-TW") return BRAND_TAGLINE_ZH_TW;
  return BRAND_TAGLINE_ZH_CN;
}
