"use client";

/**
 * CLASSIQUE® 商标 · 自适应组件
 * =============================
 *
 * 全站所有 ``CLASSIQUE®`` 标识都由这个组件渲染。三件事集中在这里做：
 *
 * 1. **深浅自适应**——``tone="auto"`` 时跟随全局明暗主题切换
 *    深色版 / 纯白版商标；
 * 2. **印刷体 ``®``**——用纯文本字符 ``&reg;`` 叠在字母 ``E`` 的
 *    右上角，颜色随深浅版本自动匹配；
 * 3. **basePath 拼接**——GitHub Pages 部署在子路径下，图片引用
 *    必须拼上 ``NEXT_PUBLIC_BASE_PATH``。
 *
 * 三种 tone
 * ---------
 *
 * ================== ==============================================
 * ``on-light``       强制深色版商标。用于**打印版纯白证书纸**。
 * ``on-dark``        强制纯白版商标。用于**固定深色区域**——左侧
 *                    深蓝导航栏、深色视觉画框。
 * ``auto``           跟随全局主题：浅色 → 深色版，深色 → 纯白版。
 *                    用于**跟随明暗变化的主页面**——首页大标题。
 * ================== ==============================================
 *
 * ``®`` 的定位
 * -----------
 *
 * 商标 PNG 在生成时（``scripts/prepare-classique-logo.py``）已经在
 * **顶部与右上角**留出了空白，并把字母 ``E`` 的右上角位置记录在
 * ``web/public/brand/classique-logo-meta.json``。这里读那份元数据，
 * 用**百分比**定位——所以商标在任何显示尺寸下，``®`` 都精确地贴在
 * ``E`` 的右上角。
 */

import Image from "next/image";
import { useAppearance } from "@/context/AppearanceContext";
import { cn } from "@/lib/cn";

/** 商标色调。 */
export type ClassiqueTone = "auto" | "on-light" | "on-dark";

export interface ClassiqueLogoProps {
  /**
   * 色调。
   *
   * - ``auto`` —— 跟随全局明暗主题；
   * - ``on-light`` —— 强制深色版（浅色底 / 打印纸）；
   * - ``on-dark`` —— 强制纯白版（深色底）。
   */
  tone?: ClassiqueTone;
  /** 显示宽度（像素）。高度按商标比例自动推导。 */
  width?: number;
  /** 额外类名。 */
  className?: string;
  /** ``®`` 是否显示。默认显示。 */
  showRegister?: boolean;
  /** 供无障碍阅读的文本。 */
  alt?: string;
  /** 图片本身的优先级——首屏大标题用 ``priority``。 */
  priority?: boolean;
}

/**
 * ``®`` 的定位元数据。
 *
 * ⛔ 这些数值由 ``scripts/prepare-classique-logo.py`` 生成，与 PNG
 *    的留白严格对应。改 PNG 就必须重跑那个脚本。
 */
const LOGO_META = {
  /** 字母 ``E`` 右边缘的横向位置（占整图宽度百分比）。 */
  eRightPct: 0.97634,
  /** 字母 ``E`` 顶部的纵向位置（占整图高度百分比）。 */
  eTopPct: 0.2971,
  /** 大写字高（占整图高度百分比）——用来定 ``®`` 的字号。 */
  capHeightPct: 0.50725,
  /** 商标内容宽度（占整图宽度百分比）。 */
  contentWidthPct: 0.97472,
  /** PNG 原始宽高比（宽 / 高）。 */
  aspectRatio: 1400 / 250,
} as const;

/** 静态资源基础路径。 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function ClassiqueLogo({
  tone = "auto",
  width = 320,
  className,
  showRegister = true,
  alt = "CLASSIQUE®",
  priority = false,
}: ClassiqueLogoProps) {
  const { isDark } = useAppearance();

  // 决定用哪一张商标。
  const resolvedTone: "on-light" | "on-dark" =
    tone === "auto" ? (isDark ? "on-dark" : "on-light") : tone;

  const src =
    resolvedTone === "on-dark"
      ? `${BASE_PATH}/brand/classique-light.png`
      : `${BASE_PATH}/brand/classique-dark.png`;

  // ``®`` 的颜色随版本走：深色版配炭黑，纯白版配白。
  const registerColor = resolvedTone === "on-dark" ? "#FFFFFF" : "#0F172A";

  // 显示高度 = 宽度 / 宽高比。
  const height = width / LOGO_META.aspectRatio;

  // ``®`` 的锚点换算成像素。
  const anchorLeft = LOGO_META.eRightPct * width;
  const anchorTop = LOGO_META.eTopPct * height;

  /**
   * ``®`` 的字号。
   *
   * ⛔ **渲染出的字形高度必须落在字标大写字高的 18%–22%**——这是
   *    印刷体注册商标的标准比例区间。低于 18% 会小到几乎看不见，
   *    高于 22% 会喧宾夺主，像山寨。
   *
   * 这里有两个系数要分清：
   *
   * 1. ``capHeightPct``——``CLASSIQUE`` **大写字高**占整图高度的比例；
   * 2. ``REGISTER_GLYPH_RATIO``——衬线体里 ``®`` 这个字符的**实际
   *    字形高度**只占 ``font-size`` 的约 72%（它本身就是一枚造好的
   *    小型大写字母 R 加圆圈）。
   *
   * 所以 ``font-size`` 必须除以这个 72% 才能让**画出来的圆圈**真正
   * 达到 20% 的字高。目标取 20%——区间正中，清晰锐利又克制。
   */
  const REGISTER_GLYPH_RATIO = 0.72;
  const registerSize =
    (LOGO_META.capHeightPct * height * 0.2) / REGISTER_GLYPH_RATIO;

  return (
    <span
      className={cn("relative inline-block select-none", className)}
      style={{ width, height }}
      // 打印时：浅色底只用深色版商标。
      data-oe-logo-dark={resolvedTone === "on-light" ? "true" : undefined}
      data-oe-logo-light={resolvedTone === "on-dark" ? "true" : undefined}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className="block h-auto w-full"
        style={{ width, height }}
      />

      {showRegister ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute leading-none"
          style={{
            left: anchorLeft,
            top: anchorTop,
            fontSize: registerSize,
            color: registerColor,
            // 字体用系统衬线——``®`` 在衬线体里最像印刷品。
            fontFamily:
              '"Didot", "Bodoni MT", "Palatino Linotype", Georgia, serif',
            // 上标略微右移、抬高——紧贴 ``E`` 的右上肩齐平。
            transform: "translate(-6%, -38%)",
            // 衬线体的 ``®`` 天然偏细——加一点点字重让线条锐利。
            fontWeight: 600,
          }}
        >
          &reg;
        </span>
      ) : null}
    </span>
  );
}
