"use client";

import { useEffect, useRef } from "react";
import {
  loadCertificateLogo,
  renderCourseCredential,
  type CourseCredentialPayload,
} from "@/lib/certificateExporter";

/**
 * 单课通关凭证 · 竖版迷你双语
 * =================================
 *
 * 满 3 星后点「单课通关凭证」展开的那张竖版小卡——
 * 与总证书**同引擎、同色系**（纯白 + 香槟金），只是尺寸小一档。
 *
 * ⛔ **同样挂载高分辨率 `<canvas>`**——
 *    预览与「下载高清凭证（PNG）」调用**同一个**
 *    ``renderCourseCredential()``，所以屏幕所见 = 下载所得。
 *
 * ⛔ **印上该课的中英文课程名 + 精通星标**——
 *    知识点中英并置、课程原名双语跟进，
 *    最后是金色 ``★ 3 ★`` 精通标。
 */

/** 迷你凭证的输出画幅（竖版）。 */
const MINI_WIDTH = 900;
const MINI_HEIGHT = 1200;

/** 单课凭证组件的属性。 */
export interface CourseCredentialCardProps {
  /** 凭证数据。 */
  payload: CourseCredentialPayload;
  /** 额外类名。 */
  className?: string;
}

export default function CourseCredentialCard({
  payload,
  className,
}: CourseCredentialCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    const run = async () => {
      const logo = await loadCertificateLogo();
      if (cancelled) return;
      renderCourseCredential(canvas, payload, logo);
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [payload]);

  return (
    <canvas
      ref={canvasRef}
      data-oe-course-credential
      width={MINI_WIDTH}
      height={MINI_HEIGHT}
      className={className}
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: "3 / 4",
        display: "block",
      }}
    />
  );
}
