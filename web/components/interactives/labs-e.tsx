"use client";

import { useMemo, useState } from "react";
import {
  LabShell,
  LabSlider,
  LabChoice,
  useTri,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 双学段新增课程 · 互动实验 · 分册 E
 * ====================================
 *
 * 初中新增 ``M021``–``M032`` 与高中新增 ``H001``–``H002``
 * 各自的交互实验。视觉延续黑 / 蓝 / 白极简风格，
 * 兼容浅色与深色模式。
 */

/* ══════════════════ M021 凸多边形外角和 ══════════════════ */

export function ExteriorAngleSumLab() {
  const t = useTri();
  const [sides, setSides] = useState(6);

  const exterior = 360 / sides;
  const interior = 180 - exterior;

  const readout: Tri = {
    "zh-CN": `${sides} 边形：每个外角 ${exterior.toFixed(1)}°，每个内角 ${interior.toFixed(1)}°。`,
    "zh-TW": `${sides} 邊形：每個外角 ${exterior.toFixed(1)}°，每個內角 ${interior.toFixed(1)}°。`,
    en: `A ${sides}-gon: each exterior angle is ${exterior.toFixed(1)}°, each interior angle ${interior.toFixed(1)}°.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动边数，看外角自动缩到 360/n，而外角总和永远停在 360 度。",
        "zh-TW": "拖動邊數，看外角自動縮到 360/n，而外角總和永遠停在 360 度。",
        en: "Drag the side count and watch the exterior angle shrink to 360/n while the total stays fixed at 360 degrees.",
      }}
      readout={readout}
      reached={sides !== 6}
      epiphany={{
        "zh-CN":
          "无论边数怎么变，同向外角相加永远拼成一个 360 度的圆环——这就是外角和定理的威力。",
        "zh-TW":
          "無論邊數怎麼變，同向外角相加永遠拼成一個 360 度的圓環——這就是外角和定理的威力。",
        en:
          "However the side count changes, the same-direction exterior angles always close into a 360-degree ring; that is the power of the theorem.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 200" className="w-full max-w-[240px]">
            <polygon
              points={polygonPoints(sides, 100, 100, 76)}
              fill="none"
              stroke="currentColor"
              className="text-[var(--foreground)]"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {Array.from({ length: sides }, (_, i) => {
              const a = angleAt(sides, i);
              const b = angleAt(sides, i + 1);
              const mid = (a + b) / 2;
              const rad = (mid * Math.PI) / 180;
              return (
                <text
                  key={i}
                  x={100 + 92 * Math.cos(rad)}
                  y={100 + 92 * Math.sin(rad)}
                  textAnchor="middle"
                  className="fill-[#1D4ED8] text-[9px]"
                >
                  {exterior.toFixed(0)}°
                </text>
              );
            })}
          </svg>
        </div>
        <LabSlider
          spec={{
            id: "sides",
            label: { "zh-CN": "边数", "zh-TW": "邊數", en: "Number of sides" },
            min: 3,
            max: 12,
            step: 1,
            initial: 6,
            unit: "",
          }}
          value={sides}
          onChange={setSides}
        />
        <p className="text-[11.5px] text-[var(--muted-foreground)]">
          {sides} × {exterior.toFixed(1)}° = {(sides * exterior).toFixed(0)}°
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M022 外角和秒杀技巧 ══════════════════ */

export function ExteriorAngleShortcutLab() {
  const t = useTri();
  const [interior, setInterior] = useState(165);

  const exterior = 180 - interior;
  const sides = exterior > 0 ? 360 / exterior : 0;
  const whole = Number.isInteger(sides);

  const readout: Tri = {
    "zh-CN": `内角 ${interior}° → 外角 ${exterior}° → 边数 360 ÷ ${exterior} = ${whole ? sides : sides.toFixed(2)}。`,
    "zh-TW": `內角 ${interior}° → 外角 ${exterior}° → 邊數 360 ÷ ${exterior} = ${whole ? sides : sides.toFixed(2)}。`,
    en: `Interior ${interior}° → exterior ${exterior}° → sides 360 ÷ ${exterior} = ${whole ? sides : sides.toFixed(2)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动内角读出外角，再用 360 除以它——绕开庞大的分式方程。",
        "zh-TW": "拖動內角讀出外角，再用 360 除以它——繞開龐大的分式方程。",
        en: "Drag the interior angle to read the exterior, then divide 360 by it and sidestep the bulky rational equation.",
      }}
      readout={readout}
      reached={whole && sides > 0}
      epiphany={{
        "zh-CN":
          "跳出内部的局限向外看，往往就是最快的破局捷径。",
        "zh-TW":
          "跳出內部的局限向外看，往往就是最快的破局捷徑。",
        en:
          "Stepping outside the interior and looking outward is often the fastest way through a stalled problem.",
      }}
    >
      <div className="space-y-4">
        <LabSlider
          spec={{
            id: "interior",
            label: { "zh-CN": "正多边形内角", "zh-TW": "正多邊形內角", en: "Interior angle" },
            min: 100,
            max: 179,
            step: 1,
            initial: 165,
            unit: "°",
          }}
          value={interior}
          onChange={setInterior}
        />
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
            <p className="text-[10px] tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
              {t({ "zh-CN": "外角", "zh-TW": "外角", en: "Exterior" })}
            </p>
            <p className="font-mono text-[15px] tabular-nums text-[var(--primary)]">
              {exterior}°
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
            <p className="text-[10px] tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
              {t({ "zh-CN": "边数", "zh-TW": "邊數", en: "Sides" })}
            </p>
            <p className="font-mono text-[15px] tabular-nums text-[var(--primary)]">
              {whole ? sides : sides.toFixed(2)}
            </p>
          </div>
        </div>
        {!whole && (
          <p className="text-[11.5px] text-[var(--muted-foreground)]">
            {t({ "zh-CN": "边数不是整数——这个内角不对应正多边形。", "zh-TW": "邊數不是整數——這個內角不對應正多邊形。", en: "The side count is not a whole number — this interior angle belongs to no regular polygon." })}
          </p>
        )}
      </div>
    </LabShell>
  );
}

