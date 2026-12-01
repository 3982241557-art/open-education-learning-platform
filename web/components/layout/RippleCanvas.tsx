"use client";

/**
 * 水滴涟漪 · 动态画布
 * =====================
 *
 * 首页右侧深色视觉画框的**默认内容**——当实拍图
 * （``web/public/images/hero-1~3.jpg``）尚未放入时，它渲染一幅
 * 极简静谧的**深蓝底微光「水滴涟漪」几何动态画布**。
 *
 * 为什么是涟漪
 * ------------
 *
 * ``CLASSIQUE`` 的商标意象是一只**水滴**——水滴滴入静水，泛起一圈
 * 圈扩散的同心涟漪。这幅画布把这个意象直接翻译成几何：
 *
 * - 一滴静默的**核心**（偏心的实心圆）；
 * - 若干圈**同心椭圆**涟漪，向外扩散并逐渐淡出；
 * - 椭圆因透视而**压扁**——暗示这是一片被俯视的水面。
 *
 * 克制
 * ----
 *
 * 只有**一种蓝**与**一种金**，没有高饱和色、没有毛玻璃、没有多余
 * 的装饰。动态极慢（一个完整呼吸约 14 秒），安静到几乎察觉不到，
 * 只在余光里让人觉得画面在「呼吸」。
 *
 * 实现
 * ----
 *
 * 原生 ``<canvas>`` + ``requestAnimationFrame``。⛔ **不引任何图形
 * 库**——CDN 会在构建期与运行时都变成外网依赖，一抖动画面就空白。
 *
 * 尊重 ``prefers-reduced-motion``——用户要求减少动效时，涟漪静止
 * 在一个舒展的状态，只保留画面的层次。
 */

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface RippleCanvasProps {
  /** 额外类名。 */
  className?: string;
}

export default function RippleCanvas({ className }: RippleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    // 用户要求减少动效 → 静止呈现。
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let disposed = false;

    /** 画布尺寸与像素密度。 */
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      return { width, height };
    }

    let size = resize();

    const handleResize = () => {
      size = resize();
      if (reduced) draw(0);
    };
    window.addEventListener("resize", handleResize);

    /** 涟漪参数。 */
    const RIPPLE_COUNT = 7;
    /** 一个完整呼吸的时长（毫秒）。 */
    const CYCLE = 14000;

    /**
     * 绘制一帧。
     *
     * @param time 循环内的时间（毫秒）
     */
    function draw(time: number) {
      const { width, height } = size;

      // ── 底色：深午夜牛津蓝，带一点纵向渐深 ──
      const base = context!.createLinearGradient(0, 0, 0, height);
      base.addColorStop(0, "#0B162C");
      base.addColorStop(0.55, "#08101F");
      base.addColorStop(1, "#050A14");
      context!.fillStyle = base;
      context!.fillRect(0, 0, width, height);

      // ── 水滴核心：偏心的位置 ──
      const coreX = width * 0.5;
      const coreY = height * 0.46;

      // 核心的柔光。
      const glow = context!.createRadialGradient(
        coreX,
        coreY,
        0,
        coreX,
        coreY,
        Math.min(width, height) * 0.42,
      );
      glow.addColorStop(0, "rgba(45, 92, 170, 0.30)");
      glow.addColorStop(0.5, "rgba(29, 78, 216, 0.10)");
      glow.addColorStop(1, "rgba(29, 78, 216, 0)");
      context!.fillStyle = glow;
      context!.fillRect(0, 0, width, height);

      // ── 同心涟漪 ──
      const maxRadius = Math.min(width, height) * 0.78;
      for (let index = 0; index < RIPPLE_COUNT; index += 1) {
        // 每个涟漪在循环里的相位错开——它们此起彼伏。
        const phase = ((time / CYCLE + index / RIPPLE_COUNT) % 1 + 1) % 1;

        const radius = maxRadius * phase;
        // 扩散到边缘时淡出。
        const alpha = (1 - phase) * 0.42;
        if (alpha <= 0.004) continue;

        // 椭圆压扁——暗示俯视的水面。
        const squash = 0.42;
        const strokeWidth = Math.max(0.8, 2.4 * (1 - phase) + 0.6);

        context!.save();
        context!.translate(coreX, coreY);
        context!.scale(1, squash);
        context!.beginPath();
        context!.arc(0, 0, radius, 0, Math.PI * 2);
        // 微光蓝——比底色亮一档，涟漪才「浮」得出来。
        context!.strokeStyle = `rgba(146, 186, 255, ${alpha.toFixed(4)})`;
        context!.lineWidth = strokeWidth / squash;
        context!.stroke();
        context!.restore();
      }

      // ── 水滴核心本体：一枚极小的实心圆 ──
      const dropRadius = Math.min(width, height) * 0.018;
      const drop = context!.createRadialGradient(
        coreX - dropRadius * 0.3,
        coreY - dropRadius * 0.4,
        0,
        coreX,
        coreY,
        dropRadius,
      );
      drop.addColorStop(0, "rgba(214, 230, 255, 0.92)");
      drop.addColorStop(0.55, "rgba(126, 168, 245, 0.55)");
      drop.addColorStop(1, "rgba(126, 168, 245, 0)");
      context!.fillStyle = drop;
      context!.beginPath();
      context!.arc(coreX, coreY, dropRadius, 0, Math.PI * 2);
      context!.fill();

      // ── 暖金：一道极细的横向光线，呼应商标里的金色点缀 ──
      const gold = context!.createLinearGradient(
        width * 0.18,
        0,
        width * 0.82,
        0,
      );
      gold.addColorStop(0, "rgba(197, 155, 56, 0)");
      gold.addColorStop(0.5, "rgba(197, 155, 56, 0.30)");
      gold.addColorStop(1, "rgba(197, 155, 56, 0)");
      context!.fillStyle = gold;
      context!.fillRect(width * 0.18, height * 0.78, width * 0.64, 1);

      // ── 暗角：把注意力收回中心 ──
      const vignette = context!.createRadialGradient(
        width * 0.5,
        height * 0.46,
        Math.min(width, height) * 0.25,
        width * 0.5,
        height * 0.46,
        Math.max(width, height) * 0.78,
      );
      vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
      vignette.addColorStop(1, "rgba(0, 0, 0, 0.42)");
      context!.fillStyle = vignette;
      context!.fillRect(0, 0, width, height);
    }

    if (reduced) {
      // 静止：停在涟漪展开得最舒展的一刻。
      draw(CYCLE * 0.42);
    } else {
      const start = performance.now();
      const loop = (now: number) => {
        if (disposed) return;
        draw((now - start) % CYCLE);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-oe-ripple-canvas
      aria-hidden="true"
      className={cn("block h-full w-full", className)}
    />
  );
}
