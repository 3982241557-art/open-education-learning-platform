"use client";

import { useMemo, useState } from "react";
import {
  LabChoice,
  LabScale,
  LabShell,
  LabSlider,
  LabStepper,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 19 课互动实验 · 分册 B
 * ======================
 *
 * 006 科学计数法 · 007 质因数分解 · 009 最小公倍数 · 010 纳什均衡
 * 011 等式 · 012 配方法
 */

/* ══════════════════ 006 科学计数法 · 数量级标尺 ══════════════════ */

export function ScientificNotationLab() {
  const [exponent, setExponent] = useState(3);
  const [mantissa, setMantissa] = useState(1.5);

  const value = mantissa * Math.pow(10, exponent);
  const neighbor = 1.5 * Math.pow(10, exponent - 1);

  const readout: Tri = {
    "zh-CN": `${mantissa} × 10^${exponent} = ${value.toLocaleString()}，比小一级的 ${neighbor.toLocaleString()} 大 ${(value / neighbor).toFixed(1)} 倍。`,
    "zh-TW": `${mantissa} × 10^${exponent} = ${value.toLocaleString()}，比小一級的 ${neighbor.toLocaleString()} 大 ${(value / neighbor).toFixed(1)} 倍。`,
    en: `${mantissa} times ten to the ${exponent} equals ${value.toLocaleString()}, which is ${(value / neighbor).toFixed(1)} times the next level down, ${neighbor.toLocaleString()}.`,
  };

  // 标尺：以当前数量级为中心的若干级。
  const scale = useMemo(() => {
    const out: { label: string; active: boolean }[] = [];
    for (let e = exponent - 2; e <= exponent + 2; e += 1) {
      out.push({
        label: `10^${e}`,
        active: e === exponent,
      });
    }
    return out;
  }, [exponent]);

  return (
    <LabShell
      intro={{
        "zh-CN": "调节幂次与系数，看庞大基数被压成一个小指数后数量级如何对比。",
        "zh-TW": "調節冪次與係數，看龐大基數被壓成一個小指數後數量級如何對比。",
        en: "Adjust the exponent and the mantissa, and watch a huge base compress into a small exponent and become comparable.",
      }}
      readout={readout}
      reached={Math.abs(exponent) >= 5}
      epiphany={{
        "zh-CN":
          "指数每加一，数量级就乘十。尺度一旦压平，判断反而变得直观。",
        "zh-TW":
          "指數每加一，數量級就乘十。尺度一旦壓平，判斷反而變得直觀。",
        en:
          "Each step up in the exponent multiplies the magnitude by ten. Once the scale is flattened, judgement becomes immediate.",
      }}
    >
      <div className="space-y-4">
        <LabScale segments={scale} />

        <LabSlider
          spec={{
            id: "exp",
            label: { "zh-CN": "指数", "zh-TW": "指數", en: "Exponent" },
            min: -6,
            max: 12,
            step: 1,
            initial: 3,
          }}
          value={exponent}
          onChange={setExponent}
        />
        <LabSlider
          spec={{
            id: "mant",
            label: { "zh-CN": "系数", "zh-TW": "係數", en: "Mantissa" },
            min: 1,
            max: 9.9,
            step: 0.1,
            initial: 1.5,
          }}
          value={mantissa}
          onChange={setMantissa}
        />

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5">
          <p className="text-[10px] text-[var(--muted-foreground)]">展开</p>
          <p className="mt-0.5 font-mono text-[13px] break-all text-[var(--foreground)]">
            {value.toLocaleString()}
          </p>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ 007 质因数分解 · 因子树拆分器 ══════════════════ */

/** 拆分树的一个节点。 */
interface FactorNode {
  value: number;
  children: FactorNode[] | null;
}

export function PrimeFactorLab() {
  const [number, setNumber] = useState(60);

  /** 把一个数拆成质因数。 */
  const factor = (n: number): number[] => {
    const out: number[] = [];
    let rest = n;
    for (let d = 2; d * d <= rest; d += 1) {
      while (rest % d === 0) {
        out.push(d);
        rest /= d;
      }
    }
    if (rest > 1) out.push(rest);
    return out;
  };

  const primes = factor(number);
  const tree = useMemo(() => {
    const build = (n: number, depth: number): FactorNode => {
      if (depth > 4) return { value: n, children: null };
      const ps = factor(n);
      if (ps.length <= 1 || n <= 1) return { value: n, children: null };
      // 逐个剥出最小质因数。
      const rest = n / ps[0];
      return {
        value: n,
        children: [build(ps[0], depth + 1), build(rest, depth + 1)],
      };
    };
    return number > 1 ? build(number, 0) : null;
  }, [number]);
  const isPrime = primes.length === 1 && primes[0] === number;

  const readout: Tri = {
    "zh-CN": isPrime
      ? `${number} 是质数，无法再分解。`
      : `${number} = ${primes.join(" × ")}，共 ${primes.length} 个质因数。`,
    "zh-TW": isPrime
      ? `${number} 是質數，無法再分解。`
      : `${number} = ${primes.join(" × ")}，共 ${primes.length} 個質因數。`,
    en: isPrime
      ? `${number} is prime and cannot be taken apart further.`
      : `${number} equals ${primes.join(" times ")}, giving ${primes.length} prime factors.`,
  };

  const renderNode = (node: FactorNode, depth = 0) => {
    const isLeaf = !node.children;
    return (
      <div key={`${node.value}-${depth}`} className="flex flex-col items-center">
        <div
          className={
            isLeaf
              ? "rounded-md border border-[#1D4ED8] bg-[#1D4ED8]/12 px-2.5 py-1 font-mono text-[11px] text-[var(--primary)]"
              : "rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)]"
          }
        >
          {node.value}
        </div>
        {node.children ? (
          <div className="mt-1 flex items-start gap-4">
            {node.children.map((child, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="h-3 w-px bg-[var(--border)]" />
                {renderNode(child, depth + 1)}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "输入一个合数，逐层拆解直到不可再分的质数原子。",
        "zh-TW": "輸入一個合數，逐層拆解直到不可再分的質數原子。",
        en: "Enter a composite and take it apart layer by layer until you reach indivisible prime atoms.",
      }}
      readout={readout}
      reached={primes.length >= 2}
      epiphany={{
        "zh-CN":
          "每个数都只有唯一的质因数分解。拆到原子层，比较与配对才有依据。",
        "zh-TW":
          "每個數都只有唯一的質因數分解。拆到原子層，比較與配對才有依據。",
        en:
          "Every number has exactly one prime factorisation. Only at the atomic level do comparisons and pairings find their footing.",
      }}
    >
      <div className="space-y-4">
        {/* 数字输入 */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={999}
            value={number}
            onChange={(event) =>
              setNumber(Math.max(1, Math.min(999, Number(event.target.value) || 1)))
            }
            className="h-9 w-28 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 font-mono text-[13px] text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />
          <span className="text-[11.5px] text-[var(--muted-foreground)]">
            换一个数试试
          </span>
        </div>

        {/* 因子树 */}
        <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <div className="flex min-w-max justify-center">
            {tree ? renderNode(tree) : null}
          </div>
        </div>

        {/* 质因数条 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3">
          <p className="text-[10px] text-[var(--muted-foreground)]">
            质因数原子（按重数计）
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {primes.length === 0 ? (
              <span className="text-[12px] text-[var(--muted-foreground)]">
                —
              </span>
            ) : (
              primes.map((p, i) => (
                <span
                  key={i}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1D4ED8] font-mono text-[11px] text-white"
                >
                  {p}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ 009 最小公倍数 · 双周期波峰 ══════════════════ */

export function LcmLab() {
  const [a, setA] = useState(6);
  const [b, setB] = useState(4);

  const gcd = (x: number, y: number): number =>
    y === 0 ? x : gcd(y, x % y);
  /* ⛔ gcd 为 0 只会发生在两者都为 0 时——此时 lcm 定义为 0，不能除以零。 */
  const lcm = (x: number, y: number) => {
    const g = gcd(x, y);
    return g === 0 ? 0 : (x * y) / g;
  };
  const common = lcm(a, b);

  // 找两个周期共同的波峰位置。
  const peaksA = useMemo(() => {
    const out: number[] = [];
    for (let i = a; i <= common; i += a) out.push(i);
    return out;
  }, [a, common]);
  const peaksB = useMemo(() => {
    const out: number[] = [];
    for (let i = b; i <= common; i += b) out.push(i);
    return out;
  }, [b, common]);
  const shared = peaksA.filter((p) => peaksB.includes(p));

  const readout: Tri = {
    "zh-CN": `周期 ${a} 与 ${b}，在第 ${shared.join("、")} 时刻同时到达波峰。最小公倍数是 ${common}。`,
    "zh-TW": `週期 ${a} 與 ${b}，在第 ${shared.join("、")} 時刻同時到達波峰。最小公倍數是 ${common}。`,
    en: `Cycles of ${a} and ${b} crest together at ${shared.join(" and ")}. The least common multiple is ${common}.`,
  };

  const slots = Math.max(common, 24);

  return (
    <LabShell
      intro={{
        "zh-CN": "调节两个周期，观察波峰何时自发对齐。",
        "zh-TW": "調節兩個週期，觀察波峰何時自發對齊。",
        en: "Tune two cycles and watch their crests fall into step on their own.",
      }}
      readout={readout}
      reached={shared.length > 1}
      epiphany={{
        "zh-CN":
          "同步不要求彼此变速，只要求在公共周期的整数倍处相遇。各自的节奏得以保留。",
        "zh-TW":
          "同步不要求彼此變速，只要求在公共週期的整數倍處相遇。各自的節奏得以保留。",
        en:
          "Synchronisation asks no change of speed, only a meeting at an integer multiple of the shared period. Each side keeps its own rhythm.",
      }}
    >
      <div className="space-y-4">
        {/* 波峰时间轴 */}
        <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <div className="relative min-w-[420px]">
            {Array.from({ length: slots }, (_, i) => i + 1).map((slot) => {
              const inA = peaksA.includes(slot);
              const inB = peaksB.includes(slot);
              const both = inA && inB;
              return (
                <div
                  key={slot}
                  className="absolute -translate-x-1/2 text-center"
                  style={{ left: `${((slot - 1) / (slots - 1)) * 100}%` }}
                >
                  <div
                    className={
                      both
                        ? "mx-auto h-2.5 w-2.5 rounded-full bg-[#1D4ED8]"
                        : inA
                          ? "mx-auto h-2 w-2 rounded-full bg-[#1D4ED8]/45"
                          : inB
                            ? "mx-auto h-2 w-2 rounded-full bg-[#60A5FA]/60"
                            : "mx-auto h-1 w-1 rounded-full bg-[var(--border)]"
                    }
                  />
                </div>
              );
            })}
            {/* 基线 */}
            <div className="h-8 w-full" />
            <div className="-mt-6 flex justify-between font-mono text-[9px] text-[var(--muted-foreground)]">
              <span>1</span>
              <span>{slots}</span>
            </div>
          </div>
          <div className="mt-3 flex gap-4 text-[10.5px]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1D4ED8]/45" />
              周期 {a}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#60A5FA]/60" />
              周期 {b}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1D4ED8]" />
              同时
            </span>
          </div>
        </div>

        <LabStepper
          spec={{
            id: "a",
            label: { "zh-CN": "周期 A", "zh-TW": "週期 A", en: "Cycle A" },
            min: 2,
            max: 12,
            step: 1,
            initial: 6,
          }}
          value={a}
          onChange={setA}
        />
        <LabStepper
          spec={{
            id: "b",
            label: { "zh-CN": "周期 B", "zh-TW": "週期 B", en: "Cycle B" },
            min: 2,
            max: 12,
            step: 1,
            initial: 4,
          }}
          value={b}
          onChange={setB}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 010 纳什均衡 · 2×2 收益矩阵 ══════════════════ */

export function NashLab() {
  const [rowChoice, setRowChoice] = useState<"C" | "D" | null>(null);
  const [colChoice, setColChoice] = useState<"C" | "D" | null>(null);

  /**
   * 收益矩阵。
   *
   * 每一格是 ``[行玩家收益, 列玩家收益]``。
   */
  const MATRIX: Record<string, Record<string, [number, number]>> = {
    C: { C: [3, 3], D: [0, 5] },
    D: { C: [5, 0], D: [1, 1] },
  };

  /**
   * 找出纳什均衡——双方都无法单方面改善的位置。
   */
  const equilibria = useMemo(() => {
    const cells: string[] = [];
    for (const r of ["C", "D"] as const) {
      for (const c of ["C", "D"] as const) {
        const [rowPay, colPay] = MATRIX[r][c];
        // 行玩家能否单方面改进。
        const altRow = r === "C" ? "D" : "C";
        const rowCanImprove = MATRIX[altRow][c][0] > rowPay;
        const altCol = c === "C" ? "D" : "C";
        const colCanImprove = MATRIX[r][altCol][1] > colPay;
        if (!rowCanImprove && !colCanImprove) cells.push(`${r}${c}`);
      }
    }
    return cells;
  }, []);

  const currentCell =
    rowChoice && colChoice ? MATRIX[rowChoice][colChoice] : null;

  const isEquilibrium =
    rowChoice && colChoice && equilibria.includes(`${rowChoice}${colChoice}`);

  const readout: Tri = {
    "zh-CN": rowChoice && colChoice
      ? `行方选 ${rowChoice === "C" ? "合作" : "背叛"}，列方选 ${colChoice === "C" ? "合作" : "背叛"}，收益为 (${currentCell?.[0]}, ${currentCell?.[1]})。${isEquilibrium ? "这是一个纳什均衡。" : "任一方单独改变都能更好，所以这里不是均衡。"}`
      : "请让两位玩家各自做出选择。",
    "zh-TW": rowChoice && colChoice
      ? `行方選 ${rowChoice === "C" ? "合作" : "背叛"}，列方選 ${colChoice === "C" ? "合作" : "背叛"}，收益為 (${currentCell?.[0]}, ${currentCell?.[1]})。${isEquilibrium ? "這是一個納什均衡。" : "任一方單獨改變都能更好，所以這裡不是均衡。"}`
      : "請讓兩位玩家各自做出選擇。",
    en: rowChoice && colChoice
      ? `The row player chose ${rowChoice === "C" ? "cooperate" : "defect"} and the column player chose ${colChoice === "C" ? "cooperate" : "defect"}, giving payoffs (${currentCell?.[0]}, ${currentCell?.[1]}). ${isEquilibrium ? "This is a Nash equilibrium." : "Either side would do better alone, so this cell is not an equilibrium."}`
      : "Let each player make a choice.",
  };

  const label = (v: string) => (v === "C" ? "合作" : "背叛");

  return (
    <LabShell
      intro={{
        "zh-CN": "让两位玩家各自选择合作或背叛，实时读出双方收益与均衡状态。",
        "zh-TW": "讓兩位玩家各自選擇合作或背叛，即時讀出雙方收益與均衡狀態。",
        en: "Let each of the two players choose to cooperate or defect, and read off the payoffs and the equilibrium status at once.",
      }}
      readout={readout}
      reached={Boolean(isEquilibrium)}
      epiphany={{
        "zh-CN": isEquilibrium
          ? "双方都无法单方面改善，这个格子就是纳什均衡。理性并不自动带来好结果。"
          : "试着找找那个双方都无法单方面改善的格子。",
        "zh-TW": isEquilibrium
          ? "雙方都無法單方面改善，這個格子就是納什均衡。理性並不自動帶來好結果。"
          : "試著找找那個雙方都無法單方面改善的格子。",
        en: isEquilibrium
          ? "Neither side can improve alone, and this cell is the Nash equilibrium. Rationality does not by itself produce good outcomes."
          : "Try to find the cell where neither side can improve alone.",
      }}
    >
      <div className="space-y-4">
        {/* 矩阵 */}
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-1 text-center">
            <thead>
              <tr>
                <th className="w-16" />
                <th className="text-[10.5px] font-normal text-[var(--muted-foreground)]">
                  列方 合作
                </th>
                <th className="text-[10.5px] font-normal text-[var(--muted-foreground)]">
                  列方 背叛
                </th>
              </tr>
            </thead>
            <tbody>
              {(["C", "D"] as const).map((r) => (
                <tr key={r}>
                  <th className="pr-1 text-right text-[10.5px] font-normal text-[var(--muted-foreground)]">
                    行方 {label(r)}
                  </th>
                  {(["C", "D"] as const).map((c) => {
                    const active = rowChoice === r && colChoice === c;
                    const eq = equilibria.includes(`${r}${c}`);
                    return (
                      <td key={c}>
                        <button
                          type="button"
                          onClick={() => {
                            setRowChoice(r);
                            setColChoice(c);
                          }}
                          className={
                            active
                              ? "w-full rounded-lg border-2 border-[#1D4ED8] bg-[#1D4ED8]/14 px-2 py-3 transition-colors"
                              : eq
                                ? "w-full rounded-lg border border-dashed border-[#1D4ED8]/55 bg-[var(--background)] px-2 py-3 transition-colors hover:border-[#1D4ED8]"
                                : "w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-3 transition-colors hover:border-[var(--primary)]"
                          }
                        >
                          <span className="block font-mono text-[12.5px] font-semibold text-[var(--foreground)]">
                            {MATRIX[r][c][0]}, {MATRIX[r][c][1]}
                          </span>
                          {eq ? (
                            <span className="mt-0.5 block text-[9px] text-[#1D4ED8]">
                              均衡
                            </span>
                          ) : null}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 双方独立选择 */}
        <div className="grid grid-cols-2 gap-3">
          <LabChoice
            spec={[
              { id: "C", label: { "zh-CN": "行方合作", "zh-TW": "行方合作", en: "Row cooperates" } },
              { id: "D", label: { "zh-CN": "行方背叛", "zh-TW": "行方背叛", en: "Row defects" } },
            ]}
            value={rowChoice}
            onChange={(v) => setRowChoice(v)}
          />
          <LabChoice
            spec={[
              { id: "C", label: { "zh-CN": "列方合作", "zh-TW": "列方合作", en: "Column cooperates" } },
              { id: "D", label: { "zh-CN": "列方背叛", "zh-TW": "列方背叛", en: "Column defects" } },
            ]}
            value={colChoice}
            onChange={(v) => setColChoice(v)}
          />
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ 011 等式 · 天平实验室 ══════════════════ */

export function EquationScaleLab() {
  const [leftX, setLeftX] = useState(2);
  const [rightConst, setRightConst] = useState(7);

  const left = 3 * leftX + 5;
  const right = rightConst;
  const balanced = left === right;

  const readout: Tri = {
    "zh-CN": `左盘 ${left}，右盘 ${right}。${balanced ? "天平水平。" : `左盘${left > right ? "偏重" : "偏轻"} ${Math.abs(left - right)}。`}`,
    "zh-TW": `左盤 ${left}，右盤 ${right}。${balanced ? "天平水平。" : `左盤${left > right ? "偏重" : "偏輕"} ${Math.abs(left - right)}。`}`,
    en: `The left pan holds ${left} and the right holds ${right}. ${balanced ? "The beam is level." : `The left side is ${left > right ? "heavier" : "lighter"} by ${Math.abs(left - right)}.`}`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节天平两端的重量，找出让等式成立的平衡点。",
        "zh-TW": "調節天平兩端的重量，找出讓等式成立的平衡點。",
        en: "Adjust the load on both pans and find the point where the equation balances.",
      }}
      readout={readout}
      reached={balanced}
      epiphany={{
        "zh-CN": balanced
          ? "两边数值相等，天平水平。这个平衡点就是方程的解。"
          : "调整一端的砝码，直到秤杆水平。",
        "zh-TW": balanced
          ? "兩邊數值相等，天平水平。這個平衡點就是方程的解。"
          : "調整一端的砝碼，直到秤桿水平。",
        en: balanced
          ? "Both sides carry the same value and the beam is level. That balance point is the solution."
          : "Adjust the weights on one side until the beam settles level.",
      }}
    >
      <div className="space-y-4">
        {/* 天平 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-5">
          <div className="flex items-end justify-center gap-3">
            {/* 左盘 */}
            <div className="flex w-24 flex-col items-center">
              <div className="flex h-16 w-full items-end justify-center gap-1 rounded-t-lg border border-b-0 border-[var(--border)] bg-[var(--card)] px-1.5 pb-1.5">
                {Array.from({ length: left }, (_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-sm bg-[#1D4ED8]/70"
                  />
                ))}
              </div>
              <p className="mt-1 font-mono text-[11.5px] text-[var(--foreground)]">
                3x + 5 = {left}
              </p>
            </div>
            {/* 支点 */}
            <div className="flex flex-col items-center">
              <div
                className={
                  balanced
                    ? "h-px w-24 bg-[var(--foreground)] transition-transform"
                    : `h-px w-24 bg-[var(--foreground)] transition-transform ${left > right ? "-rotate-2" : "rotate-2"}`
                }
                style={{ transformOrigin: "center" }}
              />
              <div className="h-0 w-0 border-t-4 border-r-4 border-l-4 border-t-[var(--foreground)] border-r-transparent border-l-transparent" />
            </div>
            {/* 右盘 */}
            <div className="flex w-24 flex-col items-center">
              <div className="flex h-16 w-full items-end justify-center gap-1 rounded-t-lg border border-b-0 border-[var(--border)] bg-[var(--card)] px-1.5 pb-1.5">
                {Array.from({ length: right }, (_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-sm bg-[#60A5FA]/70"
                  />
                ))}
              </div>
              <p className="mt-1 font-mono text-[11.5px] text-[var(--foreground)]">
                y = {right}
              </p>
            </div>
          </div>
        </div>

        <LabStepper
          spec={{
            id: "lx",
            label: { "zh-CN": "左盘 x 的取值", "zh-TW": "左盤 x 的取值", en: "Value of x on the left" },
            min: -3,
            max: 8,
            step: 1,
            initial: 2,
          }}
          value={leftX}
          onChange={setLeftX}
        />
        <LabStepper
          spec={{
            id: "rc",
            label: { "zh-CN": "右盘常数", "zh-TW": "右盤常數", en: "Constant on the right" },
            min: 0,
            max: 30,
            step: 1,
            initial: 7,
          }}
          value={rightConst}
          onChange={setRightConst}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 012 配方法 · 几何补角实验室 ══════════════════ */

export function CompletingSquareLab() {
  const [b, setB] = useState(6);
  const half = b / 2;
  const square = half * half;
  const filled = b !== 0;

  const readout: Tri = {
    "zh-CN": `x² + ${b}x 缺了一块 ${square.toFixed(2)}，补上后得到 (x + ${half})² − ${square.toFixed(2)}。`,
    "zh-TW": `x² + ${b}x 缺了一塊 ${square.toFixed(2)}，補上後得到 (x + ${half})² − ${square.toFixed(2)}。`,
    en: `x squared plus ${b}x is missing a piece of ${square.toFixed(2)}. Adding it yields the square of x plus ${half}, minus ${square.toFixed(2)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 b，看几何图形缺掉的那一角有多大，再把它补上。",
        "zh-TW": "拖動 b，看幾何圖形缺掉的那一角有多大，再把它補上。",
        en: "Drag b and watch how large the missing corner of the figure grows, then supply it.",
      }}
      readout={readout}
      reached={filled}
      epiphany={{
        "zh-CN":
          "补上的那一块恰好是 (b/2)²。缺角的尺寸由结构决定，与 c 无关。",
        "zh-TW":
          "補上的那一塊恰好是 (b/2)²。缺角的尺寸由結構決定，與 c 無關。",
        en:
          "The piece added is exactly the square of b over 2. The size of the gap is fixed by the structure and has nothing to do with c.",
      }}
    >
      <div className="space-y-4">
        {/* 几何拼图 */}
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-5">
          <svg viewBox="0 0 200 130" className="w-full max-w-[280px]">
            {/* 大正方形 x² */}
            <rect
              x="30"
              y="15"
              width="90"
              height="90"
              className="fill-[#1D4ED8]/8 stroke-[#1D4ED8]"
              strokeWidth="1.4"
            />
            <text x="75" y="62" textAnchor="middle" className="fill-[var(--foreground)] text-[11px]">
              x²
            </text>
            {/* 右边矩形 */}
            {b !== 0 ? (
              <rect
                x="120"
                y="15"
                width={Math.abs(half) * 9}
                height="90"
                className="fill-[#60A5FA]/16 stroke-[#60A5FA]"
                strokeWidth="1.2"
              />
            ) : null}
            {/* 缺角 */}
            {b !== 0 ? (
              <rect
                x="120"
                y="105"
                width={Math.abs(half) * 9}
                height={Math.abs(half) * 9}
                className="fill-transparent stroke-[#C59B38] stroke-dashed"
                strokeWidth="1.4"
              />
            ) : null}
            <text
              x={120 + (Math.abs(half) * 9) / 2}
              y={113 + (Math.abs(half) * 9) / 2}
              textAnchor="middle"
              className="fill-[#C59B38] text-[9px]"
            >
              {(square).toFixed(1)}
            </text>
            <text x="75" y="120" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9px]">
              {b}x
            </text>
          </svg>
        </div>

        <LabSlider
          spec={{
            id: "b",
            label: { "zh-CN": "一次项系数 b", "zh-TW": "一次項係數 b", en: "Linear coefficient b" },
            min: -8,
            max: 8,
            step: 2,
            initial: 6,
          }}
          value={b}
          onChange={setB}
        />

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5">
          <p className="text-[10px] text-[var(--muted-foreground)]">
            配方结果
          </p>
          <p className="mt-0.5 font-mono text-[12.5px] text-[var(--foreground)]">
            x² {b >= 0 ? "+" : "−"} {Math.abs(b)}x = (x {b >= 0 ? "+" : "−"}{" "}
            {Math.abs(half)})² {square >= 0 ? "−" : "+"} {Math.abs(square).toFixed(2)}
          </p>
        </div>
      </div>
    </LabShell>
  );
}
