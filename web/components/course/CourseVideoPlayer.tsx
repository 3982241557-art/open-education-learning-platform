"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Captions, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";
import { assetUrl, type Course } from "@/lib/course-manifest";

/**
 * 影院级课程视频播放器
 * =====================
 *
 * 播放同步自桌面的**真实课程视频**，并自动挂载英文字幕轨道。
 *
 * 零黑边
 * ------
 *
 * ⛔ **画幅之外没有任何底色**。播放卡片就是视频本身 —— 视频的左右
 * 边缘**就是**卡片的左右边缘。原先那层占满整栏宽度的黑色外框
 * （``bg-black`` / ``bg-[#090C12]`` / ``w-full``）已彻底删除，
 * 卡片直接承托在干净的浅色页面背景上，配细腻阴影与圆角。
 *
 * 三段垂直结构（彼此零重叠）
 * --------------------------
 *
 * .. code-block:: text
 *
 *     ┌────────────────────────┐
 *     │ ① 纯净视频画面          │  严格贴合源片宽高比 · 单层
 *     ├────────────────────────┤
 *     │ ② 英文字幕专属带        │  独立深色底 · 最多 2 行
 *     ├────────────────────────┤
 *     │ ③ 极简播放控制栏        │  播放 / 重播 / 进度 / 字幕开关
 *     └────────────────────────┘
 *
 * 竖屏 / 横屏自适应
 * -----------------
 *
 * ``onLoadedMetadata`` 读出 ``videoWidth / videoHeight``，据此判断
 * 方向（``isPortrait = videoHeight > videoWidth``）：
 *
 * - **竖屏** —— 卡片宽度锁在 ``PORTRAIT_MAX_WIDTH`` 以内，高度按
 *   源片比例反推；外层容器 ``w-fit`` 收缩包裹，**不占满整栏**；
 * - **横屏** —— 卡片宽度取满可用宽度，高度按 16:9 反推。
 *
 * 两种方向下，成片尺寸都由同一套算法算出并写进 ``style``（像素级），
 * 所以**永远零黑边、永远不裁切画面**。
 *
 * 字幕
 * ----
 *
 * 原生 ``<track>`` 的显示模式被设为 ``hidden``——浏览器**不渲染**它，
 * 只把逐句时间戳喂给前端：监听 ``TextTrack`` 的 ``cuechange`` 事件取
 * 当前英文台词，在**独立字幕区**里精准排版（最多 2 行）。字幕永远不会
 * 压住画面，也不会撞到控制条。
 *
 * 完播判定
 * --------
 *
 * 监听播放进度，达到 ``>= 85%`` 或触发 ``ended`` 时调用
 * ``onComplete``——由课程页写入 ``localStorage``。
 *
 * 零外部依赖
 * -----------
 *
 * 不引任何播放器库（``react-player`` / ``video.js`` 都不需要）——
 * 原生 ``<video>`` 就够，还能保证秒播与体积。
 */

export interface CourseVideoPlayerProps {
  /** 当前课。 */
  course: Course;
  /** 完播回调。 */
  onComplete: () => void;
  /** 方向回调——课程页据此切换左右栏比例。 */
  onOrientationChange?: (isPortrait: boolean) => void;
  /** 卡片宽度回调——课程页据此让下方按钮与播放器同宽。 */
  onFrameSizeChange?: (size: { width: number; height: number } | null) => void;
  /** 语言上下文（用于按钮文案）。 */
  isEn: boolean;
  locale: string;
}

/** 字幕专属区高度（px）——锁死，保证开关字幕时页面不跳动。 */
const SUBTITLE_DOCK_HEIGHT = 64;
/** 字幕专属区的垂直内边距（px）。 */
const SUBTITLE_DOCK_PADDING = 10;
/** 播放控制栏高度（px）——固定，画面区据此反推。 */
const CONTROL_BAR_HEIGHT = 52;
/** 画框边框宽度（px）——成片尺寸要把它算进去，否则画面被切掉 2px。 */
const FRAME_BORDER = 1;
/** 竖屏视频的卡片最大宽度（px）——竖片就该是一根清爽的窄列。 */
const PORTRAIT_MAX_WIDTH = 420;

