"use client";

import { useMemo, useState } from "react";
import {
  LabShell,
  LabSlider,
  LabStepper,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 19 课互动实验 · 分册 D
 * ======================
 *
 * 018 对顶角 · 019 平行线的性质 · 020 三角形内角和
 */

/* ══════════════════ 018 对顶角 · 交叉路牌 ══════════════════ */

export function VerticalAnglesLab() {
  const [angle, setAngle] = useState(70);

  const vertical = angle;
  const adjacent = 180 - angle;

  const readout: Tri = {
    "zh-CN": `一个角 ${angle}°，对顶角 ${vertical}°，邻补角 ${adjacent}°。`,
    "zh-TW": `一個角 ${angle}°，對頂角 ${vertical}°，鄰補角 ${adjacent}°。`,
    en: `One angle measures ${angle}°, its vertical angle ${vertical}°, and its adjacent angle ${adjacent}°.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "旋转交叉的直线，看对顶角如何始终相等、邻补角如何始终互补。",
        "zh-TW": "旋轉交叉的直線，看對頂角如何始終相等、鄰補角如何始終互補。",
        en: "Rotate the crossing lines and watch vertical angles stay equal while adjacent angles stay supplementary.",
      }}
      readout={readout}
      reached={angle !== 90}
      epiphany={{
        "zh-CN":
          "对顶角相等，邻补角互补。这两条性质合起来，任何一个未知角都能被确定。",
        "zh-TW":
          "對頂角相等，鄰補角互補。這兩條性質合起來，任何一個未知角都能被確定。",
        en:
          "Vertical angles match and adjacent angles are supplementary. Together the two properties settle any unknown angle.",
      }}
    >
      <div className="space-y-4">
        {/* 交叉直线 */}
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 200" className="w-full max-w-[240px]">
            {/* 两条直线 */}
            <line
              x1="20"
              y1="180"
              x2="180"
              y2="20"
              stroke="currentColor"
              className="text-[var(--foreground)]"
              strokeWidth="1.6"
            />
            <line
              x1="20"
              y1="20"
              x2="180"
              y2="180"
              stroke="currentColor"
              className="text-[var(--foreground)]"
              strokeWidth="1.6"
            />
            {/* 角度弧 */}
            <path
              d={describeArc(100, 100, 46, -angle / 2, angle / 2)}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            <path
              d={describeArc(100, 100, 46, 180 - angle / 2, 180 + angle / 2)}
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2"
            />
            {/* 标签 */}
            <text
              x={100 + 58 * Math.cos((-angle / 2) * (Math.PI / 180))}
              y={100 + 58 * Math.sin((-angle / 2) * (Math.PI / 180))}
              textAnchor="middle"
              className="fill-[#1D4ED8] text-[10px]"
            >
              {angle}°
            </text>
            <text
              x={
                100 +
                58 * Math.cos((180 - angle / 2) * (Math.PI / 180))
              }
              y={
                100 +
                58 * Math.sin((180 - angle / 2) * (Math.PI / 180))
              }
              textAnchor="middle"
              className="fill-[#60A5FA] text-[10px]"
            >
              {vertical}°
            </text>
            <text
              x={100 + 72}
              y={100 - 14}
              className="fill-[var(--muted-foreground)] text-[9.5px]"
            >
              {adjacent}°
            </text>
            <text x="94" y="110" className="fill-[var(--muted-foreground)] text-[8.5px]">
              O
            </text>
          </svg>
        </div>

        <LabSlider
          spec={{
            id: "angle",
            label: { "zh-CN": "锐角（左边）", "zh-TW": "銳角（左邊）", en: "Acute angle (left)" },
            min: 20,
            max: 160,
            step: 1,
            initial: 70,
            unit: "°",
          }}
          value={angle}
          onChange={setAngle}
        />

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
            <p className="text-[10px] text-[var(--muted-foreground)]">
              对顶角（相等）
            </p>
            <p className="mt-0.5 font-mono text-[15px] text-[#1D4ED8]">
              {vertical}°
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
            <p className="text-[10px] text-[var(--muted-foreground)]">
              邻补角（互补）
            </p>
            <p className="mt-0.5 font-mono text-[15px] text-[var(--foreground)]">
              {adjacent}°
            </p>
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/**
 * 生成一段圆弧路径。
 */
function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
): string {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/* ══════════════════ 019 平行线的性质 · 截线角度板 ══════════════════ */

export function ParallelLinesLab() {
  const [angle, setAngle] = useState(70);
  const [shift, setShift] = useState(0);

  const corresponding = angle;
  const alternate = angle;
  const coInterior = 180 - angle;

  const readout: Tri = {
    "zh-CN": `截线与两条平行线各成 ${angle}°。同位角 ${corresponding}°，内错角 ${alternate}°，同旁内角 ${coInterior}°。`,
    "zh-TW": `截線與兩條平行線各成 ${angle}°。同位角 ${corresponding}°，內錯角 ${alternate}°，同旁內角 ${coInterior}°。`,
    en: `The transversal meets both parallel lines at ${angle}°. Corresponding angles ${corresponding}°, alternate interior angles ${alternate}°, co-interior angles ${coInterior}°.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动截线与平行线，观察同位角、内错角、同旁内角如何随平行关系保持。",
        "zh-TW": "拖動截線與平行線，觀察同位角、內錯角、同旁內角如何隨平行關係保持。",
        en: "Drag the transversal and the parallel lines, and watch the three angle pairs hold their relations.",
      }}
      readout={readout}
      reached={angle !== 90}
      epiphany={{
        "zh-CN":
          "两条平行线被任意一条截线所截，各处角度处处相同。局部的一致性可以推出全局的结论。",
        "zh-TW":
          "兩條平行線被任意一條截線所截，各處角度處處相同。局部的一致性可以推出全局的結論。",
        en:
          "Whatever transversal cuts two parallel lines, the angles match at every point. Consistency in one place licenses a conclusion about the whole.",
      }}
    >
      <div className="space-y-4">
        {/* 平行线 + 截线 */}
        <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 260 190" className="w-full min-w-[300px]">
            {/* 平行线 */}
            <line
              x1="20"
              y1={55 + shift}
              x2="240"
              y2={55 + shift}
              stroke="currentColor"
              className="text-[#1D4ED8]"
              strokeWidth="2"
            />
            <line
              x1="20"
              y1={125 + shift}
              x2="240"
              y2={125 + shift}
              stroke="currentColor"
              className="text-[#1D4ED8]"
              strokeWidth="2"
            />
            {/* 截线 */}
            <line
              x1={130 - Math.tan((angle * Math.PI) / 180) * 70}
              y1="20"
              x2={130 + Math.tan((angle * Math.PI) / 180) * 70}
              y2="170"
              stroke="currentColor"
              className="text-[var(--foreground)]"
              strokeWidth="1.6"
            />
            {/* 同位角标记 */}
            <circle
              cx={130 + 14}
              cy={55 + shift}
              r="9"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <circle
              cx={130 + 14}
              cy={125 + shift}
              r="9"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text
              x="205"
              y={50 + shift}
              className="fill-[var(--muted-foreground)] text-[9px]"
            >
              l₁
            </text>
            <text
              x="205"
              y={120 + shift}
              className="fill-[var(--muted-foreground)] text-[9px]"
            >
              l₂
            </text>
          </svg>
        </div>

        <LabSlider
          spec={{
            id: "angle",
            label: { "zh-CN": "截线与平行线的夹角", "zh-TW": "截線與平行線的夾角", en: "Angle of the transversal" },
            min: 25,
            max: 155,
            step: 1,
            initial: 70,
            unit: "°",
          }}
          value={angle}
          onChange={setAngle}
        />
        <LabStepper
          spec={{
            id: "shift",
            label: { "zh-CN": "平行线间距", "zh-TW": "平行線間距", en: "Gap between the parallels" },
            min: -20,
            max: 30,
            step: 1,
            initial: 0,
            unit: "px",
          }}
          value={shift}
          onChange={setShift}
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "同位角", value: corresponding, color: "text-[#60A5FA]" },
            { label: "内错角", value: alternate, color: "text-[var(--primary)]" },
            { label: "同旁内角", value: coInterior, color: "text-[var(--foreground)]" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-center"
            >
              <p className="text-[9.5px] text-[var(--muted-foreground)]">
                {item.label}
              </p>
              <p className={`mt-0.5 font-mono text-[13.5px] ${item.color}`}>
                {item.value}°
              </p>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ 020 三角形内角和 · 平面与球面对照 ══════════════════ */

export function TriangleAngleSumLab() {
  const [a, setA] = useState(50);
  const [b, setB] = useState(60);
  const [spherical, setSpherical] = useState(false);

  const c = 180 - a - b;
  const valid = c > 0;

  const sphericalSum = useMemo(() => {
    // 球面上三角形内角和随面积增长——这里用一个固定的示意值。
    return 180 + 90;
  }, []);

  const readout: Tri = {
    "zh-CN": valid
      ? `两个角 ${a}° 与 ${b}°，第三个角 ${c}°。平面上内角和恒为 180°。`
      : `两个角之和已达 ${a + b}°，超过了 180°，这样的平面三角形不存在。`,
    "zh-TW": valid
      ? `兩個角 ${a}° 與 ${b}°，第三個角 ${c}°。平面上內角和恆為 180°。`
      : `兩個角之和已達 ${a + b}°，超過了 180°，這樣的平面三角形不存在。`,
    en: valid
      ? `Two angles of ${a}° and ${b}° leave ${c}° for the third. On a plane the interior angles always sum to 180°.`
      : `The two angles already total ${a + b}°, past 180°, so no such plane triangle exists.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节两个角，看第三个角如何被锁定；再切到球面，看内角和如何突破 180 度。",
        "zh-TW": "調節兩個角，看第三個角如何被鎖定；再切到球面，看內角和如何突破 180 度。",
        en: "Tune two angles and watch the third lock into place, then switch to a sphere and watch the sum break past 180 degrees.",
      }}
      readout={readout}
      reached={valid && spherical}
      epiphany={{
        "zh-CN":
          "平面的 180 度只是弯曲度为零时的特例。多出的那个角，恰好度量了曲率。",
        "zh-TW":
          "平面的 180 度只是彎曲度為零時的特例。多出的那個角，恰好度量了曲率。",
        en:
          "The 180 degrees of a plane is merely the case of zero curvature. The surplus angle measures the curvature exactly.",
      }}
    >
      <div className="space-y-4">
        {/* 三角形 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          {spherical ? (
            <svg viewBox="0 0 200 150" className="mx-auto w-full max-w-[260px]">
              <circle
                cx="100"
                cy="75"
                r="62"
                className="fill-[#1D4ED8]/6 stroke-[var(--muted-foreground)]/45"
                strokeWidth="1"
              />
              <path
                d="M 45 40 Q 100 20 155 45 Q 120 110 45 40 Z"
                className="fill-[#1D4ED8]/12 stroke-[#1D4ED8]"
                strokeWidth="1.6"
              />
              <text
                x="100"
                y="80"
                textAnchor="middle"
                className="fill-[var(--primary)] text-[11px]"
              >
                {sphericalSum}°
              </text>
              <text
                x="100"
                y="95"
                textAnchor="middle"
                className="fill-[var(--muted-foreground)] text-[9px]"
              >
                球面三角形
              </text>
            </svg>
          ) : (
            <svg viewBox="0 0 200 150" className="mx-auto w-full max-w-[260px]">
              <path
                d={`M 40 120 L 160 120 L 100 ${(120 - heightFor(a, b)).toFixed(1)} Z`}
                className="fill-[#1D4ED8]/10 stroke-[#1D4ED8]"
                strokeWidth="1.6"
              />
              <text x="100" y="135" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9.5px]">
                {a}° + {b}° + {c}° = 180°
              </text>
            </svg>
          )}
        </div>

        {/* 平面 / 球面切换 */}
        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] p-1">
          {[
            { id: "plane", label: "平面", en: "Plane", sub: "内角和 180°" },
            { id: "sphere", label: "球面", en: "Sphere", sub: "内角和 > 180°" },
          ].map((item) => {
            const active = (item.id === "sphere") === spherical;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSpherical(item.id === "sphere")}
                className={
                  active
                    ? "rounded-md bg-[var(--ink-inverse)] px-3 py-2 text-[12px] font-medium text-[var(--ink-inverse-foreground)]"
                    : "rounded-md px-3 py-2 text-[12px] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                }
              >
                {item.label}
                <span className="ml-1.5 text-[9.5px] opacity-70">{item.sub}</span>
              </button>
            );
          })}
        </div>

        <LabSlider
          spec={{
            id: "a",
            label: { "zh-CN": "第一个角", "zh-TW": "第一個角", en: "First angle" },
            min: 10,
            max: 150,
            step: 1,
            initial: 50,
            unit: "°",
          }}
          value={a}
          onChange={setA}
        />
        <LabSlider
          spec={{
            id: "b",
            label: { "zh-CN": "第二个角", "zh-TW": "第二個角", en: "Second angle" },
            min: 10,
            max: 150,
            step: 1,
            initial: 60,
            unit: "°",
          }}
          value={b}
          onChange={setB}
        />
      </div>
    </LabShell>
  );
}

/**
 * 由两个角算第三顶点的高度。
 */
function heightFor(a: number, b: number): number {
  const rad = (a * Math.PI) / 180;
  return Math.min(96, 60 * Math.tan(rad) + 8);
}
