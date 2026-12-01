"use client";

import { useMemo, useState } from "react";
import {
  LabChoice,
  LabScale,
  LabShell,
  LabSlider,
  LabStepper,
  useSliderState,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 19 课互动实验 · 分册 A
 * ======================
 *
 * 每一课一个**真正可动手操作**的交互，紧扣该课自己的数学与
 * 心理学机制。
 *
 * ⛔ **零空壳**——每个实验都有真实的输入与真实的输出。
 */

/* ══════════════════ 001 正负数 · 基准原点滑块 ══════════════════ */

export function PositiveNegativeLab() {
  const [values, set] = useSliderState([
    {
      id: "origin",
      label: { "zh-CN": "基准原点", "zh-TW": "基準原點", en: "Baseline origin" },
      min: -10,
      max: 10,
      step: 1,
      initial: 0,
    },
    {
      id: "walk",
      label: { "zh-CN": "人物位置", "zh-TW": "人物位置", en: "Walker position" },
      min: -10,
      max: 10,
      step: 1,
      initial: 3,
    },
  ]);

  const origin = values.origin;
  const walk = values.walk;
  const reading = walk - origin;

  const readout: Tri = {
    "zh-CN": `人物在 ${walk}，基准在 ${origin}，读数为 ${reading > 0 ? "+" : ""}${reading}。`,
    "zh-TW": `人物在 ${walk}，基準在 ${origin}，讀數為 ${reading > 0 ? "+" : ""}${reading}。`,
    en: `The walker stands at ${walk} with the baseline at ${origin}, so the reading is ${reading > 0 ? "+" : ""}${reading}.`,
  };

  const flipped = reading < 0;

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动基准原点与人物位置，观察同一个位置如何在不同参照下由正变负。",
        "zh-TW": "拖動基準原點與人物位置，觀察同一個位置如何在不同參照下由正變負。",
        en: "Move the baseline and the walker, and watch one and the same position change from positive to negative.",
      }}
      readout={readout}
      reached={flipped}
      epiphany={{
        "zh-CN": flipped
          ? "位置从未改变，改变的是零点的位置。正负是相对于基准的判断。"
          : "把基准拖到人物的右边，读数就会翻号。",
        "zh-TW": flipped
          ? "位置從未改變，改變的是零點的位置。正負是相對於基準的判斷。"
          : "把基準拖到人物的右邊，讀數就會翻號。",
        en: flipped
          ? "The position never changed; the zero did. Sign is a judgement made relative to a baseline."
          : "Drag the baseline to the right of the walker and the reading will flip sign.",
      }}
    >
      <div className="space-y-4">
        {/* 数轴 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <div className="relative h-16">
            {/* 数轴主线 */}
            <div className="absolute top-7 right-0 left-0 h-px bg-[var(--muted-foreground)]/45" />
            {/* 刻度 */}
            {Array.from({ length: 21 }, (_, i) => i - 10).map((tick) => (
              <div
                key={tick}
                className="absolute top-6 h-3 w-px bg-[var(--muted-foreground)]/35"
                style={{ left: `${((tick + 10) / 20) * 100}%` }}
              />
            ))}
            {/* 基准原点 */}
            <div
              className="absolute top-3 -translate-x-1/2 text-center"
              style={{ left: `${((origin + 10) / 20) * 100}%` }}
            >
              <div className="mx-auto h-6 w-px bg-[#1D4ED8]" />
              <span className="mt-0.5 block font-mono text-[9px] text-[#1D4ED8]">
                0
              </span>
            </div>
            {/* 人物 */}
            <div
              className="absolute -translate-x-1/2 text-center"
              style={{ left: `${((walk + 10) / 20) * 100}%`, top: 0 }}
            >
              <span className="block font-mono text-[9.5px] font-semibold text-[var(--foreground)]">
                {reading > 0 ? "+" : ""}
                {reading}
              </span>
              <div className="mx-auto mt-0.5 h-4 w-4 rounded-full bg-[var(--foreground)]" />
            </div>
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-[var(--muted-foreground)]">
            <span>-10</span>
            <span>0</span>
            <span>10</span>
          </div>
        </div>

        <LabSlider
          spec={{
            id: "origin",
            label: { "zh-CN": "基准原点", "zh-TW": "基準原點", en: "Baseline origin" },
            min: -10,
            max: 10,
            step: 1,
            initial: 0,
          }}
          value={origin}
          onChange={(v) => set("origin", v)}
        />
        <LabSlider
          spec={{
            id: "walk",
            label: { "zh-CN": "人物位置", "zh-TW": "人物位置", en: "Walker position" },
            min: -10,
            max: 10,
            step: 1,
            initial: 3,
          }}
          value={walk}
          onChange={(v) => set("walk", v)}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 002 绝对值 · 双向位移路线 ══════════════════ */

