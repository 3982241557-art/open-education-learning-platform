"use client";

import Image from "next/image";
import { useAppearance } from "@/context/AppearanceContext";
import { cn } from "@/lib/cn";
import { LOGO_META } from "@/lib/brand-logo-meta";

/**
 * CLASSIQUE® 商标 · 自适应组件
 * =============================
 *
 * 全站所有 ``CLASSIQUE®`` 标识都由这个组件渲染。四件事集中在这里做：
 *
 * 1. **深浅自适应**——``tone="auto"`` 时跟随全局明暗主题切换
 *    深色版 / 纯白版商标；
 * 2. **矢量注册商标标**——``®`` 用手写的**纯矢量 ``<svg>``** 绘制
 *    （细圆环 + 居中 ``R``），完全不用系统字体字符，避免不同
 *    浏览器把 ``&reg;`` 渲染得忽大忽小；
 * 3. **basePath 拼接**——GitHub Pages 部署在子路径下，图片引用
 *    必须拼上 ``NEXT_PUBLIC_BASE_PATH``；
 * 4. **纯比例几何**——``®`` 的直径与偏移全部表达成**商标图片宽度
 *    的百分比**，因此无论商标被缩放到多大，比例都锁死不变。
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
 * ``®`` 的尺寸与定位
 * -----------------
 *
 * ⛔ **尺寸锁死**——``®`` 的直径固定为**整个商标渲染高度**的
 *    ``26%–28%``，也就是与左侧水滴图标那颗圆珠的视觉直径完全
 *    一致。这个比例是 ``scripts/crop-classique-logo.py`` 从 PNG
 *    **实测**出来的（``beadPct``），不手写。
 *
 * ⛔ **紧贴定位**——锚点取自同一份元数据的 ``eTopPct``，也就是
 *    字母 ``E`` 上沿的精确位置。商标 PNG 已由那个脚本**裁净四周
 *    透明留白**，图片右边缘紧贴 ``E`` 末端，``®`` 就悬在 ``E``
 *    右上肩的外侧，顶边与 ``E`` 上沿齐平，浑然一体。
 *
 * ⛔ **矢量而非字体**——``<svg>`` 用 ``viewBox="0 0 24 24"``，
 *    圆环与字母 ``R`` 都用 ``stroke="currentColor"``。深浅版本
 *    只改 ``color``，几何完全一致，永远清晰锐利。
 */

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
  /** 显示宽度（像素）。``®`` 需要的额外空间由组件自行留出。 */
  width?: number;
  /** 宽度上限——默认填满父容器。 */
  maxWidth?: string;
  /** 额外类名。 */
  className?: string;
  /** ``®`` 是否显示。默认显示。 */
  showRegister?: boolean;
  /** 供无障碍阅读的文本。 */
  alt?: string;
  /** 图片本身的优先级——首屏大标题用 ``priority``。 */
  priority?: boolean;
}

/** 静态资源基础路径。 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * 几何比例——以**商标图片宽度**为基准的纯小数。
 *
 * ⛔ ``REGISTER_FRAC`` = ``®`` 直径 ÷ 图片宽度
 *    = (``beadPct`` × 图片高度) ÷ 图片宽度
 *    = ``beadPct`` ÷ ``aspectRatio``。
 *
 * ⛔ ``TOP_FRAC`` = ``E`` 上沿距顶 ÷ 图片高度——直接就是
 *    ``eTopPct``。
 *
 * ⛔ ``GAP_FRAC`` = ``®`` 与 ``E`` 末端之间的细缝——取直径的
 *    26%，刚好让 ``®`` 悬在肩外侧而不压住笔画。
 */
const REGISTER_FRAC = LOGO_META.beadPct / LOGO_META.aspectRatio;
const GAP_FRAC = REGISTER_FRAC * 0.26;
const TOP_FRAC = LOGO_META.eTopPct;

/**
 * 整个视觉单元（图片 + 间隙 + ``®``）相对图片宽度的总占比。
 *
 * ⛔ 容器按这个总宽撑开，``®`` 落在**容器内**——不会溢出，页面
 *    居中不会偏。
 */
const UNIT_FRAC = 1 + GAP_FRAC + REGISTER_FRAC;

/** 图片在容器里占的份额。 */
const IMAGE_PCT = (1 / UNIT_FRAC) * 100;

/** ``®`` 占位在容器里占的份额。 */
const RESERVE_PCT = ((GAP_FRAC + REGISTER_FRAC) / UNIT_FRAC) * 100;

