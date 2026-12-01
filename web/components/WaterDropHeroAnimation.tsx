"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAppearance } from "@/context/AppearanceContext";

/**
 * 首页右侧 ·「水滴穿云落水」叙事动画
 * ==================================
 *
 * 一颗水滴从云层凝聚、坠落、掠过城市天际线、击中水面、回弹、
 * 荡开同心涟漪——一次完整循环约 **5.5 秒**。
 *
 * 为什么用 Canvas
 * ---------------
 *
 * 1. **60fps**——同一时间点上要画上百条云线、城市轮廓、涟漪，
 *    用 DOM 节点做这个数量级会直接掉帧；
 * 2. **Retina 高清**——按 ``devicePixelRatio`` 放大后备缓冲区，
 *    细线条才不会糊；
 * 3. **零依赖**——不引任何动画库，不引任何外部引擎。
 *
 * 明暗自适应
 * ----------
 *
 * 浅色模式：微暖浅底 + 墨黑/深炭灰细线 + 漆黑水滴 + 墨色涟漪。
 * 深色模式：``#070D19`` 暗夜底 + 纯白微光线条 + 发光纯白水滴。
 *
 * 两者都对应各自那一版 ``CLASSIQUE®`` 商标的质感。
 *
 * 微交互
 * ------
 *
 * 落水后画布进入静谧余韵。**点击画布任意位置**会重新触发一颗
 * 水滴——没有按钮，只有极克制的指针手势。
 */

/** 动画时长（秒）——一次完整叙事。 */
const CYCLE = 5.5;

/** 阶段边界（秒）。 */
const T_CLOUD = 1.8;
const T_CITY = 3.6;
const T_IMPACT = 4.05;

/** 水滴落水后持续到本轮结束。 */
const T_SETTLE = 5.5;

/** 阻尼系数——水珠回弹的衰减。 */
const DAMPING = 0.42;

/** 城市视差上掠的加速度。 */
const CITY_ACCEL = 0.055;

interface Palette {
  /** 画布底色。 */
  bg: string;
  /** 云层线条。 */
  cloud: string;
  /** 城市轮廓线。 */
  city: string;
  /** 城市窗点。 */
  window: string;
  /** 水面线。 */
  water: string;
  /** 水滴主体。 */
  drop: string;
  /** 涟漪环。 */
  ripple: string;
  /** 水面高光。 */
  glint: string;
}

const LIGHT_PALETTE: Palette = {
  bg: "#FBFAF7",
  cloud: "rgba(30, 41, 59, 0.34)",
  city: "rgba(15, 23, 42, 0.62)",
  window: "rgba(197, 155, 56, 0.5)",
  water: "rgba(15, 23, 42, 0.24)",
  drop: "#0F172A",
  ripple: "rgba(15, 23, 42, 0.34)",
  glint: "rgba(255, 255, 255, 0.9)",
};

const DARK_PALETTE: Palette = {
  bg: "#070D19",
  cloud: "rgba(255, 255, 255, 0.26)",
  city: "rgba(255, 255, 255, 0.6)",
  window: "rgba(197, 155, 56, 0.55)",
  water: "rgba(255, 255, 255, 0.16)",
  drop: "#FFFFFF",
  ripple: "rgba(255, 255, 255, 0.34)",
  glint: "rgba(255, 255, 255, 0.95)",
};

/** 缓动——ease-out cubic。 */
function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** 线性插值。 */
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** ease-in-out quad。 */
function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/** 一条城市建筑轮廓。 */
interface Building {
  /** 楼宽（画布宽的比例）。 */
  w: number;
  /** 楼高（画布高的比例）。 */
  h: number;
  /** 横向位置（画布宽的比例）。 */
  x: number;
  /** 窗点网格相位。 */
  seed: number;
}

/**
 * 城市天际线——固定序列，保证每次循环完全一致。
 *
 * ⛔ 这里**不用随机数**：动画是循环播放的，同一帧必须长得一样，
 *    否则每轮循环都会「跳」一下。
 */