export function AbsoluteValueLab() {
  const [legs, setLegs] = useState<
    { dir: 1 | -1; len: number }[]
  >([{ dir: 1, len: 3 }]);

  const net = legs.reduce((sum, leg) => sum + leg.dir * leg.len, 0);
  const total = legs.reduce((sum, leg) => sum + leg.len, 0);

  const addLeg = (dir: 1 | -1) =>
    setLegs((prev) => [...prev, { dir, len: 2 }]);

  const clear = () => setLegs([{ dir: 1, len: 3 }]);

  // 位置刻度范围。
  const positions = useMemo(() => {
    const out: number[] = [0];
    let acc = 0;
    for (const leg of legs) {
      acc += leg.dir * leg.len;
      out.push(acc);
    }
    return out;
  }, [legs]);

  const scale = 26;
  const toPx = (v: number) => 130 + v * scale;

  const readout: Tri = {
    "zh-CN": `净位移 ${net > 0 ? "+" : ""}${net}，总路程 ${total}。`,
    "zh-TW": `淨位移 ${net > 0 ? "+" : ""}${net}，總路程 ${total}。`,
    en: `Net displacement ${net > 0 ? "+" : ""}${net}, total distance ${total}.`,
  };

  const diverged = total - Math.abs(net) > 0;

  return (
    <LabShell
      intro={{
        "zh-CN": "给行走者安排左右交替的路线，看净位移与总路程如何分开。",
        "zh-TW": "給行走者安排左右交替的路線，看淨位移與總路程如何分開。",
        en: "Send the walker on alternating left and right legs, and watch net displacement part company with total distance.",
      }}
      readout={readout}
      reached={diverged}
      epiphany={{
        "zh-CN": diverged
          ? "净位移只算首尾，总路程把来回都算上。左右抵消了距离，却没有抵消代价。"
          : "再多走一个来回，总路程就会超过净位移的绝对值。",
        "zh-TW": diverged
          ? "淨位移只算首尾，總路程把來回都算上。左右抵消了距離，卻沒有抵消代價。"
          : "再多走一個來回，總路程就會超過淨位移的絕對值。",
        en: diverged
          ? "Net displacement counts only the ends; total distance counts every leg. Left and right cancel out in distance while the cost remains."
          : "Add one more round trip and the total distance will exceed the magnitude of the net displacement.",
      }}
    >
      <div className="space-y-4">
        {/* 路线图 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <svg viewBox="0 0 260 74" className="w-full">
            <line
              x1="10"
              y1="40"
              x2="250"
              y2="40"
              stroke="currentColor"
              className="text-[var(--muted-foreground)]/35"
              strokeWidth="1"
            />
            <line
              x1="130"
              y1="16"
              x2="130"
              y2="64"
              stroke="currentColor"
              className="text-[#1D4ED8]/50"
              strokeWidth="1"
            />
            {positions.map((p, i) => (
              <circle
                key={i}
                cx={toPx(p)}
                cy="40"
                r={i === positions.length - 1 ? 5 : 3}
                className={
                  i === positions.length - 1
                    ? "fill-[#1D4ED8]"
                    : "fill-[var(--muted-foreground)]"
                }
              />
            ))}
            {positions.slice(0, -1).map((p, i) => {
              const next = positions[i + 1];
              const mid = (toPx(p) + toPx(next)) / 2;
              return (
                <text
                  key={i}
                  x={mid}
                  y="26"
                  textAnchor="middle"
                  className="fill-[var(--muted-foreground)] text-[8.5px]"
                >
                  {legs[i].len}
                </text>
              );
            })}
          </svg>
        </div>

        {/* 控制 */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => addLeg(1)}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[12px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {legs.length % 2 === 1 ? "→ 向右 2 步" : "← 向左 2 步"}
          </button>
          <button
            type="button"
            onClick={() => addLeg(legs.length % 2 === 1 ? -1 : 1)}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[12px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {legs.length % 2 === 1 ? "← 向左 2 步" : "→ 向右 2 步"}
          </button>
        </div>
        <button
          type="button"
          onClick={clear}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[12px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          重置路线
        </button>

        {/* 对比 */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
            <p className="text-[10px] text-[var(--muted-foreground)]">净位移</p>
            <p className="mt-0.5 font-mono text-[15px] text-[var(--foreground)]">
              {net > 0 ? "+" : ""}
              {net}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
            <p className="text-[10px] text-[var(--muted-foreground)]">总路程</p>
            <p className="mt-0.5 font-mono text-[15px] text-[var(--primary)]">
              {total}
            </p>
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ 003 数轴与时间 · 任务贴合刻度 ══════════════════ */

export function NumberLineTimeLab() {
  const [scale, setScale] = useState(15);
  const [tasks, setTasks] = useState<number[]>([]);

  const slots = 8;
  const canPlace = tasks.length < slots;

  const place = (slot: number) =>
    setTasks((prev) => (prev.includes(slot) ? prev : [...prev, slot]));

  const clear = () => setTasks([]);

  const totalMinutes = tasks.length * scale;
  const focused = tasks.length >= 4;

  const readout: Tri = {
    "zh-CN": `已安排 ${tasks.length} 格，每格 ${scale} 分钟，共 ${totalMinutes} 分钟。`,
    "zh-TW": `已安排 ${tasks.length} 格，每格 ${scale} 分鐘，共 ${totalMinutes} 分鐘。`,
    en: `${tasks.length} slots planned, ${scale} minutes each, ${totalMinutes} minutes in all.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "把任务逐一拖到数轴刻度上，感受单一单位带来的清晰。",
        "zh-TW": "把任務逐一拖到數軸刻度上，感受單一單位帶來的清晰。",
        en: "Place tasks one by one onto the notches of the line, and feel the clarity a single unit brings.",
      }}
      readout={readout}
      reached={focused}
      epiphany={{
        "zh-CN": focused
          ? "每格都有确定的时长与终点，进度因此变得可见。时间一旦落到刻度上，就不再模糊。"
          : "再安排几格，让整段时间轴填满。",
        "zh-TW": focused
          ? "每格都有確定的時長與終點，進度因此變得可見。時間一旦落到刻度上，就不再模糊。"
          : "再安排幾格，讓整段時間軸填滿。",
        en: focused
          ? "Every slot has a definite length and an end, so progress becomes visible. Once time lands on notches, it stops being vague."
          : "Place a few more slots to fill the timeline.",
      }}
    >
      <div className="space-y-4">
        {/* 刻度网格 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: slots }, (_, i) => {
              const filled = tasks.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => place(i)}
                  disabled={filled || !canPlace}
                  className={
                    filled
                      ? "flex h-16 flex-col items-center justify-center rounded-lg border border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8]"
                      : "flex h-16 flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]"
                  }
                >
                  <span className="font-mono text-[10px]">{i + 1}</span>
                  <span className="mt-0.5 text-[9.5px]">
                    {filled ? `${scale}′` : "空"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <LabSlider
          spec={{
            id: "scale",
            label: { "zh-CN": "每格时长（分钟）", "zh-TW": "每格時長（分鐘）", en: "Minutes per notch" },
            min: 5,
            max: 60,
            step: 5,
            initial: 15,
            unit: "min",
          }}
          value={scale}
          onChange={setScale}
        />

        <button
          type="button"
          onClick={clear}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[12px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          清空刻度
        </button>
      </div>
    </LabShell>
  );
}

/* ══════════════════ 004 分数 · 单位一动态分块 ══════════════════ */

export function FractionLab() {
  const [whole, setWhole] = useState(12);
  const [parts, setParts] = useState(4);

  const each = parts > 0 ? whole / parts : 0;
  const share = 3;

  const readout: Tri = {
    "zh-CN": `总量 ${whole}，分成 ${parts} 份，每份 ${each.toFixed(2)}。`,
    "zh-TW": `總量 ${whole}，分成 ${parts} 份，每份 ${each.toFixed(2)}。`,
    en: `A total of ${whole} split into ${parts} parts gives ${each.toFixed(2)} each.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "改变单位一与分块数，观察同一份量在不同基准下如何改写。",
        "zh-TW": "改變單位一與分塊數，觀察同一份量在不同基準下如何改寫。",
        en: "Change the unit one and the number of parts, and watch the same quantity rewrite itself against a different baseline.",
      }}
      readout={readout}
      reached={parts > 1}
      epiphany={{
        "zh-CN":
          "分母是「单位一」的份数。基准一变，同一个量的分数表达随之改变。",
        "zh-TW":
          "分母是「單位一」的份數。基準一變，同一個量的分數表達隨之改變。",
        en:
          "The denominator counts the parts of the unit one. Shift the baseline and the fraction describing one quantity changes with it.",
      }}
    >
      <div className="space-y-4">
        {/* 分块条 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <p className="mb-2 text-[10px] text-[var(--muted-foreground)]">
            单位一 = 总量 {whole}
          </p>
          <div className="flex h-12 gap-0.5 overflow-hidden rounded-md">
            {Array.from({ length: parts }, (_, i) => (
              <div
                key={i}
                className={
                  i < share
                    ? "flex-1 bg-[#1D4ED8]"
                    : "flex-1 bg-[var(--border)]"
                }
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px]">
            <span className="text-[var(--muted-foreground)]">
              已分配 {share} 份
            </span>
            <span className="font-mono text-[var(--primary)]">
              {parts > 0 ? `${share}/${parts}` : "—"} ={" "}
              {parts > 0 ? (share / parts).toFixed(3) : "—"}
            </span>
          </div>
        </div>

        <LabSlider
          spec={{
            id: "whole",
            label: { "zh-CN": "总量（单位一）", "zh-TW": "總量（單位一）", en: "Total (the unit one)" },
            min: 4,
            max: 60,
            step: 1,
            initial: 12,
          }}
          value={whole}
          onChange={setWhole}
        />
        <LabStepper
          spec={{
            id: "parts",
            label: { "zh-CN": "分块数（分母）", "zh-TW": "分塊數（分母）", en: "Number of parts (denominator)" },
            min: 2,
            max: 12,
            step: 1,
            initial: 4,
          }}
          value={parts}
          onChange={setParts}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ 005 根号 · 正方形边长反推 ══════════════════ */

export function SquareRootLab() {
  const [area, setArea] = useState(2);
  const rounded = Math.floor(area);
  const isPerfect = rounded * rounded === area;
  const digits = area.toFixed(6);

  const readout: Tri = {
    "zh-CN": isPerfect
      ? `面积 ${area}，边长恰为 ${Math.sqrt(area)}，是一个有理数。`
      : `面积 ${area}，边长 ≈ ${Math.sqrt(area).toFixed(6)}，小数永远写不完。`,
    "zh-TW": isPerfect
      ? `面積 ${area}，邊長恰為 ${Math.sqrt(area)}，是一個有理數。`
      : `面積 ${area}，邊長 ≈ ${Math.sqrt(area).toFixed(6)}，小數永遠寫不完。`,
    en: isPerfect
      ? `An area of ${area} gives a side of exactly ${Math.sqrt(area)}, a rational length.`
      : `An area of ${area} gives a side of about ${Math.sqrt(area).toFixed(6)}, a decimal that never ends.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动面积滑块，反推边长，看无理数如何在几何中精确存在。",
        "zh-TW": "拖動面積滑塊，反推邊長，看無理數如何在幾何中精確存在。",
        en: "Drag the area slider and read the side back, watching an irrational length exist exactly in geometry.",
      }}
      readout={readout}
      reached={!isPerfect}
      epiphany={{
        "zh-CN": isPerfect
          ? "边长恰好落在有理数上。再调一点，看它如何滑进无理数的领域。"
          : "这个边长精确存在，只是不落在任何有理数上。根号给它一个确定的名字。",
        "zh-TW": isPerfect
          ? "邊長恰好落在有理數上。再調一點，看它如何滑進無理數的領域。"
          : "這個邊長精確存在，只是不落在任何有理數上。根號給它一個確定的名字。",
        en: isPerfect
          ? "The side lands exactly on a rational. Nudge it and watch it slide into the irrational."
          : "This length exists exactly, it simply lands on no rational at all. The radical gives it a definite name.",
      }}
    >
      <div className="space-y-4">
        {/* 正方形 */}
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-6">
          <div
            className="relative border-2 border-[#1D4ED8] bg-[#1D4ED8] transition-all"
            style={{
              width: `${Math.min(160, Math.sqrt(area) * 40)}px`,
              height: `${Math.min(160, Math.sqrt(area) * 40)}px`,
            }}
          >
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[var(--muted-foreground)]">
              边长 ≈ {Math.sqrt(area).toFixed(4)}
            </span>
          </div>
        </div>

        <LabSlider
          spec={{
            id: "area",
            label: { "zh-CN": "正方形面积", "zh-TW": "正方形面積", en: "Area of the square" },
            min: 1,
            max: 25,
            step: 1,
            initial: 2,
          }}
          value={area}
          onChange={setArea}
        />

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5">
          <p className="text-[10px] text-[var(--muted-foreground)]">小数展开</p>
          <p className="mt-0.5 font-mono text-[12px] text-[var(--foreground)]">
            {digits}
            {isPerfect ? "" : "…"}
          </p>
        </div>
      </div>
    </LabShell>
  );
}
