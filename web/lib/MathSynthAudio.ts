/**
 * MathSynthAudio —— 30 秒数学可视化短片的配乐与卡点音效引擎
 * ==========================================================
 *
 * 一句话
 * ------
 *
 * 用 **Web Audio API 实时合成**整段短片的氛围脉冲底音、清脆音阶、
 * 转折重击与终幕共鸣和弦。**零音频文件、零 CDN、零 MP4 同步**——
 * 声音与画面都由同一份时间轴驱动，所以拖动进度条时声音与画面
 * 天然同步。
 *
 * 设计原则
 * --------
 *
 * 1. **事件表驱动**。整段配乐是一张 ``MathSynthEvent[]`` 时间表，
 *    播放器每帧只做一件事：检查当前时间 ``t`` 越过了哪些事件，
 *    越过就触发。这样「拖到第 12 秒」和「播到第 12 秒」得到
 *    **完全一致**的听觉结果。
 * 2. **克制的音色**。全部是简单的正弦 / 三角波 + 指数包络——
 *    没有采样、没有混响插件。数学科普片要的是干净，不是热闹。
 * 3. **可导出**。:meth:`MathSynthAudio.mediaStreamDestination` 把
 *    合成信号送到一个 ``MediaStreamDestination``，于是画布流 + 音频流
 *    可以直接被 ``MediaRecorder`` 录成视频文件。
 *
 * 浏览器约束
 * ----------
 *
 * ``AudioContext`` 必须在**用户手势**里创建或恢复。所以引擎是懒启动的：
 * 第一次 ``unlock()`` 时才建上下文。所有发声方法都会先尝试
 * ``resume()``，失败就静默跳过——宁可没有声音，也不要卡死页面。
 */

/** 音色。 */
export type SynthTone =
  /** 次低音氛围底音。 */
  | "drone"
  /** 清脆短音（水滴 / 音阶）。 */
  | "pluck"
  /** 玻璃质高频音。 */
  | "glass"
  /** 机械摩擦（滑轨 / 齿轮）。 */
  | "gear"
  /** 低频重击。 */
  | "hit"
  /** 温暖共鸣和弦（终幕升华）。 */
  | "pad"
  /** 电子脉冲。 */
  | "pulse";

/** 一个合成事件。 */
export interface MathSynthEvent {
  /** 触发时刻（秒）。 */
  at: number;
  /** 音色。 */
  tone: SynthTone;
  /** 基准音高（Hz）。 */
  freq: number;
  /** 音量。 */
  gain?: number;
  /** 时长（秒）。 */
  duration?: number;
  /** 音阶步进（用于逐级递增）。 */
  step?: number;
}

/** 导出视频时用的画布流参数。 */
export const EXPORT_FPS = 60;

/** 引擎句柄。 */
export interface MathSynthHandle {
  /** 当前是否静音。 */
  readonly muted: boolean;
  /** 创建 / 恢复音频上下文（必须在用户手势里调用）。 */
  unlock(): void;
  /** 设置静音。 */
  setMuted(next: boolean): void;
  /** 切换静音，返回新状态。 */
  toggleMute(): boolean;
  /** 触发一个事件。 */
  fire(event: MathSynthEvent): void;
  /** 开始持续底音。 */
  startDrone(freq: number, gain?: number): void;
  /** 停止持续底音。 */
  stopDrone(): void;
  /** 终幕淡出所有声音。 */
  fadeOut(seconds?: number): void;
  /** 导出用的音频流。 */
  readonly mediaStreamDestination: MediaStreamAudioDestinationNode | null;
  /** 释放资源。 */
  dispose(): void;
}

/** 五声音阶——比大调自然，递增时不刺耳。 */
const PENTATONIC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

/** 半音 → 频率。 */
function semi(base: number, n: number): number {
  return base * Math.pow(2, n / 12);
}

/**
 * 创建一个带指数包络的振荡器。
 *
 * @param ctx    音频上下文
 * @param dest   输出节点
 * @param freq   频率
 * @param gain   峰值音量
 * @param dur    时长（秒）
 * @param type   波形
 * @param delay  起始延迟（秒）
 */
function blip(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  gain: number,
  dur: number,
  type: OscillatorType,
  delay = 0,
): void {
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t0 + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp);
  amp.connect(dest);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** 实现。 */
class MathSynth implements MathSynthHandle {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private streamDest: MediaStreamAudioDestinationNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private isMuted = false;

  get muted(): boolean {
    return this.isMuted;
  }