/* ══════════════════ M023 全等三角形测量河宽 ══════════════════ */

export function CongruentRiverLab() {
  const t = useTri();
  const [width, setWidth] = useState(120);
  const [align, setAlign] = useState(0);

  const readout: Tri = {
    "zh-CN": `河宽 ${width} 米，对岸目标到观测点 ${width} 米；视线偏差 ${align}° 时三处标记${align === 0 ? "正好连成一线" : "还没有对齐"}。`,
    "zh-TW": `河寬 ${width} 米，對岸目標到觀測點 ${width} 米；視線偏差 ${align}° 時三處標記${align === 0 ? "正好連成一線" : "還沒有對齊"}。`,
    en: `River width ${width} m, target ${width} m from the observation point; at a sight error of ${align}° the three markers ${align === 0 ? "align perfectly" : "do not yet align"}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动河宽改变对岸距离，调整观察点直到三处标记在视线中连成一线。",
        "zh-TW": "拖動河寬改變對岸距離，調整觀測點直到三處標記在視線中連成一線。",
        en: "Drag the river width to change the far distance, then move the observation point until the three markers align in one line of sight.",
      }}
      readout={readout}
      reached={align === 0}
      epiphany={{
        "zh-CN":
          "跨越水面的那段虚空距离被原封不动地搬到了安全的泥地上，天险瞬间变成脚下可测的数据。",
        "zh-TW":
          "跨越水面的那段虛空距離被原封不動地搬到了安全的泥地上，天險瞬間變成腳下可測的數據。",
        en:
          "The void across the water is carried intact onto safe mud, and the impassable obstacle becomes measurable data at your feet.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 220 120" className="w-full max-w-[280px]">
            {/* 河 */}
            <rect x="60" y="0" width="70" height="120" fill="#1D4ED8" opacity="0.1" />
            <line x1="60" y1="0" x2="60" y2="120" stroke="#1D4ED8" strokeWidth="1" opacity="0.5" />
            <line x1="130" y1="0" x2="130" y2="120" stroke="#1D4ED8" strokeWidth="1" opacity="0.5" />
            {/* 远端目标 */}
            <circle cx={130 + width * 0.5} cy="60" r="4" fill="#1D4ED8" />
            {/* 基准线（近岸） */}
            <line x1="10" y1="60" x2="52" y2="60" stroke="currentColor" strokeWidth="1.4" className="text-[var(--foreground)]" />
            <circle cx="52" cy="60" r="3.5" fill="currentColor" className="text-[var(--foreground)]" />
            {/* 垂直后退 */}
            <line x1="52" y1="60" x2="52" y2="96" stroke="currentColor" strokeWidth="1.4" className="text-[var(--foreground)]" />
            <circle cx="52" cy="96" r="3.5" fill="currentColor" className="text-[var(--foreground)]" />
            {/* 视线 */}
            <line
              x1="52"
              y1="96"
              x2={130 + width * 0.5}
              y2={60 - align * 0.6}
              stroke={align === 0 ? "#1D4ED8" : "#94A3B8"}
              strokeWidth="1.6"
              strokeDasharray={align === 0 ? undefined : "4 3"}
            />
          </svg>
        </div>
        <LabSlider
          spec={{
            id: "width",
            label: { "zh-CN": "河宽", "zh-TW": "河寬", en: "River width" },
            min: 40,
            max: 160,
            step: 5,
            initial: 120,
            unit: "m",
          }}
          value={width}
          onChange={setWidth}
        />
        <LabSlider
          spec={{
            id: "align",
            label: { "zh-CN": "视线偏差", "zh-TW": "視線偏差", en: "Sight-line error" },
            min: -20,
            max: 20,
            step: 1,
            initial: 0,
            unit: "°",
          }}
          value={align}
          onChange={setAlign}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M025 角平分线 ══════════════════ */

export function AngleBisectorLab() {
  const t = useTri();
  const [half, setHalf] = useState(35);

  const left = 180 - half * 2;
  const right = 180 - half * 2;

  const readout: Tri = {
    "zh-CN": `角平分线两侧各 ${half}°，左右两侧的通行空间都是 ${left}°，风险完全对等。`,
    "zh-TW": `角平分線兩側各 ${half}°，左右兩側的通行空間都是 ${left}°，風險完全對等。`,
    en: `Each side of the bisector is ${half}°; the clearance on both sides is ${left}°, so the risk is perfectly balanced.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动半角，看角平分线两侧的通行空间如何始终保持对等。",
        "zh-TW": "拖動半角，看角平分線兩側的通行空間如何始終保持對等。",
        en: "Drag the half-angle and watch the clearance on either side of the bisector stay perfectly equal.",
      }}
      readout={readout}
      reached={half !== 35}
      epiphany={{
        "zh-CN":
          "只要锁定这条绝对几何的中线，无论前方的夹角多么刁钻，两侧的余作空间永远对等。",
        "zh-TW":
          "只要鎖定這條絕對幾何的中線，無論前方的夾角多麼刁鑽，兩側的餘作空間永遠對等。",
        en:
          "Once you hold the geometric centre line, however narrow the passage ahead, the clearance on both sides stays equal.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 140" className="w-full max-w-[260px]">
            {/* 两条射线 */}
            <line x1="100" y1="110" x2="24" y2="20" stroke="currentColor" strokeWidth="1.6" className="text-[var(--foreground)]" />
            <line x1="100" y1="110" x2="176" y2="20" stroke="currentColor" strokeWidth="1.6" className="text-[var(--foreground)]" />
            {/* 平分线 */}
            <line x1="100" y1="110" x2="100" y2="14" stroke="#1D4ED8" strokeWidth="2" />
            {/* 障碍 */}
            <rect x="18" y="12" width="12" height="26" fill="#1D4ED8" opacity="0.22" />
            <rect x="170" y="12" width="12" height="26" fill="#1D4ED8" opacity="0.22" />
            <text x="100" y="60" textAnchor="middle" className="fill-[#1D4ED8] text-[10px]">
              {half}°
            </text>
            <text x="52" y="76" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9px]">
              {left}°
            </text>
            <text x="148" y="76" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9px]">
              {right}°
            </text>
          </svg>
        </div>
        <LabSlider
          spec={{
            id: "half",
            label: { "zh-CN": "半角（每侧）", "zh-TW": "半角（每側）", en: "Half-angle (each side)" },
            min: 10,
            max: 80,
            step: 1,
            initial: 35,
            unit: "°",
          }}
          value={half}
          onChange={setHalf}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M026 垂直平分线 ══════════════════ */