export default function CourseVideoPlayer({
  course,
  onComplete,
  onOrientationChange,
  onFrameSizeChange,
  isEn,
  locale,
}: CourseVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  /** 外壳——量可用宽高。 */
  const shellRef = useRef<HTMLDivElement | null>(null);

  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [cueText, setCueText] = useState("");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(course.duration);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  /** 源片的真实宽高比——由 ``onLoadedMetadata`` 读出。 */
  const [ratio, setRatio] = useState(9 / 16);
  /** 是否竖屏。 */
  const [isPortrait, setIsPortrait] = useState(true);
  /** 成片尺寸——由可用空间与源片宽高比算出。 */
  const [frame, setFrame] = useState<{ width: number; height: number } | null>(
    null,
  );
  const completedRef = useRef(false);

  const videoSrc = useMemo(() => assetUrl(course.videoPath), [course.videoPath]);
  const subtitleSrc = useMemo(
    () => assetUrl(course.enSubtitlePath),
    [course.enSubtitlePath],
  );

  /* ── 字幕：hidden 模式 + cuechange 监听 ───────────────────── */

  /** 读当前生效的 cue。挂成 ref，方便 track 的 load 事件复用。 */
  const readCueRef = useRef<() => void>(() => {});
  const readCue = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const textTrack = video.textTracks?.[0];
    if (!textTrack) {
      setCueText("");
      return;
    }
    const cues = textTrack.cues;
    if (!cues || cues.length === 0) {
      setCueText("");
      return;
    }
    const active = textTrack.activeCues;
    if (active && active.length > 0) {
      setCueText(cueTextOf(active[0]));
      return;
    }
    // 兜底：按当前播放时间直接定位 cue。
    const time = video.currentTime;
    for (let i = 0; i < cues.length; i += 1) {
      const cue = cues[i];
      if (time >= cue.startTime && time <= cue.endTime) {
        setCueText(cueTextOf(cue));
        return;
      }
    }
    setCueText("");
  }, []);
  readCueRef.current = readCue;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let detach: (() => void) | null = null;

    const attach = () => {
      if (cancelled) return;
      const textTrack = video.textTracks?.[0];
      if (!textTrack) {
        // 轨道还没挂上——稍后重试。
        window.setTimeout(attach, 100);
        return;
      }
      // ⛔ 设为 hidden：浏览器不渲染字幕，只把数据留给前端排版。
      textTrack.mode = "hidden";
      textTrack.addEventListener("cuechange", readCueRef.current);
      readCueRef.current();
      detach = () =>
        textTrack.removeEventListener("cuechange", readCueRef.current);
    };

    attach();

    return () => {
      cancelled = true;
      detach?.();
    };
  }, [course.id, subtitleSrc]);

  /* ── 画幅：按可用空间与源片宽高比算出唯一成片尺寸 ─────────── */

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const measure = () => {
      const parent = shell.parentElement;
      const parentWidth = parent?.clientWidth ?? 0;
      const parentHeight = parent?.clientHeight ?? 0;
      if (parentWidth <= 0 || parentHeight <= 0) return;

      // 竖屏时外壳收缩包裹自己，所以宽度上限是常量；
      // 横屏时外壳撑满父容器，宽度就是父容器宽度。
      const availWidth = isPortrait
        ? Math.min(PORTRAIT_MAX_WIDTH, parentWidth)
        : parentWidth;
      const availHeight = parentHeight;
      if (availWidth <= 0 || availHeight <= 0) return;

      // 字幕带与控制栏是**固定高度**，画面区拿剩下的。
      const chrome =
        SUBTITLE_DOCK_HEIGHT + CONTROL_BAR_HEIGHT + FRAME_BORDER * 2;
      let height = availHeight - chrome;
      if (height <= 0) return;

      // 高度优先——竖屏片在竖直空间里才是主角。
      let width = height * ratio;
      const maxWidth = availWidth - FRAME_BORDER * 2;
      if (width > maxWidth) {
        width = maxWidth;
        height = width / ratio;
      }

      setFrame((prev) =>
        prev &&
        Math.abs(prev.width - width) < 0.5 &&
        Math.abs(prev.height - height) < 0.5
          ? prev
          : { width, height },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (shell.parentElement) observer.observe(shell.parentElement);
    return () => observer.disconnect();
  }, [ratio, isPortrait]);

  /* 把成片尺寸报给课程页——下方按钮要与播放器同宽。 */
  useEffect(() => {
    onFrameSizeChange?.(frame);
  }, [frame, onFrameSizeChange]);

  /* 切换课程时重置。 */
  useEffect(() => {
    completedRef.current = false;
    setProgress(0);
    setFailed(false);
    setCueText("");
  }, [course.id]);

  /* ── 进度与完播 ───────────────────────────────────────────── */

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const total = video.duration || duration || 1;
    const ratioNow = Math.min(1, video.currentTime / total);
    setProgress(ratioNow);
    if (!completedRef.current && ratioNow >= 0.85) {
      completedRef.current = true;
      onComplete();
    }
  }, [duration, onComplete]);

  const handleEnded = useCallback(() => {
    setPlaying(false);
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [onComplete]);

  /* ── 控制 ─────────────────────────────────────────────────── */

  const togglePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }, []);

  const replay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    completedRef.current = false;
    void video.play();
  }, []);

  const seek = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const ratioNow = Number(event.target.value);
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = ratioNow * video.duration;
    }
    setProgress(ratioNow);
  }, []);

  const labels = useMemo(() => {
    const en = isEn;
    const tw = locale === "zh-TW";
    return {
      subtitle: en ? "EN subtitles" : "EN 字幕",
      on: en ? "on" : tw ? "開" : "开",
      off: en ? "off" : tw ? "關" : "关",
      replay: en ? "Replay" : tw ? "重播" : "重播",
      failed: en
        ? "Video could not be loaded."
        : tw
          ? "影片載入失敗。"
          : "视频载入失败。",
      failedHint: en
        ? "Refresh the page or check your network."
        : tw
          ? "重新整理頁面或檢查網路。"
          : "刷新页面或检查网络。",
      subtitleIdle: en
        ? "Subtitles are off."
        : tw
          ? "字幕已關閉。"
          : "字幕已关闭。",
      subtitleWait: en
        ? "Waiting for the narration…"
        : tw
          ? "等待口播開始…"
          : "等待口播开始…",
    };
  }, [isEn, locale]);

  return (
    <div
      ref={shellRef}
      data-oe-video-player
      data-oe-video-orientation={isPortrait ? "portrait" : "landscape"}
      className={cn(
        "flex min-h-0 items-center justify-center",
        // 竖屏：收缩包裹，绝不占满整栏——所以左右不会露黑。
        isPortrait ? "w-fit" : "w-full",
      )}
      style={isPortrait ? { maxWidth: `${PORTRAIT_MAX_WIDTH}px` } : undefined}
    >
      {/* 唯一的画框——宽高都由成片尺寸决定，三段垂直排列。 */}
      <div
        data-oe-video-frame
        style={
          frame
            ? {
                width: `${frame.width + FRAME_BORDER * 2}px`,
                height: `${frame.height + SUBTITLE_DOCK_HEIGHT + CONTROL_BAR_HEIGHT + FRAME_BORDER * 2}px`,
              }
            : { width: "100%" }
        }
        className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[#0B162C] bg-[#0B162C] shadow-[0_18px_44px_-16px_rgba(11,22,44,0.45)]"
      >
        {/* ══ ① 纯净视频画面 ══ */}
        <div
          data-oe-video-stage
          className="relative flex min-h-0 items-center justify-center"
          style={{ height: `${frame ? frame.height : "auto"}px` }}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            poster={assetUrl(course.posterPath)}
            preload="metadata"
            playsInline
            style={
              frame
                ? { width: `${frame.width}px`, height: `${frame.height}px` }
                : { maxWidth: "100%", maxHeight: "100%" }
            }
            className="block bg-[#0B162C] object-contain"
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(event) => {
              const el = event.currentTarget;
              const total = el.duration;
              if (Number.isFinite(total) && total > 0) setDuration(total);
              // 读取真实画幅与方向——成片据此贴合，不撑宽、不裁切。
              if (el.videoWidth > 0 && el.videoHeight > 0) {
                setRatio(el.videoWidth / el.videoHeight);
                const portrait = el.videoHeight > el.videoWidth;
                setIsPortrait(portrait);
                onOrientationChange?.(portrait);
              }
            }}
            onError={() => setFailed(true)}
          >
            {course.hasEnglishSubtitle ? (
              <track
                kind="subtitles"
                src={subtitleSrc}
                srcLang="en"
                label="English"
                onLoad={() => readCueRef.current()}
              />
            ) : null}
          </video>

          {/* 载入失败提示 */}
          {failed ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#0B162C] px-6 text-center">
              <p className="text-[13px] font-medium text-white/90">
                {labels.failed}
              </p>
              <p className="text-[11.5px] text-white/55">{labels.failedHint}</p>
            </div>
          ) : null}
        </div>

        {/* ══ ② 英文字幕专属带 ══ */}
        <div
          data-oe-subtitle-dock
          style={{
            height: `${SUBTITLE_DOCK_HEIGHT}px`,
            paddingTop: `${SUBTITLE_DOCK_PADDING}px`,
            paddingBottom: `${SUBTITLE_DOCK_PADDING}px`,
          }}
          className="flex shrink-0 items-center justify-center overflow-hidden border-t border-white/10 bg-[#0B162C] px-4"
        >
          {subtitlesOn ? (
            <p
              data-oe-subtitle-text
              className="line-clamp-2 text-center text-[15px] leading-[1.35] font-medium text-white"
              aria-live="polite"
            >
              {cueText || (
                <span className="text-white/40">{labels.subtitleWait}</span>
              )}
            </p>
          ) : (
            <p className="text-center text-[13px] text-white/30">
              {labels.subtitleIdle}
            </p>
          )}
        </div>

        {/* ══ ③ 极简播放控制栏 ══ */}
        <div
          data-oe-video-controls
          className="flex shrink-0 items-center gap-2.5 border-t border-white/10 bg-[#0B162C] px-3"
          style={{ height: `${CONTROL_BAR_HEIGHT}px` }}
        >
          {/* 播放 / 暂停 */}
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? "pause" : "play"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#0B162C] text-white transition-colors hover:bg-[#152a4d]"
          >
            {playing ? (
              <span className="flex gap-[3px]">
                <span className="h-3 w-[3px] rounded-sm bg-white" />
                <span className="h-3 w-[3px] rounded-sm bg-white" />
              </span>
            ) : (
              <span className="ml-0.5 block h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-white" />
            )}
          </button>

          {/* 重播 */}
          <button
            type="button"
            onClick={replay}
            aria-label={labels.replay}
            title={labels.replay}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#0B162C] text-white transition-colors hover:bg-[#152a4d]"
          >
            <RotateCcw size={13} strokeWidth={2.3} />
          </button>

          {/* 时长 */}
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-white/70">
            {formatTime(progress * duration)} / {formatTime(duration)}
          </span>

          {/* 进度条 */}
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={progress}
            onChange={seek}
            aria-label="progress"
            className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-white/25 accent-[#1D4ED8] outline-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />

          {/* 英文字幕开关 */}
          <button
            type="button"
            onClick={() => setSubtitlesOn((v) => !v)}
            aria-pressed={subtitlesOn}
            data-oe-subtitle-toggle
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1 rounded-lg px-2 text-[10.5px] font-medium transition-colors",
              subtitlesOn
                ? "bg-[#1D4ED8] text-white"
                : "border border-white/25 bg-[#0B162C] text-white/70 hover:bg-[#152a4d]",
            )}
          >
            <Captions size={12} strokeWidth={2.3} />
            {labels.subtitle}
            <span className="font-mono">
              · {subtitlesOn ? labels.on : labels.off}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/** 秒数 → ``M:SS``。 */
function formatTime(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(total / 60);
  const secs = total % 60;
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

/**
 * 取一条 cue 的文本。
 *
 * ``TextTrackCue`` 基类没有 ``text`` 字段——那是 ``VTTCue`` 才有的。
 * 字幕轨一律是 WebVTT，所以这里安全地收窄类型。
 */
function cueTextOf(cue: TextTrackCue): string {
  const text = (cue as TextTrackCue & { text?: string }).text ?? "";
  return String(text).replace(/\s+/g, " ").trim();
}
