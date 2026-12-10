"use client";

import { useMemo, useState } from "react";
import {
  LabShell,
  LabSlider,
  LabChoice,
  LabParams,
  LabDerivation,
  useTri,
  type DerivationStep,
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

/* ══════════════════ M024 将军饮马 · 镜面最短路径 ══════════════════ */

/**
 * 将军饮马：从 A 出发、到河边 P 饮水、再回 B，找最短路线。
 *
 * 把 B 关于河线（x 轴）镜像成 B′，则 |AP| + |PB| = |AP| + |PB′|，
 * 最小值在 A、P、B′ 共线时取得，等于 |AB′|。
 */
export function ReflectedPathLab() {
  const t = useTri();
  const [ax, setAx] = useState(30);
  const [ay, setAy] = useState(70);
  const [bx, setBx] = useState(140);
  const [by, setBy] = useState(50);

  /* ── 唯一的几何状态与计算 ── 画布用同一组量。 */
  const riverY = 110; // 河线（画布坐标，y 向下）
  const bMirrorY = 2 * riverY - by; // B 关于河线的镜像

  /* 最优饮水点 P：A 与 B′ 连线与河线的交点。 */
  const denom = bMirrorY - ay;
  const pX = Math.abs(denom) < 1e-9 ? ax : ax + ((riverY - ay) * (bx - ax)) / denom;

  const dist = (x1: number, y1: number, x2: number, y2: number) =>
    Math.hypot(x2 - x1, y2 - y1);

  const shortest = dist(ax, ay, bx, bMirrorY);
  const viaP = dist(ax, ay, pX, riverY) + dist(pX, riverY, bx, by);
  const naive = dist(ax, ay, bx / 2, riverY) + dist(bx / 2, riverY, bx, by);

  const fmt = (n: number) => n.toFixed(1);

  const readout: Tri = {
    "zh-CN": `最短路线 A → P → B = ${fmt(shortest)}；任意点在河中间饮水为 ${fmt(naive)}。P 落在 x = ${fmt(pX)}。`,
    "zh-TW": `最短路線 A → P → B = ${fmt(shortest)}；任意點在河中間飲水為 ${fmt(naive)}。P 落在 x = ${fmt(pX)}。`,
    en: `Shortest A → P → B = ${fmt(shortest)}; drinking mid-river gives ${fmt(naive)}. P falls at x = ${fmt(pX)}.`,
  };

  const steps: DerivationStep[] = [
    {
      formula: "PB = PB′",
      substituted: `（对称）`,
      result: `B′ = (${bx}, ${bMirrorY})`,
    },
    {
      formula: "AP + PB = AP + PB′ ≥ AB′",
      substituted: `≥ ${fmt(shortest)}`,
      result: "",
    },
    {
      formula: "P = AB′ ∩ 河线",
      substituted: `x = ${fmt(pX)}`,
      result: `AP+PB = ${fmt(viaP)}`,
    },
  ];

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 A、B：把 B 关于河线镜像成 B′，最短饮水路线就是直线 AB′。",
        "zh-TW": "拖動 A、B：把 B 關於河線鏡像成 B′，最短飲水路線就是直線 AB′。",
        en: "Drag A and B: mirror B across the river into B′; the shortest route is the straight line AB′.",
      }}
      readout={readout}
      reached={Math.abs(viaP - shortest) < 0.2}
      epiphany={{
        "zh-CN": "折线的最短问题，交给镜像变成直线问题：两点之间，线段最短。",
        "zh-TW": "折線的最短問題，交給鏡像變成直線問題：兩點之間，線段最短。",
        en: "A shortest-broken-path problem becomes a shortest-straight-line problem after reflection: the segment between two points.",
      }}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 150" className="w-full max-w-[280px]">
            {/* 河 */}
            <rect x="0" y={riverY} width="200" height="40" fill="#60A5FA" opacity="0.12" />
            <line x1="0" y1={riverY} x2="200" y2={riverY} stroke="#60A5FA" strokeWidth="1.4" />
            <text x="6" y={riverY + 13} className="fill-[#60A5FA] text-[8.5px]">
              {t({ "zh-CN": "河岸", "zh-TW": "河岸", en: "river" })}
            </text>

            {/* 镜像 B′ */}
            <circle cx={bx} cy={bMirrorY} r="3" fill="none" stroke="#94A3B8" strokeDasharray="2 2" />
            <text x={bx + 5} y={bMirrorY + 3} className="fill-[var(--muted-foreground)] text-[8.5px]">
              B′
            </text>
            <line x1={bx} y1={by} x2={bx} y2={bMirrorY} stroke="#94A3B8" strokeDasharray="3 2" strokeWidth="0.9" />

            {/* 最优折线 A → P → B */}
            <polyline
              points={`${ax},${ay} ${pX},${riverY} ${bx},${by}`}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            {/* 直线 A → B′ */}
            <line x1={ax} y1={ay} x2={bx} y2={bMirrorY} stroke="#1D4ED8" strokeDasharray="3 2" strokeWidth="1" opacity="0.7" />

            <circle cx={ax} cy={ay} r="3.2" fill="#1D4ED8" />
            <text x={ax - 10} y={ay - 4} className="fill-[var(--foreground)] text-[9px] font-semibold">A</text>
            <circle cx={bx} cy={by} r="3.2" fill="#1D4ED8" />
            <text x={bx + 5} y={by - 4} className="fill-[var(--foreground)] text-[9px] font-semibold">B</text>
            <circle cx={pX} cy={riverY} r="3" fill="#fff" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x={pX + 5} y={riverY - 3} className="fill-[#1D4ED8] text-[9px] font-semibold">P</text>
          </svg>
        </div>

        <LabParams
          rows={[
            { symbol: "A", value: `(${ax}, ${ay})`, labelZh: "起点", labelTw: "起點", labelEn: "start" },
            { symbol: "B", value: `(${bx}, ${by})`, labelZh: "终点", labelTw: "終點", labelEn: "end" },
            { symbol: "B′", value: `(${bx}, ${bMirrorY})`, labelZh: "镜像", labelTw: "鏡像", labelEn: "mirror" },
            { symbol: "P", value: `(${fmt(pX)}, ${riverY})`, labelZh: "饮水点", labelTw: "飲水點", labelEn: "drink point" },
            { symbol: "L", value: fmt(shortest), labelZh: "最短", labelTw: "最短", labelEn: "shortest" },
          ]}
        />

        <LabSlider spec={{ id: "ax", label: { "zh-CN": "A 横向位置", "zh-TW": "A 橫向位置", en: "A horizontal" }, min: 10, max: 100, step: 5, initial: 30 }} value={ax} onChange={setAx} />
        <LabSlider spec={{ id: "ay", label: { "zh-CN": "A 离河距离", "zh-TW": "A 離河距離", en: "A distance to river" }, min: 30, max: 95, step: 5, initial: 70 }} value={ay} onChange={setAy} />
        <LabSlider spec={{ id: "bx", label: { "zh-CN": "B 横向位置", "zh-TW": "B 橫向位置", en: "B horizontal" }, min: 100, max: 190, step: 5, initial: 140 }} value={bx} onChange={setBx} />
        <LabSlider spec={{ id: "by", label: { "zh-CN": "B 离河距离", "zh-TW": "B 離河距離", en: "B distance to river" }, min: 20, max: 95, step: 5, initial: 50 }} value={by} onChange={setBy} />

        <LabDerivation steps={steps} />
      </div>
    </LabShell>
  );
}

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

  /* ── 唯一的几何状态 ── 画布与计算共用这一组量。 */
  const RA = 52; // 大圆 A（全集内的集合）
  const [cx, setCx] = useState(100); // 小圆 B 的圆心横坐标
  const [rB, setRB] = useState(34); // 小圆 B 的半径
  const [region, setRegion] = useState<"inter" | "union" | "complement">(
    "inter",
  );

  const cy = 70;
  const d = Math.abs(cx - 100); // 圆心距
  const ra = RA;
  const rb = rB;

  /* ── 精确的面积计算：相离 / 内含 / 相交 三种情况 ── */
  const { areaA, areaB, inter, union, complement, phase } = useMemo(() => {
    const aA = Math.PI * ra * ra;
    const aB = Math.PI * rb * rb;
    const dd = Math.min(d, ra + rb);
    let iA = 0;
    let p: "separate" | "inside" | "overlap" = "overlap";
    if (d >= ra + rb) {
      iA = 0;
      p = "separate";
    } else if (d <= Math.abs(ra - rb)) {
      iA = Math.PI * Math.min(ra, rb) ** 2;
      p = "inside";
    } else {
      // 标准双圆弓形相交公式。
      const part1 =
        ra * ra * Math.acos((d * d + ra * ra - rb * rb) / (2 * d * ra));
      const part2 =
        rb * rb * Math.acos((d * d + rb * rb - ra * ra) / (2 * d * rb));
      const part3 =
        0.5 *
        Math.sqrt(
          Math.max(
            0,
            (-d + ra + rb) * (d + ra - rb) * (d - ra + rb) * (d + ra + rb),
          ),
        );
      iA = part1 + part2 - part3;
    }
    void dd;
    const uA = aA + aB - iA;
    return {
      areaA: aA,
      areaB: aB,
      inter: iA,
      union: uA,
      complement: Math.max(0, aA - uA),
      phase: p,
    };
  }, [ra, rb, d]);

  const fmt = (n: number) => n.toFixed(1);

  const phaseText = {
    "zh-CN":
      phase === "separate"
        ? "两圆相离"
        : phase === "inside"
          ? d <= ra - rb
            ? "B 完全包含于 A"
            : "A 完全包含于 B"
          : "两圆相交",
    "zh-TW":
      phase === "separate"
        ? "兩圓相離"
        : phase === "inside"
          ? d <= ra - rb
            ? "B 完全包含於 A"
            : "A 完全包含於 B"
          : "兩圓相交",
    en:
      phase === "separate"
        ? "circles separate"
        : phase === "inside"
          ? d <= ra - rb
            ? "B lies inside A"
            : "A lies inside B"
          : "circles overlap",
  } as Tri;

  const regionName = {
    "zh-CN": region === "inter" ? "交集 A∩B" : region === "union" ? "并集 A∪B" : "补集 ∁(A∪B)",
    "zh-TW": region === "inter" ? "交集 A∩B" : region === "union" ? "並集 A∪B" : "補集 ∁(A∪B)",
    en: region === "inter" ? "Intersection A∩B" : region === "union" ? "Union A∪B" : "Complement ∁(A∪B)",
  } as Tri;

  const regionArea = region === "inter" ? inter : region === "union" ? union : complement;

  const readout: Tri = {
    "zh-CN": `${t(phaseText)}：${t(regionName)} 面积 ${fmt(regionArea)}（A ${fmt(areaA)}，B ${fmt(areaB)}，全集 U ${fmt(areaA)}）。`,
    "zh-TW": `${t(phaseText)}：${t(regionName)} 面積 ${fmt(regionArea)}（A ${fmt(areaA)}，B ${fmt(areaB)}，全集 U ${fmt(areaA)}）。`,
    en: `${t(phaseText)}: ${t(regionName)} = ${fmt(regionArea)} (A ${fmt(areaA)}, B ${fmt(areaB)}, universe U ${fmt(areaA)}).`,
  };

  /* ── 推导步骤：随滑块实时变化 ── */
  const steps: DerivationStep[] = [
    {
      formula: "S(A) = π·r_A²",
      substituted: `= π × ${ra}²`,
      result: `= ${fmt(areaA)}`,
    },
    {
      formula: "S(B) = π·r_B²",
      substituted: `= π × ${rb}²`,
      result: `= ${fmt(areaB)}`,
    },
    {
      formula:
        phase === "separate"
          ? "d ≥ r_A + r_B ⇒ S(A∩B) = 0"
          : phase === "inside"
            ? "d ≤ |r_A − r_B| ⇒ S(A∩B) = π·min(r_A,r_B)²"
            : "S(A∩B) = r_A²·acos(…) + r_B²·acos(…) − ½√(…)",
      substituted: `d = ${fmt(d)}`,
      result: `= ${fmt(inter)}`,
    },
    {
      formula: "S(A∪B) = S(A) + S(B) − S(A∩B)",
      substituted: `= ${fmt(areaA)} + ${fmt(areaB)} − ${fmt(inter)}`,
      result: `= ${fmt(union)}`,
    },
    {
      formula: "S(∁(A∪B)) = S(U) − S(A∪B)",
      substituted: `= ${fmt(areaA)} − ${fmt(union)}`,
      result: `= ${fmt(complement)}`,
    },
  ];

  /* ── 画布：与计算共用 d、rA、rB ── */
  const showLens = phase === "overlap";
  return (
    <LabShell
      intro={{
        "zh-CN":
          "拖动圆心距与半径：画布、参数表与推导区共用同一组数据，实时算出交集、并集与补集面积。",
        "zh-TW":
          "拖動圓心距與半徑：畫布、參數表與推導區共用同一組數據，實時算出交集、並集與補集面積。",
        en: "Drag the centre distance and radius: the canvas, the parameter table and the derivation share one data source and compute the intersection, union and complement live.",
      }}
      readout={readout}
      reached={inter > 0 && region === "inter"}
      epiphany={{
        "zh-CN":
          "交集是「同时属于」，并集是「至少属于」，补集是「明确不属于」——先分清是哪一种，困境就不再模糊。",
        "zh-TW":
          "交集是「同時屬於」，並集是「至少屬於」，補集是「明確不屬於」——先分清是哪一種，困境就不再模糊。",
        en:
          "Intersection means belonging to both, union means belonging to at least one, complement means explicitly not belonging; name the kind first and the dilemma sharpens.",
      }}
    >
      <div className="space-y-3">
        {/* 画布 */}
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 140" className="w-full max-w-[280px]">
            <defs>
              <clipPath id="clipA">
                <circle cx="100" cy="70" r={ra} />
              </clipPath>
              <clipPath id="clipB">
                <circle cx={cx} cy="70" r={rb} />
              </clipPath>
            </defs>

            {/* 全集 U = 大圆 A 的外接方形（坐标参考） */}
            <rect
              x="10"
              y="10"
              width="180"
              height="120"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <text
              x="100"
              y="126"
              textAnchor="middle"
              className="fill-[var(--muted-foreground)] text-[8px]"
            >
              U
            </text>

            {/* 圆 A（全集内的集合） */}
            <circle
              cx="100"
              cy="70"
              r={ra}
              fill="#1D4ED8"
              opacity={region === "union" ? 0.16 : 0.1}
              stroke="#1D4ED8"
              strokeWidth="1.3"
            />
            {/* 圆 B */}
            <circle
              cx={cx}
              cy={cy}
              r={rb}
              fill="#1D4ED8"
              opacity={region === "union" ? 0.16 : 0.1}
              stroke="#1D4ED8"
              strokeWidth="1.3"
            />

            {/* 高亮所选区域 */}
            {region === "inter" && showLens ? (
              <>
                <circle cx="100" cy="70" r={ra} fill="#1D4ED8" opacity="0.34" clipPath="url(#clipB)" />
                <circle cx={cx} cy={cy} r={rb} fill="#1D4ED8" opacity="0.34" clipPath="url(#clipA)" />
              </>
            ) : null}
            {region === "union" ? (
              <>
                <circle cx="100" cy="70" r={ra} fill="#1D4ED8" opacity="0.2" />
                <circle cx={cx} cy={cy} r={rb} fill="#1D4ED8" opacity="0.2" />
              </>
            ) : null}

            {/* 圆心 + 半径 + 圆心距标注 */}
            <circle cx="100" cy="70" r="1.8" fill="#1D4ED8" />
            <circle cx={cx} cy={cy} r="1.8" fill="#1D4ED8" />
            <line
              x1="100"
              y1="70"
              x2={cx}
              y2={cy}
              stroke="#0B162C"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <text
              x={(100 + cx) / 2}
              y={64}
              textAnchor="middle"
              className="fill-[var(--foreground)] text-[8px] font-semibold"
            >
              d={fmt(d)}
            </text>
            <line x1="100" y1="70" x2="100" y2={70 - ra} stroke="#1D4ED8" strokeWidth="1.2" />
            <text x="103" y={70 - ra / 2} className="fill-[#1D4ED8] text-[8px] font-semibold">
              r_A={ra}
            </text>
            <line x1={cx} y1={cy} x2={cx + rb} y2={cy} stroke="#1D4ED8" strokeWidth="1.2" />
            <text x={cx + rb / 2} y={cy - 4} textAnchor="middle" className="fill-[#1D4ED8] text-[8px] font-semibold">
              r_B={rb}
            </text>
            <text x="100" y="62" textAnchor="middle" className="fill-[var(--foreground)] text-[9px] font-semibold">
              A
            </text>
            <text x={cx} y={cy - rb - 4} textAnchor="middle" className="fill-[var(--foreground)] text-[9px] font-semibold">
              B
            </text>
          </svg>
        </div>

        {/* 参数表 */}
        <LabParams
          rows={[
            { symbol: "r_A", value: String(ra), labelZh: "A 半径", labelTw: "A 半徑", labelEn: "radius A" },
            { symbol: "r_B", value: String(rb), labelZh: "B 半径", labelTw: "B 半徑", labelEn: "radius B" },
            { symbol: "d", value: fmt(d), labelZh: "圆心距", labelTw: "圓心距", labelEn: "centre distance" },
            { symbol: "S(A)", value: fmt(areaA), labelZh: "A 面积", labelTw: "A 面積", labelEn: "area A" },
            { symbol: "S(B)", value: fmt(areaB), labelZh: "B 面积", labelTw: "B 面積", labelEn: "area B" },
            { symbol: "S_U", value: fmt(areaA), labelZh: "全集面积", labelTw: "全集面積", labelEn: "universe" },
          ]}
        />

        {/* 区域切换 */}
        <LabChoice
          spec={[
            { id: "inter", label: { "zh-CN": "高亮交集", "zh-TW": "高亮交集", en: "Highlight A∩B" } },
            { id: "union", label: { "zh-CN": "高亮并集", "zh-TW": "高亮並集", en: "Highlight A∪B" } },
            { id: "complement", label: { "zh-CN": "高亮补集", "zh-TW": "高亮補集", en: "Highlight ∁(A∪B)" } },
          ]}
          value={region}
          onChange={setRegion}
          columns={3}
        />

        {/* 滑块 */}
        <LabSlider
          spec={{
            id: "cx",
            label: { "zh-CN": "B 圆心位置", "zh-TW": "B 圓心位置", en: "Centre of B" },
            min: 48,
            max: 152,
            step: 2,
            initial: 100,
          }}
          value={cx}
          onChange={setCx}
        />
        <LabSlider
          spec={{
            id: "rb",
            label: { "zh-CN": "B 半径 r_B", "zh-TW": "B 半徑 r_B", en: "Radius of B" },
            min: 8,
            max: 60,
            step: 2,
            initial: 34,
          }}
          value={rb}
          onChange={setRB}
        />

        {/* 实时推导 */}
        <LabDerivation steps={steps} />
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

  /* ── 唯一的几何状态：两条直角边 a、b ── 画布与计算共用。 */
  const [a, setA] = useState(60);
  const [b, setB] = useState(80);

  const hyp = Math.sqrt(a * a + b * b);
  const area = (a * b) / 2;
  const perimeter = a + b + hyp;
  const angleA = (Math.atan2(a, b) * 180) / Math.PI; // 对着 a 的锐角

  const fmt = (n: number) => n.toFixed(1);

  /* ── 画布比例尺：把最大边缩进 200×130 的视框。 */
  const scale = Math.min(180 / Math.max(a, b, 1), 90 / Math.max(a, b, 1));
  const ax = 20 + b * scale;
  const ay = 120;
  const bx = 20;
  const by = 120 - a * scale;

  const readout: Tri = {
    "zh-CN": `直角边 a = ${a}，b = ${b} → 斜边 c = ${fmt(hyp)}，面积 ${fmt(area)}，周长 ${fmt(perimeter)}。`,
    "zh-TW": `直角邊 a = ${a}，b = ${b} → 斜邊 c = ${fmt(hyp)}，面積 ${fmt(area)}，周長 ${fmt(perimeter)}。`,
    en: `Legs a = ${a}, b = ${b} → hypotenuse c = ${fmt(hyp)}, area ${fmt(area)}, perimeter ${fmt(perimeter)}.`,
  };

  const steps: DerivationStep[] = [
    { formula: "c² = a² + b²", substituted: `= ${a}² + ${b}²`, result: `= ${a * a + b * b}` },
    { formula: "c = √(a² + b²)", substituted: `= √${a * a + b * b}`, result: `= ${fmt(hyp)}` },
    { formula: "S = ½·a·b", substituted: `= ½ × ${a} × ${b}`, result: `= ${fmt(area)}` },
    {
      formula: "tan A = a / b",
      substituted: `= ${a} / ${b}`,
      result: `= ${(a / b).toFixed(3)} → A = ${angleA.toFixed(1)}°`,
    },
  ];

  return (
    <LabShell
      intro={{
        "zh-CN":
          "拖动两条直角边：画布、参数表与推导区共用同一组数据，实时验证勾股关系、面积与夹角。",
        "zh-TW":
          "拖動兩條直角邊：畫布、參數表與推導區共用同一組數據，實時驗證勾股關係、面積與夾角。",
        en: "Drag the two legs: the canvas, the parameter table and the derivation share one data source and check Pythagoras, area and angle live.",
      }}
      readout={readout}
      reached={Math.abs(a - b) < 1}
      epiphany={{
        "zh-CN": "先观察不变量，再选择定理，推理会比盲目计算更短。",
        "zh-TW": "先觀察不變量，再選擇定理，推理會比盲目計算更短。",
        en: "Observe the invariant first, then choose the theorem; the reasoning becomes shorter than blind calculation.",
      }}
    >
      <div className="space-y-3">
        {/* 画布 */}
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 220 140" className="w-full max-w-[280px]">
            {/* 多边形 */}
            <polygon
              points={`${bx},${ay} ${ax},${ay} ${bx},${by}`}
              fill="#1D4ED8"
              opacity="0.14"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            {/* 直角标记 */}
            <path
              d={`M ${bx} ${ay - 10} L ${bx + 10} ${ay - 10} L ${bx + 10} ${ay}`}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="1.2"
            />
            {/* 边长标注 */}
            <text x={(bx + ax) / 2} y={ay + 12} textAnchor="middle" className="fill-[var(--foreground)] text-[9px] font-semibold">
              b = {b}
            </text>
            <text x={bx - 6} y={(ay + by) / 2} textAnchor="end" className="fill-[var(--foreground)] text-[9px] font-semibold">
              a = {a}
            </text>
            <text x={(ax + bx) / 2 + 8} y={(ay + by) / 2 - 6} className="fill-[#1D4ED8] text-[9px] font-semibold">
              c = {fmt(hyp)}
            </text>
            {/* 角标注 */}
            <path
              d={`M ${ax - 26} ${ay} A 26 26 0 0 0 ${ax - 26 * Math.cos((angleA * Math.PI) / 180)} ${ay - 26 * Math.sin((angleA * Math.PI) / 180)}`}
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text x={ax - 44} y={ay - 6} className="fill-[#60A5FA] text-[8.5px]">
              A={angleA.toFixed(1)}°
            </text>
          </svg>
        </div>

        {/* 参数表 */}
        <LabParams
          rows={[
            { symbol: "a", value: String(a), labelZh: "直角边", labelTw: "直角邊", labelEn: "leg a" },
            { symbol: "b", value: String(b), labelZh: "直角边", labelTw: "直角邊", labelEn: "leg b" },
            { symbol: "c", value: fmt(hyp), labelZh: "斜边", labelTw: "斜邊", labelEn: "hypotenuse" },
            { symbol: "S", value: fmt(area), labelZh: "面积", labelTw: "面積", labelEn: "area" },
            { symbol: "P", value: fmt(perimeter), labelZh: "周长", labelTw: "周長", labelEn: "perimeter" },
            { symbol: "A", value: `${angleA.toFixed(1)}°`, labelZh: "锐角", labelTw: "銳角", labelEn: "acute angle" },
          ]}
        />

        {/* 滑块 */}
        <LabSlider
          spec={{ id: "a", label: { "zh-CN": "直角边 a", "zh-TW": "直角邊 a", en: "Leg a" }, min: 20, max: 110, step: 5, initial: 60 }}
          value={a}
          onChange={setA}
        />
        <LabSlider
          spec={{ id: "b", label: { "zh-CN": "直角边 b", "zh-TW": "直角邊 b", en: "Leg b" }, min: 20, max: 110, step: 5, initial: 80 }}
          value={b}
          onChange={setB}
        />

        {/* 实时推导 */}
        <LabDerivation steps={steps} />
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