/**
 * 矢量注册商标标。
 *
 * ⛔ **精确验证过的几何**——不再手编残缺路径。
 *
 * 之前的版本把字母 ``R`` 画成 ``M9.2 6.5 h3.4 a2.8 2.8 0 0 1 0 5.6 H9.2``：
 * 那条路径**只画了上半圆弧 + 一小段横笔，左竖完全缺失**，所以放大后
 * ``R`` 看起来像缺了一截的 ``P``。
 *
 * 现在用的是**包含完整左竖 + 上半圆弧 + 右下斜腿**的路径：
 *
 * .. code-block:: text
 *
 *   M8.5 17.2 V6.8 H12.5 C15.4 6.8 15.4 12.2 12.5 12.2 H8.5 M12.2 12.2 L15.6 17.2
 *   │      │                    └──────┬───────┘         │
 *   │      │                    上半圆弧回到横笔          │
 *   │      └ 左竖（V 6.8 ← 17.2）                        │
 *   └ 圆弧起点                                          斜腿（右下）
 *
 * - ``M8.5 17.2 V6.8`` —— **左竖**，从底部 17.2 竖到顶部 6.8；
 * - ``H12.5`` —— 顶部横笔；
 * - ``C15.4 6.8 15.4 12.2 12.5 12.2`` —— **上半圆弧**（鼓到右边再收回）；
 * - ``H8.5`` —— 回到左竖，闭合成 ``R`` 的上半部；
 * - ``M12.2 12.2 L15.6 17.2`` —— **右下斜腿**。
 *
 * 几何与尺寸
 * ----------
 *
 * - 外圆环：圆心 ``(12, 12)``、半径 ``10.2``、线宽 ``1.6``；
 * - 字母 ``R``：线宽 ``1.75``、圆头圆角连接，字高 ``6.8 → 17.2``；
 * - 整个标记落在 ``viewBox="0 0 24 24"`` 内，**永远不裁切**。
 *
 * 深浅版本只改 ``currentColor``，几何完全一致——永远清晰锐利。
 */
function RegisterMark() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="block"
    >
      {/* 细圆环 */}
      <circle
        cx="12"
        cy="12"
        r="10.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* 居中的 R——左竖 + 上半圆弧 + 右下斜腿 */}
      <path
        d="M8.5 17.2 V6.8 H12.5 C15.4 6.8 15.4 12.2 12.5 12.2 H8.5 M12.2 12.2 L15.6 17.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ClassiqueLogo({
  tone = "auto",
  width = 320,
  maxWidth = "100%",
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

  // 整个视觉单元的总宽——含 ``®`` 需要的空间。
  const unitWidth = width * UNIT_FRAC;

  return (
    <span
      className={cn("inline-flex items-start", className)}
      style={{ width: unitWidth, maxWidth }}
      // 打印时：浅色底只用深色版商标。
      data-oe-logo-dark={resolvedTone === "on-light" ? "true" : undefined}
      data-oe-logo-light={resolvedTone === "on-dark" ? "true" : undefined}
    >
      {/*
       * 图片块——``®`` 绝对定位在它的右上肩外侧。
       */}
      <span
        className="relative block shrink-0"
        style={{ width: `${IMAGE_PCT.toFixed(4)}%` }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={width / LOGO_META.aspectRatio}
          priority={priority}
          unoptimized
          className="block h-auto w-full"
          style={{ width: "100%", height: "auto" }}
        />

        {showRegister ? (
          /*
           * ⛔ **紧贴字母 ``E`` 的右上肩**——
           *
           * - ``left: calc(100% + 间隙)`` —— 从图片右边缘（也就是
           *   ``E`` 末端）向右让出一个细缝；
           * - ``top: E 上沿的百分比`` —— 顶边与 ``E`` 上沿齐平；
           * - ``width`` —— 直径锁死为商标高度的 26%–28%。
           */
          <span
            aria-hidden="true"
            className="pointer-events-none absolute block"
            style={{
              left: `calc(100% + ${(GAP_FRAC * 100).toFixed(4)}%)`,
              top: `${(TOP_FRAC * 100).toFixed(4)}%`,
              width: `${(REGISTER_FRAC * 100).toFixed(4)}%`,
              // 正方形——用 aspect-ratio 保证圆环不变形。
              aspectRatio: "1 / 1",
              color: registerColor,
            }}
          >
            <RegisterMark />
          </span>
        ) : null}
      </span>

      {/*
       * 为 ``®`` 预留的占位——让整个视觉单元严格落在容器内，
       * 页面上「字标 + ®」作为一个整体居中。
       */}
      {showRegister ? (
        <span
          aria-hidden="true"
          className="block shrink-0"
          style={{ width: `${RESERVE_PCT.toFixed(4)}%` }}
        />
      ) : null}
    </span>
  );
}
