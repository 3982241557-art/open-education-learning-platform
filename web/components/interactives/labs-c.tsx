"use client";

import { useMemo, useState } from "react";
import {
  LabShell,
  LabSlider,
  LabStepper,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 19 课互动实验 · 分册 C
 * ======================
 *
 * 013 有理数乘方 · 014 移项变号 · 015 系数化为一
 * 016 消元法 · 017 平面直角坐标系
 */

/* ══════════════════ 013 有理数乘方 · 指数折纸与倍率曲线 ══════════════════ */

export function RationalPowerLab() {
  const [base, setBase] = useState(2);
  const [exp, setExp] = useState(3);

  const value = Math.pow(base, exp);
  const signPositive = base >= 0 || exp % 2 === 0;

  const readout: Tri = {
    "zh-CN": `(${base})^${exp} = ${value.toLocaleString()}，符号为${signPositive ? "正" : "负"}。`,
    "zh-TW": `(${base})^${exp} = ${value.toLocaleString()}，符號為${signPositive ? "正" : "負"}。`,
    en: `(${base}) to the ${exp} equals ${value.toLocaleString()}, with a ${signPositive ? "positive" : "negative"} sign.`,
  };

  // 倍率曲线——每一层相对前一层。
  const layers = useMemo(() => {
    const out: number[] = [];
    let acc = 1;
    for (let i = 0; i <= Math.abs(exp); i += 1) {
      out.push(acc);
      acc *= base;
    }
    return exp >= 0 ? out : out.reverse();
  }, [base, exp]);

  const maxAbs = Math.max(...layers.map((v) => Math.abs(v)), 1);

  return (
    <LabShell
      intro={{
        "zh-CN": "调节底数与指数，看每一层乘方如何一层层放大。",
        "zh-TW": "調節底數與指數，看每一層乘方如何一層層放大。",
        en: "Tune the base and the exponent, and watch each layer of powers magnify the one before it.",
      }}
      readout={readout}
      reached={Math.abs(exp) >= 4}
      epiphany={{
        "zh-CN":
          "底数的符号决定起始方向，指数的奇偶决定最终符号。两层判断缺一不可。",
        "zh-TW":
          "底數的符號決定起始方向，指數的奇偶決定最終符號。兩層判斷缺一不可。",
        en:
          "The sign of the base sets the starting direction and the parity of the exponent settles the final sign. Both judgments are needed.",
      }}
    >
      <div className="space-y-4">
        {/* 倍率条 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <p className="mb-2 text-[10px] text-[var(--muted-foreground)]">
            逐层倍率
          </p>
          <div className="flex h-20 items-end gap-1">
            {layers.map((v, i) => {
              const h = (Math.abs(v) / maxAbs) * 100;
              return (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <span className="font-mono text-[8.5px] text-[var(--muted-foreground)]">
                    {Number.isFinite(v) ? v.toFixed(0) : "∞"}
                  </span>
                  <div
                    className={
                      v >= 0
                        ? "w-full rounded-t-sm bg-[#1D4ED8]/70"
                        : "w-full rounded-b-sm bg-[#C59B38]/70"
                    }
                    style={{ height: `${Math.max(3, h)}%` }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <LabStepper
          spec={{
            id: "base",
            label: { "zh-CN": "底数", "zh-TW": "底數", en: "Base" },
            min: -4,
            max: 6,
            step: 1,
            initial: 2,
          }}
          value={base}
          onChange={setBase}
        />
        <LabStepper
          spec={{
            id: "exp",
            label: { "zh-CN": "指数", "zh-TW": "指數", en: "Exponent" },
            min: 0,
            max: 8,
            step: 1,
            initial: 3,
          }}
          value={exp}
          onChange={setExp}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 014 移项变号 · 跨过等号的代价 ══════════════════ */

export function MovingTermsLab() {
  const [x, setX] = useState(4);
  const [constant, setConstant] = useState(3);

  // 原方程：2x + 3 = 11
  const left = 2 * x + constant;
  const right = 2 * 5 + constant;

  const solved = left === right;

  const readout: Tri = {
    "zh-CN": `左边 = ${left}，右边 = ${right}。${solved ? "天平水平，x = 5。" : "天平倾斜，需要调整 x 或常数项。"}`,
    "zh-TW": `左邊 = ${left}，右邊 = ${right}。${solved ? "天平水平，x = 5。" : "天平傾斜，需要調整 x 或常數項。"}`,
    en: `The left side is ${left} and the right side is ${right}. ${solved ? "The beam is level at x equals 5." : "The beam is tilted; adjust x or the constant."}`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "在天平上把常数项搬到另一边，看秤杆如何倾斜，符号又如何随之翻转。",
        "zh-TW": "在天平上把常數項搬到另一邊，看秤桿如何傾斜，符號又如何隨之翻轉。",
        en: "Carry a constant term to the other pan and watch the beam tilt while the sign flips with it.",
      }}
      readout={readout}
      reached={solved}
      epiphany={{
        "zh-CN":
          "搬动砝码改变了配平，秤杆一端下沉。让它重新水平，就必须改变另一端的重量，这就是变号的来源。",
        "zh-TW":
          "搬動砝碼改變了配平，秤桿一端下沉。讓它重新水平，就必須改變另一端的重量，這就是變號的來源。",
        en:
          "Moving the weight disturbs the balance and one end sinks. Restoring the level demands a different weight on the other side, and that is where the sign change comes from.",
      }}
    >
      <div className="space-y-4">
        {/* 天平 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-5">
          <div className="flex items-end justify-center gap-3">
            <div className="flex w-28 flex-col items-center">
              <div className="flex h-14 w-full items-end justify-center gap-1 rounded-t-lg border border-b-0 border-[var(--border)] bg-[var(--card)] px-1.5 pb-1.5">
                <span className="rounded-sm bg-[#1D4ED8]/70 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  2x
                </span>
                <span className="rounded-sm bg-[#60A5FA]/70 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  +{constant}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--foreground)]">
                = {left}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div
                className={`h-px w-20 bg-[var(--foreground)] transition-transform ${
                  left > right ? "-rotate-2" : left < right ? "rotate-2" : ""
                }`}
              />
              <div className="h-0 w-0 border-t-4 border-r-4 border-l-4 border-t-[var(--foreground)] border-r-transparent border-l-transparent" />
            </div>
            <div className="flex w-28 flex-col items-center">
              <div className="flex h-14 w-full items-end justify-center gap-1 rounded-t-lg border border-b-0 border-[var(--border)] bg-[var(--card)] px-1.5 pb-1.5">
                <span className="rounded-sm bg-[#1D4ED8]/70 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  2·5
                </span>
                <span className="rounded-sm bg-[#60A5FA]/70 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  +{constant}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--foreground)]">
                = {right}
              </p>
            </div>
          </div>
        </div>

        {/* 移项后的式子 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3">
          <p className="text-[10px] text-[var(--muted-foreground)]">
            把常数项移到右边
          </p>
          <p className="mt-1 font-mono text-[12.5px] text-[var(--foreground)]">
            2x = 2·5 − {constant} = {2 * 5 - constant}
          </p>
          <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">
            常数项换了位置，符号也随之翻转。
          </p>
        </div>

        <LabStepper
          spec={{
            id: "x",
            label: { "zh-CN": "左边 x 的取值", "zh-TW": "左邊 x 的取值", en: "Value of x on the left" },
            min: 0,
            max: 10,
            step: 1,
            initial: 4,
          }}
          value={x}
          onChange={setX}
        />
        <LabStepper
          spec={{
            id: "const",
            label: { "zh-CN": "常数项", "zh-TW": "常數項", en: "Constant term" },
            min: 0,
            max: 9,
            step: 1,
            initial: 3,
          }}
          value={constant}
          onChange={setConstant}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 015 系数化为一 · 剥掉伪装 ══════════════════ */

export function NormalizeCoefficientLab() {
  const [coefficient, setCoefficient] = useState(5);
  const [rhs, setRhs] = useState(20);

  const x = coefficient === 0 ? 0 : rhs / coefficient;

  const readout: Tri = {
    "zh-CN": `${coefficient}x = ${rhs}，两边同除以 ${coefficient}，得到 x = ${x}。`,
    "zh-TW": `${coefficient}x = ${rhs}，兩邊同除以 ${coefficient}，得到 x = ${x}。`,
    en: `${coefficient}x equals ${rhs}. Dividing both sides by ${coefficient} gives x equals ${x}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节系数与右端，看未知数前面的伪装如何被剥掉。",
        "zh-TW": "調節係數與右端，看未知數前面的偽裝如何被剝掉。",
        en: "Adjust the coefficient and the right-hand side, and watch the disguise in front of the unknown come off.",
      }}
      readout={readout}
      reached={coefficient !== 1 && coefficient !== 0}
      epiphany={{
        "zh-CN":
          "系数是未知数外面的外壳。剥掉它，真实的消耗立刻显形，后续步骤也随之可预期。",
        "zh-TW":
          "係數是未知數外面的外殼。剝掉它，真實的消耗立刻顯形，後續步驟也隨之可預期。",
        en:
          "A coefficient is a shell around the unknown. Peel it away and the true cost shows at once, and the steps that follow become predictable.",
      }}
    >
      <div className="space-y-4">
        {/* 剥壳可视化 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-5">
          <div className="flex items-center justify-center gap-2">
            <span className="rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[13px] text-[var(--muted-foreground)]">
              {coefficient}
            </span>
            <span className="text-[var(--muted-foreground)]">×</span>
            <span className="rounded-md border-2 border-[#1D4ED8] bg-[var(--card)] px-3 py-1.5 font-mono text-[13px] font-semibold text-[var(--primary)]">
              x
            </span>
            <span className="text-[var(--muted-foreground)]">=</span>
            <span className="rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[13px] text-[var(--foreground)]">
              {rhs}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[var(--muted-foreground)]">
            <span>÷ {coefficient}</span>
            <span className="h-px w-10 bg-[var(--border)]" />
            <span>÷ {coefficient}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[13px] text-[var(--muted-foreground)]">
              1
            </span>
            <span className="text-[var(--muted-foreground)]">×</span>
            <span className="rounded-md border-2 border-[#1D4ED8] bg-[var(--card)] px-3 py-1.5 font-mono text-[13px] font-semibold text-[var(--primary)]">
              x
            </span>
            <span className="text-[var(--muted-foreground)]">=</span>
            <span className="rounded-md border-2 border-[#1D4ED8] bg-[var(--card)] px-3 py-1.5 font-mono text-[13px] font-semibold text-[var(--primary)]">
              {Number.isInteger(x) ? x : x.toFixed(2)}
            </span>
          </div>
        </div>

        <LabStepper
          spec={{
            id: "coef",
            label: { "zh-CN": "系数", "zh-TW": "係數", en: "Coefficient" },
            min: 1,
            max: 12,
            step: 1,
            initial: 5,
          }}
          value={coefficient}
          onChange={setCoefficient}
        />
        <LabStepper
          spec={{
            id: "rhs",
            label: { "zh-CN": "右端数值", "zh-TW": "右端數值", en: "Right-hand side" },
            min: 1,
            max: 40,
            step: 1,
            initial: 20,
          }}
          value={rhs}
          onChange={setRhs}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 016 消元法 · 系数同步消元 ══════════════════ */

export function EliminationLab() {
  const [x, setX] = useState(3);
  const [y, setY] = useState(2);

  // 方程组：a1·x + b1·y = c1,  a2·x + b2·y = c2
  const a1 = 2;
  const b1 = 1;
  const c1 = 2 * x + y;
  const a2 = 1;
  const b2 = 1;
  const c2 = x + y;

  // 相减消元：(a1 - a2)x = c1 - c2
  const diff = c1 - c2;
  const diffX = a1 - a2;

  const readout: Tri = {
    "zh-CN": `两式相减：(${a1} − ${a2})x = ${c1} − ${c2}，即 ${diffX}x = ${diff}，得 x = ${diffX !== 0 ? diff / diffX : "—"}。`,
    "zh-TW": `兩式相減：(${a1} − ${a2})x = ${c1} − ${c2}，即 ${diffX}x = ${diff}，得 x = ${diffX !== 0 ? diff / diffX : "—"}。`,
    en: `Subtracting the equations gives ${diffX}x equals ${diff}, so x equals ${diffX !== 0 ? diff / diffX : "an undetermined value"}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节两个方程的未知数取值，看相减时未知数如何被整齐消去。",
        "zh-TW": "調節兩個方程的未知數取值，看相減時未知數如何被整齊消去。",
        en: "Adjust the unknowns in both equations and watch the variable cancel cleanly under subtraction.",
      }}
      readout={readout}
      reached={x === 3 && y === 2}
      epiphany={{
        "zh-CN":
          "两式的 x 系数相同，相减时正好抵消。消元把二元纠缠降成一次方程。",
        "zh-TW":
          "兩式的 x 係數相同，相減時正好抵消。消元把二元糾纏降成一次方程。",
        en:
          "Both equations carry the same coefficient for x, so subtraction cancels it exactly. Elimination reduces a tangled pair to one equation.",
      }}
    >
      <div className="space-y-4">
        {/* 两个方程 */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3">
            <p className="text-[10px] text-[var(--muted-foreground)]">方程一</p>
            <p className="mt-1 font-mono text-[12px] text-[var(--foreground)]">
              {a1}x + {b1}y = {c1}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3">
            <p className="text-[10px] text-[var(--muted-foreground)]">方程二</p>
            <p className="mt-1 font-mono text-[12px] text-[var(--foreground)]">
              {a2}x + {b2}y = {c2}
            </p>
          </div>
        </div>

        {/* 消元过程 */}
        <div className="rounded-lg border border-[#1D4ED8]/30 bg-[#1D4ED8]/6 px-3 py-3">
          <p className="text-[10px] font-medium tracking-[0.12em] text-[var(--primary)] uppercase">
            相减消元
          </p>
          <p className="mt-1.5 font-mono text-[12.5px] text-[var(--foreground)]">
            ({a1}x + {b1}y) − ({a2}x + {b2}y) = {c1} − {c2}
          </p>
          <p className="mt-1 font-mono text-[12.5px] text-[var(--foreground)]">
            {diffX}x + 0·y = {diff}
          </p>
          <p className="mt-1 font-mono text-[12.5px] font-semibold text-[var(--primary)]">
            x = {diffX !== 0 ? diff / diffX : "—"}
          </p>
        </div>

        <LabStepper
          spec={{
            id: "x",
            label: { "zh-CN": "x 的取值", "zh-TW": "x 的取值", en: "Value of x" },
            min: -3,
            max: 8,
            step: 1,
            initial: 3,
          }}
          value={x}
          onChange={setX}
        />
        <LabStepper
          spec={{
            id: "y",
            label: { "zh-CN": "y 的取值", "zh-TW": "y 的取值", en: "Value of y" },
            min: -3,
            max: 8,
            step: 1,
            initial: 2,
          }}
          value={y}
          onChange={setY}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 017 平面直角坐标系 · 四象限拖点 ══════════════════ */

export function CartesianLab() {
  const [px, setPx] = useState(3);
  const [py, setPy] = useState(2);

  const quadrant = useMemo(() => {
    if (px === 0 && py === 0) return "原点";
    if (px > 0 && py > 0) return "第一象限";
    if (px < 0 && py > 0) return "第二象限";
    if (px < 0 && py < 0) return "第三象限";
    if (px > 0 && py < 0) return "第四象限";
    return "坐标轴上";
  }, [px, py]);

  const quadrantEn = useMemo(() => {
    if (px === 0 && py === 0) return "the origin";
    if (px > 0 && py > 0) return "the first quadrant";
    if (px < 0 && py > 0) return "the second quadrant";
    if (px < 0 && py < 0) return "the third quadrant";
    if (px > 0 && py < 0) return "the fourth quadrant";
    return "on an axis";
  }, [px, py]);

  const readout: Tri = {
    "zh-CN": `点 P(${px}, ${py})，位于${quadrant}。到原点距离 ${Math.sqrt(px * px + py * py).toFixed(2)}。`,
    "zh-TW": `點 P(${px}, ${py})，位於${quadrant}。到原點距離 ${Math.sqrt(px * px + py * py).toFixed(2)}。`,
    en: `The point P(${px}, ${py}) lies in ${quadrantEn}, at a distance of ${Math.sqrt(px * px + py * py).toFixed(2)} from the origin.`,
  };

  const scale = 26;
  const cx = 130;
  const cy = 130;

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动点 P 穿越四象限，实时读出它的双重坐标与到原点的距离。",
        "zh-TW": "拖動點 P 穿越四象限，即時讀出它的雙重座標與到原點的距離。",
        en: "Drag the point P across all four quadrants and read its two coordinates and its distance from the origin at once.",
      }}
      readout={readout}
      reached={px < 0 && py > 0}
      epiphany={{
        "zh-CN":
          "横向量一次、纵向量一次，两个数字共同锁定一个位置。符号组合直接对应象限。",
        "zh-TW":
          "橫向量一次、縱向量一次，兩個數字共同鎖定一個位置。符號組合直接對應象限。",
        en:
          "Measure once across and once up, and two numbers together lock a position. The pair of signs maps straight onto the quadrant.",
      }}
    >
      <div className="space-y-4">
        {/* 坐标系 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <svg viewBox="0 0 260 260" className="mx-auto w-full max-w-[280px]">
            {/* 网格 */}
            {Array.from({ length: 11 }, (_, i) => i - 5).map((v) => (
              <g key={v}>
                <line
                  x1={cx + v * scale}
                  y1="10"
                  x2={cx + v * scale}
                  y2="250"
                  stroke="currentColor"
                  className="text-[var(--border)]"
                  strokeWidth="0.6"
                />
                <line
                  x1="10"
                  y1={cy - v * scale}
                  x2="250"
                  y2={cy - v * scale}
                  stroke="currentColor"
                  className="text-[var(--border)]"
                  strokeWidth="0.6"
                />
              </g>
            ))}
            {/* 轴 */}
            <line
              x1="10"
              y1={cy}
              x2="250"
              y2={cy}
              stroke="currentColor"
              className="text-[var(--muted-foreground)]"
              strokeWidth="1.2"
            />
            <line
              x1={cx}
              y1="10"
              x2={cx}
              y2="250"
              stroke="currentColor"
              className="text-[var(--muted-foreground)]"
              strokeWidth="1.2"
            />
            {/* 虚线投影 */}
            <line
              x1={cx + px * scale}
              y1={cy}
              x2={cx + px * scale}
              y2={cy - py * scale}
              stroke="#1D4ED8"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <line
              x1={cx}
              y1={cy - py * scale}
              x2={cx + px * scale}
              y2={cy - py * scale}
              stroke="#1D4ED8"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            {/* 点 */}
            <circle
              cx={cx + px * scale}
              cy={cy - py * scale}
              r="6"
              className="fill-[#1D4ED8]"
            />
            <text
              x={cx + px * scale + 10}
              y={cy - py * scale - 8}
              className="fill-[var(--foreground)] text-[11px]"
            >
              P({px}, {py})
            </text>
          </svg>
        </div>

        <LabStepper
          spec={{
            id: "px",
            label: { "zh-CN": "横坐标 x", "zh-TW": "橫座標 x", en: "First coordinate x" },
            min: -5,
            max: 5,
            step: 1,
            initial: 3,
          }}
          value={px}
          onChange={setPx}
        />
        <LabStepper
          spec={{
            id: "py",
            label: { "zh-CN": "纵坐标 y", "zh-TW": "縱座標 y", en: "Second coordinate y" },
            min: -5,
            max: 5,
            step: 1,
            initial: 2,
          }}
          value={py}
          onChange={setPy}
        />
      </div>
    </LabShell>
  );
}