const BUILDINGS: Building[] = [
  { w: 0.055, h: 0.3, x: 0.0, seed: 0.13 },
  { w: 0.04, h: 0.46, x: 0.06, seed: 0.41 },
  { w: 0.07, h: 0.24, x: 0.105, seed: 0.77 },
  { w: 0.035, h: 0.58, x: 0.18, seed: 0.29 },
  { w: 0.05, h: 0.36, x: 0.22, seed: 0.63 },
  { w: 0.075, h: 0.2, x: 0.275, seed: 0.05 },
  { w: 0.045, h: 0.44, x: 0.355, seed: 0.88 },
  { w: 0.06, h: 0.28, x: 0.405, seed: 0.36 },
  { w: 0.038, h: 0.62, x: 0.47, seed: 0.71 },
  { w: 0.068, h: 0.32, x: 0.513, seed: 0.19 },
  { w: 0.05, h: 0.5, x: 0.585, seed: 0.55 },
  { w: 0.08, h: 0.22, x: 0.64, seed: 0.93 },
  { w: 0.042, h: 0.4, x: 0.725, seed: 0.32 },
  { w: 0.055, h: 0.26, x: 0.772, seed: 0.68 },
  { w: 0.075, h: 0.48, x: 0.83, seed: 0.24 },
  { w: 0.045, h: 0.34, x: 0.91, seed: 0.47 },
];

/** 云层团块——极简几何流云。 */
interface Cloud {
  /** 水平位置。 */
  x: number;
  /** 垂直位置。 */
  y: number;
  /** 团块宽度。 */
  w: number;
  /** 团块高度。 */
  h: number;
  /** 飘移速度。 */
  v: number;
  /** 线条层数。 */
  layers: number;
}

const CLOUDS: Cloud[] = [
  { x: 0.08, y: 0.11, w: 0.42, h: 0.09, v: 0.055, layers: 4 },
  { x: 0.52, y: 0.055, w: 0.5, h: 0.075, v: 0.038, layers: 3 },
  { x: 0.72, y: 0.165, w: 0.38, h: 0.085, v: 0.071, layers: 4 },
  { x: 0.3, y: 0.215, w: 0.34, h: 0.07, v: 0.049, layers: 3 },
  { x: 0.9, y: 0.05, w: 0.3, h: 0.06, v: 0.062, layers: 3 },
];

