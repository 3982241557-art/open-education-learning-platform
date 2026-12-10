"use client";

import { useState } from "react";
import {
  LabShell,
  LabSlider,
  LabChoice,
  useTri,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 初中 M033–M041 与大学 U001–U004 的互动实验 · 分册 F
 * ==================================================
 *
 * 延续黑 / 蓝 / 白极简风格，兼容浅色与深色模式。
 * 每个实验都真正可操作，没有空壳。
 */

const deg = (d: number) => (d * Math.PI) / 180;

/* ══════════════════ M033 平行线分线段成比例 ══════════════════ */

export function ProportionTransferLab() {
  const t = useTri();
  const [parts, setParts] = useState(3);
  const [tilt, setTilt] = useState(40);

  const strip = 10;
  const each = strip / parts;
  const slanted = parts * 2;
  const exact = Number.isInteger(each * 100);

  const readout: Tri = {
    "zh-CN": `木条 ${strip} 厘米分 ${parts} 等份，每份 ${each.toFixed(2)} 厘米；斜线量出 ${slanted} 厘米，每段 2 厘米。`,
    "zh-TW": `木條 ${strip} 厘米分 ${parts} 等份，每份 ${each.toFixed(2)} 厘米；斜線量出 ${slanted} 厘米，每段 2 厘米。`,
    en: `A ${strip} cm strip into ${parts} equal parts gives ${each.toFixed(2)} cm each; the ${slanted} cm slanted line is marked every 2 cm.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "改变等份数与斜线倾角，看斜线上的等距刻度如何被平行线原样投射回木条。",
        "zh-TW": "改變等份數與斜線傾角，看斜線上的等距刻度如何被平行線原樣投射回木條。",
        en: "Change the number of parts and the slant, and watch equal marks project back onto the strip through parallel lines.",
      }}
      readout={readout}
      reached={!exact}
      epiphany={{
        "zh-CN": "斜线只是「好量的替身」：平行线保证比例不失真，难量的三等分就变成好量的等距。",
        "zh-TW": "斜線只是「好量的替身」：平行線保證比例不失真，難量的三等分就變成好量的等距。",
        en: "The slanted line is a measurable stand-in: parallel lines preserve the ratio, turning a hard split into easy equal marks.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 140" className="w-full">
            {/* 木条 */}
            <line x1="20" y1="110" x2="220" y2="110" stroke="#1D4ED8" strokeWidth="3" />
            {/* 斜线 */}
            <line
              x1="20"
              y1="110"
              x2={20 + slanted * 18 * Math.cos(deg(tilt))}
              y2={110 - slanted * 18 * Math.sin(deg(tilt))}
              stroke="var(--foreground)"
              strokeWidth="1.4"
            />
            {/* 平行投射线 */}
            {Array.from({ length: parts + 1 }, (_, i) => {
              const sx = 20 + i * 2 * 18 * Math.cos(deg(tilt));
              const sy = 110 - i * 2 * 18 * Math.sin(deg(tilt));
              const tx = 20 + (i * strip * 18) / parts;
              return (
                <line
                  key={i}
                  x1={sx}
                  y1={sy}
                  x2={tx}
                  y2="110"
                  stroke="#60A5FA"
                  strokeWidth="0.9"
                  strokeDasharray="3 3"
                />
              );
            })}
            {/* 木条刻度点 */}
            {Array.from({ length: parts + 1 }, (_, i) => (
              <circle
                key={i}
                cx={20 + (i * strip * 18) / parts}
                cy="110"
                r="2.4"
                fill="#1D4ED8"
              />
            ))}
          </svg>
        </div>

        <LabSlider
          spec={{
            id: "parts",
            label: { "zh-CN": "等份数", "zh-TW": "等份數", en: "Equal parts" },
            min: 2,
            max: 6,
            step: 1,
            initial: 3,
          }}
          value={parts}
          onChange={setParts}
        />
        <LabSlider
          spec={{
            id: "tilt",
            label: { "zh-CN": "斜线倾角", "zh-TW": "斜線傾角", en: "Slant angle" },
            min: 20,
            max: 70,
            step: 1,
            initial: 40,
            unit: "°",
          }}
          value={tilt}
          onChange={setTilt}
        />

        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "每份长度", v: `${each.toFixed(2)} cm`, c: "text-[#1D4ED8]" },
            { k: "直尺可否精确", v: exact ? "可以" : "不可以", c: "text-[var(--foreground)]" },
          ].map((it) => (
            <div key={it.k} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
              <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": it.k, "zh-TW": it.k, en: it.k === "每份长度" ? "Length each" : "Exact on ruler" })}</p>
              <p className={`mt-0.5 font-mono text-[14px] ${it.c}`}>{it.v}</p>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M034 相似三角形隔空测高 ══════════════════ */

export function ShadowMeasureLab() {
  const t = useTri();
  const [pole, setPole] = useState(1.5);
  const [poleShadow, setPoleShadow] = useState(1);
  const [treeShadow, setTreeShadow] = useState(8);

  const tree = (treeShadow / poleShadow) * pole;

  const readout: Tri = {
    "zh-CN": `杆高 ${pole} 米、杆影 ${poleShadow} 米、树影 ${treeShadow} 米，树高 ${tree.toFixed(2)} 米。`,
    "zh-TW": `桿高 ${pole} 米、桿影 ${poleShadow} 米、樹影 ${treeShadow} 米，樹高 ${tree.toFixed(2)} 米。`,
    en: `Pole ${pole} m with a ${poleShadow} m shadow, tree shadow ${treeShadow} m, so the tree is ${tree.toFixed(2)} m.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节杆高与两处影子长度，看同一时刻的相似三角形如何把树高算出来。",
        "zh-TW": "調節桿高與兩處影子長度，看同一時刻的相似三角形如何把樹高算出來。",
        en: "Adjust the pole and the two shadow lengths to see similar triangles compute the tree height.",
      }}
      readout={readout}
      reached={treeShadow > poleShadow}
      epiphany={{
        "zh-CN": "影子之比 = 实高之比。只要角和时刻相同，摸不到的树也能用一根短杆量清。",
        "zh-TW": "影子之比 = 實高之比。只要角和時刻相同，摸不到的樹也能用一根短桿量清。",
        en: "Shadow ratio equals height ratio. With the same sun and angle, one short pole measures an untouchable tree.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            {/* 地面 */}
            <line x1="10" y1="112" x2="230" y2="112" stroke="var(--border)" strokeWidth="2" />
            {/* 杆与影 */}
            <line x1="40" y1="112" x2="40" y2={112 - pole * 20} stroke="#1D4ED8" strokeWidth="2.5" />
            <line x1="40" y1="112" x2={40 + poleShadow * 14} y2="112" stroke="#1D4ED8" strokeWidth="1.5" />
            {/* 树与影 */}
            <line x1="190" y1="112" x2="190" y2={Math.max(12, 112 - tree * 12)} stroke="var(--foreground)" strokeWidth="2.5" />
            <line x1="190" y1="112" x2={Math.max(60, 190 - treeShadow * 14)} y2="112" stroke="var(--foreground)" strokeWidth="1.5" />
            {/* 光线 */}
            <line x1="40" y1={112 - pole * 20} x2={40 + poleShadow * 14} y2="112" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="190" y1={Math.max(12, 112 - tree * 12)} x2={Math.max(60, 190 - treeShadow * 14)} y2="112" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 2" />
          </svg>
        </div>

        <LabSlider spec={{ id: "pole", label: { "zh-CN": "杆高", "zh-TW": "桿高", en: "Pole height" }, min: 1, max: 3, step: 0.5, initial: 1.5, unit: "m" }} value={pole} onChange={setPole} />
        <LabSlider spec={{ id: "ps", label: { "zh-CN": "杆影", "zh-TW": "桿影", en: "Pole shadow" }, min: 0.5, max: 3, step: 0.5, initial: 1, unit: "m" }} value={poleShadow} onChange={setPoleShadow} />
        <LabSlider spec={{ id: "ts", label: { "zh-CN": "树影", "zh-TW": "樹影", en: "Tree shadow" }, min: 2, max: 12, step: 1, initial: 8, unit: "m" }} value={treeShadow} onChange={setTreeShadow} />

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
          <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "树高", "zh-TW": "樹高", en: "Tree height" })}</p>
          <p className="mt-0.5 font-mono text-[16px] text-[#1D4ED8]">{tree.toFixed(2)} m</p>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M035 相似三角形面积按平方放大 ══════════════════ */

