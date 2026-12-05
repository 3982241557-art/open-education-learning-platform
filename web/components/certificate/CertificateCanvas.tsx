"use client";

import { useEffect, useRef } from "react";
import {
  loadCertificateLogo,
  renderCertificateToCanvas,
  waitForFonts,
  type CertificatePayload,
} from "@/lib/certificateExporter";
import { SPEC } from "@/lib/certificateSpec";

/**
 * 证书预览 · 高分辨率 Canvas
 * =============================
 *
 * ⛔ **网页预览与 PNG 导出共用同一份渲染代码**——
 *
 * 这里挂载的是 ``<canvas width={1654} height={2339} />``，
 * 调用的是**和「一键下载高清证书」完全相同的**
 * ``renderCertificateToCanvas()``。
 *
 * 于是：
 *
 * - 屏幕上看到的每一个像素，都等于下载下来的 PNG；
 * - 任何屏幕宽度下缩放，文字都**不会**错行、挤压或偏移——
 *   因为缩放的是**位图**，不是重新排版的 DOM。
 *
 * ⛔ **绝不用 ``<ClassiqueLogo />``**——
 *    那个组件自己会画一个 ``®``。证书里 ``®`` 由
 *    ``renderCertificateToCanvas()`` **唯一**绘制，
 *    所以全图只有 **1 个** ``®``，绝不会是 ``®®``。
 */

/** 证书预览组件的属性。 */
export interface CertificateCanvasProps {
  /** 证书内容。 */
  payload: CertificatePayload;
  /** 额外类名。 */
  className?: string;
}

export default function CertificateCanvas({
  payload,
  className,
}: CertificateCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let logo: HTMLImageElement | null = null;

    /**
     * ⛔ **必须等字体就绪**——
     *    字体没加载完就画，字会用回退字形渲染，
     *    屏幕上的效果和最终导出的 PNG 会对不上。
     */
    const run = async () => {
      await waitForFonts();
      logo = await loadCertificateLogo();
      if (cancelled) return;
      renderCertificateToCanvas(canvas, payload, logo);
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [payload]);

  return (
    <canvas
      ref={canvasRef}
      data-oe-certificate-canvas
      width={SPEC.width}
      height={SPEC.height}
      className={className}
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: SPEC.aspect,
        display: "block",
      }}
    />
  );
}
