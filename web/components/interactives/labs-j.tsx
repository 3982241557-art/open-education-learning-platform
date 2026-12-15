"use client";

import { useState } from "react";
import {
  LabShell,
  LabSlider,
  useTri,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 大学 U001–U010 的互动实验 · 分册 J
 * ==================================
 *
 * 每个实验都遵循「数据 → 推导 → 画面 → 结果」的闭环：
 * 画布与算式共用同一组状态变量，读数给出
 * 「公式原型 → 当前数值代入 → 最终结果」。
 */

const AXIS = "#94A3B8";
const BLUE = "#1D4ED8";

/* ══════════════════ U001 皮亚诺后继链 ══════════════════ */

export function PeanoSuccessorLab() {
  const t = useTri();
  const [n, setN] = useState(6);
  const value = 1 + (n - 1) * 1;
  const nodes = Array.from({ length: n }, (_, i) => 1 + i);
  const gapX = n > 1 ? Math.min(28, 200 / n) : 0;

  const readout: Tri = {
    "zh-CN": `公式 aₙ = 1 + (n−1)·1 → 代入 n = ${n} → aₙ = ${value}；共 ${n - 1} 次后继。`,
    "zh-TW": `公式 aₙ = 1 + (n−1)·1 → 代入 n = ${n} → aₙ = ${value}；共 ${n - 1} 次後繼。`,
    en: `aₙ = 1 + (n−1)·1 → n = ${n} → aₙ = ${value}; that is ${n - 1} successor steps.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动步数，看自然数如何由唯一起点 1 和一条件后继法则逐个生成。",
        "zh-TW": "拖動步數，看自然數如何由唯一起點 1 和一條後繼法則逐個生成。",
        en: "Drag the step count and watch the naturals generated one by one from the single start 1 and a successor rule.",
      }}
      readout={readout}
      reached={n >= 4}
      epiphany={{
        "zh-CN": "无穷并不需要一次吞下：锚定起点、盯住下一步，再大的 n 也是有限次重复。",
        "zh-TW": "無窮並不需要一次吞下：錨定起點、盯住下一步，再大的 n 也是有限次重複。",
        en: "Infinity need not be swallowed whole: anchor the start, watch the next step, and any n is finite repetition.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 110" className="w-full">
            <line x1="16" y1="60" x2={16 + (n - 1) * gapX} y2="60" stroke={AXIS} strokeWidth="2" />
            {nodes.map((v, i) => (
              <g key={v}>
                <circle cx={16 + i * gapX} cy={60} r={i === n - 1 ? 7 : 5} fill={i === n - 1 ? BLUE : "#fff"} stroke={BLUE} strokeWidth="2" />
                <text x={16 + i * gapX} y={88} textAnchor="middle" fontSize="9" fill={i === n - 1 ? BLUE : "#64748B"} fontWeight={i === n - 1 ? 700 : 400}>
                  {v}
                </text>
              </g>
            ))}
            <text x="16" y="30" fontSize="9" fill="#64748B">起点 1</text>
            <text x="16" y="44" fontSize="9" fill={BLUE}>后继: n ↦ n + 1</text>
          </svg>
        </div>
        <LabSlider
          spec={{ id: "n", label: { "zh-CN": "步数 n", "zh-TW": "步數 n", en: "Step n" }, min: 1, max: 12, step: 1, initial: 6 }}
          value={n}
          onChange={setN}
        />
        <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
          a₁ = 1 → aₙ₊₁ = aₙ + 1 → a{n} = {value}
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U002 洛必达比速度 ══════════════════ */

export function LHopitalSpeedLab() {
  const t = useTri();
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [x, setX] = useState(0.5);
  const f = a * Math.sin(x);
  const g = b * x;
  const ratio = g === 0 ? Number.NaN : f / g;
  const limit = a / b;
  const safeRatio = Number.isFinite(ratio) ? ratio.toFixed(3) : "—";

  const readout: Tri = {
    "zh-CN": `公式 lim f/g = lim f′/g′ → 代入 f′ = ${a}cos x, g′ = ${b} → 极限 = ${limit.toFixed(3)}；x = ${x.toFixed(2)} 时比值 ${safeRatio}。`,
    "zh-TW": `公式 lim f/g = lim f′/g′ → 代入 f′ = ${a}cos x, g′ = ${b} → 極限 = ${limit.toFixed(3)}；x = ${x.toFixed(2)} 時比值 ${safeRatio}。`,
    en: `lim f/g = lim f′/g′ → f′ = ${a}cos x, g′ = ${b} → limit = ${limit.toFixed(3)}; at x = ${x.toFixed(2)} the ratio is ${safeRatio}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "分子分母都趋于零时，改变两者的「速度」，看比值如何被导数锁定。",
        "zh-TW": "分子分母都趨於零時，改變兩者的「速度」，看比值如何被導數鎖定。",
        en: "When both tend to zero, change their speeds and watch the ratio pinned by the derivatives.",
      }}
      readout={readout}
      reached={Math.abs(ratio - limit) < 0.05}
      epiphany={{
        "zh-CN": "存量都归零时，决定结局的是变化速度。",
        "zh-TW": "存量都歸零時，決定結局的是變化速度。",
        en: "When stocks hit zero, the rate of change decides.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            <line x1="20" y1="110" x2="225" y2="110" stroke={AXIS} strokeWidth="1.5" />
            <line x1="20" y1="15" x2="20" y2="110" stroke={AXIS} strokeWidth="1.5" />
            <path d={`M20 110 Q120 ${110 - a * 20} 220 110`} fill="none" stroke={BLUE} strokeWidth="2.5" />
            <line x1="20" y1="110" x2="20 + 200" y2={110 - b * 20 * 0.9} stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx={20 + x * 180} cy={110 - b * x * 18} r="3.5" fill="#F59E0B" />
            <text x="24" y="26" fontSize="9" fill={BLUE}>f(x) = {a}·sin x</text>
            <text x="24" y="38" fontSize="9" fill="#B45309">g(x) = {b}·x</text>
          </svg>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <LabSlider spec={{ id: "a", label: { "zh-CN": "分子速度 a", "zh-TW": "分子速度 a", en: "Numerator a" }, min: 1, max: 8, step: 1, initial: 3 }} value={a} onChange={setA} />
          <LabSlider spec={{ id: "b", label: { "zh-CN": "分母速度 b", "zh-TW": "分母速度 b", en: "Denominator b" }, min: 1, max: 8, step: 1, initial: 2 }} value={b} onChange={setB} />
          <LabSlider spec={{ id: "x", label: { "zh-CN": "x（趋近 0）", "zh-TW": "x（趨近 0）", en: "x (→ 0)" }, min: 0.05, max: 1, step: 0.05, initial: 0.5 }} value={x} onChange={setX} />
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U003 分期折现 ══════════════════ */

export function InstallmentDiscountLab() {
  const t = useTri();
  const [rPct, setR] = useState(6);
  const [tM, setT] = useState(12);
  const FV = 10000;
  const r = rPct / 100;
  const factor = Math.pow(1 + r, tM);
  const PV = FV / factor;
  const barH = Math.min(80, Math.max(4, (PV / FV) * 80));

  const readout: Tri = {
    "zh-CN": `公式 PV = FV / (1+r)^t → 代入 ${FV} / (1+${r.toFixed(2)})^${tM} → PV ≈ ${PV.toFixed(0)} 元。`,
    "zh-TW": `公式 PV = FV / (1+r)^t → 代入 ${FV} / (1+${r.toFixed(2)})^${tM} → PV ≈ ${PV.toFixed(0)} 元。`,
    en: `PV = FV / (1+r)^t → ${FV} / (1+${r.toFixed(2)})^${tM} → PV ≈ ${PV.toFixed(0)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "改变期数与利率，看未来的一万元如何被指数折回今天。",
        "zh-TW": "改變期數與利率，看未來的一萬元如何被指數折回今天。",
        en: "Change the term and rate and watch a future 10 000 discounted back to today.",
      }}
      readout={readout}
      reached={tM >= 12 && rPct >= 6}
      epiphany={{
        "zh-CN": "时间站在指数上：多拖一个月，就多一次乘法。",
        "zh-TW": "時間站在指數上：多拖一個月，就多一次乘法。",
        en: "Time sits in the exponent: one more month is one more multiplication.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            <line x1="30" y1="110" x2="220" y2="110" stroke={AXIS} strokeWidth="1.5" />
            <rect x="60" y={110 - 80} width="40" height="80" fill={BLUE} opacity="0.85" />
            <text x="80" y={110 - 84} textAnchor="middle" fontSize="9" fill={BLUE}>FV {FV}</text>
            <rect x="150" y={110 - barH} width="40" height={barH} fill="#F59E0B" />
            <text x="170" y={110 - barH - 4} textAnchor="middle" fontSize="9" fill="#B45309">PV {PV.toFixed(0)}</text>
            <text x="80" y="124" textAnchor="middle" fontSize="8" fill="#64748B">终值</text>
            <text x="170" y="124" textAnchor="middle" fontSize="8" fill="#64748B">现值</text>
          </svg>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <LabSlider spec={{ id: "r", label: { "zh-CN": "月利率 r", "zh-TW": "月利率 r", en: "Monthly rate r" }, min: 0, max: 20, step: 1, initial: 6, unit: "%" }} value={rPct} onChange={setR} />
          <LabSlider spec={{ id: "t", label: { "zh-CN": "期数 t", "zh-TW": "期數 t", en: "Term t" }, min: 1, max: 36, step: 1, initial: 12, unit: "月" }} value={tM} onChange={setT} />
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U004 等价无穷小 ══════════════════ */

export function EquivalentInfinitesimalLab() {
  const t = useTri();
  const [x, setX] = useState(0.3);
  const sx = Math.sin(x);
  const ratio = x === 0 ? 1 : sx / x;
  const gap = x - sx;

  const readout: Tri = {
    "zh-CN": `公式 sin x ~ x → 代入 x = ${x.toFixed(2)} → sin x = ${sx.toFixed(5)}，比值 ${ratio.toFixed(5)}，差值 ${gap.toFixed(5)}。`,
    "zh-TW": `公式 sin x ~ x → 代入 x = ${x.toFixed(2)} → sin x = ${sx.toFixed(5)}，比值 ${ratio.toFixed(5)}，差值 ${gap.toFixed(5)}。`,
    en: `sin x ~ x → x = ${x.toFixed(2)} → sin x = ${sx.toFixed(5)}, ratio ${ratio.toFixed(5)}, gap ${gap.toFixed(5)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "缩小 x，看两条曲线如何贴合，而比值稳稳趋近 1。",
        "zh-TW": "縮小 x，看兩條曲線如何貼合，而比值穩穩趨近 1。",
        en: "Shrink x and watch the curves merge while the ratio settles at 1.",
      }}
      readout={readout}
      reached={x <= 0.15}
      epiphany={{
        "zh-CN": "单个量可以微不足道，比例却可以毫不含糊。",
        "zh-TW": "單個量可以微不足道，比例卻可以毫不含糊。",
        en: "A quantity can be tiny while the ratio stays sharp.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            <line x1="25" y1="110" x2="225" y2="110" stroke={AXIS} strokeWidth="1.5" />
            <line x1="25" y1="110" x2="25" y2="15" stroke={AXIS} strokeWidth="1.5" />
            <line x1="25" y1="110" x2={25 + 95} y2={110 - 95} stroke={BLUE} strokeWidth="2" />
            <path d={`M25 110 Q${25 + 48} ${110 - 95} ${25 + 95} ${110 - 60}`} fill="none" stroke="#F59E0B" strokeWidth="2.5" />
            <line x1={25 + x * 95} y1="110" x2={25 + x * 95} y2={110 - x * 95} stroke={AXIS} strokeDasharray="3 3" />
            <circle cx={25 + x * 95} cy={110 - sx * 95} r="3.5" fill="#F59E0B" />
            <text x="30" y="26" fontSize="9" fill={BLUE}>x</text>
            <text x="30" y="38" fontSize="9" fill="#B45309">sin x</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "x", label: { "zh-CN": "x（弧度）", "zh-TW": "x（弧度）", en: "x (radians)" }, min: 0.01, max: 1.5, step: 0.01, initial: 0.3 }} value={x} onChange={setX} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ U005 无理数补缝隙 ══════════════════ */

export function IrrationalGapLab() {
  const t = useTri();
  const [zoom, setZoom] = useState(4);
  const root2 = Math.SQRT2;
  const width = 1 / Math.pow(2, zoom);
  const lo = Math.floor((root2 - width / 2) * 1000) / 1000;
  const hi = lo + Math.round(width * 1000) / 1000;
  const frac = (root2 - lo) / (hi - lo);

  const readout: Tri = {
    "zh-CN": `公式 √2 ∉ ℚ，区间 [a, b] 宽 2^(−k) → 代入 k = ${zoom} → [${lo}, ${hi}]，宽 ${width.toFixed(4)}，√2 落在 ${(frac * 100).toFixed(1)}% 处。`,
    "zh-TW": `公式 √2 ∉ ℚ，區間 [a, b] 寬 2^(−k) → 代入 k = ${zoom} → [${lo}, ${hi}]，寬 ${width.toFixed(4)}，√2 落在 ${(frac * 100).toFixed(1)}% 處。`,
    en: `√2 ∉ ℚ; interval width 2^(−k) → k = ${zoom} → [${lo}, ${hi}], width ${width.toFixed(4)}, with √2 at ${(frac * 100).toFixed(1)}%.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "不断放大数轴：无论怎么放大，√2 处的缝隙始终存在，有理点再密也填不满。",
        "zh-TW": "不斷放大數軸：無論怎麼放大，√2 處的縫隙始終存在，有理點再密也填不滿。",
        en: "Keep zooming: the gap at √2 persists no matter how far, and rationals never fill it.",
      }}
      readout={readout}
      reached={zoom >= 8}
      epiphany={{
        "zh-CN": "稠密不等于完备：补上一个无理数，断裂的线才连成一条。",
        "zh-TW": "稠密不等於完備：補上一個無理數，斷裂的線才連成一條。",
        en: "Dense is not complete: one irrational joins the broken line.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 80" className="w-full">
            <line x1="15" y1="45" x2="225" y2="45" stroke={AXIS} strokeWidth="2" />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={15 + i * 26.25} y1="38" x2={15 + i * 26.25} y2="52" stroke={AXIS} strokeWidth="1" />
            ))}
            <circle cx={15 + frac * 210} cy="45" r="5" fill="none" stroke={BLUE} strokeWidth="2.5" />
            <text x={15 + frac * 210} y="28" textAnchor="middle" fontSize="9" fill={BLUE}>√2</text>
            <text x="15" y="70" fontSize="8" fill="#64748B">{lo}</text>
            <text x="225" y="70" textAnchor="end" fontSize="8" fill="#64748B">{hi}</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "zoom", label: { "zh-CN": "放大倍数 k", "zh-TW": "放大倍數 k", en: "Zoom k" }, min: 1, max: 12, step: 1, initial: 4 }} value={zoom} onChange={setZoom} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ U006 多边形逼近圆 ══════════════════ */

export function PolygonPiLab() {
  const t = useTri();
  const [n, setN] = useState(6);
  const r = 50;
  const cx = 75;
  const cy = 65;
  const perim = 2 * n * r * Math.sin(Math.PI / n);
  const exact = 2 * Math.PI * r;
  const err = exact - perim;
  const pts = Array.from({ length: n }, (_, i) => {
    const ang = (2 * Math.PI * i) / n - Math.PI / 2;
    return `${cx + r * Math.cos(ang)},${cy + r * Math.sin(ang)}`;
  }).join(" ");

  const readout: Tri = {
    "zh-CN": `公式 P = 2nR·sin(π/n) → 代入 n = ${n}, R = ${r} → P = ${perim.toFixed(2)}，误差 ${err.toFixed(2)}（真值 ${exact.toFixed(2)}）。`,
    "zh-TW": `公式 P = 2nR·sin(π/n) → 代入 n = ${n}, R = ${r} → P = ${perim.toFixed(2)}，誤差 ${err.toFixed(2)}（真值 ${exact.toFixed(2)}）。`,
    en: `P = 2nR·sin(π/n) → n = ${n}, R = ${r} → P = ${perim.toFixed(2)}, error ${err.toFixed(2)} (exact ${exact.toFixed(2)}).`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "增加边数，看多边形如何贴着圆周走，误差却始终留一线。",
        "zh-TW": "增加邊數，看多邊形如何貼著圓周走，誤差卻始終留一線。",
        en: "Add sides and watch the polygon hug the circle while a sliver of error remains.",
      }}
      readout={readout}
      reached={n >= 24}
      epiphany={{
        "zh-CN": "无限细分只是趋近，极限才是终点。",
        "zh-TW": "無限細分只是趨近，極限才是終點。",
        en: "Endless refinement only approaches; the limit is the destination.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={AXIS} strokeDasharray="3 3" />
            <polygon points={pts} fill="none" stroke={BLUE} strokeWidth="2" />
            <text x="150" y="50" fontSize="9" fill="#64748B">圆: 2πR = {exact.toFixed(1)}</text>
            <text x="150" y="64" fontSize="9" fill={BLUE}>多边形: {perim.toFixed(1)}</text>
            <text x="150" y="78" fontSize="9" fill="#B45309">误差: {err.toFixed(2)}</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "n", label: { "zh-CN": "边数 n", "zh-TW": "邊數 n", en: "Sides n" }, min: 3, max: 96, step: 1, initial: 6 }} value={n} onChange={setN} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ U007 斐波那契收敛 ══════════════════ */

export function FibonacciConvergenceLab() {
  const t = useTri();
  const [n, setN] = useState(6);
  const fib = (k: number): number => (k <= 2 ? 1 : fib(k - 1) + fib(k - 2));
  const a = fib(n);
  const b = fib(n + 1);
  const ratio = b / a;
  const phi = (1 + Math.sqrt(5)) / 2;
  const err = Math.abs(phi - ratio);
  const eps = 0.1;

  const readout: Tri = {
    "zh-CN": `公式 rₙ = Fₙ₊₁ / Fₙ → 代入 F${n} = ${a}, F${n + 1} = ${b} → rₙ = ${ratio.toFixed(4)}，离 φ 还有 ${err.toFixed(4)}。`,
    "zh-TW": `公式 rₙ = Fₙ₊₁ / Fₙ → 代入 F${n} = ${a}, F${n + 1} = ${b} → rₙ = ${ratio.toFixed(4)}，離 φ 還有 ${err.toFixed(4)}。`,
    en: `rₙ = Fₙ₊₁ / Fₙ → F${n} = ${a}, F${n + 1} = ${b} → rₙ = ${ratio.toFixed(4)}, still ${err.toFixed(4)} from φ.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "增大 n，看比值如何钻进 ε 通道，稳稳收敛到黄金分割。",
        "zh-TW": "增大 n，看比值如何鑽進 ε 通道，穩穩收斂到黃金分割。",
        en: "Grow n and watch the ratio enter the ε channel and settle at the golden ratio.",
      }}
      readout={readout}
      reached={err < eps}
      epiphany={{
        "zh-CN": "收敛只约束尾部：前期怎么晃都行，最终被压进通道才算数。",
        "zh-TW": "收斂只約束尾部：前期怎麼晃都行，最終被壓進通道才算數。",
        en: "Convergence constrains the tail: early swings are fine as long as it is finally squeezed in.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 110" className="w-full">
            <line x1="15" y1={60} x2="225" y2={60} stroke={AXIS} strokeDasharray="3 3" />
            <text x="225" y="52" textAnchor="end" fontSize="8" fill="#64748B">φ = {phi.toFixed(3)}</text>
            <rect x="15" y={60 - 14} width="210" height="28" fill={BLUE} opacity="0.08" />
            <text x="225" y={60 + 26} textAnchor="end" fontSize="8" fill={BLUE}>ε 通道 ±{eps}</text>
            {Array.from({ length: n }, (_, i) => {
              const k = i + 1;
              const rk = k <= 1 ? 1 : fib(k + 1) / fib(k);
              const y = 60 - (rk - phi) * 200;
              return <circle key={k} cx={15 + i * (200 / Math.max(n, 2))} cy={Math.max(14, Math.min(100, y))} r="2.5" fill={Math.abs(rk - phi) < eps ? BLUE : "#F59E0B"} />;
            })}
          </svg>
        </div>
        <LabSlider spec={{ id: "n", label: { "zh-CN": "项数 n", "zh-TW": "項數 n", en: "Term n" }, min: 1, max: 18, step: 1, initial: 6 }} value={n} onChange={setN} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ U008 RSA 单向门 ══════════════════ */

export function RsaOneWayLab() {
  const t = useTri();
  const [bits, setBits] = useState(16);
  const n = Math.pow(2, bits);
  const multiply = 1;
  const factorSteps = Math.pow(2, bits / 2);

  const readout: Tri = {
    "zh-CN": `公式 n = p·q（各 ${bits} 位）→ 乘法 ${multiply} 步 → 试除约 2^${bits / 2} = ${factorSteps.toExponential(2)} 步。`,
    "zh-TW": `公式 n = p·q（各 ${bits} 位）→ 乘法 ${multiply} 步 → 試除約 2^${bits / 2} = ${factorSteps.toExponential(2)} 步。`,
    en: `n = p·q (${bits} bits each) → 1 multiplication → about 2^${bits / 2} = ${factorSteps.toExponential(2)} trial divisions.`,
  };

  const barW = Math.min(200, (Math.log2(factorSteps) / 40) * 200);

  return (
    <LabShell
      intro={{
        "zh-CN": "增大密钥位数：乘法始终一步，反向分解的代价却指数上升。",
        "zh-TW": "增大密鑰位數：乘法始終一步，反向分解的代價卻指數上升。",
        en: "Grow the key size: multiplication stays one step while factoring explodes.",
      }}
      readout={readout}
      reached={bits >= 32}
      epiphany={{
        "zh-CN": "单向门：能锁的人很多，能开的人只有一个。",
        "zh-TW": "單向門：能鎖的人很多，能開的人只有一個。",
        en: "A one-way door: many can lock, one can open.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 110" className="w-full">
            <text x="15" y="35" fontSize="9" fill="#64748B">正向：p × q</text>
            <rect x="15" y="42" width="4" height="14" fill={BLUE} />
            <text x="28" y="53" fontSize="9" fill={BLUE}>1 步</text>
            <text x="15" y="80" fontSize="9" fill="#64748B">反向：分解 n</text>
            <rect x="15" y="86" width={barW} height="14" fill="#F59E0B" />
            <text x={barW + 22} y="97" fontSize="9" fill="#B45309">{factorSteps.toExponential(1)} 步</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "bits", label: { "zh-CN": "每个质数位数", "zh-TW": "每個質數位數", en: "Bits per prime" }, min: 8, max: 64, step: 8, initial: 16, unit: "bit" }} value={bits} onChange={setBits} />
        <p className="font-mono text-[11px] text-[var(--muted-foreground)]">n ≈ {n.toExponential(2)}</p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U009 复数旋转 ══════════════════ */

export function ComplexRotationLab() {
  const t = useTri();
  const [re, setRe] = useState(3);
  const [im, setIm] = useState(1);
  const [times, setTimes] = useState(1);
  const k = times % 4;
  const cos = [1, 0, -1, 0][k];
  const sin = [0, 1, 0, -1][k];
  const nr = re * cos - im * sin;
  const ni = re * sin + im * cos;
  const mod = Math.sqrt(nr * nr + ni * ni);
  const scale = 20;
  const cx = 60;
  const cy = 60;

  const readout: Tri = {
    "zh-CN": `公式 (a+bi)·i^k → 代入 (${re}+${im}i)·i^${k} → ${nr} + ${ni}i，模长 ${mod.toFixed(2)} 不变。`,
    "zh-TW": `公式 (a+bi)·i^k → 代入 (${re}+${im}i)·i^${k} → ${nr} + ${ni}i，模長 ${mod.toFixed(2)} 不變。`,
    en: `(a+bi)·i^k → (${re}+${im}i)·i^${k} → ${nr} + ${ni}i, modulus ${mod.toFixed(2)} unchanged.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动实部与虚部，再乘 i：向量逆时针转 90°，四次回到原位。",
        "zh-TW": "拖動實部與虛部，再乘 i：向量逆時針轉 90°，四次回到原位。",
        en: "Drag real and imaginary parts then multiply by i: a 90° turn, back to start after four.",
      }}
      readout={readout}
      reached={k === 2}
      epiphany={{
        "zh-CN": "在一条轴上死磕，不如升维：换个维度，天花板就成了路标。",
        "zh-TW": "在一條軸上死磕，不如升維：換個維度，天花板就成了路標。",
        en: "Rather than hammering one axis, add a dimension: the ceiling becomes a signpost.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            <line x1="10" y1={cy} x2="230" y2={cy} stroke={AXIS} strokeWidth="1.5" />
            <line x1={cx} y1="10" x2={cx} y2="120" stroke={AXIS} strokeWidth="1.5" />
            <line x1={cx} y1={cy} x2={cx + re * scale} y2={cy - im * scale} stroke="#F59E0B" strokeWidth="3" />
            <line x1={cx} y1={cy} x2={cx + nr * scale} y2={cy - ni * scale} stroke={BLUE} strokeWidth="3" />
            <text x="220" y={cy - 6} textAnchor="end" fontSize="8" fill="#64748B">实轴</text>
            <text x={cx + 6} y="18" fontSize="8" fill="#64748B">虚轴</text>
            <text x={cx + nr * scale + 4} y={cy - ni * scale - 4} fontSize="9" fill={BLUE}>{nr} + {ni}i</text>
          </svg>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <LabSlider spec={{ id: "re", label: { "zh-CN": "实部 a", "zh-TW": "實部 a", en: "Real a" }, min: -5, max: 5, step: 1, initial: 3 }} value={re} onChange={setRe} />
          <LabSlider spec={{ id: "im", label: { "zh-CN": "虚部 b", "zh-TW": "虛部 b", en: "Imaginary b" }, min: -5, max: 5, step: 1, initial: 1 }} value={im} onChange={setIm} />
          <LabSlider spec={{ id: "k", label: { "zh-CN": "乘 i 次数", "zh-TW": "乘 i 次數", en: "Times ×i" }, min: 0, max: 3, step: 1, initial: 1 }} value={times} onChange={setTimes} />
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U010 布尔过滤 ══════════════════ */

export function BooleanFilterLab() {
  const t = useTri();
  const [canGrow, setGrow] = useState(true);
  const [healthy, setHealthy] = useState(true);
  const [herd, setHerd] = useState(true);
  const [fallback, setFallback] = useState(false);

  const floor = canGrow && healthy;
  const afterNot = floor && !herd;
  const result = afterNot || fallback;

  const chip = (on: boolean, label: string, onClick: () => void) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
        on
          ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
          : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
      }`}
    >
      {label} = {on ? 1 : 0}
    </button>
  );

  const readout: Tri = {
    "zh-CN": `公式 (A 且 B) 且 非 C  或 D → 代入 (${+canGrow}∧${+healthy})∧¬${+herd} ∨ ${+fallback} → 结果 ${+result}。`,
    "zh-TW": `公式 (A 且 B) 且 非 C  或 D → 代入 (${+canGrow}∧${+healthy})∧¬${+herd} ∨ ${+fallback} → 結果 ${+result}。`,
    en: `(A AND B) AND NOT C OR D → (${+canGrow}∧${+healthy})∧¬${+herd} ∨ ${+fallback} → result ${+result}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "切换四个条件：且锁底线，非删伪需求，或留保底，看最终 0/1。",
        "zh-TW": "切換四個條件：且鎖底線，非刪偽需求，或留保底，看最終 0/1。",
        en: "Toggle four conditions: AND pins the floor, NOT removes fake wants, OR keeps a fallback.",
      }}
      readout={readout}
      reached={result}
      epiphany={{
        "zh-CN": "把选项变成 0/1，精神内耗就消失了：留下的是唯一清晰的路径。",
        "zh-TW": "把選項變成 0/1，精神內耗就消失了：留下的是唯一清晰的路徑。",
        en: "Turning options into 0/1 ends the churn: one clear path remains.",
      }}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {chip(canGrow, "A 能长期积累", () => setGrow(!canGrow))}
          {chip(healthy, "B 身体能承受", () => setHealthy(!healthy))}
          {chip(herd, "C 别人都去", () => setHerd(!herd))}
          {chip(fallback, "D 有备选兜底", () => setFallback(!fallback))}
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 font-mono text-[11.5px] leading-relaxed">
          <p>① 且：A ∧ B = <b>{+floor}</b></p>
          <p>② 非：¬C = <b>{+(!herd)}</b> → ① ∧ ② = <b>{+afterNot}</b></p>
          <p>③ 或：结果 = ② ∨ D = <b className="text-[var(--primary)]">{+result}</b></p>
        </div>
      </div>
    </LabShell>
  );
}
