"use client";

import { useEffect, useRef } from "react";
import { C, VH, VW } from "@/lib/viz-render";
import { VIZ_RENDERERS } from "@/lib/viz-courses-renderers";

/**
 * 课程画廊卡片的深色微型几何缩略图
 * =================================
 *
 * 每张课程卡片左上角有一张**深色底、实时绘制的专属几何缩略图**。
 * 它不是图片——它调用同一套渲染器，把短片里最有代表性的一帧
 * 画出来（001 在幕三、002 在幕三、003 在幕三）。
 *
 * 为什么要复用渲染器
 * ------------------
 *
 * 卡片缩略图与短片本体用同一套几何逻辑，所以「卡片上看到的形状」
 * 与「点进去看到的动画」天然一致——不会出现「封面和内容不符」。
 *
 * 性能
 * ----
 *
 * 只在挂载时绘制**一次**（不跑动画循环），DPR 上限 2。
 */
export interface VizThumbnailProps {
  /** 渲染器键。 */
  renderer: string;
  /** 取材时刻（秒）。 */
  at?: number;
  /** 宽高比。 */
  className?: string;
}

export default function VizThumbnail({
  renderer,
  at = 19.5,
  className,
}: VizThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    canvas.width = w;
    canvas.height = h;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, w, h);

    const scale = Math.min(w / VW, h / VH);
    const ox = (w - VW * scale) / 2;
    const oy = (h - VH * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);

    const fn = VIZ_RENDERERS[renderer];
    if (fn) {
      fn({
        ctx,
        t: at,
        text: () => "",
      });
    }
  }, [at, renderer]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? "block h-full w-full"}
    />
  );
}
