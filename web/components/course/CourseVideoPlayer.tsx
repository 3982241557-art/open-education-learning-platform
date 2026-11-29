"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Captions, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  assetUrl,
  type Course,
} from "@/lib/course-manifest";

/**
 * 影院级课程视频播放器
 * =====================
 *
 * 播放同步自桌面的**真实课程视频**，并自动挂载英文字幕轨道。
 *
 * 英文字幕
 * --------
 *
 * ``<track kind="subtitles" src=".../<编号>.en.vtt" srclang="en" />``
 * 随视频一起加载，控制栏提供醒目的 ``EN 字幕（开 / 关）`` 一键开关，
 * 且**默认开启**——无论全站语言切到简 / 繁 / EN，英文字幕始终可用。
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
  /** 语言上下文（用于按钮文案）。 */
  isEn: boolean;
  locale: string;
}

export default function CourseVideoPlayer({
  course,
  onComplete,
  isEn,
  locale,
}: CourseVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(course.duration);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const completedRef = useRef(false);

  const videoSrc = useMemo(() => assetUrl(course.videoPath), [course.videoPath]);
  const subtitleSrc = useMemo(
    () => assetUrl(course.enSubtitlePath),
    [course.enSubtitlePath],
  );

  /* 字幕轨道开/关。 */
  const applySubtitleState = useCallback((on: boolean) => {
    const tracks = videoRef.current?.textTracks;
    if (!tracks) return;
    for (let i = 0; i < tracks.length; i += 1) {
      tracks[i].mode = on ? "showing" : "hidden";
    }
  }, []);

  useEffect(() => {
    applySubtitleState(subtitlesOn);
  }, [applySubtitleState, subtitlesOn]);

  /* 进度与完播。 */
  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const total = video.duration || duration || 1;
    const ratio = Math.min(1, video.currentTime / total);
    setProgress(ratio);
    if (!completedRef.current && ratio >= 0.85) {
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

  /* 切换课程时重置。 */
  useEffect(() => {
    completedRef.current = false;
    setProgress(0);
    setFailed(false);
  }, [course.id]);

  /* 键盘快捷键：空格播放/暂停。 */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      const video = videoRef.current;
      if (!video) return;
      if (video.paused) void video.play();
      else video.pause();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
    const ratio = Number(event.target.value);
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = ratio * video.duration;
    }
    setProgress(ratio);
  }, []);

  const labels = useMemo(() => {
    const en = isEn;
    const tw = locale === "zh-TW";
    return {
      subtitle: en ? "EN subtitles" : tw ? "EN 字幕" : "EN 字幕",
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
    };
  }, [isEn, locale]);

  return (
    <div
      data-oe-video-player
      className="relative h-full w-full overflow-hidden bg-[#090C12]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetUrl(course.posterPath)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />

      <video
        ref={videoRef}
        src={videoSrc}
        poster={assetUrl(course.posterPath)}
        preload="metadata"
        playsInline
        className="relative h-full w-full bg-transparent object-contain"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(event) => {
          const total = event.currentTarget.duration;
          if (Number.isFinite(total) && total > 0) setDuration(total);
          applySubtitleState(subtitlesOn);
        }}
        onError={() => setFailed(true)}
      >
        {course.hasEnglishSubtitle ? (
          <track
            kind="subtitles"
            src={subtitleSrc}
            srcLang="en"
            label="English"
            default
          />
        ) : null}
      </video>

      {/* 载入失败提示 */}
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#090C12] px-6 text-center">
          <p className="text-[13px] font-medium text-white/90">
            {labels.failed}
          </p>
          <p className="text-[11.5px] text-white/55">{labels.failedHint}</p>
        </div>
      ) : null}

      {/* ── 控制栏 ── */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pt-10 pb-3.5">
        {/* 进度条 */}
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={progress}
          onChange={seek}
          aria-label="progress"
          className="mb-2.5 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-[#1D4ED8] outline-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
        />

        <div className="flex items-center gap-2.5">
          {/* 播放 / 暂停 */}
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? "pause" : "play"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#090C12] text-white transition-colors hover:bg-[#0B162C]"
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
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#090C12] text-white transition-colors hover:bg-[#0B162C]"
          >
            <RotateCcw size={13} strokeWidth={2.3} />
          </button>

          {/* 时间 */}
          <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-white/75">
            {formatTime(progress * duration)} / {formatTime(duration)}
          </span>

          <span className="min-w-0 flex-1" />

          {/* 英文字幕开关 */}
          <button
            type="button"
            onClick={() => {
              const next = !subtitlesOn;
              setSubtitlesOn(next);
              applySubtitleState(next);
            }}
            aria-pressed={subtitlesOn}
            data-oe-subtitle-toggle
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-medium transition-colors",
              subtitlesOn
                ? "bg-[#1D4ED8] text-white"
                : "border border-white/25 bg-[#090C12] text-white/70 hover:bg-[#0B162C]",
            )}
          >
            <Captions size={13} strokeWidth={2.3} />
            {labels.subtitle}
            <span className="font-mono">· {subtitlesOn ? labels.on : labels.off}</span>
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