export function AreaSquareLab() {
  const t = useTri();
  const [k, setK] = useState(2);

  const area = k * k;
  const perimeter = k;

  const readout: Tri = {
    "zh-CN": `边长放大 ${k} 倍：周长 ${perimeter} 倍，面积 ${area} 倍。`,
    "zh-TW": `邊長放大 ${k} 倍：周長 ${perimeter} 倍，面積 ${area} 倍。`,
    en: `Sides scaled ${k}×: perimeter ${perimeter}×, area ${area}×.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动相似比 k，比较边长、周长与面积各自的放大倍数。",
        "zh-TW": "拖動相似比 k，比較邊長、周長與面積各自的放大倍數。",
        en: "Drag the similarity ratio k and compare how side, perimeter and area each scale.",
      }}
      readout={readout}
      reached={k >= 3}
      epiphany={{
        "zh-CN": "一维量按 k 放大，二维量按 k² 放大，三维量按 k³ 放大。面积吃亏在它有两个方向。",
        "zh-TW": "一維量按 k 放大，二維量按 k² 放大，三維量按 k³ 放大。面積吃虧在它有兩個方向。",
        en: "Lengths scale as k, areas as k², volumes as k³. Area pays because it has two directions.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-end justify-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--background)] py-5">
          <div className="text-center">
            <div style={{ width: 40, height: 40 }} className="mx-auto border-2 border-[#1D4ED8] bg-[#1D4ED8]/10" />
            <p className="mt-1.5 font-mono text-[10px] text-[var(--muted-foreground)]">1×</p>
          </div>
          <div className="text-center">
            <div style={{ width: Math.min(120, 40 * k), height: Math.min(120, 40 * k) }} className="mx-auto border-2 border-[#1D4ED8] bg-[#1D4ED8]/10" />
            <p className="mt-1.5 font-mono text-[10px] text-[#1D4ED8]">{k}×</p>
          </div>
        </div>

        <LabSlider spec={{ id: "k", label: { "zh-CN": "相似比 k", "zh-TW": "相似比 k", en: "Similarity ratio k" }, min: 1, max: 3, step: 0.5, initial: 2 }} value={k} onChange={setK} />

        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "边长", v: `${k}×` },
            { k: "周长", v: `${perimeter}×` },
            { k: "面积", v: `${area}×` },
          ].map((it) => (
            <div key={it.k} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-center">
              <p className="text-[9.5px] text-[var(--muted-foreground)]">{t({ "zh-CN": it.k, "zh-TW": it.k, en: it.k === "边长" ? "Side" : it.k === "周长" ? "Perimeter" : "Area" })}</p>
              <p className="mt-0.5 font-mono text-[14px] text-[#1D4ED8]">{it.v}</p>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M036 相似骨架识别 ══════════════════ */

export function SkeletonSpotterLab() {
  const t = useTri();
  const [kind, setKind] = useState<"a" | "x" | "tri" | null>(null);

  const info: Record<string, Tri> = {
    a: { "zh-CN": "A 字型：平行底边截出小三角形，与大三角形共顶角。", "zh-TW": "A 字型：平行底邊截出小三角形，與大三角形共頂角。", en: "A-shape: a parallel base cuts a small triangle sharing the apex with the big one." },
    x: { "zh-CN": "X 字型：两条平行线被交叉线所截，对顶角相等。", "zh-TW": "X 字型：兩條平行線被交叉線所截，對頂角相等。", en: "X-shape: two parallel lines cut by crossing lines with equal vertical angles." },
    tri: { "zh-CN": "一线三等角：同一直线上三个等角，推出相似。", "zh-TW": "一線三等角：同一直線上三個等角，推出相似。", en: "Three equal angles on one line force similarity." },
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "点选一种骨架，看它在压轴题里长成什么样，再试图识别它。",
        "zh-TW": "點選一種骨架，看它在壓軸題裡長成什麼樣，再試圖識別它。",
        en: "Pick a skeleton to see what it looks like inside a hard problem, then try to spot it.",
      }}
      readout={kind ? info[kind] : { "zh-CN": "还没有选择骨架。", "zh-TW": "還沒有選擇骨架。", en: "No skeleton chosen yet." }}
      reached={kind === "tri"}
      epiphany={{
        "zh-CN": "压轴题的花样只是伪装，剥掉之后永远落在这几种相似骨架上。",
        "zh-TW": "壓軸題的花樣只是偽裝，剝掉之後永遠落在這幾種相似骨架上。",
        en: "The fancy surface of a hard problem is disguise; stripped away, it is always one of these similar-triangle skeletons.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 130" className="w-full max-w-[240px]">
            {kind === "a" && (
              <>
                <polygon points="100,15 30,115 170,115" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
                <line x1="65" y1="65" x2="135" y2="65" stroke="#1D4ED8" strokeWidth="1.6" />
              </>
            )}
            {kind === "x" && (
              <>
                <line x1="30" y1="40" x2="170" y2="40" stroke="#1D4ED8" strokeWidth="1.6" />
                <line x1="30" y1="95" x2="170" y2="95" stroke="#1D4ED8" strokeWidth="1.6" />
                <line x1="50" y1="95" x2="150" y2="40" stroke="var(--foreground)" strokeWidth="1.4" />
                <line x1="50" y1="40" x2="150" y2="95" stroke="var(--foreground)" strokeWidth="1.4" />
              </>
            )}
            {kind === "tri" && (
              <>
                <line x1="20" y1="100" x2="180" y2="100" stroke="#1D4ED8" strokeWidth="1.6" />
                <polygon points="60,100 100,55 140,100" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
                <text x="100" y="48" textAnchor="middle" className="fill-[#60A5FA] text-[9px]">α</text>
                <text x="66" y="112" className="fill-[#60A5FA] text-[9px]">α</text>
                <text x="128" y="112" className="fill-[#60A5FA] text-[9px]">α</text>
              </>
            )}
            {!kind && <text x="100" y="70" textAnchor="middle" className="fill-[var(--muted-foreground)] text-[10px]">选择下方骨架</text>}
          </svg>
        </div>

        <LabChoice
          spec={[
            { id: "a", label: { "zh-CN": "A 字型", "zh-TW": "A 字型", en: "A-shape" } },
            { id: "x", label: { "zh-CN": "X 字型", "zh-TW": "X 字型", en: "X-shape" } },
            { id: "tri", label: { "zh-CN": "一线三等角", "zh-TW": "一線三等角", en: "Three equal angles" } },
          ]}
          value={kind}
          onChange={(id) => setKind(id as "a" | "x" | "tri")}
          columns={3}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M037 没影子测塔高 ══════════════════ */

export function TowerMeasureLab() {
  const t = useTri();
  const [method, setMethod] = useState<"sight" | "mirror" | "homothety">("sight");
  const [distance, setDistance] = useState(30);
  const [elevation, setElevation] = useState(30);
  const [eye, setEye] = useState(1.6);

  const height = distance * Math.tan(deg(elevation)) + eye;
  /*
   * 镜面法：人眼高 eye、人到镜距离已知、镜到塔距离 = distance，
   * 入射角 = 反射角 ⇒ 两个直角三角形相似 ⇒ 塔高 = eye × (镜到塔 / 人到镜)。
   * 这里约定人到镜为 distance 的一半，所以比例是 2。
   */
  const mirrorHeight = eye * 2;

  const readout: Tri =
    method === "sight"
      ? { "zh-CN": `水平距离 ${distance} 米，仰角 ${elevation}°，眼高 ${eye} 米 → 塔高约 ${height.toFixed(1)} 米。`, "zh-TW": `水平距離 ${distance} 米，仰角 ${elevation}°，眼高 ${eye} 米 → 塔高約 ${height.toFixed(1)} 米。`, en: `Distance ${distance} m, elevation ${elevation}°, eye ${eye} m → tower ≈ ${height.toFixed(1)} m.` }
      : method === "mirror"
        ? { "zh-CN": `镜面反射：入射角 = 反射角，人眼 ${eye} 米；镜到塔是人到镜的 2 倍 → 塔高 = ${eye} × 2 = ${mirrorHeight.toFixed(1)} 米。`, "zh-TW": `鏡面反射：入射角 = 反射角，人眼 ${eye} 米；鏡到塔是人到鏡的 2 倍 → 塔高 = ${eye} × 2 = ${mirrorHeight.toFixed(1)} 米。`, en: `Mirror: incidence = reflection, eye ${eye} m; mirror-to-tower is twice person-to-mirror → tower = ${eye} × 2 = ${mirrorHeight.toFixed(1)} m.` }
        : { "zh-CN": `位似：以中心缩放，对应点共线，塔的像与人成同一比例。`, "zh-TW": `位似：以中心縮放，對應點共線，塔的像與人成同一比例。`, en: `Homothety: scaling from a centre keeps matching points collinear, so the tower's image is proportional to the person.` };

  return (
    <LabShell
      intro={{
        "zh-CN": "没有影子时，切换视线法、镜面法、位似法，看角度和距离怎样替代影子。",
        "zh-TW": "沒有影子時，切換視線法、鏡面法、位似法，看角度和距離怎樣替代影子。",
        en: "With no shadow, switch among sighting, mirror and homothety to see angles and distances take the shadow's place.",
      }}
      readout={readout}
      reached={method === "homothety"}
      epiphany={{
        "zh-CN": "影子只是工具之一。几何的相似与角度，让任何限制条件都有替代方案。",
        "zh-TW": "影子只是工具之一。幾何的相似與角度，讓任何限制條件都有替代方案。",
        en: "A shadow is only one tool. Similarity and angles give an alternative under any constraint.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 240 130" className="w-full">
            <line x1="10" y1="112" x2="230" y2="112" stroke="var(--border)" strokeWidth="2" />
            {/* 塔 */}
            <line x1="200" y1="112" x2="200" y2="18" stroke="#1D4ED8" strokeWidth="3" />
            {/* 观察者 */}
            <line x1={200 - (distance / 30) * 150} y1="112" x2={200 - (distance / 30) * 150} y2={112 - eye * 6} stroke="var(--foreground)" strokeWidth="2" />
            {/* 视线 */}
            <line
              x1={200 - (distance / 30) * 150}
              y1={112 - eye * 6}
              x2="200"
              y2={112 - height * 3}
              stroke="#60A5FA"
              strokeWidth="1.2"
              strokeDasharray="4 2"
            />
            {method === "mirror" && (
              <ellipse cx={200 - (distance / 30) * 75} cy="114" rx="10" ry="3" fill="#60A5FA" opacity="0.6" />
            )}
            {method === "homothety" && (
              <line x1="20" y1="112" x2="200" y2="18" stroke="#60A5FA" strokeWidth="0.8" strokeDasharray="2 3" />
            )}
          </svg>
        </div>

        <LabChoice
          spec={[
            { id: "sight", label: { "zh-CN": "视线法", "zh-TW": "視線法", en: "Sighting" } },
            { id: "mirror", label: { "zh-CN": "镜面法", "zh-TW": "鏡面法", en: "Mirror" } },
            { id: "homothety", label: { "zh-CN": "位似法", "zh-TW": "位似法", en: "Homothety" } },
          ]}
          value={method}
          onChange={(id) => setMethod(id as "sight" | "mirror" | "homothety")}
          columns={3}
        />

        {method === "sight" && (
          <>
            <LabSlider spec={{ id: "d", label: { "zh-CN": "水平距离", "zh-TW": "水平距離", en: "Distance" }, min: 10, max: 50, step: 1, initial: 30, unit: "m" }} value={distance} onChange={setDistance} />
            <LabSlider spec={{ id: "e", label: { "zh-CN": "仰角", "zh-TW": "仰角", en: "Elevation" }, min: 10, max: 60, step: 1, initial: 30, unit: "°" }} value={elevation} onChange={setElevation} />
            <LabSlider spec={{ id: "eye", label: { "zh-CN": "眼高", "zh-TW": "眼高", en: "Eye height" }, min: 1, max: 2, step: 0.1, initial: 1.6, unit: "m" }} value={eye} onChange={setEye} />
          </>
        )}
      </div>
    </LabShell>
  );
}

/* ══════════════════ M038 锐角三角函数 ══════════════════ */

export function TrigRatioLab() {
  const t = useTri();
  const [angle, setAngle] = useState(35);
  const [hyp, setHyp] = useState(10);

  const rad = deg(angle);
  const opp = hyp * Math.sin(rad);
  const adj = hyp * Math.cos(rad);

  const readout: Tri = {
    "zh-CN": `角 ${angle}°，斜边 ${hyp}：对边 ${opp.toFixed(2)}，邻边 ${adj.toFixed(2)}；sin ${Math.sin(rad).toFixed(3)}、cos ${Math.cos(rad).toFixed(3)}、tan ${Math.tan(rad).toFixed(3)}。`,
    "zh-TW": `角 ${angle}°，斜邊 ${hyp}：對邊 ${opp.toFixed(2)}，鄰邊 ${adj.toFixed(2)}；sin ${Math.sin(rad).toFixed(3)}、cos ${Math.cos(rad).toFixed(3)}、tan ${Math.tan(rad).toFixed(3)}。`,
    en: `Angle ${angle}°, hypotenuse ${hyp}: opposite ${opp.toFixed(2)}, adjacent ${adj.toFixed(2)}; sin ${Math.sin(rad).toFixed(3)}, cos ${Math.cos(rad).toFixed(3)}, tan ${Math.tan(rad).toFixed(3)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "改变角与斜边，看 sin、cos、tan 只随角度变，而与三角形大小无关。",
        "zh-TW": "改變角與斜邊，看 sin、cos、tan 只隨角度變，而與三角形大小無關。",
        en: "Change the angle and hypotenuse: sin, cos, tan depend only on the angle, not the triangle's size.",
      }}
      readout={readout}
      reached={hyp !== 10}
      epiphany={{
        "zh-CN": "同一个角的所有直角三角形都相似，所以比值恒定。三角函数本质是「角 → 边长比」的映射。",
        "zh-TW": "同一個角的所有直角三角形都相似，所以比值恆定。三角函數本質是「角 → 邊長比」的映射。",
        en: "All right triangles with the same angle are similar, so the ratios are constant. Trig is a map from angle to side ratio.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 220 140" className="w-full">
            <polygon
              points={`20,120 ${20 + adj * 10},120 ${20 + adj * 10},${120 - opp * 10}`}
              fill="#1D4ED8"
              fillOpacity="0.1"
              stroke="#1D4ED8"
              strokeWidth="1.6"
            />
            <text x={30 + adj * 10} y={126} className="fill-[var(--muted-foreground)] text-[9px]">邻 {adj.toFixed(1)}</text>
            <text x={20 + adj * 10 + 3} y={70 - opp * 5} className="fill-[#1D4ED8] text-[9px]">对 {opp.toFixed(1)}</text>
            <text x={30 + adj * 3} y={70 - opp * 3} className="fill-[var(--foreground)] text-[9px]">{hyp}</text>
            <path d={`M 48 120 A 28 28 0 0 0 ${20 + 28 * Math.cos(rad)} ${120 - 28 * Math.sin(rad)}`} fill="none" stroke="#60A5FA" strokeWidth="1.4" />
            <text x="62" y="114" className="fill-[#60A5FA] text-[9px]">{angle}°</text>
          </svg>
        </div>

        <LabSlider spec={{ id: "angle", label: { "zh-CN": "锐角", "zh-TW": "銳角", en: "Acute angle" }, min: 15, max: 75, step: 1, initial: 35, unit: "°" }} value={angle} onChange={setAngle} />
        <LabSlider spec={{ id: "hyp", label: { "zh-CN": "斜边", "zh-TW": "斜邊", en: "Hypotenuse" }, min: 5, max: 15, step: 1, initial: 10 }} value={hyp} onChange={setHyp} />

        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "sin", v: Math.sin(rad).toFixed(3) },
            { k: "cos", v: Math.cos(rad).toFixed(3) },
            { k: "tan", v: Math.tan(rad).toFixed(3) },
          ].map((it) => (
            <div key={it.k} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-center">
              <p className="font-mono text-[10px] text-[var(--muted-foreground)]">{it.k}</p>
              <p className="mt-0.5 font-mono text-[13px] text-[#1D4ED8]">{it.v}</p>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M039 作高法 ══════════════════ */

export function AltitudeDropLab() {
  const t = useTri();
  const [base, setBase] = useState(8);
  const [side, setSide] = useState(6);
  const [foot, setFoot] = useState(3);

  /*
   * ⛔ 垂足在底边外时，底边分段是「差」：两段分别为 foot 与 |base − foot|，
   *    高仍由勾股定理给出，但底边长度必须取绝对值，不能出现负面积。
   */
  const h = Math.sqrt(Math.max(0, side * side - foot * foot));
  const inside = foot >= 0 && foot <= base;
  const other = Math.sqrt(Math.max(0, side * side - (base - foot) * (base - foot)));
  const valid = h > 0 && other > 0;

  const readout: Tri = {
    "zh-CN": `底 ${base}，腰 ${side}，垂足到端点 ${foot}：高 ${h.toFixed(2)}，另一段 ${(base - foot).toFixed(2)}，面积 ${((base * h) / 2).toFixed(2)}。`,
    "zh-TW": `底 ${base}，腰 ${side}，垂足到端點 ${foot}：高 ${h.toFixed(2)}，另一段 ${(base - foot).toFixed(2)}，面積 ${((base * h) / 2).toFixed(2)}。`,
    en: `Base ${base}, side ${side}, foot at ${foot}: height ${h.toFixed(2)}, other part ${(base - foot).toFixed(2)}, area ${((base * h) / 2).toFixed(2)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动垂足位置，看高线如何把斜三角形拆成两个直角三角形。垂足跑到外面时要小心符号。",
        "zh-TW": "拖動垂足位置，看高線如何把斜三角形拆成兩個直角三角形。垂足跑到外面時要小心符號。",
        en: "Drag the foot and watch the altitude split the triangle into two right ones. Beware signs when the foot leaves the base.",
      }}
      readout={readout}
      reached={!inside}
      epiphany={{
        "zh-CN": "作高的意义只有一个：造出直角，让勾股与三角函数接手。垂足在外面时，底边分段变成「差」，符号不能丢。",
        "zh-TW": "作高的意義只有一個：造出直角，讓勾股與三角函數接手。垂足在外面時，底邊分段變成「差」，符號不能丟。",
        en: "An altitude exists for one reason: to create right angles for Pythagoras and trig. When the foot is outside, the base split becomes a difference and signs matter.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 220 140" className="w-full">
            <line x1="20" y1="112" x2="200" y2="112" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
            <polygon points={`20,112 ${20 + base * 20},112 ${20 + foot * 20},${112 - h * 16}`} fill="#1D4ED8" fillOpacity="0.1" stroke="#1D4ED8" strokeWidth="1.6" />
            {foot > 0 && foot < base && (
              <line x1={20 + foot * 20} y1="112" x2={20 + foot * 20} y2={112 - h * 16} stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="3 2" />
            )}
            <rect x={20 + foot * 20 - 6} y="106" width="6" height="6" fill="none" stroke="#60A5FA" strokeWidth="1" />
            <text x={20 + foot * 20 + 3} y={104 - h * 8} className="fill-[#60A5FA] text-[9px]">h={h.toFixed(1)}</text>
          </svg>
        </div>

        <LabSlider spec={{ id: "base", label: { "zh-CN": "底边", "zh-TW": "底邊", en: "Base" }, min: 4, max: 10, step: 1, initial: 8 }} value={base} onChange={setBase} />
        <LabSlider spec={{ id: "side", label: { "zh-CN": "腰", "zh-TW": "腰", en: "Side" }, min: 4, max: 9, step: 1, initial: 6 }} value={side} onChange={setSide} />
        <LabSlider spec={{ id: "foot", label: { "zh-CN": "垂足位置", "zh-TW": "垂足位置", en: "Foot position" }, min: -2, max: base + 2, step: 1, initial: 3 }} value={foot} onChange={setFoot} />

        <p className={`text-[11px] ${valid ? "text-[var(--muted-foreground)]" : "text-[#1D4ED8]"}`}>
          {t({
            "zh-CN": inside ? "垂足在底边上，高线在三角形内部。" : "垂足在底边外，底边分段成了「差」，注意符号。",
            "zh-TW": inside ? "垂足在底邊上，高線在三角形內部。" : "垂足在底邊外，底邊分段成了「差」，注意符號。",
            en: inside ? "The foot is on the base, so the altitude lies inside." : "The foot is off the base, so the split is a difference; mind the signs.",
          })}
        </p>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M040 测绘三难题 ══════════════════ */

export function SurveyToolkitLab() {
  const t = useTri();
  const [mode, setMode] = useState<"elevation" | "slope" | "bearing">("elevation");
  const [a, setA] = useState(30);
  const [d, setD] = useState(100);

  const value =
    mode === "elevation" ? d * Math.tan(deg(a)) : mode === "slope" ? (a / 100) * d : d;

  const readout: Tri =
    mode === "elevation"
      ? { "zh-CN": `仰角 ${a}°、水平距离 ${d}：目标高 ${value.toFixed(1)}。`, "zh-TW": `仰角 ${a}°、水平距離 ${d}：目標高 ${value.toFixed(1)}。`, en: `Elevation ${a}°, distance ${d}: target height ${value.toFixed(1)}.` }
      : mode === "slope"
        ? { "zh-CN": `坡度 ${a}%、水平距离 ${d}：升高 ${value.toFixed(1)}。`, "zh-TW": `坡度 ${a}%、水平距離 ${d}：升高 ${value.toFixed(1)}。`, en: `Slope ${a}%, distance ${d}: rise ${value.toFixed(1)}.` }
        : { "zh-CN": `方位角 ${a}°、距离 ${d}：目标坐标约 (${(d * Math.sin(deg(a))).toFixed(1)}, ${(d * Math.cos(deg(a))).toFixed(1)})。`, "zh-TW": `方位角 ${a}°、距離 ${d}：目標坐標約 (${(d * Math.sin(deg(a))).toFixed(1)}, ${(d * Math.cos(deg(a))).toFixed(1)})。`, en: `Bearing ${a}°, distance ${d}: target ≈ (${(d * Math.sin(deg(a))).toFixed(1)}, ${(d * Math.cos(deg(a))).toFixed(1)}).` };

  return (
    <LabShell
      intro={{
        "zh-CN": "在仰角、坡度、方位角三种场景间切换，体会它们都落在同一个直角三角形上。",
        "zh-TW": "在仰角、坡度、方位角三種場景間切換，體會它們都落在同一個直角三角形上。",
        en: "Switch among elevation, slope and bearing to see they all reduce to the same right triangle.",
      }}
      readout={readout}
      reached={mode === "bearing"}
      epiphany={{
        "zh-CN": "三大难题共用一个钥匙：把文字情境正确画成含直角三角形的图。公式其实都是三角函数。",
        "zh-TW": "三大難題共用一個鑰匙：把文字情境正確畫成含直角三角形的圖。公式其實都是三角函數。",
        en: "All three share one key: drawing the words as a figure with a right triangle. The formulas are all just trig.",
      }}
    >
      <div className="space-y-4">
        <LabChoice
          spec={[
            { id: "elevation", label: { "zh-CN": "仰角", "zh-TW": "仰角", en: "Elevation" } },
            { id: "slope", label: { "zh-CN": "坡度", "zh-TW": "坡度", en: "Slope" } },
            { id: "bearing", label: { "zh-CN": "方位角", "zh-TW": "方位角", en: "Bearing" } },
          ]}
          value={mode}
          onChange={(id) => setMode(id as "elevation" | "slope" | "bearing")}
          columns={3}
        />
        <LabSlider
          spec={{ id: "a", label: mode === "slope" ? { "zh-CN": "坡度（%）", "zh-TW": "坡度（%）", en: "Slope (%)" } : { "zh-CN": "角度", "zh-TW": "角度", en: "Angle" }, min: 5, max: mode === "slope" ? 60 : 65, step: 1, initial: 30, unit: mode === "slope" ? "%" : "°" }}
          value={a}
          onChange={setA}
        />
        <LabSlider spec={{ id: "d", label: { "zh-CN": "水平距离", "zh-TW": "水平距離", en: "Distance" }, min: 20, max: 200, step: 10, initial: 100, unit: "m" }} value={d} onChange={setD} />

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2">
          <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "计算结果", "zh-TW": "計算結果", en: "Result" })}</p>
          <p className="mt-0.5 font-mono text-[15px] text-[#1D4ED8]">
            {mode === "bearing"
              ? `(${(d * Math.sin(deg(a))).toFixed(1)}, ${(d * Math.cos(deg(a))).toFixed(1)})`
              : value.toFixed(1)}
          </p>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ M041 垂径定理 ══════════════════ */

export function PerpendicularChordLab() {
  const t = useTri();
  const [r, setR] = useState(10);
  const [chord, setChord] = useState(12);

  /*
   * ⛔ **不静默截断**——弦长超过直径是真实的不可能状态，
   *    要让学习者看见，而不是偷偷把半弦夹到半径。
   *    不可能时半弦按真实值算，弦心距显示为 0（避免根号下负数）。
   */
  const valid = chord <= 2 * r;
  const half = chord / 2;
  const dist = valid ? Math.sqrt(Math.max(0, r * r - half * half)) : 0;

  const readout: Tri = {
    "zh-CN": valid
      ? `半径 ${r}、弦长 ${chord}：半弦 ${half}，弦心距 ${dist.toFixed(2)}（r² = a² + d²）。`
      : `弦长 ${chord} 超过直径 ${2 * r}：这样的弦不存在。`,
    "zh-TW": valid
      ? `半徑 ${r}、弦長 ${chord}：半弦 ${half}，弦心距 ${dist.toFixed(2)}（r² = a² + d²）。`
      : `弦長 ${chord} 超過直徑 ${2 * r}：這樣的弦不存在。`,
    en: valid
      ? `Radius ${r}, chord ${chord}: half-chord ${half}, distance to centre ${dist.toFixed(2)} (r² = a² + d²).`
      : `Chord ${chord} exceeds the diameter ${2 * r}: no such chord exists.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动半径与弦长，看半径、半弦、弦心距如何始终保持 r² = 半弦² + 弦心距²。",
        "zh-TW": "拖動半徑與弦長，看半徑、半弦、弦心距如何始終保持 r² = 半弦² + 弦心距²。",
        en: "Drag radius and chord and watch r² = half-chord² + distance² hold every time.",
      }}
      readout={readout}
      reached={valid && chord === 2 * r}
      epiphany={{
        "zh-CN": "垂径定理把圆的问题变成直角三角形问题：弦的一半、弦心距、半径，正好凑成勾股。",
        "zh-TW": "垂徑定理把圓的問題變成直角三角形問題：弦的一半、弦心距、半徑，正好湊成勾股。",
        en: "The theorem turns circles into right triangles: half-chord, distance and radius fit Pythagoras exactly.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 160" className="w-full max-w-[220px]">
            <circle cx="100" cy="80" r={r * 6} fill="none" stroke="var(--foreground)" strokeWidth="1.4" />
            {/* 弦（不可能时画成直径并标红） */}
            <line
              x1={100 - Math.min(half, r) * 6}
              y1={80 + dist * 6}
              x2={100 + Math.min(half, r) * 6}
              y2={80 + dist * 6}
              stroke={valid ? "#1D4ED8" : "#DC2626"}
              strokeWidth="2"
            />
            {/* 弦心距 */}
            <line x1="100" y1="80" x2="100" y2={80 + dist * 6} stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="3 2" />
            {/* 半径 */}
            <line x1="100" y1="80" x2={100 + half * 6} y2={80 + dist * 6} stroke="#1D4ED8" strokeWidth="1.3" />
            <circle cx="100" cy="80" r="2" fill="var(--foreground)" />
            <text x="104" y={84 + (dist * 6) / 2} className="fill-[#60A5FA] text-[9px]">d</text>
            <text x={100 + (half * 6) / 2} y={76 + (dist * 6) / 2} className="fill-[#1D4ED8] text-[9px]">r</text>
            <text x={100 + (half * 6) / 2} y={94 + dist * 6} className="fill-[#1D4ED8] text-[9px]">a</text>
          </svg>
        </div>

        <LabSlider spec={{ id: "r", label: { "zh-CN": "半径 r", "zh-TW": "半徑 r", en: "Radius r" }, min: 5, max: 12, step: 1, initial: 10 }} value={r} onChange={setR} />
        <LabSlider spec={{ id: "c", label: { "zh-CN": "弦长", "zh-TW": "弦長", en: "Chord" }, min: 2, max: 26, step: 2, initial: 12 }} value={chord} onChange={setChord} />

        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "r²", v: (r * r).toString() },
            { k: "a²", v: (half * half).toString() },
            { k: "d²", v: valid ? (dist * dist).toFixed(1) : "—" },
          ].map((it) => (
            <div key={it.k} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-center">
              <p className="font-mono text-[10px] text-[var(--muted-foreground)]">{it.k}</p>
              <p className="mt-0.5 font-mono text-[13px] text-[#1D4ED8]">{it.v}</p>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U001 链式法则 · 齿轮传动 ══════════════════ */

export function ChainRuleGearsLab() {
  const t = useTri();
  const [outer, setOuter] = useState(3);
  const [inner, setInner] = useState(2);

  const total = outer * inner;

  const readout: Tri = {
    "zh-CN": `外层变化率 ${outer}，内层变化率 ${inner}，整体变化率 ${outer} × ${inner} = ${total}。`,
    "zh-TW": `外層變化率 ${outer}，內層變化率 ${inner}，整體變化率 ${outer} × ${inner} = ${total}。`,
    en: `Outer rate ${outer}, inner rate ${inner}, overall ${outer} × ${inner} = ${total}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "像齿轮传动一样，调外圈与内圈的变化率，看整体变化率怎样是二者之积。",
        "zh-TW": "像齒輪傳動一樣，調外圈與內圈的變化率，看整體變化率怎樣是二者之積。",
        en: "Like meshing gears, tune the outer and inner rates and watch the overall rate be their product.",
      }}
      readout={readout}
      reached={outer > 1 && inner > 1}
      epiphany={{
        "zh-CN": "不必死磕整体：外部变化率乘内部变化率，就是整体的变化率。这就是 (f∘g)′ = f′·g′。",
        "zh-TW": "不必死磕整體：外部變化率乘內部變化率，就是整體的變化率。這就是 (f∘g)′ = f′·g′。",
        en: "No need to tackle the whole: outer rate times inner rate is the overall rate, i.e. (f∘g)′ = f′·g′.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 200 120" className="w-full max-w-[240px]">
            <g transform="translate(70,60)">
              <circle r={38} fill="none" stroke="#1D4ED8" strokeWidth="2" />
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i * Math.PI) / 6;
                return <line key={i} x1={Math.cos(a) * 32} y1={Math.sin(a) * 32} x2={Math.cos(a) * 38} y2={Math.sin(a) * 38} stroke="#1D4ED8" strokeWidth="1.4" />;
              })}
              <text textAnchor="middle" y="4" className="fill-[#1D4ED8] text-[10px]">f′</text>
            </g>
            <g transform="translate(140,60)">
              <circle r={24} fill="none" stroke="#60A5FA" strokeWidth="2" />
              {Array.from({ length: 10 }, (_, i) => {
                const a = (i * Math.PI) / 5;
                return <line key={i} x1={Math.cos(a) * 19} y1={Math.sin(a) * 19} x2={Math.cos(a) * 24} y2={Math.sin(a) * 24} stroke="#60A5FA" strokeWidth="1.2" />;
              })}
              <text textAnchor="middle" y="4" className="fill-[#60A5FA] text-[9px]">g′</text>
            </g>
          </svg>
        </div>

        <LabSlider spec={{ id: "o", label: { "zh-CN": "外层变化率 f′", "zh-TW": "外層變化率 f′", en: "Outer rate f′" }, min: 1, max: 5, step: 1, initial: 3 }} value={outer} onChange={setOuter} />
        <LabSlider spec={{ id: "i", label: { "zh-CN": "内层变化率 g′", "zh-TW": "內層變化率 g′", en: "Inner rate g′" }, min: 1, max: 5, step: 1, initial: 2 }} value={inner} onChange={setInner} />

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-center">
          <p className="font-mono text-[15px] text-[#1D4ED8]">{outer} × {inner} = {total}</p>
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U002 洛必达法则 · 切线斜率 ══════════════════ */

export function LHopitalLab() {
  const t = useTri();
  const [x, setX] = useState(2);

  const f = Math.sin(x);
  const g = x;
  const ratio = f / g;
  const fPrime = Math.cos(x);
  const gPrime = 1;
  const limRatio = fPrime / gPrime;

  const readout: Tri = {
    "zh-CN": `在 x = ${x}：f/g = ${ratio.toFixed(3)}，f′/g′ = ${limRatio.toFixed(3)}；当 x → 0 两者都趋于 1。`,
    "zh-TW": `在 x = ${x}：f/g = ${ratio.toFixed(3)}，f′/g′ = ${limRatio.toFixed(3)}；當 x → 0 兩者都趨於 1。`,
    en: `At x = ${x}: f/g = ${ratio.toFixed(3)}, f′/g′ = ${limRatio.toFixed(3)}; as x → 0 both tend to 1.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "以 sin x / x 为例，拖动 x 靠近 0，看比值与导数之比都收敛到同一个值。",
        "zh-TW": "以 sin x / x 為例，拖動 x 靠近 0，看比值與導數之比都收斂到同一個值。",
        en: "Taking sin x / x, drag x toward 0 and watch the ratio and the derivative ratio converge to the same value.",
      }}
      readout={readout}
      reached={x <= 0.5}
      epiphany={{
        "zh-CN": "0/0 时，曲线在交点附近近似其切线，比值由斜率之比决定，这就是洛必达法则的几何直觉。",
        "zh-TW": "0/0 時，曲線在交點附近近似其切線，比值由斜率之比決定，這就是洛必達法則的幾何直覺。",
        en: "At 0/0 the curves resemble their tangents near the point, so the ratio is set by the slopes: the geometry behind L'Hôpital.",
      }}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <svg viewBox="0 0 220 140" className="w-full">
            <line x1="20" y1="120" x2="200" y2="120" stroke="var(--border)" strokeWidth="1" />
            <line x1="40" y1="14" x2="40" y2="126" stroke="var(--border)" strokeWidth="1" />
            {/* sin x */}
            <polyline
              points={Array.from({ length: 80 }, (_, i) => {
                const xx = (i / 79) * 6;
                return `${40 + xx * 24},${120 - Math.sin(xx) * 50}`;
              }).join(" ")}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="1.6"
            />
            {/* x */}
            <line x1="40" y1="120" x2="184" y2={120 - 6 * 50 * 0.2} stroke="#60A5FA" strokeWidth="1.4" />
            <circle cx={40 + x * 24} cy={120 - Math.sin(x) * 50} r="3" fill="#1D4ED8" />
            <line x1={40 + x * 24} y1="120" x2={40 + x * 24} y2={120 - Math.sin(x) * 50} stroke="var(--muted-foreground)" strokeWidth="0.8" strokeDasharray="2 2" />
            <text x={40 + x * 24 + 3} y={116 - Math.sin(x) * 50} className="fill-[#1D4ED8] text-[9px]">sin x</text>
            <text x={44 + x * 24} y="134" className="fill-[var(--muted-foreground)] text-[8px]">x={x}</text>
          </svg>
        </div>

        <LabSlider spec={{ id: "x", label: { "zh-CN": "x（越接近 0 越好看）", "zh-TW": "x（越接近 0 越好看）", en: "x (closer to 0 is clearer)" }, min: 0.2, max: 4, step: 0.2, initial: 2 }} value={x} onChange={setX} />

        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "sin x / x", v: ratio.toFixed(3) },
            { k: "cos x / 1", v: limRatio.toFixed(3) },
          ].map((it) => (
            <div key={it.k} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-center">
              <p className="font-mono text-[9.5px] text-[var(--muted-foreground)]">{it.k}</p>
              <p className="mt-0.5 font-mono text-[13px] text-[#1D4ED8]">{it.v}</p>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ U003 时间透支 · 跨期消费 ══════════════════ */

export function TimeOverdraftLab() {
  const t = useTri();
  const [spend, setSpend] = useState(100);
  const [rate, setRate] = useState(10);

  const future = spend * (1 + rate / 100);
  const presentValue = spend / (1 + rate / 100);

  const readout: Tri = {
    "zh-CN": `今天多花 ${spend}，按 ${rate}% 利率，未来要还约 ${future.toFixed(0)}；反过来的 ${spend} 折现到今天约 ${presentValue.toFixed(0)}。`,
    "zh-TW": `今天多花 ${spend}，按 ${rate}% 利率，未來要還約 ${future.toFixed(0)}；反過來的 ${spend} 折現到今天約 ${presentValue.toFixed(0)}。`,
    en: `Spending ${spend} today at ${rate}% costs about ${future.toFixed(0)} later; conversely ${spend} later is worth about ${presentValue.toFixed(0)} today.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节今天的花费与利率，看「透支未来」如何被放大成更大的未来代价。",
        "zh-TW": "調節今天的花費與利率，看「透支未來」如何被放大成更大的未來代價。",
        en: "Adjust today's spending and the rate to see 'borrowing from the future' inflate into a bigger later cost.",
      }}
      readout={readout}
      reached={rate >= 20}
      epiphany={{
        "zh-CN": "焦虑源于未来代价模糊。把它折算成具体数字，透支就不再是无形的恐惧，而是可权衡的取舍。",
        "zh-TW": "焦慮源於未來代價模糊。把它折算成具體數字，透支就不再是無形的恐懼，而是可權衡的取捨。",
        en: "Anxiety thrives on vague future costs. Quantify them and overdraft stops being a shapeless fear and becomes a weighable trade-off.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-stretch gap-2">
          <div className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-center">
            <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "今天", "zh-TW": "今天", en: "Today" })}</p>
            <p className="mt-0.5 font-mono text-[14px] text-[var(--foreground)]">+{spend}</p>
          </div>
          <div className="flex items-center text-[var(--muted-foreground)]">→</div>
          <div className="flex-1 rounded-lg border border-[#1D4ED8]/40 bg-[var(--background)] px-3 py-2 text-center">
            <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "未来要还", "zh-TW": "未來要還", en: "Repay later" })}</p>
            <p className="mt-0.5 font-mono text-[14px] text-[#1D4ED8]">−{future.toFixed(0)}</p>
          </div>
        </div>

        <LabSlider spec={{ id: "s", label: { "zh-CN": "今天多花", "zh-TW": "今天多花", en: "Spend today" }, min: 50, max: 300, step: 10, initial: 100 }} value={spend} onChange={setSpend} />
        <LabSlider spec={{ id: "r", label: { "zh-CN": "利率", "zh-TW": "利率", en: "Rate" }, min: 0, max: 40, step: 1, initial: 10, unit: "%" }} value={rate} onChange={setRate} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ U004 分数与比例 · 幸存者偏差 ══════════════════ */