  /** 懒建上下文。 */
  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.ctx) {
      if (this.ctx.state === "suspended") void this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    try {
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = this.isMuted ? 0 : 0.85;
      master.connect(ctx.destination);

      let streamDest: MediaStreamAudioDestinationNode | null = null;
      try {
        streamDest = ctx.createMediaStreamDestination();
        master.connect(streamDest);
      } catch {
        streamDest = null;
      }

      this.ctx = ctx;
      this.master = master;
      this.streamDest = streamDest;
      return ctx;
    } catch {
      return null;
    }
  }

  unlock(): void {
    this.ensure();
  }

  setMuted(next: boolean): void {
    this.isMuted = next;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(next ? 0 : 0.85, now, 0.02);
  }

  toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.muted;
  }

  get mediaStreamDestination(): MediaStreamAudioDestinationNode | null {
    return this.streamDest;
  }

  startDrone(freq: number, gain = 0.12): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    this.stopDrone();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    filter.type = "lowpass";
    filter.frequency.value = 220;
    amp.gain.setValueAtTime(0.0001, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(gain, ctx.currentTime + 1.2);
    osc.connect(filter);
    filter.connect(amp);
    amp.connect(this.master);
    osc.start();
    this.droneOsc = osc;
    this.droneGain = amp;
  }

  stopDrone(): void {
    if (!this.ctx || !this.droneOsc || !this.droneGain) return;
    const now = this.ctx.currentTime;
    this.droneGain.gain.cancelScheduledValues(now);
    this.droneGain.gain.setTargetAtTime(0.0001, now, 0.12);
    const osc = this.droneOsc;
    this.droneOsc = null;
    this.droneGain = null;
    window.setTimeout(() => {
      try {
        osc.stop();
      } catch {
        /* 已停止 */
      }
    }, 600);
  }

  fadeOut(seconds = 1.6): void {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + seconds);
    this.stopDrone();
  }

  fire(event: MathSynthEvent): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const dest = this.master;
    const gain = event.gain ?? 0.16;
    const dur = event.duration ?? 0.45;

    switch (event.tone) {
      case "drone":
        this.startDrone(event.freq, gain);
        break;

      case "pluck": {
        const step = event.step ?? 0;
        const f = semi(event.freq, PENTATONIC[step % PENTATONIC.length]);
        blip(ctx, dest, f, gain, dur, "triangle");
        blip(ctx, dest, f * 3, gain * 0.28, dur * 0.6, "sine");
        break;
      }

      case "glass": {
        const f = semi(event.freq, PENTATONIC[(event.step ?? 0) % PENTATONIC.length]);
        blip(ctx, dest, f * 2, gain * 0.8, dur, "sine");
        blip(ctx, dest, f * 3.01, gain * 0.3, dur * 0.8, "sine");
        break;
      }

      case "gear": {
        // 机械摩擦——用极短的低音量锯齿噪声包络近似。
        blip(ctx, dest, event.freq, gain * 0.5, dur, "sawtooth");
        break;
      }

      case "hit": {
        blip(ctx, dest, event.freq, gain, dur, "sine");
        blip(ctx, dest, event.freq * 0.5, gain * 0.6, dur * 1.6, "sine");
        break;
      }

      case "pad": {
        const root = event.freq;
        for (const [i, ratio] of [1, 1.25, 1.5, 2].entries()) {
          blip(ctx, dest, root * ratio, gain * (i === 0 ? 0.7 : 0.42), dur * 1.4, "sine");
        }
        break;
      }

      case "pulse": {
        blip(ctx, dest, event.freq, gain, 0.12, "square");
        break;
      }
    }
  }

  dispose(): void {
    this.stopDrone();
    try {
      void this.ctx?.close();
    } catch {
      /* 已关闭 */
    }
    this.ctx = null;
    this.master = null;
    this.streamDest = null;
  }
}

/** 全局单例。 */
export const mathSynth: MathSynthHandle = new MathSynth();

/**
 * 为一集短片生成配乐时间表。
 *
 * 四幕节奏固定：日常直觉切入 → 数学原理演变 → 心理学反转 → 升华定格。
 * 每一幕的音色选择遵循「克制」原则——底音常在、点缀精确、终幕释放。
 *
 * @param seed  课程 id 的哈希，用来给不同课程不同的音高色彩
 * @param cues  画面提示点（用来对齐「公式点亮」的卡点音）
 */
export function buildScore(seed: string, cueTimes: number[]): MathSynthEvent[] {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const root = 146.83 * Math.pow(2, (hash % 5) / 12); // D3 附近
  const events: MathSynthEvent[] = [];

  // ── 幕一（0–6s）：氛围底音 + 点位落定的一滴水 ──
  events.push({ at: 0, tone: "drone", freq: root / 2, gain: 0.1 });
  events.push({ at: 0.15, tone: "pluck", freq: root * 2, gain: 0.1, duration: 1.6 });
  events.push({ at: 5.6, tone: "glass", freq: root * 4, gain: 0.13, duration: 0.9 });

  // ── 幕二（6–16s）：滑轨摩擦 + 公式逐项点亮的四级递增音阶 ──
  events.push({ at: 6.2, tone: "gear", freq: 110, gain: 0.05, duration: 1.1 });
  const stepAt = [7.4, 9.0, 10.6, 12.2];
  stepAt.forEach((at, i) => {
    events.push({
      at,
      tone: "pluck",
      freq: root * 2,
      gain: 0.15,
      duration: 0.5,
      step: i * 2,
    });
  });
  events.push({ at: 14.2, tone: "glass", freq: root * 4, gain: 0.12, duration: 1.1 });

  // ── 幕三（16–24s）：高频抽空的留白 → 低频重击 ──
  events.push({ at: 16.2, tone: "pulse", freq: root * 6, gain: 0.07, duration: 0.12 });
  events.push({ at: 17.4, tone: "pulse", freq: root * 6, gain: 0.06, duration: 0.12 });
  events.push({ at: 19.8, tone: "hit", freq: root / 2, gain: 0.24, duration: 1.2 });
  events.push({ at: 21.6, tone: "pluck", freq: root * 2, gain: 0.12, duration: 0.7, step: 3 });

  // ── 幕四（24–30s）：温暖共鸣和弦，缓缓延音至静音 ──
  events.push({ at: 24.4, tone: "pad", freq: root, gain: 0.15, duration: 4.6 });

  // 画面上的每条公式提示点都补一记轻微的卡点音。
  cueTimes.forEach((at, i) => {
    if (at < 0.2 || at > 29.2) return;
    events.push({
      at,
      tone: "glass",
      freq: root * 4,
      gain: 0.05,
      duration: 0.5,
      step: i % PENTATONIC.length,
    });
  });

  return events.sort((a, b) => a.at - b.at);
}
