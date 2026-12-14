"use client";

import { useState } from "react";
import {
  LabShell,
  LabSlider,
  LabChoice,
  LabDerivation,
  useTri,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 初中函数专题卷 M055–M071 的互动实验 · 分册 H
 * ===========================================
 *
 * 延续黑 / 蓝 / 白极简风格，兼容浅色与深色模式。
 * 每个实验都闭环：拖动参数 → 图像同步 → 公式代入 → 结果。
 */

const BLUE = "#1D4ED8";

/** 坐标网格背景。 */
function Grid({
  w,
  h,
  step = 20,
}: {
  w: number;
  h: number;
  step?: number;
}) {
  const cols = Math.floor(w / step);
  const rows = Math.floor(h / step);
  return (
    <>
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={i * step}
          y1={0}
          x2={i * step}
          y2={h}
          stroke="currentColor"
          strokeWidth={0.5}
          opacity={0.12}
        />
      ))}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * step}
          x2={w}
          y2={i * step}
          stroke="currentColor"
          strokeWidth={0.5}
          opacity={0.12}
        />
      ))}
    </>
  );
}

/* ══════════════════ M055 韦达定理 ══════════════════ */

export function VietaLab() {
  const t = useTri();
  const [b, setB] = useState(-7);
  const [c, setC] = useState(12);
  const delta = b * b - 4 * c;
  const hasRoots = delta >= 0;
  const r1 = hasRoots ? (-b + Math.sqrt(delta)) / 2 : NaN;
  const r2 = hasRoots ? (-b - Math.sqrt(delta)) / 2 : NaN;
  const sum = -b;
  const product = c;

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 b 与 c，观察两根之和、之积如何直接由系数读出；判别式为负时没有实数根。",
        "zh-TW": "拖動 b 與 c，觀察兩根之和、之積如何直接由係數讀出；判別式為負時沒有實數根。",
        en: "Drag b and c: the sum and product of the roots read straight off the coefficients. A negative discriminant means no real roots.",
      }}
      readout={{
        "zh-CN": `x² + (${b})x + (${c}) = 0：和 = ${sum}，积 = ${product}，Δ = ${delta}${
          hasRoots ? `，两根 ${r1.toFixed(2)} 与 ${r2.toFixed(2)}` : "，无实数根"
        }。`,
        "zh-TW": `x² + (${b})x + (${c}) = 0：和 = ${sum}，積 = ${product}，Δ = ${delta}${
          hasRoots ? `，兩根 ${r1.toFixed(2)} 與 ${r2.toFixed(2)}` : "，無實數根"
        }。`,
        en: `x² + (${b})x + (${c}) = 0: sum = ${sum}, product = ${product}, Δ = ${delta}${
          hasRoots ? `, roots ${r1.toFixed(2)} and ${r2.toFixed(2)}` : ", no real roots"
        }.`,
      }}
      reached={hasRoots && Math.abs(sum - (r1 + r2)) < 1e-9 && Math.abs(product - r1 * r2) < 1e-9}
      epiphany={{
        "zh-CN": "和 = −b、积 = c：不解方程，也已知两根的全貌。",
        "zh-TW": "和 = −b、積 = c：不解方程，也已知兩根的全貌。",
        en: "Sum = −b, product = c: the roots are fully known without solving.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "b", label: { "zh-CN": "一次项系数 b", "zh-TW": "一次項係數 b", en: "Coefficient b" }, min: -10, max: 10, step: 1, initial: -7 }}
          value={b}
          onChange={setB}
        />
        <LabSlider
          spec={{ id: "c", label: { "zh-CN": "常数项 c", "zh-TW": "常數項 c", en: "Constant c" }, min: -12, max: 20, step: 1, initial: 12 }}
          value={c}
          onChange={setC}
        />
        <svg viewBox="0 0 260 120" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={120} />
          <line x1={0} y1={70} x2={260} y2={70} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={130} y1={0} x2={130} y2={120} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          {hasRoots ? (
            <>
              {[r1, r2].map((r, i) => (
                <circle key={i} cx={130 + r * 12} cy={70} r={4} fill={BLUE} />
              ))}
              <text x={130 + r1 * 12} y={62} fontSize={9} fill={BLUE} textAnchor="middle">
                {r1.toFixed(1)}
              </text>
              <text x={130 + r2 * 12} y={86} fontSize={9} fill={BLUE} textAnchor="middle">
                {r2.toFixed(1)}
              </text>
            </>
          ) : (
            <text x={130} y={64} fontSize={10} fill="#DC2626" textAnchor="middle">
              Δ &lt; 0 · no real roots
            </text>
          )}
        </svg>
        <LabDerivation
          steps={[
            { formula: "x₁ + x₂ = −b/a", substituted: `= −(${b})/1`, result: `= ${sum}` },
            { formula: "x₁ · x₂ = c/a", substituted: `= ${c}/1`, result: `= ${product}` },
            {
              formula: "Δ = b² − 4ac",
              substituted: `= (${b})² − 4·1·${c}`,
              result: `= ${delta}${hasRoots ? " ≥ 0" : " < 0（无实根）"}`,
            },
          ]}
        />
        <p className="text-[11px] text-[var(--muted-foreground)]">
          {t({
            "zh-CN": "判别式是最先要看的门：它决定和与积能否对应到真实的两根。",
            "zh-TW": "判別式是最先要看的門：它決定和與積能否對應到真實的兩根。",
            en: "The discriminant comes first: it decides whether the sum and product point to real roots.",
          })}
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M056 函数本质 ══════════════════ */

export function FunctionMachineLab() {
  const t = useTri();
  const [x, setX] = useState(3);
  const [broken, setBroken] = useState<"one" | "two">("one");
  const y1 = x * x;
  const y2 = -x * x; // 第二个输出，模拟“一台机器吐两个结果”
  const outputs = broken === "one" ? [y1] : [y1, y2];

  return (
    <LabShell
      intro={{
        "zh-CN": "同一个输入 x，机器每按一次都给结果。切到“双出口”，看它一次吐出两个值。",
        "zh-TW": "同一個輸入 x，機器每按一次都給結果。切到「雙出口」，看它一次吐出兩個值。",
        en: "One input x, one press, one result. Switch to “two exits” and it spits two values at once.",
      }}
      readout={{
        "zh-CN": `输入 x = ${x} → 输出 ${outputs.map((v) => v.toFixed(1)).join("、")}（${outputs.length} 个）。`,
        "zh-TW": `輸入 x = ${x} → 輸出 ${outputs.map((v) => v.toFixed(1)).join("、")}（${outputs.length} 個）。`,
        en: `Input x = ${x} → outputs ${outputs.map((v) => v.toFixed(1)).join(", ")} (${outputs.length}).`,
      }}
      reached={broken === "two"}
      epiphany={{
        "zh-CN": "一个输入只许一个输出，这是函数的铁律；多出一个就不是函数。",
        "zh-TW": "一個輸入只許一個輸出，這是函數的鐵律；多出一個就不是函數。",
        en: "One input, one output is the iron rule; a second output disqualifies it.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "x", label: { "zh-CN": "输入 x", "zh-TW": "輸入 x", en: "Input x" }, min: -5, max: 5, step: 1, initial: 3 }}
          value={x}
          onChange={setX}
        />
        <LabChoice
          spec={[
            { id: "one", label: { "zh-CN": "单出口（函数）", "zh-TW": "單出口（函數）", en: "One exit (function)" } },
            { id: "two", label: { "zh-CN": "双出口（非函数）", "zh-TW": "雙出口（非函數）", en: "Two exits (not a function)" } },
          ]}
          value={broken}
          onChange={setBroken}
        />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <rect x={20} y={45} width={80} height={40} rx={6} fill="none" stroke="currentColor" strokeWidth={1.5} />
          <text x={60} y={70} fontSize={10} textAnchor="middle" fill="currentColor">
            f(x) = x²
          </text>
          <line x1={0} y1={65} x2={20} y2={65} stroke="currentColor" strokeWidth={1.5} />
          <text x={2} y={58} fontSize={9} fill="currentColor">
            x={x}
          </text>
          {outputs.map((v, i) => (
            <g key={i}>
              <line x1={100} y1={65} x2={220} y2={i === 0 ? 45 : 85} stroke={BLUE} strokeWidth={1.5} />
              <circle cx={225} cy={i === 0 ? 45 : 85} r={4} fill={BLUE} />
              <text x={233} y={i === 0 ? 48 : 88} fontSize={9} fill={BLUE}>
                {v.toFixed(1)}
              </text>
            </g>
          ))}
        </svg>
        <p className="text-[11px] text-[var(--muted-foreground)]">
          {t({
            "zh-CN": "现实的曲线常在某个值附近突然变陡，像快满的水杯再滴一滴就溢出。",
            "zh-TW": "現實的曲線常在某個值附近突然變陡，像快滿的水杯再滴一滴就溢出。",
            en: "Real curves often steepen sharply near some value, like a nearly full glass spilling at one more drop.",
          })}
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M057 一次函数 ══════════════════ */

export function LinearCrossLab() {
  const t = useTri();
  const [k1, setK1] = useState(1);
  const [b1, setB1] = useState(30);
  const [k2, setK2] = useState(3);
  const [b2, setB2] = useState(0);
  const cross = k1 === k2 ? null : (b2 - b1) / (k1 - k2);
  const toX = (x: number) => 30 + x * 8;
  const toY = (y: number) => 110 - y * 1.6;

  return (
    <LabShell
      intro={{
        "zh-CN": "两条直线代表两套方案：起点看截距，长期看斜率。拖动参数，看交点把胜负分成两段。",
        "zh-TW": "兩條直線代表兩套方案：起點看截距，長期看斜率。拖動參數，看交點把勝負分成兩段。",
        en: "Two lines, two plans: the intercept sets the start, the slope the long run. Drag and watch the crossing split win from lose.",
      }}
      readout={{
        "zh-CN": crossingText(cross, t),
        "zh-TW": crossingText(cross, t),
        en: crossingText(cross, t),
      }}
      reached={cross !== null && cross > 0}
      epiphany={{
        "zh-CN": "短期比起点，长期比斜率；交点就是两者换手的时刻。",
        "zh-TW": "短期比起點，長期比斜率；交點就是兩者換手的時刻。",
        en: "Short term compare starts, long term compare slopes; the crossing is the handover.",
      }}
    >
      <div className="space-y-2.5">
        <LabSlider spec={{ id: "k1", label: { "zh-CN": "方案 A 斜率", "zh-TW": "方案 A 斜率", en: "Plan A slope" }, min: -2, max: 5, step: 1, initial: 1 }} value={k1} onChange={setK1} />
        <LabSlider spec={{ id: "b1", label: { "zh-CN": "方案 A 起点", "zh-TW": "方案 A 起點", en: "Plan A start" }, min: 0, max: 50, step: 5, initial: 30 }} value={b1} onChange={setB1} />
        <LabSlider spec={{ id: "k2", label: { "zh-CN": "方案 B 斜率", "zh-TW": "方案 B 斜率", en: "Plan B slope" }, min: -2, max: 5, step: 1, initial: 3 }} value={k2} onChange={setK2} />
        <LabSlider spec={{ id: "b2", label: { "zh-CN": "方案 B 起点", "zh-TW": "方案 B 起點", en: "Plan B start" }, min: 0, max: 50, step: 5, initial: 0 }} value={b2} onChange={setB2} />
        <svg viewBox="0 0 260 120" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={120} />
          <line x1={0} y1={110} x2={260} y2={110} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={120} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={toX(0)} y1={toY(b1)} x2={toX(30)} y2={toY(k1 * 30 + b1)} stroke={BLUE} strokeWidth={2} />
          <line x1={toX(0)} y1={toY(b2)} x2={toX(30)} y2={toY(k2 * 30 + b2)} stroke="#DC2626" strokeWidth={2} strokeDasharray="4 3" />
          {cross !== null && cross >= 0 && cross <= 30 ? (
            <circle cx={toX(cross)} cy={toY(k1 * cross + b1)} r={4} fill="currentColor" />
          ) : null}
        </svg>
        <LabDerivation
          steps={[
            { formula: "k₁x + b₁ = k₂x + b₂", substituted: `(${k1})x + ${b1} = (${k2})x + ${b2}` },
            {
              formula: "x = (b₂ − b₁)/(k₁ − k₂)",
              substituted: `= (${b2} − ${b1})/(${k1} − ${k2})`,
              result: cross === null ? "= 平行，无交点" : `= ${cross.toFixed(2)}`,
            },
          ]}
        />
      </div>
    </LabShell>
  );
}

function crossingText(cross: number | null, t: (tri: Tri) => string): string {
  if (cross === null) {
    return t({ "zh-CN": "两条线斜率相同，永不相交。", "zh-TW": "兩條線斜率相同，永不相交。", en: "Equal slopes: the lines never cross." });
  }
  return t({
    "zh-CN": `两条线在 x = ${cross.toFixed(2)} 处相交。`,
    "zh-TW": `兩條線在 x = ${cross.toFixed(2)} 處相交。`,
    en: `The lines cross at x = ${cross.toFixed(2)}.`,
  });
}

/* ══════════════════ M058 反比例 ══════════════════ */

export function InverseWorkloadLab() {
  const t = useTri();
  const [days, setDays] = useState(4);
  const total = 12;
  const daily = total / days;
  const clamp = Math.min(daily, 12);

  return (
    <LabShell
      intro={{
        "zh-CN": "12 小时的作业，剩余天数越少，单日负担越重。拖动天数，看双曲线如何越往左越陡。",
        "zh-TW": "12 小時的作業，剩餘天數越少，單日負擔越重。拖動天數，看雙曲線如何越往左越陡。",
        en: "Twelve hours of work: fewer days left means a heavier day. Drag and watch the hyperbola steepen to the left.",
      }}
      readout={{
        "zh-CN": `剩 ${days} 天 → 每天 ${daily.toFixed(2)} 小时（${days} × ${daily.toFixed(2)} = ${total}）。`,
        "zh-TW": `剩 ${days} 天 → 每天 ${daily.toFixed(2)} 小時（${days} × ${daily.toFixed(2)} = ${total}）。`,
        en: `${days} days left → ${daily.toFixed(2)} hours a day (${days} × ${daily.toFixed(2)} = ${total}).`,
      }}
      reached={days <= 2}
      epiphany={{
        "zh-CN": "总量固定，压缩时间就是放大强度：最后一刻的代价最高。",
        "zh-TW": "總量固定，壓縮時間就是放大強度：最後一刻的代價最高。",
        en: "With a fixed total, compressing time amplifies intensity: the last moment costs most.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "days", label: { "zh-CN": "剩余天数", "zh-TW": "剩餘天數", en: "Days left" }, min: 1, max: 12, step: 1, initial: 4 }}
          value={days}
          onChange={setDays}
        />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={30} y1={120} x2={260} y2={120} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 100 }, (_, i) => {
              const d = 1 + (i / 99) * 11;
              return `${30 + d * 18},${120 - Math.min(total / d, 12) * 9}`;
            }).join(" ")}
          />
          <circle cx={30 + days * 18} cy={120 - clamp * 9} r={4} fill={BLUE} />
          <text x={30 + days * 18} y={120 - clamp * 9 - 8} fontSize={9} fill={BLUE} textAnchor="middle">
            {daily.toFixed(1)}
          </text>
        </svg>
        <LabDerivation
          steps={[
            { formula: "单日 = 总量 / 天数", substituted: `= ${total} / ${days}`, result: `= ${daily.toFixed(2)} 小时` },
            { formula: "天数 × 单日", substituted: `= ${days} × ${daily.toFixed(2)}`, result: `= ${total}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M059 二次函数 ══════════════════ */

export function ProfitVertexLab() {
  const t = useTri();
  const [price, setPrice] = useState(10);
  const cost = 4;
  const demand = Math.max(0, 24 - price);
  const profit = (price - cost) * demand;
  const bestPrice = (24 + cost) / 2;
  const bestProfit = (bestPrice - cost) * (24 - bestPrice);
  const toX = (p: number) => 30 + p * 7;
  const toY = (v: number) => 120 - v * 2.6;

  return (
    <LabShell
      intro={{
        "zh-CN": "定价太低没利润，太高没人买。拖动价格，看总利润先升后降，顶点就是最优定价。",
        "zh-TW": "定價太低沒利潤，太高沒人買。拖動價格，看總利潤先升後降，頂點就是最優定價。",
        en: "Too cheap earns nothing, too dear sells nothing. Drag the price and watch profit rise then fall; the vertex is optimal.",
      }}
      readout={{
        "zh-CN": `定价 ${price} 元 → 需求 ${demand} 件 → 利润 ${profit} 元（最优 ${bestProfit.toFixed(0)} 元）。`,
        "zh-TW": `定價 ${price} 元 → 需求 ${demand} 件 → 利潤 ${profit} 元（最優 ${bestProfit.toFixed(0)} 元）。`,
        en: `Price ${price} → demand ${demand} → profit ${profit} (best ${bestProfit.toFixed(0)}).`,
      }}
      reached={Math.abs(price - bestPrice) <= 1}
      epiphany={{
        "zh-CN": "两股对立力量相乘，最高点正是它们互相抵消的平衡位置。",
        "zh-TW": "兩股對立力量相乘，最高點正是它們互相抵消的平衡位置。",
        en: "Two opposing forces multiply; the peak is exactly where they cancel.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "price", label: { "zh-CN": "定价", "zh-TW": "定價", en: "Price" }, min: 4, max: 24, step: 1, initial: 10, unit: "元" }}
          value={price}
          onChange={setPrice}
        />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={30} y1={120} x2={260} y2={120} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 41 }, (_, i) => {
              const p = 4 + i * 0.5;
              const v = (p - cost) * Math.max(0, 24 - p);
              return `${toX(p)},${toY(v)}`;
            }).join(" ")}
          />
          <circle cx={toX(bestPrice)} cy={toY(bestProfit)} r={4} fill="none" stroke="#16A34A" strokeWidth={2} />
          <circle cx={toX(price)} cy={toY(profit)} r={5} fill={BLUE} />
        </svg>
        <LabDerivation
          steps={[
            { formula: "利润 = (价格 − 成本) × 需求", substituted: `= (${price} − ${cost}) × (24 − ${price})`, result: `= ${profit}` },
            { formula: "顶点价格 = (24 + 成本)/2", substituted: `= (24 + ${cost})/2`, result: `= ${bestPrice}` },
            { formula: "最大利润", result: `= ${bestProfit.toFixed(0)}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M060 顶点式 ══════════════════ */

export function VertexFormLab() {
  const t = useTri();
  const [h, setH] = useState(3);
  const [k, setK] = useState(4);
  const [a, setA] = useState(1);
  const toX = (x: number) => 130 + x * 14;
  const toY = (y: number) => 95 - y * 7;

  return (
    <LabShell
      intro={{
        "zh-CN": "喷泉底座一挪，最高点就整体平移。拖动 h 与 k，观察顶点式里的“归零开关”。",
        "zh-TW": "噴泉底座一挪，最高點就整體平移。拖動 h 與 k，觀察頂點式裡的「歸零開關」。",
        en: "Move the fountain's base and the peak shifts with it. Drag h and k to see the zeroing switch.",
      }}
      readout={{
        "zh-CN": `y = ${a}(x − ${h})² + ${k}，顶点 (${h}, ${k})${
          a < 0 ? "，开口向下" : "，开口向上"
        }。`,
        "zh-TW": `y = ${a}(x − ${h})² + ${k}，頂點 (${h}, ${k})${a < 0 ? "，開口向下" : "，開口向上"}。`,
        en: `y = ${a}(x − ${h})² + ${k}, vertex (${h}, ${k}), opening ${a < 0 ? "down" : "up"}.`,
      }}
      reached={Math.abs(h) + Math.abs(k) > 4}
      epiphany={{
        "zh-CN": "括号在 x = h 处归零：形状看 a，位置看 (h, k)。",
        "zh-TW": "括號在 x = h 處歸零：形狀看 a，位置看 (h, k)。",
        en: "The bracket zeroes at x = h: shape from a, position from (h, k).",
      }}
    >
      <div className="space-y-2.5">
        <LabSlider spec={{ id: "h", label: { "zh-CN": "左右平移 h", "zh-TW": "左右平移 h", en: "Shift h" }, min: -5, max: 5, step: 1, initial: 3 }} value={h} onChange={setH} />
        <LabSlider spec={{ id: "k", label: { "zh-CN": "上下平移 k", "zh-TW": "上下平移 k", en: "Shift k" }, min: -4, max: 6, step: 1, initial: 4 }} value={k} onChange={setK} />
        <LabSlider spec={{ id: "a", label: { "zh-CN": "开口系数 a", "zh-TW": "開口係數 a", en: "Opening a" }, min: -2, max: 2, step: 1, initial: 1 }} value={a === 0 ? 1 : a} onChange={setA} />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={0} y1={toY(0)} x2={260} y2={toY(0)} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={toX(0)} y1={0} x2={toX(0)} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 61 }, (_, i) => {
              const x = h - 5 + i * (10 / 60);
              const y = a * (x - h) * (x - h) + k;
              return `${toX(x)},${toY(y)}`;
            }).join(" ")}
          />
          <circle cx={toX(h)} cy={toY(k)} r={4} fill="#16A34A" />
          <text x={toX(h) + 6} y={toY(k) - 6} fontSize={9} fill="#16A34A">
            ({h}, {k})
          </text>
        </svg>
        <LabDerivation
          steps={[
            { formula: "y = a(x − h)² + k", substituted: `= ${a === 0 ? 1 : a}(x − ${h})² + ${k}` },
            { formula: "x = h 时括号归零", substituted: `x = ${h}`, result: `y = ${k}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M061 安全边界 ══════════════════ */

export function SafetyBandLab() {
  const t = useTri();
  const [line, setLine] = useState(5);
  const peak = 9;
  const delta = peak - line;
  const half = delta >= 0 ? Math.sqrt(delta) : NaN;
  const toX = (x: number) => 130 + x * 22;
  const toY = (y: number) => 110 - y * 9;

  return (
    <LabShell
      intro={{
        "zh-CN": "通行量是一条抛物线，画一条畅通标准线。两个交点之间就是安全区间。",
        "zh-TW": "通行量是一條拋物線，畫一條暢通標準線。兩個交點之間就是安全區間。",
        en: "Throughput is a parabola; draw a smooth-flow line. Between the two intersections lies the safe interval.",
      }}
      readout={{
        "zh-CN":
          delta > 0
            ? `标准线 ${line}：安全区间 ${(-half).toFixed(2)} 到 ${half.toFixed(2)}，宽 ${(2 * half).toFixed(2)}。`
            : delta === 0
              ? `标准线 ${line} 恰过顶点：区间收缩为一点，缓冲为零。`
              : `标准线 ${line} 高于顶点：无交点，系统失去缓冲。`,
        "zh-TW":
          delta > 0
            ? `標準線 ${line}：安全區間 ${(-half).toFixed(2)} 到 ${half.toFixed(2)}，寬 ${(2 * half).toFixed(2)}。`
            : delta === 0
              ? `標準線 ${line} 恰過頂點：區間收縮為一點，緩衝為零。`
              : `標準線 ${line} 高於頂點：無交點，系統失去緩衝。`,
        en:
          delta > 0
            ? `Line ${line}: safe interval ${(-half).toFixed(2)} to ${half.toFixed(2)}, width ${(2 * half).toFixed(2)}.`
            : delta === 0
              ? `Line ${line} hits the vertex: the interval shrinks to a point, zero buffer.`
              : `Line ${line} is above the vertex: no intersection, no buffer.`,
      }}
      reached={delta <= 0.5}
      epiphany={{
        "zh-CN": "线抬过顶点，缓冲区就消失：守住临界线，就是守住安全。",
        "zh-TW": "線抬過頂點，緩衝區就消失：守住臨界線，就是守住安全。",
        en: "Raise the line past the vertex and the buffer vanishes: holding the threshold holds safety.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "line", label: { "zh-CN": "畅通标准线", "zh-TW": "暢通標準線", en: "Smooth-flow line" }, min: 0, max: 10, step: 1, initial: 5 }}
          value={line}
          onChange={setLine}
        />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={0} y1={toY(0)} x2={260} y2={toY(0)} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          {delta > 0 ? (
            <rect x={toX(-half)} y={toY(line)} width={toX(half) - toX(-half)} height={toY(0) - toY(line)} fill={BLUE} opacity={0.12} />
          ) : null}
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 61 }, (_, i) => {
              const x = -5 + i / 6;
              return `${toX(x)},${toY(peak - x * x)}`;
            }).join(" ")}
          />
          <line x1={0} y1={toY(line)} x2={260} y2={toY(line)} stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 3" />
          {delta > 0
            ? [-half, half].map((x, i) => <circle key={i} cx={toX(x)} cy={toY(line)} r={3.5} fill="#DC2626" />)
            : null}
        </svg>
        <LabDerivation
          steps={[
            { formula: "−x² + 9 = m", substituted: `−x² + 9 = ${line}`, result: delta >= 0 ? `x² = ${delta}` : "无解" },
            { formula: "Δ = 36 − 4m", substituted: `= 36 − 4·${line}`, result: `= ${36 - 4 * line}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M062 分段函数 ══════════════════ */

export function PiecewiseHeatLab() {
  const t = useTri();
  const [heat, setHeat] = useState(0);
  const temp = heat < 0 ? -10 : heat <= 20 ? 0 : heat - 20;
  const phase = heat < 0 ? "ice" : heat <= 20 ? "melting" : "water";

  return (
    <LabShell
      intro={{
        "zh-CN": "给冰块持续加热：先升温，到 0°C 融化时温度卡住，融完再继续升温。",
        "zh-TW": "給冰塊持續加熱：先升溫，到 0°C 融化時溫度卡住，融完再繼續升溫。",
        en: "Heat ice steadily: it warms, stalls at 0 °C while melting, then warms again.",
      }}
      readout={{
        "zh-CN": `加热量 ${heat} → 温度 ${temp}°C，阶段：${phase === "ice" ? "固态升温" : phase === "melting" ? "融化平台" : "液态升温"}。`,
        "zh-TW": `加熱量 ${heat} → 溫度 ${temp}°C，階段：${phase === "ice" ? "固態升溫" : phase === "melting" ? "融化平台" : "液態升溫"}。`,
        en: `Heat ${heat} → ${temp} °C, stage: ${phase === "ice" ? "solid warming" : phase === "melting" ? "melting plateau" : "liquid warming"}.`,
      }}
      reached={phase === "melting"}
      epiphany={{
        "zh-CN": "门槛处一条公式管不住：分段描述，再用实心 / 空心交代边界。",
        "zh-TW": "門檻處一條公式管不住：分段描述，再用實心 / 空心交代邊界。",
        en: "At the threshold one formula fails: go piecewise, and settle the boundary with solid or hollow.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "heat", label: { "zh-CN": "加热量", "zh-TW": "加熱量", en: "Heat" }, min: 0, max: 40, step: 1, initial: 0 }}
          value={heat}
          onChange={setHeat}
        />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={30} y1={115} x2={255} y2={115} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <polyline fill="none" stroke={BLUE} strokeWidth={2} points="30,100 60,60 110,60 170,15" />
          <circle cx={60} cy={60} r={3.5} fill="none" stroke={BLUE} strokeWidth={2} />
          <circle cx={60} cy={60} r={0} />
          <circle cx={110} cy={60} r={3.5} fill={BLUE} />
          <circle cx={30 + heat * 5.5} cy={115 - (temp + 10) * 2.2} r={4.5} fill="#DC2626" />
        </svg>
        <LabDerivation
          steps={[
            { formula: "T(h) = h − 10（冰）", result: phase === "ice" ? `= ${temp}°C` : "已结束" },
            { formula: "T(h) = 0（融化平台）", result: phase === "melting" ? "= 0°C 卡住" : "已结束" },
            { formula: "T(h) = h − 20（水）", result: phase === "water" ? `= ${temp}°C` : "尚未开始" },
          ]}
        />
        <p className="text-[11px] text-[var(--muted-foreground)]">
          {t({
            "zh-CN": "平台段吸热却不变温：这就是为什么需要分段函数。",
            "zh-TW": "平台段吸熱卻不變溫：這就是為什麼需要分段函數。",
            en: "On the plateau it absorbs heat without warming: that is why we need piecewise.",
          })}
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M063 平移与对称 ══════════════════ */

export function ShiftSymmetryLab() {
  const t = useTri();
  const [h, setH] = useState(0);
  const [flip, setFlip] = useState<"none" | "x" | "y">("none");
  const base = (x: number) => Math.sin(x / 2) * 12;
  const transform = (x: number) => {
    const y = base(x - h);
    if (flip === "x") return -y;
    if (flip === "y") return base(-(x - h));
    return y;
  };
  const toX = (x: number) => 130 + x * 9;
  const toY = (y: number) => 65 - y * 2.5;

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动平移量、切换翻折，观察曲线整体搬家：形状不变，位置与朝向在变。",
        "zh-TW": "拖動平移量、切換翻折，觀察曲線整體搬家：形狀不變，位置與朝向在變。",
        en: "Drag the shift and toggle a flip: the curve moves whole. Shape stays, position and orientation change.",
      }}
      readout={{
        "zh-CN": `平移 ${h}，${flip === "none" ? "未翻折" : flip === "x" ? "关于 x 轴翻折" : "关于 y 轴翻折"}。`,
        "zh-TW": `平移 ${h}，${flip === "none" ? "未翻折" : flip === "x" ? "關於 x 軸翻折" : "關於 y 軸翻折"}。`,
        en: `Shift ${h}, ${flip === "none" ? "no flip" : flip === "x" ? "flipped over x" : "flipped over y"}.`,
      }}
      reached={h !== 0 && flip !== "none"}
      epiphany={{
        "zh-CN": "变的是位置与朝向，不变的是弯曲的规律。",
        "zh-TW": "變的是位置與朝向，不變的是彎曲的規律。",
        en: "Position and orientation change; the curvature does not.",
      }}
    >
      <div className="space-y-3">
        <LabSlider
          spec={{ id: "h", label: { "zh-CN": "平移量 h", "zh-TW": "平移量 h", en: "Shift h" }, min: -6, max: 6, step: 1, initial: 0 }}
          value={h}
          onChange={setH}
        />
        <LabChoice
          spec={[
            { id: "none", label: { "zh-CN": "不翻折", "zh-TW": "不翻折", en: "None" } },
            { id: "x", label: { "zh-CN": "关于 x 轴", "zh-TW": "關於 x 軸", en: "Over x" } },
            { id: "y", label: { "zh-CN": "关于 y 轴", "zh-TW": "關於 y 軸", en: "Over y" } },
          ]}
          value={flip}
          onChange={setFlip}
        />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={0} y1={toY(0)} x2={260} y2={toY(0)} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={toX(0)} y1={0} x2={toX(0)} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            opacity={0.3}
            points={Array.from({ length: 81 }, (_, i) => {
              const x = -14 + i * 0.35;
              return `${toX(x)},${toY(base(x))}`;
            }).join(" ")}
          />
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 81 }, (_, i) => {
              const x = -14 + i * 0.35;
              return `${toX(x)},${toY(transform(x))}`;
            }).join(" ")}
          />
        </svg>
        <p className="text-[11px] text-[var(--muted-foreground)]">
          {t({
            "zh-CN": "淡线是原曲线，蓝线是变换后：波形一模一样，只是搬了家或翻了面。",
            "zh-TW": "淡線是原曲線，藍線是變換後：波形一模一樣，只是搬了家或翻了面。",
            en: "The faint curve is original, the blue one transformed: identical waveform, moved or flipped.",
          })}
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M064 函数与不等式 ══════════════════ */

export function InequalityCrossLab() {
  const t = useTri();
  const [k1, setK1] = useState(2);
  const [b1, setB1] = useState(10);
  const [k2, setK2] = useState(1);
  const [b2, setB2] = useState(25);
  const cross = k1 === k2 ? null : (b2 - b1) / (k1 - k2);
  const toX = (x: number) => 30 + x * 6;
  const toY = (y: number) => 115 - y * 2.2;

  return (
    <LabShell
      intro={{
        "zh-CN": "燃油车起步低但涨得快，电动车起步高但涨得慢。交点之后谁更低，谁就更优。",
        "zh-TW": "燃油車起步低但漲得快，電動車起步高但漲得慢。交點之後誰更低，誰就更優。",
        en: "Petrol starts low but climbs fast; electric starts high but climbs slowly. Past the crossing, lower wins.",
      }}
      readout={{
        "zh-CN": cross === null ? "两线平行，无交点。" : `交点 x = ${cross.toFixed(1)}：之后电动车更省。`,
        "zh-TW": cross === null ? "兩線平行，無交點。" : `交點 x = ${cross.toFixed(1)}：之後電動車更省。`,
        en: cross === null ? "Parallel lines, no crossing." : `Crossing at x = ${cross.toFixed(1)}: the electric car wins after.`,
      }}
      reached={cross !== null && cross > 0 && cross < 40}
      epiphany={{
        "zh-CN": "叉点定分界、高低选最优：一张图解决不等式。",
        "zh-TW": "叉點定分界、高低選最優：一張圖解決不等式。",
        en: "Crossing for the boundary, height for the pick: one graph solves the inequality.",
      }}
    >
      <div className="space-y-2.5">
        <LabSlider spec={{ id: "k1", label: { "zh-CN": "燃油车单价", "zh-TW": "燃油車單價", en: "Petrol rate" }, min: 0, max: 4, step: 1, initial: 2 }} value={k1} onChange={setK1} />
        <LabSlider spec={{ id: "b1", label: { "zh-CN": "燃油车起步", "zh-TW": "燃油車起步", en: "Petrol start" }, min: 0, max: 30, step: 5, initial: 10 }} value={b1} onChange={setB1} />
        <LabSlider spec={{ id: "k2", label: { "zh-CN": "电动车单价", "zh-TW": "電動車單價", en: "Electric rate" }, min: 0, max: 4, step: 1, initial: 1 }} value={k2} onChange={setK2} />
        <LabSlider spec={{ id: "b2", label: { "zh-CN": "电动车起步", "zh-TW": "電動車起步", en: "Electric start" }, min: 0, max: 30, step: 5, initial: 25 }} value={b2} onChange={setB2} />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={0} y1={toY(0)} x2={260} y2={toY(0)} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={toX(0)} y1={toY(b1)} x2={toX(38)} y2={toY(k1 * 38 + b1)} stroke="#DC2626" strokeWidth={2} />
          <line x1={toX(0)} y1={toY(b2)} x2={toX(38)} y2={toY(k2 * 38 + b2)} stroke={BLUE} strokeWidth={2} />
          {cross !== null && cross >= 0 && cross <= 38 ? (
            <circle cx={toX(cross)} cy={toY(k1 * cross + b1)} r={4} fill="currentColor" />
          ) : null}
        </svg>
        <LabDerivation
          steps={[
            { formula: "比较两线：k₁x + b₁ ? k₂x + b₂", substituted: `(${k1})x + ${b1} ? (${k2})x + ${b2}` },
            { formula: "交点", result: cross === null ? "平行，无解" : `x = ${cross.toFixed(1)}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M065 最值与边界 ══════════════════ */

export function ExtremumWallLab() {
  const t = useTri();
  const [speed, setSpeed] = useState(8);
  const [wall, setWall] = useState(12);
  const cost = (v: number) => (v - 8) * (v - 8) / 4 + 10;
  const ideal = 8;
  const clamped = Math.min(Math.max(ideal, 0), wall);
  const best = cost(clamped);
  const toX = (v: number) => 20 + v * 14;
  const toY = (c: number) => 115 - (c - 8) * 5;

  return (
    <LabShell
      intro={{
        "zh-CN": "航速越快烧油、越慢耗时，总成本是 U 形。拖动“机器极限墙”，看最优是否被迫贴墙。",
        "zh-TW": "航速越快燒油、越慢耗時，總成本是 U 形。拖動「機器極限牆」，看最優是否被迫貼牆。",
        en: "Faster burns fuel, slower wastes time: cost is U-shaped. Drag the engine wall and see the optimum pinned to it.",
      }}
      readout={{
        "zh-CN": `当前航速 ${speed}，成本 ${cost(speed).toFixed(1)}；理想谷底 ${ideal}，围墙 ${wall}，最优点 ${clamped}（成本 ${best.toFixed(1)}）。`,
        "zh-TW": `當前航速 ${speed}，成本 ${cost(speed).toFixed(1)}；理想谷底 ${ideal}，圍牆 ${wall}，最優點 ${clamped}（成本 ${best.toFixed(1)}）。`,
        en: `Speed ${speed}, cost ${cost(speed).toFixed(1)}; ideal ${ideal}, wall ${wall}, best ${clamped} (cost ${best.toFixed(1)}).`,
      }}
      reached={wall < ideal}
      epiphany={{
        "zh-CN": "理想越界时，最优只能退回最近的边界：曲线之外还有围墙。",
        "zh-TW": "理想越界時，最優只能退回最近的邊界：曲線之外還有圍牆。",
        en: "When the ideal is out of range, the best retreats to the nearest boundary: the curve meets the wall.",
      }}
    >
      <div className="space-y-2.5">
        <LabSlider spec={{ id: "speed", label: { "zh-CN": "航速", "zh-TW": "航速", en: "Speed" }, min: 0, max: 20, step: 1, initial: 8 }} value={speed} onChange={setSpeed} />
        <LabSlider spec={{ id: "wall", label: { "zh-CN": "机器极限墙", "zh-TW": "機器極限牆", en: "Engine wall" }, min: 2, max: 20, step: 1, initial: 12 }} value={wall} onChange={setWall} />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={0} y1={toY(8)} x2={260} y2={toY(8)} stroke="currentColor" strokeWidth={1} opacity={0.3} />
          <rect x={toX(wall)} y={0} width={Math.max(0, 260 - toX(wall))} height={130} fill="#DC2626" opacity={0.08} />
          <line x1={toX(wall)} y1={0} x2={toX(wall)} y2={130} stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 3" />
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 41 }, (_, i) => {
              const v = i * 0.5;
              return `${toX(v)},${toY(cost(v))}`;
            }).join(" ")}
          />
          <circle cx={toX(clamped)} cy={toY(best)} r={4.5} fill="#16A34A" />
          <circle cx={toX(speed)} cy={toY(cost(speed))} r={4} fill={BLUE} />
        </svg>
        <LabDerivation
          steps={[
            { formula: "成本 C(v) = (v − 8)²/4 + 10", substituted: `C(${speed}) = (${speed} − 8)²/4 + 10`, result: `= ${cost(speed).toFixed(1)}` },
            { formula: "理想谷底 v* = 8", result: wall >= ideal ? "在墙内，可取" : `越界 → 取墙 ${wall}` },
            { formula: "最终最优成本", result: `= ${best.toFixed(1)}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M066 连乘与减半 ══════════════════ */

export function ExponentialStepLab() {
  const t = useTri();
  const [base, setBase] = useState(2);
  const [steps, setSteps] = useState(5);
  const exp = Math.pow(base, steps);
  const lin = base * steps;
  const toX = (n: number) => 30 + n * 22;
  const toY = (v: number) => 115 - Math.min(v, 60) * 1.7;

  return (
    <LabShell
      intro={{
        "zh-CN": "同一个底数，加法与连乘并排画。拖动步数，看指数曲线怎样甩开直线。",
        "zh-TW": "同一個底數，加法與連乘並排畫。拖動步數，看指數曲線怎樣甩開直線。",
        en: "Same base, addition beside multiplication. Drag the steps and watch the exponential leave the line behind.",
      }}
      readout={{
        "zh-CN": `底数 ${base}，${steps} 步：连乘 ${exp}，加法 ${lin}，相差 ${(exp - lin).toFixed(0)}。`,
        "zh-TW": `底數 ${base}，${steps} 步：連乘 ${exp}，加法 ${lin}，相差 ${(exp - lin).toFixed(0)}。`,
        en: `Base ${base}, ${steps} steps: exponential ${exp}, linear ${lin}, gap ${(exp - lin).toFixed(0)}.`,
      }}
      reached={exp > lin * 2}
      epiphany={{
        "zh-CN": "加法看长度，连乘看底数：早一步，差十倍。",
        "zh-TW": "加法看長度，連乘看底數：早一步，差十倍。",
        en: "Addition sees length, multiplication sees the base: one step early, tenfold apart.",
      }}
    >
      <div className="space-y-3">
        <LabSlider spec={{ id: "base", label: { "zh-CN": "底数", "zh-TW": "底數", en: "Base" }, min: 2, max: 4, step: 1, initial: 2 }} value={base} onChange={setBase} />
        <LabSlider spec={{ id: "steps", label: { "zh-CN": "步数", "zh-TW": "步數", en: "Steps" }, min: 0, max: 6, step: 1, initial: 5 }} value={steps} onChange={setSteps} />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={30} y1={115} x2={255} y2={115} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <polyline
            fill="none"
            stroke="#DC2626"
            strokeWidth={2}
            points={Array.from({ length: 7 }, (_, n) => `${toX(n)},${toY(base * n)}`).join(" ")}
          />
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 7 }, (_, n) => `${toX(n)},${toY(Math.pow(base, n))}`).join(" ")}
          />
          <circle cx={toX(steps)} cy={toY(exp)} r={4.5} fill={BLUE} />
          <text x={toX(steps) - 4} y={toY(exp) - 8} fontSize={9} fill={BLUE} textAnchor="middle">
            {exp}
          </text>
        </svg>
        <LabDerivation
          steps={[
            { formula: "连乘 = 底数^步数", substituted: `= ${base}^${steps}`, result: `= ${exp}` },
            { formula: "加法 = 底数 × 步数", substituted: `= ${base} × ${steps}`, result: `= ${lin}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M067 对数压缩尺 ══════════════════ */

export function LogRulerLab() {
  const t = useTri();
  const [power, setPower] = useState(6);
  const [logMode, setLogMode] = useState<"linear" | "log">("linear");
  const value = Math.pow(10, power);
  const barHeight = (v: number, max: number) => (logMode === "log" ? (Math.log10(Math.max(v, 1)) / Math.log10(max)) * 100 : (v / max) * 100);
  const items = [
    { label: "ant", v: 0.005 },
    { label: "human", v: 70 },
    { label: "elephant", v: 5000 },
    { label: "10ⁿ", v: value },
  ];
  const max = Math.max(...items.map((i) => i.v));

  return (
    <LabShell
      intro={{
        "zh-CN": "蚂蚁与大象差百万倍。切换线性 / 对数刻度，看对数尺怎样把冲天差异压成等距。",
        "zh-TW": "螞蟻與大象差百萬倍。切換線性 / 對數刻度，看對數尺怎樣把沖天差異壓成等距。",
        en: "An ant and an elephant differ a millionfold. Toggle linear / log and watch the gap compress into even steps.",
      }}
      readout={{
        "zh-CN": `10 的 ${power} 次方 = ${value.toLocaleString()}；当前为${logMode === "linear" ? "线性" : "对数"}刻度。`,
        "zh-TW": `10 的 ${power} 次方 = ${value.toLocaleString()}；當前為${logMode === "linear" ? "線性" : "對數"}刻度。`,
        en: `10^${power} = ${value.toLocaleString()}; currently a ${logMode} scale.`,
      }}
      reached={logMode === "log" && power >= 5}
      epiphany={{
        "zh-CN": "跨数量级的比较，用对数尺才看得见结构；刻度会隐藏真实的量级。",
        "zh-TW": "跨數量級的比較，用對數尺才看得見結構；刻度會隱藏真實的量級。",
        en: "Only a log ruler shows structure across orders of magnitude; scales hide true magnitude.",
      }}
    >
      <div className="space-y-3">
        <LabSlider spec={{ id: "power", label: { "zh-CN": "数量级（10 的几次方）", "zh-TW": "數量級（10 的幾次方）", en: "Order of magnitude" }, min: 1, max: 6, step: 1, initial: 6 }} value={power} onChange={setPower} />
        <LabChoice
          spec={[
            { id: "linear", label: { "zh-CN": "线性", "zh-TW": "線性", en: "Linear" } },
            { id: "log", label: { "zh-CN": "对数", "zh-TW": "對數", en: "Log" } },
          ]}
          value={logMode}
          onChange={setLogMode}
        />
        <div className="flex h-[120px] items-end justify-center gap-4 border-b border-[var(--border)] pb-1">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <div
                className="w-7 rounded-t-sm"
                style={{
                  height: `${Math.max(2, barHeight(item.v, max))}px`,
                  background: item.label === "10ⁿ" ? BLUE : "var(--muted-foreground)",
                  opacity: item.label === "10ⁿ" ? 1 : 0.6,
                }}
              />
              <span className="text-[9px] text-[var(--muted-foreground)]">{item.label}</span>
            </div>
          ))}
        </div>
        <LabDerivation
          steps={[
            { formula: "log₁₀(10ⁿ) = n", substituted: `log₁₀(${value.toLocaleString()})`, result: `= ${power}` },
            { formula: "每格 ×10", result: logMode === "log" ? "等距直条" : "巨大落差" },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M068 动点函数 ══════════════════ */

export function MovingPointLab() {
  const t = useTri();
  const [pos, setPos] = useState(0);
  const w = 4;
  const h = 3;
  const perimeter = 2 * (w + h);
  const p = ((pos % perimeter) + perimeter) % perimeter;
  let area = 0;
  let edge = 1;
  if (p <= w) {
    area = p * h;
    edge = 1;
  } else if (p <= w + h) {
    area = w * h;
    edge = 2;
  } else if (p <= 2 * w + h) {
    area = (2 * w + h - p) * h;
    edge = 3;
  } else {
    area = 0;
    edge = 4;
  }

  return (
    <LabShell
      intro={{
        "zh-CN": "动点沿长方形四边匀速走，下方同步记录面积。注意拐点出现在哪里。",
        "zh-TW": "動點沿長方形四邊勻速走，下方同步記錄面積。注意拐點出現在哪裡。",
        en: "A point walks a rectangle's edges; area is recorded below. Watch where the corners fall.",
      }}
      readout={{
        "zh-CN": `位置 ${p.toFixed(1)}（第 ${edge} 条边）→ 面积 ${area.toFixed(1)}。`,
        "zh-TW": `位置 ${p.toFixed(1)}（第 ${edge} 條邊）→ 面積 ${area.toFixed(1)}。`,
        en: `Position ${p.toFixed(1)} (edge ${edge}) → area ${area.toFixed(1)}.`,
      }}
      reached={edge === 2}
      epiphany={{
        "zh-CN": "拐点就是真实顶点：数一数拐弯，就知道物体有几条边。",
        "zh-TW": "拐點就是真實頂點：數一數拐彎，就知道物體有幾條邊。",
        en: "A corner is a real vertex: count the bends and you know the edges.",
      }}
    >
      <div className="space-y-3">
        <LabSlider spec={{ id: "pos", label: { "zh-CN": "沿边位置", "zh-TW": "沿邊位置", en: "Position" }, min: 0, max: 14, step: 0.5, initial: 0 }} value={pos} onChange={setPos} />
        <svg viewBox="0 0 260 150" className="w-full text-[var(--foreground)]" role="img">
          <rect x={40} y={15} width={120} height={90} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
          {(() => {
            let px = 40;
            let py = 105;
            if (p <= w) {
              px = 40 + (p / w) * 120;
              py = 105;
            } else if (p <= w + h) {
              px = 160;
              py = 105 - ((p - w) / h) * 90;
            } else if (p <= 2 * w + h) {
              px = 160 - ((p - w - h) / w) * 120;
              py = 15;
            } else {
              px = 40;
              py = 15 + ((p - 2 * w - h) / h) * 90;
            }
            return (
              <>
                <rect x={40} y={15} width={Math.max(0, px - 40)} height={Math.max(0, 105 - py)} fill={BLUE} opacity={0.12} />
                <circle cx={px} cy={py} r={4.5} fill="#DC2626" />
              </>
            );
          })()}
          <polyline
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            points={Array.from({ length: 57 }, (_, i) => {
              const s = (i / 56) * perimeter;
              let a = 0;
              if (s <= w) a = s * h;
              else if (s <= w + h) a = w * h;
              else if (s <= 2 * w + h) a = (2 * w + h - s) * h;
              return `${20 + s * 14},${145 - a * 5}`;
            }).join(" ")}
          />
          <circle cx={20 + p * 14} cy={145 - area * 5} r={4} fill={"#DC2626"} />
        </svg>
        <LabDerivation
          steps={[
            { formula: "竖边：面积 = 底 × 高", substituted: edge === 1 ? `= ${w} × ${p.toFixed(1)}` : "—", result: edge === 1 ? `= ${area.toFixed(1)}` : "" },
            { formula: "横边：高锁死", substituted: edge === 2 ? `= ${w} × ${h}` : "—", result: edge === 2 ? `= ${area.toFixed(1)}` : "" },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M069 散点与趋势线 ══════════════════ */

const SCATTER = [
  [1, 2.2],
  [2, 3.1],
  [3, 2.7],
  [4, 4.4],
  [5, 4.1],
  [6, 5.6],
  [7, 5.2],
];

export function TrendLineLab() {
  const t = useTri();
  const [slope, setSlope] = useState(0);
  const [intercept, setIntercept] = useState(0);
  const ssd = SCATTER.reduce((sum, [x, y]) => sum + Math.pow(y - (slope * x + intercept), 2), 0);
  const bestSlope = 0.55;
  const bestIntercept = 1.6;
  const bestSsd = SCATTER.reduce((sum, [x, y]) => sum + Math.pow(y - (bestSlope * x + bestIntercept), 2), 0);
  const toX = (x: number) => 30 + x * 28;
  const toY = (y: number) => 120 - y * 16;

  return (
    <LabShell
      intro={{
        "zh-CN": "散点是一群数据。拖动趋势线，让所有点到线的距离平方和最小，看它能否贴上整体走向。",
        "zh-TW": "散點是一群數據。拖動趨勢線，讓所有點到線的距離平方和最小，看它能否貼上整體走向。",
        en: "Scattered data. Drag the trend line to minimise the squared distances and see if it captures the trend.",
      }}
      readout={{
        "zh-CN": `斜率 ${slope.toFixed(1)}、截距 ${intercept.toFixed(1)}：距离平方和 ${ssd.toFixed(1)}（最小约 ${bestSsd.toFixed(1)}）。`,
        "zh-TW": `斜率 ${slope.toFixed(1)}、截距 ${intercept.toFixed(1)}：距離平方和 ${ssd.toFixed(1)}（最小約 ${bestSsd.toFixed(1)}）。`,
        en: `Slope ${slope.toFixed(1)}, intercept ${intercept.toFixed(1)}: sum of squares ${ssd.toFixed(1)} (min ≈ ${bestSsd.toFixed(1)}).`,
      }}
      reached={Math.abs(slope - bestSlope) < 0.2 && Math.abs(intercept - bestIntercept) < 0.6}
      epiphany={{
        "zh-CN": "趋势线讲整体，单点只讲运气：别被极端点骗了。",
        "zh-TW": "趨勢線講整體，單點只講運氣：別被極端點騙了。",
        en: "The trend line tells the whole; a single point tells luck: don't be fooled by outliers.",
      }}
    >
      <div className="space-y-3">
        <LabSlider spec={{ id: "slope", label: { "zh-CN": "趋势线斜率", "zh-TW": "趨勢線斜率", en: "Slope" }, min: -1, max: 2, step: 0.1, initial: 0 }} value={slope} onChange={setSlope} />
        <LabSlider spec={{ id: "intercept", label: { "zh-CN": "趋势线截距", "zh-TW": "趨勢線截距", en: "Intercept" }, min: -3, max: 4, step: 0.2, initial: 0 }} value={intercept} onChange={setIntercept} />
        <svg viewBox="0 0 260 130" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={130} />
          <line x1={30} y1={120} x2={255} y2={120} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          <line x1={30} y1={0} x2={30} y2={130} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          {SCATTER.map(([x, y], i) => (
            <circle key={i} cx={toX(x)} cy={toY(y)} r={3.5} fill="currentColor" opacity={0.6} />
          ))}
          <line x1={toX(0)} y1={toY(intercept)} x2={toX(8)} y2={toY(slope * 8 + intercept)} stroke={BLUE} strokeWidth={2} />
          <line x1={toX(0)} y1={toY(bestIntercept)} x2={toX(8)} y2={toY(bestSlope * 8 + bestIntercept)} stroke="#16A34A" strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />
        </svg>
        <LabDerivation
          steps={[
            { formula: "Σ (yᵢ − (kxᵢ + b))²", substituted: `k = ${slope.toFixed(1)}, b = ${intercept.toFixed(1)}`, result: `= ${ssd.toFixed(1)}` },
            { formula: "最小二乘趋势线", result: `k ≈ ${bestSlope}, b ≈ ${bestIntercept}` },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M070 隐藏变量 ══════════════════ */

export function ConfounderLab() {
  const t = useTri();
  const [temp, setTemp] = useState(25);
  const [salesBoost, setSalesBoost] = useState(0);
  const [pinned, setPinned] = useState<"free" | "pinned">("free");
  const effectiveTemp = pinned === "pinned" ? 25 : temp;
  const iceCream = effectiveTemp + salesBoost;
  const sunburn = effectiveTemp;

  return (
    <LabShell
      intro={{
        "zh-CN": "冰激凌销量与晒伤一起涨，是冰激凌害人吗？切换“钉住气温”，再硬推销量看看。",
        "zh-TW": "冰激凌銷量與曬傷一起漲，是冰激凌害人嗎？切換「釘住氣溫」，再硬推銷量看看。",
        en: "Ice cream and sunburn rise together: is ice cream to blame? Pin the temperature, then push sales.",
      }}
      readout={{
        "zh-CN": `${pinned === "pinned" ? "气温钉在 25°C" : `气温 ${temp}°C`}：销量 ${iceCream}，晒伤 ${sunburn}。`,
        "zh-TW": `${pinned === "pinned" ? "氣溫釘在 25°C" : `氣溫 ${temp}°C`}：銷量 ${iceCream}，曬傷 ${sunburn}。`,
        en: `${pinned === "pinned" ? "Temperature pinned at 25" : `Temperature ${temp}`}: sales ${iceCream}, sunburn ${sunburn}.`,
      }}
      reached={pinned === "pinned" && salesBoost > 0}
      epiphany={{
        "zh-CN": "钉住共同推手，假因果当场断裂：相关只是结伴。",
        "zh-TW": "釘住共同推手，假因果當場斷裂：相關只是結伴。",
        en: "Pin the common driver and the false cause snaps: correlation is only company.",
      }}
    >
      <div className="space-y-3">
        <LabSlider spec={{ id: "temp", label: { "zh-CN": "气温", "zh-TW": "氣溫", en: "Temperature" }, min: 5, max: 40, step: 1, initial: 25 }} value={temp} onChange={setTemp} />
        <LabSlider spec={{ id: "boost", label: { "zh-CN": "额外推销冰激凌", "zh-TW": "額外推銷冰激凌", en: "Extra ice cream push" }, min: 0, max: 20, step: 1, initial: 0 }} value={salesBoost} onChange={setSalesBoost} />
        <LabChoice
          spec={[
            { id: "free", label: { "zh-CN": "放任变化", "zh-TW": "放任變化", en: "Let it vary" } },
            { id: "pinned", label: { "zh-CN": "钉住 25°C", "zh-TW": "釘住 25°C", en: "Pin at 25" } },
          ]}
          value={pinned}
          onChange={setPinned}
        />
        <svg viewBox="0 0 260 120" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={120} />
          <rect x={20} y={20} width={Math.min(220, iceCream * 5)} height={22} fill={BLUE} opacity={0.25} />
          <text x={24} y={35} fontSize={9} fill={BLUE}>ice cream {iceCream}</text>
          <rect x={20} y={60} width={Math.min(220, sunburn * 5)} height={22} fill="#DC2626" opacity={0.25} />
          <text x={24} y={75} fontSize={9} fill="#DC2626">sunburn {sunburn}</text>
        </svg>
        <LabDerivation
          steps={[
            { formula: "销量 = 气温 + 推销", substituted: `= ${effectiveTemp} + ${salesBoost}`, result: `= ${iceCream}` },
            { formula: "晒伤 = 气温", substituted: `= ${effectiveTemp}`, result: `= ${sunburn}` },
            { formula: "控制气温后改变销量", result: sunburn === effectiveTemp ? "晒伤不变 → 无因果" : "" },
          ]}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M071 平均数陷阱 ══════════════════ */

export function MeanMedianLab() {
  const t = useTri();
  const [outlier, setOutlier] = useState(20);
  const base = [2, 3, 3, 4, 5];
  const data = [...base, outlier];
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const sorted = [...data].sort((a, b) => a - b);
  const median = (sorted[2] + sorted[3]) / 2;
  const range = sorted[sorted.length - 1] - sorted[0];
  const toX = (v: number) => 30 + v * 8;

  return (
    <LabShell
      intro={{
        "zh-CN": "一组普通数据里混进一个极端值。拖动它，看平均数被推土机般拉动，中位数却几乎不动。",
        "zh-TW": "一組普通數據裡混進一個極端值。拖動它，看平均數被推土機般拉動，中位數卻幾乎不動。",
        en: "One extreme value among ordinary data. Drag it: the mean is bulldozed, the median barely moves.",
      }}
      readout={{
        "zh-CN": `平均数 ${mean.toFixed(1)}，中位数 ${median.toFixed(1)}，极差 ${range}。`,
        "zh-TW": `平均數 ${mean.toFixed(1)}，中位數 ${median.toFixed(1)}，極差 ${range}。`,
        en: `Mean ${mean.toFixed(1)}, median ${median.toFixed(1)}, range ${range}.`,
      }}
      reached={outlier >= 15}
      epiphany={{
        "zh-CN": "平均数讲总体，中位数讲多数，极差讲落差：三者合看才看透真实分布。",
        "zh-TW": "平均數講總體，中位數講多數，極差講落差：三者合看才看透真實分布。",
        en: "Mean for the whole, median for the many, range for the gap: together they show the real spread.",
      }}
    >
      <div className="space-y-3">
        <LabSlider spec={{ id: "outlier", label: { "zh-CN": "那个极端值", "zh-TW": "那個極端值", en: "The outlier" }, min: 5, max: 40, step: 1, initial: 20 }} value={outlier} onChange={setOutlier} />
        <svg viewBox="0 0 260 110" className="w-full text-[var(--foreground)]" role="img">
          <Grid w={260} h={110} />
          <line x1={30} y1={80} x2={255} y2={80} stroke="currentColor" strokeWidth={1} opacity={0.4} />
          {data.map((v, i) => (
            <circle key={i} cx={toX(v)} cy={60 + (i % 2) * 12} r={4} fill={i === data.length - 1 ? "#DC2626" : "currentColor"} opacity={0.8} />
          ))}
          <line x1={toX(mean)} y1={20} x2={toX(mean)} y2={95} stroke={BLUE} strokeWidth={2} />
          <text x={toX(mean)} y={15} fontSize={9} fill={BLUE} textAnchor="middle">mean</text>
          <line x1={toX(median)} y1={20} x2={toX(median)} y2={95} stroke="#16A34A" strokeWidth={2} strokeDasharray="3 3" />
          <text x={toX(median)} y={104} fontSize={9} fill="#16A34A" textAnchor="middle">median</text>
        </svg>
        <LabDerivation
          steps={[
            { formula: "平均数 = 总和 / 个数", substituted: `= ${data.reduce((a, b) => a + b, 0)} / ${data.length}`, result: `= ${mean.toFixed(2)}` },
            { formula: "中位数 = 排序后正中", result: `= ${median.toFixed(1)}` },
            { formula: "极差 = 最大 − 最小", substituted: `= ${sorted[sorted.length - 1]} − ${sorted[0]}`, result: `= ${range}` },
          ]}
        />
      </div>
    </LabShell>
  );
}