export function SurvivorFractionLab() {
  const t = useTri();
  const [total, setTotal] = useState(1000);
  const [winners, setWinners] = useState(10);

  const share = winners / total;
  const percent = share * 100;

  const readout: Tri = {
    "zh-CN": `1 万人里只有 ${winners} 人「年薪百万」：比例 ${share.toFixed(4)}，即 ${percent.toFixed(2)}%。`,
    "zh-TW": `1 萬人裡只有 ${winners} 人「年薪百萬」：比例 ${share.toFixed(4)}，即 ${percent.toFixed(2)}%。`,
    en: `Only ${winners} of ${total} earn 'a million': a share of ${share.toFixed(4)}, i.e. ${percent.toFixed(2)}%.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调节「百万年薪」的人数与总人数，看被刷屏的只是多么小的一个比例。",
        "zh-TW": "調節「百萬年薪」的人數與總人數，看被刷屏的只是多麼小的一個比例。",
        en: "Adjust the million-earners and the total to see what a sliver the feed actually shows.",
      }}
      readout={readout}
      reached={percent < 1}
      epiphany={{
        "zh-CN": "信息流只展示分子，不展示分母。用比例和分母重新审视，焦虑就被缩回它真实的尺寸。",
        "zh-TW": "信息流只展示分子，不展示分母。用比例和分母重新審視，焦慮就被縮回它真實的尺寸。",
        en: "Feeds show the numerator, never the denominator. Re-reading with both shrinks the anxiety back to its true size.",
      }}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4">
          <div className="flex h-8 w-full overflow-hidden rounded-md">
            <div className="bg-[#1D4ED8]" style={{ width: `${Math.max(2, percent)}%` }} />
            <div className="flex-1 bg-[var(--border)]" />
          </div>
          <div className="mt-1.5 flex justify-between text-[9.5px] text-[var(--muted-foreground)]">
            <span>{t({ "zh-CN": "百万：", "zh-TW": "百萬：", en: "Million: " })}{percent.toFixed(2)}%</span>
            <span>{t({ "zh-CN": "其余：", "zh-TW": "其餘：", en: "Rest: " })}{(100 - percent).toFixed(2)}%</span>
          </div>
        </div>

        <LabSlider spec={{ id: "w", label: { "zh-CN": "年薪百万人数", "zh-TW": "年薪百萬人數", en: "Million earners" }, min: 5, max: 200, step: 5, initial: 10 }} value={winners} onChange={setWinners} />

        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "比例", v: share.toFixed(4) },
            { k: "百分数", v: `${percent.toFixed(2)}%` },
          ].map((it) => (
            <div key={it.k} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-center">
              <p className="text-[9.5px] text-[var(--muted-foreground)]">{t({ "zh-CN": it.k, "zh-TW": it.k, en: it.k === "比例" ? "Share" : "Percent" })}</p>
              <p className="mt-0.5 font-mono text-[13px] text-[#1D4ED8]">{it.v}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-[var(--muted-foreground)]">
          {t({ "zh-CN": `总人数固定为 ${total.toLocaleString()}。`, "zh-TW": `總人數固定為 ${total.toLocaleString()}。`, en: `Total population fixed at ${total.toLocaleString()}.` })}
        </p>
        <button
          type="button"
          onClick={() => setTotal(total === 1000 ? 10000 : 1000)}
          className="rounded-md border border-[var(--border)] px-3 py-1.5 text-[11px] text-[var(--muted-foreground)] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
        >
          {t({ "zh-CN": "切换总人数（1 千 / 1 万）", "zh-TW": "切換總人數（1 千 / 1 萬）", en: "Toggle total (1k / 10k)" })}
        </button>
      </div>
    </LabShell>
  );
}
