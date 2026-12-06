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
 * 单一圆角卡片 · 三段无缝拼接
 * ---------------------------
 *
 * .. code-block:: text
 *
 *     ┌──────────────────────────┐  ← 卡片边缘 = 视频边缘
 *     │ ① 视频画面区  w-full     │    零左右黑边
 *     ├──────────────────────────┤
 *     │ ② 英文字幕区  h-[64px]   │    独立深色底 · 最多 2 行
 *     ├──────────────────────────┤
 *     │ ③a 进度条（通栏 100%）     │    独占一行
 *     │ ③b 按钮行（播放/重播/时间 │    350px 宽度下零裁切
 *     │      左侧 · 字幕开关右侧） │
 *     └──────────────────────────┘
 *
 * 画幅
 * ----
 *
 * 卡片宽度由**外层栏**锁死（``w-[400px] shrink-0``），
 * 画面区用 ``w-full`` + ``height: auto`` —— 浏览器按源片固有宽高比
 * 自然计算高度，**不裁切、不拉伸、不留黑边**。``max-h-[calc(100vh-250px)]``
 * 兜底，防止超出一屏。
 *
 * 字幕
 * ----
 *
 * 原生 ``<track>`` 的显示模式被设为 ``hidden``——浏览器**不渲染**它，
 * 只把逐句时间戳喂给前端：监听 ``TextTrack`` 的 ``cuechange`` 事件取
 * 当前英文台词，在**独立字幕区**里精准排版（最多 2 行）。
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
  /** 语言上下文（用于按钮文案）。 */
  isEn: boolean;
  locale: string;
}