export function PerpendicularBisectorLab() {
  const t = useTri();
  const [offset, setOffset] = useState(40);
  const [p2, setP2] = useState(30);

  const d1 = Math.abs(offset);
  const d2 = Math.abs(p2 - offset);
  const equal = Math.abs(d1 - d2) < 0.6;

  const readout: Tri = {
    "zh-CN": `A 距中线 ${d1}，B 距中线 ${d2}；两者${equal ? "相等——B 落在垂直平分线上" : "不等——B 还没到中线"}。`,
    "zh-TW": `A 距中線 ${d1}，B 距中線 ${d2}；兩者${equal ? "相等——B 落在垂直平分線上" : "不等——B 還沒到中線"}。`,
    en: `A is ${d1} from the midline, B is ${d2}; they are ${equal ? "equal — B sits on the perpendicular bisector" : "unequal — B has not reached the midline"}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动两个点到中线两侧，观察它们到中线的距离何时相等。",
        "zh-TW": "拖動兩個點到中線兩側，觀察它們到中線的距離何時相等。",
        en: "Drag the two points to either side of the midline and watch when their distances to it match.",
      }}
      readout={readout}
      reached={equal}
      epiphany={{
        "zh-CN":
          "到两端点距离相等的点连成一条垂直平分线——它把每条弦都平分，也把圆心牢牢定位。",
        "zh-TW":
          "到兩端點距離相等的點連成一條垂直平分線——它把每條弦都平分，也把圓心牢牢定位。",
        en:
          "The points equidistant from two endpoints line up on a perpendicular bisector; it halves every chord and pins down the centre.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 120" className="w-full max-w-[260px]">
            <line x1="100" y1="10" x2="100" y2="110" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="40" y1="60" x2="160" y2="60" stroke="currentColor" strokeWidth="1.4" className="text-[var(--foreground)]" />
            <circle cx="40" cy="60" r="4" fill="currentColor" className="text-[var(--foreground)]" />
            <circle cx={p2 + 40} cy="60" r="4" fill="#1D4ED8" />
            <text x="40" y="80" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9px]">
              A
            </text>
            <text x={p2 + 40} y="80" textAnchor="middle" className="fill-[#1D4ED8] text-[9px]">
              B
            </text>
            <text x="100" y="16" textAnchor="middle" className="fill-[#1D4ED8] text-[9px]">
              {t({ "zh-CN": "中线", "zh-TW": "中線", en: "Midline" })}
            </text>
          </svg>
        </div>
        <LabSlider
          spec={{
            id: "offset",
            label: { "zh-CN": "A 点位置", "zh-TW": "A 點位置", en: "Position of A" },
            min: 10,
            max: 90,
            step: 2,
            initial: 40,
            unit: "",
          }}
          value={offset}
          onChange={setOffset}
        />
        <LabSlider
          spec={{
            id: "p2",
            label: { "zh-CN": "B 点位置", "zh-TW": "B 點位置", en: "Position of B" },
            min: 10,
            max: 90,
            step: 2,
            initial: 30,
            unit: "",
          }}
          value={p2}
          onChange={setP2}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ H001 集合的交并补 ══════════════════ */

export function SetOperationsLab() {
  const t = useTri();
  const [cx, setCx] = useState(90);
  const [r, setR] = useState(34);

  const overlap = Math.max(0, 2 * r - Math.abs(cx - 100));
  const union = 2 * Math.PI * r * r - overlap;
  const universe = Math.PI * 70 * 70;

  const readout: Tri = {
    "zh-CN": `交集面积 ${overlap.toFixed(0)}，并集面积 ${union.toFixed(0)}，补集面积 ${(universe - union).toFixed(0)}。`,
    "zh-TW": `交集面積 ${overlap.toFixed(0)}，並集面積 ${union.toFixed(0)}，補集面積 ${(universe - union).toFixed(0)}。`,
    en: `Intersection ${overlap.toFixed(0)}, union ${union.toFixed(0)}, complement ${(universe - union).toFixed(0)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动圆心与半径，实时读出交集、并集与补集的面积。",
        "zh-TW": "拖動圓心與半徑，實時讀出交集、並集與補集的面積。",
        en: "Drag the centre and radius to read the area of the intersection, union and complement live.",
      }}
      readout={readout}
      reached={overlap > 0}
      epiphany={{
        "zh-CN":
          "交集是「同时属于」，并集是「至少属于」，补集是「明确不属于」——先分清是哪一种，困境就不再模糊。",
        "zh-TW":
          "交集是「同時屬於」，並集是「至少屬於」，補集是「明確不屬於」——先分清是哪一種，困境就不再模糊。",
        en:
          "Intersection means belonging to both, union means belonging to at least one, complement means explicitly not belonging; name the kind first and the dilemma sharpens.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 140" className="w-full max-w-[260px]">
            <rect x="10" y="10" width="180" height="120" fill="none" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 3" />
            <circle cx="100" cy="70" r="52" fill="#1D4ED8" opacity="0.14" stroke="#1D4ED8" strokeWidth="1" />
            <circle cx={cx} cy="70" r={r} fill="#1D4ED8" opacity="0.22" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="100" y="128" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[8.5px]">
              {t({ "zh-CN": "全集 U", "zh-TW": "全集 U", en: "Universe U" })}
            </text>
          </svg>
        </div>
        <LabSlider
          spec={{
            id: "cx",
            label: { "zh-CN": "小圆圆心横移", "zh-TW": "小圓圓心橫移", en: "Centre of the small set" },
            min: 40,
            max: 160,
            step: 2,
            initial: 90,
            unit: "",
          }}
          value={cx}
          onChange={setCx}
        />
        <LabSlider
          spec={{
            id: "r",
            label: { "zh-CN": "小圆半径", "zh-TW": "小圓半徑", en: "Radius of the small set" },
            min: 14,
            max: 50,
            step: 2,
            initial: 34,
            unit: "",
          }}
          value={r}
          onChange={setR}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ H002 空集 ══════════════════ */

export function EmptySetLab() {
  const t = useTri();
  const [op, setOp] = useState<"union" | "intersection">("union");
  const [size, setSize] = useState(20);

  const result = op === "union" ? size : 0;

  const readout: Tri = {
    "zh-CN": `把空集与一个大小为 ${size} 的集合做${op === "union" ? "并" : "交"}运算，结果大小是 ${result}。`,
    "zh-TW": `把空集與一個大小為 ${size} 的集合做${op === "union" ? "並" : "交"}運算，結果大小是 ${result}。`,
    en: `Combining the empty set with a set of size ${size} by ${op} gives a result of size ${result}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "在空集与任意集合之间切换交、并运算，看结果如何退化成单位元或全部。",
        "zh-TW": "在空集與任意集合之間切換交、並運算，看結果如何退化成單位元或全部。",
        en: "Switch between the intersection and the union of the empty set with any set and watch the result collapse.",
      }}
      readout={readout}
      reached={op === "union" && result === size}
      epiphany={{
        "zh-CN":
          "空集并非空无，它把「什么都没有」也收进了集合的版图——能容纳「没有」，才能谈论「有什么」。",
        "zh-TW":
          "空集並非空無，它把「什麼都沒有」也收進了集合的版圖——能容納「沒有」，才能談論「有什麼」。",
        en:
          "The empty set is not void: it folds \"having nothing\" into the map of sets; only by admitting the \"none\" can you speak of the \"some\".",
      }}
    >
      <div className="space-y-4">
        <LabChoice
          spec={[
            {
              id: "union",
              label: { "zh-CN": "并集 A ∪ ∅", "zh-TW": "並集 A ∪ ∅", en: "Union A ∪ ∅" },
            },
            {
              id: "intersection",
              label: { "zh-CN": "交集 A ∩ ∅", "zh-TW": "交集 A ∩ ∅", en: "Intersection A ∩ ∅" },
            },
          ]}
          value={op}
          onChange={(id) => setOp(id as "union" | "intersection")}
        />
        <LabSlider
          spec={{
            id: "size",
            label: { "zh-CN": "集合 A 的大小", "zh-TW": "集合 A 的大小", en: "Size of set A" },
            min: 0,
            max: 60,
            step: 5,
            initial: 20,
            unit: "",
          }}
          value={size}
          onChange={setSize}
        />
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 90" className="w-full max-w-[240px]">
            <circle cx="45" cy="45" r="18" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="45" y="49" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9px]">
              ∅
            </text>
            <circle cx="150" cy="45" r={Math.max(6, size * 0.9)} fill="#1D4ED8" opacity="0.2" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="150" y="80" textAnchor="middle" className="fill-[#1D4ED8] text-[9px]">
              A
            </text>
          </svg>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M024 / M027–M032 几何探究 ══════════════════ */

export function GeometryExplorationLab() {
  const t = useTri();
  const [value, setValue] = useState(50);
  const [mode, setMode] = useState<"length" | "angle">("length");
  const label = mode === "length" ? "长度" : "角度";
  const result = mode === "length" ? value : Math.min(180, value * 1.8);
  return (
    <LabShell
      intro={{
        "zh-CN": "拖动参数，观察图形关系如何变化，再把稳定关系写成可验证的结论。",
        "zh-TW": "拖動參數，觀察圖形關係如何變化，再把穩定關係寫成可驗證的結論。",
        en: "Adjust the parameter, observe the figure, and turn the stable relation into a checkable conclusion.",
      }}
      readout={{
        "zh-CN": `${label}参数 ${value}，当前读数 ${result.toFixed(1)}。`,
        "zh-TW": `${label}參數 ${value}，目前讀數 ${result.toFixed(1)}。`,
        en: `${label} parameter ${value}; current reading ${result.toFixed(1)}.`,
      }}
      reached={value !== 50}
      epiphany={{
        "zh-CN": "先观察不变量，再选择定理，推理会比盲目计算更短。",
        "zh-TW": "先觀察不變量，再選擇定理，推理會比盲目計算更短。",
        en: "Observe the invariant first, then choose the theorem; the reasoning becomes shorter than blind calculation.",
      }}
    >
      <div className="space-y-4">
        <LabChoice
          spec={[
            { id: "length", label: { "zh-CN": "长度关系", "zh-TW": "長度關係", en: "Length relation" } },
            { id: "angle", label: { "zh-CN": "角度关系", "zh-TW": "角度關係", en: "Angle relation" } },
          ]}
          value={mode}
          onChange={(id) => setMode(id as "length" | "angle")}
        />
        <LabSlider
          spec={{ id: "parameter", label: { "zh-CN": "探究参数", "zh-TW": "探究參數", en: "Investigation parameter" }, min: 10, max: 90, step: 5, initial: 50, unit: mode === "length" ? "" : "°" }}
          value={value}
          onChange={setValue}
        />
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-5">
          <svg viewBox="0 0 220 110" className="w-full max-w-[280px]">
            <polygon points={`35,85 110,${85 - value * 0.55} 185,85`} fill="#1D4ED8" opacity="0.12" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="110" y1={85 - value * 0.55} x2="110" y2="85" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="110" y="103" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[9px]">{mode === "length" ? "可调几何关系" : "角度变化"}</text>
          </svg>
        </div>
      </div>
    </LabShell>
  );
}

/* ── 工具 ───────────────────────────────────────────────────── */

/** 正 n 边形的顶点坐标。 */
function polygonPoints(n: number, cx: number, cy: number, r: number): string {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

/** 第 i 个顶点的方位角（度）。 */
function angleAt(n: number, i: number): number {
  return (i / n) * 360 - 90;
}
