"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Download,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  EXPORT_FPS,
  buildScore,
  mathSynth,
  type MathSynthEvent,
} from "@/lib/MathSynthAudio";
import { cn } from "@/lib/cn";
import {
  VIZ_COMPLETE_RATIO,
  type VizCourse,
} from "@/lib/viz-courses";
import { VIZ_RENDERERS } from "@/lib/viz-courses-renderers";
import {
  C,
  VH,
  VW,
  clamp,
  drawActRail,
  type VizRenderContext,
} from "@/lib/viz-render";

/**
 * 30 秒数学可视化播放器
 * =========================
 *
 * .. code-block:: text
 *
 *     ┌──────────────────────────────────────────────┐
 *     │  #0B101A 画布 · 16:9 · DPR 抗锯齿            │
 *     │                          [ 导出视频 ]  ← 右上  │
 *     ├──────────────────────────────────────────────┤
 *     │  ▶  ━━━━━━━━━━●──────────────  12.4s / 30s │
 *     └──────────────────────────────────────────────┘
 *
 * 确定性
 * ------
 *
 * 画面状态 100% 由当前时间 ``t`` 计算。拖动进度条到第 17.4 秒，
 * 画面与播放到第 17.4 秒时**完全一致**——不依赖任何「上一帧状态」。
 *
 * 声音
 * ----
 *
 * 配乐是一张事件时间表，播放器每帧检查 ``t`` 越过了哪些事件就触发。
 * 所以「跳着看」与「连着看」听到的卡点是一样的。
 *
 * 单语纯净
 * --------
 *
 * 画布里的每一个字都来自 ``course.canvasText``，由上层按当前语言
 * 解析后传进来。因此切换语言时**画布内部**也 100% 跟着切换。
 */

export interface MathVizPlayerProps {
  /** 课程。 */
  course: VizCourse;
  /** 按语义键取一条画布文案（已按当前语言解析）。 */
  text: (key: string) => string;
  /** 完播回调（达到 85% 或播放结束）。 */
  onComplete?: () => void;
  /** 进度变化回调。 */
  onProgress?: (ratio: number) => void;
}