export default function CourseVideoPlayer({
  course,
  onComplete,
  onOrientationChange,
  isEn,
  locale,
}: CourseVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  /** 外壳——用来量可用宽度。 */
  const shellRef = useRef<HTMLDivElement | null>(null);

  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [cueText, setCueText] = useState("");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(course.duration);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  /** 源片的真实宽高比——由 ``onLoadedMetadata`` 读出。 */
  const [ratio, setRatio] = useState(9 / 16);
  /** 成片像素尺寸——保证画面既不超一屏、也不留任何黑边。 */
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

  /* ── 画幅：算出成片像素尺寸，保证零黑边且不超一屏 ─────────── */

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const measure = () => {
      const viewportHeight =
        typeof window !== "undefined" ? window.innerHeight : 900;
      // 一屏高度减去：页面留白(24) + 顶部操作栏(44) + 字幕带(52)
      //                + 控制栏(44) ≈ 165px 的余量——多出来的全给画面。
      //
      // ⛔ **顶部操作栏必须计入**——课程学习页顶部新增了「返回课程
      //    目录」那一行（32px 按钮 + 上下间距 ≈ 44px）。不计的话，
      //    竖屏视频会顶出视口下沿，底部控制栏被挤出屏幕。
      const availHeight = viewportHeight - 200;
      if (availHeight <= 0) return;

      let width: number;
      let height: number;

      if (ratio < 1) {
        /* 竖屏：由**高度**反推宽度——这样视频能撑满近乎整屏高度。 */
        height = availHeight;
        width = height * ratio;
        // 但宽度上限 480px——9:16 竖屏不该无限横向扩张。
        if (width > 480) {
          width = 480;
          height = width / ratio;
        }
        /*
         * ⛔ **再按左栏实际宽度收一道**——
         *
         *    左栏现在只有 400px，视频若按高度算出 480px 宽，
         *    就会横向溢出左栏、顶到右边的学习卡片上。
         *
         *    所以宽度**绝不越过左栏**——超了就按宽度回缩高度。
         */
        const shellWidth = shell.clientWidth;
        if (shellWidth > 0 && width > shellWidth) {
          width = shellWidth;
          height = width / ratio;
        }
      } else {
        /* 横屏：由**宽度**驱动——卡片铺满左栏就是影院宽屏。 */
        const availWidth = shell.clientWidth;
        if (availWidth <= 0) return;
        width = availWidth;
        height = width / ratio;
        // 太高就按可用高度回缩（保持比例，不裁切、不拉伸）。
        if (height > availHeight) {
          height = availHeight;
          width = height * ratio;
        }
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
    observer.observe(shell);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ratio]);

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

  const isPortraitRatio = ratio < 1;

  return (
    <div
      ref={shellRef}
      data-oe-video-player
      data-oe-video-orientation={isPortraitRatio ? "portrait" : "landscape"}
      style={
        isPortraitRatio && frame ? { width: `${frame.width}px` } : undefined
      }
      className={cn(
        "flex min-h-0 flex-1 flex-col items-center justify-center",
        // 竖屏：外壳宽度 = 卡片宽度 = 视频宽度——左栏随之收紧，
        //       绝不留大片空隙。
        // 横屏：外壳铺满左栏——视频直接当宽屏影院。
        isPortraitRatio ? "min-w-[320px]" : "w-full",
      )}
    >
      {/* 单一圆角卡片——三段无缝上下拼接，卡片边缘 = 视频边缘。 */}
      <div
        data-oe-video-frame
        style={frame ? { width: `${frame.width}px` } : undefined}
        className={cn(
          "mx-auto overflow-hidden rounded-2xl bg-[var(--stage)] shadow-xl ring-1 ring-slate-900/10",
          // 测量完成前先占满——横屏不闪一下窄条。
          frame ? "" : "w-full",
        )}
      >
        {/* ══ ① 视频画面区 ══ */}
        <div
          data-oe-video-stage
          className="relative flex items-center justify-center bg-[var(--stage)]"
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
                : undefined
            }
            className="block w-full object-contain"
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(event) => {
              const el = event.currentTarget;
              const total = el.duration;
              if (Number.isFinite(total) && total > 0) setDuration(total);
              // 方向判定 + 真实画幅——课程页据此切换左右栏比例。
              if (el.videoWidth > 0 && el.videoHeight > 0) {
                setRatio(el.videoWidth / el.videoHeight);
                onOrientationChange?.(el.videoHeight > el.videoWidth);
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
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[var(--stage)] px-6 text-center">
              <p className="text-[13px] font-medium text-white/90">
                {labels.failed}
              </p>
              <p className="text-[11.5px] text-white/55">{labels.failedHint}</p>
            </div>
          ) : null}
        </div>

        {/* ══ ② 独立英文字幕区 ══ */}
        <div
          data-oe-subtitle-dock
          className="flex h-[52px] shrink-0 items-center justify-center overflow-hidden border-t border-[var(--stage-border)] bg-[var(--stage)] px-4"
        >
          {subtitlesOn ? (
            <p
              data-oe-subtitle-text
              className="line-clamp-2 text-center text-sm leading-snug font-medium text-white"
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

        {/* ══ ③ 底部控制栏 ══ */}
        <div
          data-oe-video-controls
          className="shrink-0 border-t border-[var(--stage-border)] bg-[var(--stage)]"
        >
          {/* ③a · 通栏进度条 —— 独占一行，不与按钮抢空间。 */}
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={progress}
            onChange={seek}
            aria-label="progress"
            className="block h-1.5 w-full cursor-pointer appearance-none rounded-none bg-[#3A4A66] accent-[var(--primary)] outline-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />

          {/* ③b · 按钮行 —— 左播放/重播/时长，右字幕开关。 */}
          <div className="flex items-center gap-2 px-2.5 py-2">            {/* 播放 / 暂停 */}
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={playing ? "pause" : "play"}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              {playing ? (
                <span className="flex gap-[3px]">
                  <span className="h-2.5 w-[3px] rounded-sm bg-white" />
                  <span className="h-2.5 w-[3px] rounded-sm bg-white" />
                </span>
              ) : (
                <span className="ml-0.5 block h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
              )}
            </button>

            {/* 重播 */}
            <button
              type="button"
              onClick={replay}
              aria-label={labels.replay}
              title={labels.replay}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <RotateCcw size={12} strokeWidth={2.3} />
            </button>

            {/* 时长 */}
            <span className="shrink-0 font-mono text-[10px] whitespace-nowrap tabular-nums text-white/70">
              {formatTime(progress * duration)} / {formatTime(duration)}
            </span>

            <span className="min-w-0 flex-1" />

            {/* 英文字幕开关 */}
            <button
              type="button"
              onClick={() => setSubtitlesOn((v) => !v)}
              aria-pressed={subtitlesOn}
              data-oe-subtitle-toggle
              className={cn(
                "inline-flex h-7 shrink-0 items-center gap-1 rounded-md px-2 text-[10.5px] font-medium whitespace-nowrap transition-colors",
                subtitlesOn
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "bg-white/10 text-white/70 hover:bg-white/20",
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