export default function WaterDropHeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useAppearance();

  /**
   * 动画起点（``performance.now()`` 时间戳）。
   *
   * 改这个值就等于「重新触发一颗水滴」。
   */
  const startRef = useRef<number>(0);

  /** 画布尺寸（CSS 像素）。 */
  const sizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  /** 主题色板——随明暗切换。 */
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;

  /** 重新触发。 */
  const replay = useCallback(() => {
    startRef.current = performance.now();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;

    /** 适配 Retina。 */
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w, h };
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (startRef.current === 0) startRef.current = performance.now();

    /** 画一条云线——由若干段水平短线组成的弧形轮廓。 */
    const drawCloud = (cloud: Cloud, drift: number, p: Palette) => {
      const { w, h } = sizeRef.current;
      const cx = ((cloud.x + cloud.v * drift) % 1.3) - 0.15;
      const bx = cx * w;
      const by = cloud.y * h;
      const bw = cloud.w * w;
      const bh = cloud.h * h;

      ctx.save();
      ctx.strokeStyle = p.cloud;
      ctx.lineWidth = 1.15;
      ctx.lineCap = "round";

      for (let layer = 0; layer < cloud.layers; layer++) {
        const t = layer / Math.max(1, cloud.layers - 1);
        const ly = by + t * bh * 0.55;
        const lw = bw * (1 - t * 0.22);
        const lx = bx + (bw - lw) * 0.5;
        ctx.globalAlpha = 0.85 - t * 0.42;
        ctx.beginPath();
        // 一条由折线构成的柔和弧顶。
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
          const s = i / steps;
          const px = lx + lw * s;
          const arc =
            Math.sin(s * Math.PI) * bh * 0.42 -
            Math.sin(s * Math.PI * 3.1) * bh * 0.11;
          const py = ly + arc;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    /** 画城市天际线——随视差向上掠过。 */
    const drawCity = (progress: number, p: Palette) => {
      const { w, h } = sizeRef.current;
      // 视差速度随时间递增——下坠加速带动镜头加速。
      const shift = progress * progress * CITY_ACCEL * 6;
      const baseY = h * 0.72;

      ctx.save();
      ctx.lineWidth = 1.2;
      ctx.lineJoin = "round";

      for (const b of BUILDINGS) {
        const bx = (b.x - shift) * w;
        if (bx + b.w * w < -20 || bx > w + 20) continue;
        const bw = b.w * w;
        const bh = b.h * h;
        const top = baseY - bh;

        // 建筑轮廓——只画三面（顶 + 两竖），克制到近乎剪影。
        ctx.strokeStyle = p.city;
        ctx.beginPath();
        ctx.moveTo(bx, baseY);
        ctx.lineTo(bx, top);
        ctx.lineTo(bx + bw, top);
        ctx.lineTo(bx + bw, baseY);
        ctx.stroke();

        // 克制微光窗点。
        const cols = Math.max(1, Math.round(bw / 13));
        const rows = Math.max(1, Math.round(bh / 16));
        ctx.fillStyle = p.window;
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const phase = b.seed + c * 0.37 + r * 0.71;
            // 固定相位的窗点亮灭——靠时间推移缓慢呼吸。
            const lit = Math.sin(phase * 6.283 + progress * 2.2) > 0.35;
            if (!lit) continue;
            const wx =
              bx + 5 + (c * (bw - 10)) / Math.max(1, cols - 1 || 1);
            const wy =
              top + 7 + (r * (bh - 12)) / Math.max(1, rows - 1 || 1);
            if (wx > bx + bw - 2 || wx < bx + 2) continue;
            ctx.globalAlpha = 0.55 + 0.35 * Math.sin(phase * 6.283);
            ctx.fillRect(wx, wy, 1.7, 1.7);
          }
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    /** 画水面——极简水平镜面 + 一道克制的地平线。 */
    const drawWater = (alpha: number, p: Palette) => {
      const { w, h } = sizeRef.current;
      const y = h * 0.86;
      ctx.save();
      ctx.strokeStyle = p.water;
      ctx.lineWidth = 1;
      ctx.globalAlpha = alpha;

      // 地平线。
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();

      // 水面倒影带——极浅的几条水平线。
      ctx.globalAlpha = alpha * 0.5;
      for (let i = 1; i <= 4; i++) {
        const ly = y + i * 5.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, ly);
        ctx.lineTo(w * 0.88, ly);
        ctx.stroke();
      }
      ctx.restore();
    };

    /** 画水滴——带高光的水滴形。 */
    const drawDrop = (
      cx: number,
      cy: number,
      radius: number,
      p: Palette,
      alpha: number,
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.drop;

      // 水滴形：上尖下圆的经典轮廓。
      ctx.beginPath();
      const tipY = cy - radius * 1.62;
      ctx.moveTo(cx, tipY);
      ctx.bezierCurveTo(
        cx + radius * 0.62,
        cy - radius * 0.72,
        cx + radius,
        cy - radius * 0.18,
        cx + radius,
        cy + radius * 0.16,
      );
      ctx.bezierCurveTo(
        cx + radius,
        cy + radius * 0.98,
        cx + radius * 0.5,
        cy + radius * 1.3,
        cx,
        cy + radius * 1.3,
      );
      ctx.bezierCurveTo(
        cx + radius * 0.86,
        cy + radius * 1.26,
        cx - radius * 0.9,
        cy + radius * 0.9,
        cx - radius * 0.98,
        cy + radius * 0.16,
      );
      ctx.bezierCurveTo(
        cx - radius,
        cy - radius * 0.2,
        cx - radius * 0.62,
        cy - radius * 0.72,
        cx,
        tipY,
      );
      ctx.closePath();
      ctx.fill();

      // 高光——一个小白点。
      ctx.globalAlpha = alpha * 0.85;
      ctx.fillStyle = p.glint;
      ctx.beginPath();
      ctx.arc(
        cx - radius * 0.34,
        cy - radius * 0.18,
        radius * 0.2,
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.restore();
    };

    /** 画同心椭圆涟漪。 */
    const drawRipples = (t: number, p: Palette) => {
      const { w, h } = sizeRef.current;
      const cy = h * 0.86;
      const impactX = w * 0.5;
      ctx.save();
      ctx.strokeStyle = p.ripple;
      ctx.lineWidth = 1.05;

      const count = 4;
      for (let i = 0; i < count; i++) {
        const delay = i * 0.42;
        const local = t - delay;
        if (local <= 0) continue;
        const life = Math.min(1, local / (T_SETTLE - T_IMPACT - 0.42));
        const spread = easeOut(local) * w * 0.42;
        ctx.globalAlpha = (1 - life) * 0.85;
        // 椭圆——压扁的同心环，向四周优雅荡开。
        ctx.beginPath();
        ctx.ellipse(
          impactX,
          cy,
          Math.max(0.5, spread),
          Math.max(0.5, spread * 0.2),
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.restore();
    };

    /** 主渲染循环。 */
    const frame = () => {
      if (!running) return;
      const now = performance.now();
      const elapsed = (now - startRef.current) / 1000;
      const t = elapsed % CYCLE;
      const { w, h } = sizeRef.current;

      // 底色。
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, w, h);

      // ── 阶段 1 · 云层之上 ──
      if (t < T_CITY) {
        const drift = t * 0.9;
        for (const cloud of CLOUDS) {
          drawCloud(cloud, drift, palette);
        }
        // 水滴在云隙中凝聚——先小后长，穿过云隙加速下坠。
        if (t < T_CLOUD * 0.92) {
          const form = easeOut(Math.min(1, t / 0.75));
          const fall = Math.max(0, (t - 0.62) / (T_CLOUD - 0.62));
          const fallY = h * (0.2 + fall * fall * 0.42);
          const r = lerp(2.4, 5.4, form);
          drawDrop(w * 0.5, fallY, r, palette, 0.9);
        }
      }

      // ── 阶段 2 · 掠过城市 ──
      if (t >= T_CLOUD && t < T_IMPACT) {
        // 云层退到画面上缘。
        const retreat = (t - T_CLOUD) / (T_IMPACT - T_CLOUD);
        for (const cloud of CLOUDS) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - retreat * 1.5);
          drawCloud(cloud, t * 0.9, palette);
          ctx.restore();
        }
        // 城市天际线向上掠过。
        drawCity((t - T_CLOUD) / (T_IMPACT - T_CLOUD), palette);
        // 水滴继续轻盈下坠。
        const fall = (t - T_CLOUD) / (T_IMPACT - T_CLOUD);
        const fallY = lerp(h * 0.62, h * 0.83, easeInOutQuad(fall));
        const r = lerp(5.4, 6.6, fall);
        drawDrop(w * 0.5, fallY, r, palette, 0.92);
      }

      // ── 阶段 3 · 落入水面 ──
      if (t >= T_IMPACT) {
        // 城市已经掠到画面下方。
        const cityOut = Math.min(1, (t - T_IMPACT) / 0.5);
        drawCity(1 + cityOut * 0.35, palette);
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - cityOut * 1.6);
        drawWater(1, palette);
        ctx.restore();

        // 水面常驻。
        drawWater(1, palette);

        // 回弹水珠——对称的一颗。
        if (t < T_IMPACT + 0.85) {
          const rt = (t - T_IMPACT) / 0.85;
          // 向上弹起再落回，阻尼衰减。
          const height =
            Math.sin(rt * Math.PI * 1.55) * h * 0.11 * Math.pow(DAMPING, rt);
          const r = lerp(6.6, 2.6, rt);
          drawDrop(w * 0.5, h * 0.86 - height, r, palette, 0.95);
        }

        // 涟漪——先第一圈，再依次荡开。
        drawRipples(t, palette);
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // ``palette`` 是每次渲染新建的对象——放进依赖里会导致 effect
    // 每帧重跑。用 ``isDark`` 作为依赖即可。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={replay}
      aria-label="Replay the water drop animation"
      className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-0 text-left"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      {/*
       * 极克制的指针手势提示。
       *
       * ⛔ **不用半透明文字框**——全站红线禁止。改用一条会轻微
       *    呼吸的实心描边圆环，纯图形、不带文字。
       */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 h-5 w-5 rounded-full border border-[var(--border-strong)] opacity-0 transition-opacity duration-500 group-hover:opacity-70"
      />
    </button>
  );
}