export default function MathVizPlayer({
  course,
  text,
  onComplete,
  onProgress,
}: MathVizPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const firedRef = useRef<Set<number>>(new Set());
  const completedRef = useRef(false);
  const progressRef = useRef(0);
  const timeRef = useRef(0);
  const playingRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [muted, setMuted] = useState(false);
  const [exporting, setExporting] = useState(false);

  const duration = course.duration;

  /* ── 配乐时间表 ─────────────────────────────────────────────── */
  const score = useMemo(() => buildScore(course.id, []), [course.id]);

  /* ── 渲染 ───────────────────────────────────────────────────── */
  const render = useCallback(
    (t: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, w, h);

      // 换算到 1600×900 虚拟坐标系（等比适配，保持宽高比）。
      const scale = Math.min(w / VW, h / VH);
      const ox = (w - VW * scale) / 2;
      const oy = (h - VH * scale) / 2;

      // 画布外区域用底色填满。
      if (ox > 0) {
        ctx.fillRect(0, 0, ox, h);
        ctx.fillRect(w - ox, 0, ox, h);
      }
      if (oy > 0) {
        ctx.fillRect(0, 0, w, oy);
        ctx.fillRect(0, h - oy, w, oy);
      }

      ctx.setTransform(scale, 0, 0, scale, ox, oy);

      const rctx: VizRenderContext = { ctx, t, text };

      // 顶部四幕刻度尺。
      drawActRail(ctx, t, course.acts, duration);

      // 本集专属渲染器。
      const renderer = VIZ_RENDERERS[course.renderer];
      if (renderer) renderer(rctx);
    },
    [course.acts, course.renderer, duration, text],
  );

  /* ── 主循环 ─────────────────────────────────────────────────── */
  useEffect(() => {
    const loop = (ts: number) => {
      const last = lastTsRef.current;
      lastTsRef.current = ts;
      const dt = last === null ? 0 : (ts - last) / 1000;

      let next = timeRef.current;
      if (playingRef.current) {
        next = Math.min(duration, timeRef.current + Math.min(dt, 0.1));
        timeRef.current = next;
        setTime(next);

        // 触发越过的音效事件。
        for (let i = 0; i < score.length; i += 1) {
          const event: MathSynthEvent = score[i];
          if (event.at > next) break;
          if (firedRef.current.has(i)) continue;
          firedRef.current.add(i);
          mathSynth.fire(event);
        }

        if (next >= duration) {
          playingRef.current = false;
          setPlaying(false);
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete?.();
          }
          mathSynth.fadeOut(1.2);
        }
      }

      render(next);

      // 完播阈值。
      const ratio = next / duration;
      if (ratio >= VIZ_COMPLETE_RATIO && !completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }

      // 进度持久化。
      if (Math.abs(ratio - progressRef.current) > 0.02) {
        progressRef.current = ratio;
        onProgress?.(ratio);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [duration, onComplete, onProgress, render, score]);

  /* ── 切换课程时的重置 ───────────────────────────────────────── */
  useEffect(() => {
    firedRef.current = new Set();
    lastTsRef.current = null;
    completedRef.current = false;
    progressRef.current = 0;
    timeRef.current = 0;
    playingRef.current = false;
    setTime(0);
    setPlaying(false);
    mathSynth.stopDrone();
  }, [course.id]);

  /* ── 播放 / 暂停 ────────────────────────────────────────────── */
  const toggle = useCallback(() => {
    mathSynth.unlock();
    if (playingRef.current) {
      playingRef.current = false;
      setPlaying(false);
      return;
    }
    if (timeRef.current >= duration - 0.05) {
      timeRef.current = 0;
      firedRef.current = new Set();
      completedRef.current = false;
      setTime(0);
    }
    lastTsRef.current = null;
    playingRef.current = true;
    setPlaying(true);
  }, [duration]);

  const replay = useCallback(() => {
    mathSynth.unlock();
    timeRef.current = 0;
    firedRef.current = new Set();
    completedRef.current = false;
    lastTsRef.current = null;
    playingRef.current = true;
    setTime(0);
    setPlaying(true);
  }, []);

  /* ── 进度条拖拽 ─────────────────────────────────────────────── */
  const seek = useCallback(
    (ratio: number) => {
      const next = clamp(ratio, 0, 1) * duration;
      timeRef.current = next;
      setTime(next);
      // 重置已触发事件——拖到后面时把中间的事件补上。
      firedRef.current = new Set();
      for (let i = 0; i < score.length; i += 1) {
        if (score[i].at <= next) firedRef.current.add(i);
      }
      render(next);
    },
    [duration, render, score],
  );

  /* ── 静音 ───────────────────────────────────────────────────── */
  const toggleMute = useCallback(() => {
    mathSynth.unlock();
    setMuted((m) => {
      const next = !m;
      mathSynth.setMuted(next);
      return next;
    });
  }, []);

  /* ── 全屏 ───────────────────────────────────────────────────── */
  const toggleFullscreen = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  /* ── 导出视频 ───────────────────────────────────────────────── */
  const exportVideo = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || exporting) return;

    setExporting(true);
    mathSynth.unlock();

    try {
      const stream = canvas.captureStream(EXPORT_FPS);
      const audioTrack = mathSynth.mediaStreamDestination?.stream
        .getAudioTracks()
        .find((track) => track.readyState === "live");
      if (audioTrack) stream.addTrack(audioTrack);

      const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      const recorder = new MediaRecorder(stream, {
        mimeType: mime,
        videoBitsPerSecond: 8_000_000,
      });

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };

      const done = new Promise<void>((resolve) => {
        recorder.onstop = () => resolve();
      });

      recorder.start(200);

      // 以真实时间重放 30 秒——画布每一帧都是确定性计算的，
      // 所以这里直接推进时间轴并同步渲染。
      const wasMuted = muted;
      mathSynth.setMuted(false);

      const start = performance.now();
      await new Promise<void>((resolve) => {
        const step = () => {
          const elapsed = (performance.now() - start) / 1000;
          if (elapsed >= duration) {
            resolve();
            return;
          }
          render(elapsed);
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });

      recorder.stop();
      await done;
      mathSynth.setMuted(wasMuted);

      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `oe-${course.no}-${course.id}-30s.webm`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      // 导出失败不打断观看。
    } finally {
      setExporting(false);
    }
  }, [course.id, course.no, duration, exporting, muted, render]);

  /* ── 键盘 ───────────────────────────────────────────────────── */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.code === "Space") {
        event.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const ratio = duration > 0 ? time / duration : 0;

  return (
    <div
      ref={wrapRef}
      data-oe-viz-player
      className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[#0B101A] bg-[#0B101A]"
    >
      {/* ── 画布舞台 ── */}
      <div className="relative min-h-0 flex-1">
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label={course.title.en}
        />

        {/* 右上角：导出视频 */}
        <button
          type="button"
          onClick={() => void exportVideo()}
          disabled={exporting}
          aria-label="export video"
          className={cn(
            "absolute right-3 top-3 inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B101A] px-2.5 text-[11px] text-white/70 transition-colors",
            "hover:border-[#52A9C7] hover:text-white disabled:opacity-50",
          )}
        >
          <Download size={12} strokeWidth={2.2} />
          {exporting ? "…" : "MP4"}
        </button>
      </div>

      {/* ── 控制条 ── */}
      <div className="shrink-0 border-t border-white/10 bg-[#0B101A] px-3 py-2.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "pause" : "play"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C2637] text-white transition-colors hover:bg-[#2A374D]"
          >
            {playing ? (
              <Pause size={13} strokeWidth={2.4} />
            ) : (
              <Play size={13} strokeWidth={2.4} className="ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={replay}
            aria-label="replay"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-[#1C2637] hover:text-white"
          >
            <RotateCcw size={13} strokeWidth={2.2} />
          </button>

          {/* 进度条 */}
          <div className="relative min-w-0 flex-1">
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(ratio * 1000)}
              onChange={(event) => seek(Number(event.target.value) / 1000)}
              aria-label="progress"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 outline-none"
              style={{
                background: `linear-gradient(to right, #52A9C7 ${ratio * 100}%, rgba(255,255,255,0.15) ${ratio * 100}%)`,
              }}
            />
          </div>

          <span className="shrink-0 font-mono text-[11px] tabular-nums text-white/60">
            {time.toFixed(1)}s / {duration.toFixed(1)}s
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "unmute" : "mute"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-[#1C2637] hover:text-white"
          >
            {muted ? (
              <VolumeX size={13} strokeWidth={2.2} />
            ) : (
              <Volume2 size={13} strokeWidth={2.2} />
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="fullscreen"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-[#1C2637] hover:text-white"
          >
            <Maximize2 size={13} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  );
}
