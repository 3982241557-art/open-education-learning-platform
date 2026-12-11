"use client";

import { useState } from "react";
import {
  LabShell,
  LabSlider,
  useTri,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 小学 P001–P005 与初中 M042–M051 的互动实验 · 分册 G
 * ==================================================
 *
 * 延续黑 / 蓝 / 白极简风格，兼容浅色与深色模式。
 * 每个实验都真正可操作，没有空壳。
 */

/* ══════════════════ P001 一一对应 ══════════════════ */

export function ScoreLadderLab() {
  const [kids, setKids] = useState(5);
  const [chairs, setChairs] = useState(7);
  const pairs = Math.min(kids, chairs);
  const extraChairs = chairs - pairs;
  const extraKids = kids - pairs;

  const readout: Tri = {
    "zh-CN": `${kids} 个小朋友、${chairs} 把椅子：配对 ${pairs} 对，剩下 ${
      extraChairs > 0 ? `${extraChairs} 把椅子` : extraKids > 0 ? `${extraKids} 个小朋友` : "没有剩余"
    }。`,
    "zh-TW": `${kids} 個小朋友、${chairs} 把椅子：配對 ${pairs} 對，剩下 ${
      extraChairs > 0 ? `${extraChairs} 把椅子` : extraKids > 0 ? `${extraKids} 個小朋友` : "沒有剩餘"
    }。`,
    en: `${kids} kids, ${chairs} chairs: ${pairs} pairs, leaving ${
      extraChairs > 0 ? `${extraChairs} chairs` : extraKids > 0 ? `${extraKids} kids` : "nothing"
    }.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "让每个小朋友坐一把椅子，拖动人数与椅数，看谁先没得配。",
        "zh-TW": "讓每個小朋友坐一把椅子，拖動人數與椅數，看誰先沒得配。",
        en: "Give each kid a chair; drag the counts and see who runs out first.",
      }}
      readout={readout}
      reached={kids === chairs}
      epiphany={{
        "zh-CN": "落单的那一方更多，不用报出任何数字。",
        "zh-TW": "落單的那一方更多，不用報出任何數字。",
        en: "The leftover side is bigger, without saying any number.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <div className="flex items-end gap-1">
            {Array.from({ length: Math.max(kids, chairs) }).map((_, i) => {
              const hasKid = i < kids;
              const hasChair = i < chairs;
              const paired = i < pairs;
              return (
                <div key={i} className="flex flex-col items-center gap-0.5">
                  <div
                    className="h-3 w-3 rounded-full border"
                    style={{
                      background: hasKid ? (paired ? "#1D4ED8" : "transparent") : "none",
                      borderColor: hasKid ? "#1D4ED8" : "transparent",
                    }}
                  />
                  <div
                    className="h-3 w-4 rounded-sm border"
                    style={{
                      background: hasChair ? (paired ? "#1D4ED8" : "transparent") : "none",
                      borderColor: hasChair ? "#1D4ED8" : "transparent",
                      opacity: hasChair ? 1 : 0,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <LabSlider spec={{ id: "kids", label: { "zh-CN": "小朋友", "zh-TW": "小朋友", en: "Kids" }, min: 1, max: 8, step: 1, initial: 5 }} value={kids} onChange={setKids} />
        <LabSlider spec={{ id: "chairs", label: { "zh-CN": "椅子", "zh-TW": "椅子", en: "Chairs" }, min: 1, max: 8, step: 1, initial: 7 }} value={chairs} onChange={setChairs} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P002 零的两层魔法 ══════════════════ */

export function EffortDistanceLab() {
  const [digit, setDigit] = useState(3);
  const [zeros, setZeros] = useState(2);
  const value = digit * Math.pow(10, zeros);

  const readout: Tri = {
    "zh-CN": `${digit} 后面加 ${zeros} 个 0：${digit} 被推到${zeros === 0 ? "个位" : zeros === 1 ? "十位" : zeros === 2 ? "百位" : "千位"}，变成 ${value}。`,
    "zh-TW": `${digit} 後面加 ${zeros} 個 0：${digit} 被推到${zeros === 0 ? "個位" : zeros === 1 ? "十位" : zeros === 2 ? "百位" : "千位"}，變成 ${value}。`,
    en: `${digit} with ${zeros} trailing zero(s): it lands in the ${["ones", "tens", "hundreds", "thousands"][zeros]} place, giving ${value}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动数字与 0 的个数，看零如何占位并把数字一路放大。",
        "zh-TW": "拖動數字與 0 的個數，看零如何占位並把數字一路放大。",
        en: "Drag the digit and the number of zeros and watch zero placeholder and amplify.",
      }}
      readout={readout}
      reached={zeros === 3}
      epiphany={{
        "zh-CN": "零自己空无一物，却稳稳托住了整数的底盘。",
        "zh-TW": "零自己空無一物，卻穩穩托住了整數的底盤。",
        en: "Zero holds nothing, yet it steadies the whole number.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4 font-mono text-[20px] text-[var(--foreground)]">
          <span className="text-[#1D4ED8]">{digit}</span>
          {Array.from({ length: zeros }).map((_, i) => (
            <span key={i} className="text-[var(--muted-foreground)]">0</span>
          ))}
        </div>
        <LabSlider spec={{ id: "digit", label: { "zh-CN": "数字", "zh-TW": "數字", en: "Digit" }, min: 1, max: 9, step: 1, initial: 3 }} value={digit} onChange={setDigit} />
        <LabSlider spec={{ id: "zeros", label: { "zh-CN": "0 的个数", "zh-TW": "0 的個數", en: "Zeros" }, min: 0, max: 3, step: 1, initial: 2 }} value={zeros} onChange={setZeros} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P003 整体减已知 ══════════════════ */

export function TaskTimelineLab() {
  const [total, setTotal] = useState(7);
  const [left, setLeft] = useState(3);
  const right = total - left;

  const readout: Tri = {
    "zh-CN": `一共 ${total} 条鱼，左手 ${left} 条，右手 = ${total} − ${left} = ${right} 条。`,
    "zh-TW": `一共 ${total} 條魚，左手 ${left} 條，右手 = ${total} − ${left} = ${right} 條。`,
    en: `${total} fish, ${left} in the left hand: right = ${total} − ${left} = ${right}.`,
  };

  const safeLeft = Math.min(left, total);
  return (
    <LabShell
      intro={{
        "zh-CN": "拖动总数与左手条数，右手会被自动推算出来。",
        "zh-TW": "拖動總數與左手條數，右手會被自動推算出來。",
        en: "Drag the total and the left-hand count; the right hand is deduced.",
      }}
      readout={readout}
      reached={right === 0}
      epiphany={{
        "zh-CN": "整体减去已知，必然等于未知。",
        "zh-TW": "整體減去已知，必然等於未知。",
        en: "Whole minus known always equals unknown.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <div className="flex items-center gap-3 text-[12px]">
            <span className="rounded border border-[#1D4ED8] px-2 py-1 text-[#1D4ED8]">已知 {safeLeft}</span>
            <span className="text-[var(--muted-foreground)]">+</span>
            <span className="rounded bg-[#1D4ED8] px-2 py-1 text-white">未知 {right}</span>
            <span className="text-[var(--muted-foreground)]">=</span>
            <span className="rounded border border-[var(--border)] px-2 py-1 text-[var(--foreground)]">整体 {total}</span>
          </div>
        </div>
        <LabSlider spec={{ id: "total", label: { "zh-CN": "总数", "zh-TW": "總數", en: "Total" }, min: 1, max: 12, step: 1, initial: 7 }} value={total} onChange={setTotal} />
        <LabSlider spec={{ id: "left", label: { "zh-CN": "左手（已知）", "zh-TW": "左手（已知）", en: "Left (known)" }, min: 0, max: 12, step: 1, initial: 3 }} value={left} onChange={setLeft} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P004 传递性 ══════════════════ */

export function FairShareLab() {
  const [a, setA] = useState(8);
  const [b, setB] = useState(6);
  const [c, setC] = useState(3);
  const chain = a > b && b > c;

  const readout: Tri = {
    "zh-CN": `${a} > ${b}？${a > b ? "是" : "否"}；${b} > ${c}？${b > c ? "是" : "否"}；所以 ${a} 与 ${c}：${
      a > c ? `${a} > ${c}` : a < c ? `${a} < ${c}` : `${a} = ${c}`
    }${chain ? "（靠传递推得）" : "（需直接比较）"}。`,
    "zh-TW": `${a} > ${b}？${a > b ? "是" : "否"}；${b} > ${c}？${b > c ? "是" : "否"}；所以 ${a} 與 ${c}：${
      a > c ? `${a} > ${c}` : a < c ? `${a} < ${c}` : `${a} = ${c}`
    }${chain ? "（靠傳遞推得）" : "（需直接比較）"}。`,
    en: `${a} > ${b}? ${a > b ? "yes" : "no"}; ${b} > ${c}? ${b > c ? "yes" : "no"}; so ${a} vs ${c}: ${
      a > c ? `${a} > ${c}` : a < c ? `${a} < ${c}` : `${a} = ${c}`
    }${chain ? " (carried through)" : " (compare directly)"}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动三个数，看中间人如何把两端的比较传下去。",
        "zh-TW": "拖動三個數，看中間人如何把兩端的比較傳下去。",
        en: "Drag three numbers and watch the middle carry the comparison.",
      }}
      readout={readout}
      reached={chain}
      epiphany={{
        "zh-CN": "中间人一抵消，两端的顺序自动确定。",
        "zh-TW": "中間人一抵消，兩端的順序自動確定。",
        en: "Cancel the middle and the ends are ordered automatically.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] py-4 font-mono text-[14px]">
          <span className={a > b ? "text-[#1D4ED8]" : "text-[var(--foreground)]"}>{a}</span>
          <span className="text-[var(--muted-foreground)]">{a > b ? ">" : a < b ? "<" : "="}</span>
          <span className={a > b && b > c ? "text-[#1D4ED8]" : "text-[var(--foreground)]"}>{b}</span>
          <span className="text-[var(--muted-foreground)]">{b > c ? ">" : b < c ? "<" : "="}</span>
          <span className="text-[var(--foreground)]">{c}</span>
          <span className="ml-2 text-[11px] text-[var(--muted-foreground)]">→ {a > c ? ">" : a < c ? "<" : "="}</span>
        </div>
        <LabSlider spec={{ id: "a", label: { "zh-CN": "a", "zh-TW": "a", en: "a" }, min: 1, max: 10, step: 1, initial: 8 }} value={a} onChange={setA} />
        <LabSlider spec={{ id: "b", label: { "zh-CN": "b（中间人）", "zh-TW": "b（中間人）", en: "b (middle)" }, min: 1, max: 10, step: 1, initial: 6 }} value={b} onChange={setB} />
        <LabSlider spec={{ id: "c", label: { "zh-CN": "c", "zh-TW": "c", en: "c" }, min: 1, max: 10, step: 1, initial: 3 }} value={c} onChange={setC} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P005 加减互逆 ══════════════════ */

export function AreaSideLab() {
  const [leg1, setLeg1] = useState(814);
  const [leg2, setLeg2] = useState(1142);
  const total = leg1 + leg2;
  const check = total - leg2 === leg1;

  const readout: Tri = {
    "zh-CN": `拼：${leg1} + ${leg2} = ${total}；拆：${total} − ${leg2} = ${total - leg2}；回拼校验 ${check ? "✓ 严丝合缝" : "✗"}。`,
    "zh-TW": `拼：${leg1} + ${leg2} = ${total}；拆：${total} − ${leg2} = ${total - leg2}；回拼校驗 ${check ? "✓ 嚴絲合縫" : "✗"}。`,
    en: `Join: ${leg1} + ${leg2} = ${total}; split: ${total} − ${leg2} = ${total - leg2}; rejoin check ${check ? "✓ exact" : "✗"}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动两段铁路长度，先拼起来，再倒着拆开，看能不能拼回原样。",
        "zh-TW": "拖動兩段鐵路長度，先拼起來，再倒著拆開，看能不能拼回原樣。",
        en: "Drag the two railway legs: join them, then undo, and see if it rebuilds.",
      }}
      readout={readout}
      reached={leg1 === leg2}
      epiphany={{
        "zh-CN": "顺着拼、倒着拆，答案能互相验证。",
        "zh-TW": "順著拼、倒著拆，答案能互相驗證。",
        en: "Forward join and backward split verify each other.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <div className="flex">
            <div className="flex h-6 items-center justify-center rounded-l bg-[#1D4ED8] text-[9px] text-white" style={{ width: 40 + (leg1 / 1200) * 80 }}>
              {leg1}
            </div>
            <div className="flex h-6 items-center justify-center rounded-r bg-[#60A5FA] text-[9px] text-white" style={{ width: 40 + (leg2 / 1200) * 80 }}>
              {leg2}
            </div>
          </div>
        </div>
        <LabSlider spec={{ id: "leg1", label: { "zh-CN": "第一段（千米）", "zh-TW": "第一段（千米）", en: "First leg (km)" }, min: 100, max: 1200, step: 4, initial: 814 }} value={leg1} onChange={setLeg1} />
        <LabSlider spec={{ id: "leg2", label: { "zh-CN": "第二段（千米）", "zh-TW": "第二段（千米）", en: "Second leg (km)" }, min: 100, max: 1200, step: 2, initial: 1142 }} value={leg2} onChange={setLeg2} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M042 圆周角定理 ══════════════════ */

export function InscribedAngleLab() {
  const [central, setCentral] = useState(120);
  const inscribed = central / 2;

  const readout: Tri = {
    "zh-CN": `圆心角 ${central}°，同弧的圆周角 ${inscribed}°（恰好一半）。`,
    "zh-TW": `圓心角 ${central}°，同弧的圓周角 ${inscribed}°（恰好一半）。`,
    en: `Central angle ${central}°: the inscribed angle on the same arc is ${inscribed}° (exactly half).`,
  };

  const rad = (central * Math.PI) / 180;
  const cx = 100, cy = 90, R = 60;
  const ax = cx + R * Math.cos(-rad / 2), ay = cy + R * Math.sin(-rad / 2);
  const bx = cx + R * Math.cos(rad / 2), by = cy + R * Math.sin(rad / 2);
  const px = cx, py = cy - R;

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动圆心角，看同弧上的圆周角如何始终等于它的一半。",
        "zh-TW": "拖動圓心角，看同弧上的圓周角如何始終等於它的一半。",
        en: "Drag the central angle and watch the inscribed angle on the same arc stay at half.",
      }}
      readout={readout}
      reached={central === 180}
      epiphany={{
        "zh-CN": "视角只由所对的弧决定，与站在弧上的哪个点无关——这正是能「锁定」视角的原因。",
        "zh-TW": "視角只由所對的弧決定，與站在弧上的哪個點無關——這正是能「鎖定」視角的原因。",
        en: "The angle depends only on the arc, not where on it you stand, which is why it can be pinned down.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 180" className="w-full max-w-[220px]">
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--foreground)" strokeWidth="1.2" />
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#1D4ED8" strokeWidth="1.3" />
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#1D4ED8" strokeWidth="1.3" />
            <line x1={px} y1={py} x2={ax} y2={ay} stroke="#60A5FA" strokeWidth="1.3" />
            <line x1={px} y1={py} x2={bx} y2={by} stroke="#60A5FA" strokeWidth="1.3" />
            <circle cx={cx} cy={cy} r="2.5" fill="var(--foreground)" />
            <circle cx={px} cy={py} r="2.5" fill="#60A5FA" />
            <text x={cx - 18} y={cy + 14} className="fill-[#1D4ED8] text-[9px]">{central}°</text>
            <text x={px - 12} y={py + 16} className="fill-[#60A5FA] text-[9px]">{inscribed}°</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "central", label: { "zh-CN": "圆心角（°）", "zh-TW": "圓心角（°）", en: "Central angle (°)" }, min: 20, max: 180, step: 10, initial: 120 }} value={central} onChange={setCentral} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M043 直角找圆心 ══════════════════ */

export function RightAngleCentreLab() {
  const [angle, setAngle] = useState(50);
  // 直角顶点在圆上，斜边始终是直径；这里展示直角三角形内两锐角。
  const other = 90 - angle;

  const readout: Tri = {
    "zh-CN": `直角顶点落在圆上：两个锐角 ${angle}° 与 ${other}°，斜边始终是直径，交于圆心。`,
    "zh-TW": `直角頂點落在圓上：兩個銳角 ${angle}° 與 ${other}°，斜邊始終是直徑，交於圓心。`,
    en: `With the right angle on the circle: acute angles ${angle}° and ${other}°, and the hypotenuse is always a diameter through the centre.`,
  };

  const cx = 100, cy = 90, R = 62;
  const ar = (angle * Math.PI) / 180;
  const ax = cx + R * Math.cos(Math.PI - ar);
  const ay = cy - R * Math.sin(Math.PI - ar);
  const bx = cx + R * Math.cos(ar);
  const by = cy - R * Math.sin(ar);

  return (
    <LabShell
      intro={{
        "zh-CN": "改变直角三角形形状，看斜边（直径）如何总是穿过圆心。",
        "zh-TW": "改變直角三角形形狀，看斜邊（直徑）如何總是穿過圓心。",
        en: "Reshape the right triangle and watch the hypotenuse (a diameter) always pass the centre.",
      }}
      readout={readout}
      reached={Math.abs(angle - 45) < 1}
      epiphany={{
        "zh-CN": "直径所对的圆周角是 90°，反过来，圆上的直角也一定对着直径。",
        "zh-TW": "直徑所對的圓周角是 90°，反過來，圓上的直角也一定對著直徑。",
        en: "A diameter subtends 90°, and conversely any right angle on the circle faces a diameter.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 180" className="w-full max-w-[220px]">
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--foreground)" strokeWidth="1.2" />
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1={ax} y1={ay} x2={100} y2={cy} stroke="#60A5FA" strokeWidth="1.3" />
            <line x1={bx} y1={by} x2={100} y2={cy} stroke="#60A5FA" strokeWidth="1.3" />
            <circle cx={cx} cy={cy} r="2.5" fill="var(--foreground)" />
            <rect x={100} y={cy - 8} width={8} height={8} fill="none" stroke="var(--foreground)" strokeWidth="1" />
          </svg>
        </div>
        <LabSlider spec={{ id: "angle", label: { "zh-CN": "一个锐角（°）", "zh-TW": "一個銳角（°）", en: "One acute angle (°)" }, min: 10, max: 80, step: 5, initial: 50 }} value={angle} onChange={setAngle} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M044 切线 ══════════════════ */

export function TangentDistanceLab() {
  const [radius, setRadius] = useState(5);
  const [distance, setDistance] = useState(7);
  const tangent = distance === radius;
  const secant = distance < radius;

  const readout: Tri = {
    "zh-CN": `半径 ${radius}，直线到圆心距离 ${distance}：${tangent ? "相切（1 个交点）" : secant ? "相交（2 个交点）" : "相离（0 个交点）"}。`,
    "zh-TW": `半徑 ${radius}，直線到圓心距離 ${distance}：${tangent ? "相切（1 個交點）" : secant ? "相交（2 個交點）" : "相離（0 個交點）"}。`,
    en: `Radius ${radius}, line-to-centre distance ${distance}: ${tangent ? "tangent (1 point)" : secant ? "secant (2 points)" : "disjoint (0 points)"}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "调整半径与直线位置，找出「只碰一次」的那一刻。",
        "zh-TW": "調整半徑與直線位置，找出「只碰一次」的那一刻。",
        en: "Adjust the radius and the line, and find the moment it just touches.",
      }}
      readout={readout}
      reached={tangent}
      epiphany={{
        "zh-CN": "相切的条件就是距离等于半径，此时半径垂直于切线——车轮平稳滚动正是靠这一点。",
        "zh-TW": "相切的條件就是距離等於半徑，此時半徑垂直於切線——車輪平穩滾動正是靠這一點。",
        en: "Tangency means distance equals radius, and the radius is perpendicular to the tangent, which is what keeps wheels rolling smoothly.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 140" className="w-full max-w-[240px]">
            <circle cx="100" cy="70" r={radius * 8} fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
            <line x1="10" y1={70 + distance * 8} x2="190" y2={70 + distance * 8} stroke={tangent ? "#1D4ED8" : "var(--foreground)"} strokeWidth="1.6" />
            <line x1="100" y1="70" x2="100" y2={70 + distance * 8} stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="100" cy="70" r="2.5" fill="var(--foreground)" />
            <text x="104" y={74 + (distance * 8) / 2} className="fill-[#60A5FA] text-[9px]">d={distance}</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "r", label: { "zh-CN": "半径", "zh-TW": "半徑", en: "Radius" }, min: 2, max: 8, step: 1, initial: 5 }} value={radius} onChange={setRadius} />
        <LabSlider spec={{ id: "d", label: { "zh-CN": "圆心到直线", "zh-TW": "圓心到直線", en: "Centre to line" }, min: 0, max: 12, step: 1, initial: 7 }} value={distance} onChange={setDistance} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M045 内切圆 ══════════════════ */

export function InradiusLab() {
  const [a, setA] = useState(6);
  const [b, setB] = useState(8);
  const c = Math.sqrt(a * a + b * b);
  const area = (a * b) / 2;
  const semi = (a + b + c) / 2;
  const r = area / semi;

  const readout: Tri = {
    "zh-CN": `直角边 ${a}、${b}，斜边 ${c.toFixed(2)}：面积 ${area}，半周长 ${semi.toFixed(2)}，内切圆半径 ${r.toFixed(2)}。`,
    "zh-TW": `直角邊 ${a}、${b}，斜邊 ${c.toFixed(2)}：面積 ${area}，半周長 ${semi.toFixed(2)}，內切圓半徑 ${r.toFixed(2)}。`,
    en: `Legs ${a}, ${b}, hypotenuse ${c.toFixed(2)}: area ${area}, semiperimeter ${semi.toFixed(2)}, inradius ${r.toFixed(2)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动两条直角边，看内切圆半径 r = 面积 ÷ 半周长 如何变化。",
        "zh-TW": "拖動兩條直角邊，看內切圓半徑 r = 面積 ÷ 半周長 如何變化。",
        en: "Drag the two legs and watch the inradius r = area ÷ semiperimeter.",
      }}
      readout={readout}
      reached={Number.isInteger(r)}
      epiphany={{
        "zh-CN": "把三角形拆成三个以 r 为高的小三角形，面积和 = r × 半周长，半径就被算出来了。",
        "zh-TW": "把三角形拆成三個以 r 為高的小三角形，面積和 = r × 半周長，半徑就被算出來了。",
        en: "Split the triangle into three small ones of height r: their areas sum to r × semiperimeter, which solves for r.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 150" className="w-full max-w-[220px]">
            <polygon points={`30,120 ${30 + a * 14},120 30,${120 - b * 14}`} fill="#1D4ED8" fillOpacity="0.08" stroke="#1D4ED8" strokeWidth="1.4" />
            <circle cx={30 + r * 14} cy={120 - r * 14} r={r * 14} fill="none" stroke="#60A5FA" strokeWidth="1.2" />
            <text x={30 + (a * 14) / 2} y={134} className="fill-[var(--muted-foreground)] text-[9px]">{a}</text>
            <text x={18} y={120 - (b * 14) / 2} className="fill-[var(--muted-foreground)] text-[9px]">{b}</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "a", label: { "zh-CN": "直角边 a", "zh-TW": "直角邊 a", en: "Leg a" }, min: 3, max: 10, step: 1, initial: 6 }} value={a} onChange={setA} />
        <LabSlider spec={{ id: "b", label: { "zh-CN": "直角边 b", "zh-TW": "直角邊 b", en: "Leg b" }, min: 3, max: 10, step: 1, initial: 8 }} value={b} onChange={setB} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M046 圆的比例 ══════════════════ */

export function CircleScalingLab() {
  const [radius, setRadius] = useState(6);
  const area = Math.PI * radius * radius;
  const circumference = 2 * Math.PI * radius;

  const readout: Tri = {
    "zh-CN": `半径 ${radius}：周长 ${circumference.toFixed(1)}，面积 ${area.toFixed(1)}。半径翻倍，面积变 4 倍。`,
    "zh-TW": `半徑 ${radius}：周長 ${circumference.toFixed(1)}，面積 ${area.toFixed(1)}。半徑翻倍，面積變 4 倍。`,
    en: `Radius ${radius}: circumference ${circumference.toFixed(1)}, area ${area.toFixed(1)}. Double the radius and the area quadruples.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "比较小圆和大圆：半径只差一点，面积却差很多。",
        "zh-TW": "比較小圓和大圓：半徑只差一點，面積卻差很多。",
        en: "Compare small and large circles: a small radius change makes a big area change.",
      }}
      readout={readout}
      reached={radius === 12}
      epiphany={{
        "zh-CN": "面积和半径的平方成正比，所以两个 6 寸披萨远不如一个 12 寸。",
        "zh-TW": "面積和半徑的平方成正比，所以兩個 6 寸披薩遠不如一個 12 寸。",
        en: "Area grows with the square of the radius, so two 6-inch pizzas fall far short of one 12-inch.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 150" className="w-full max-w-[230px]">
            <circle cx="60" cy="75" r={6 * 5} fill="#1D4ED8" fillOpacity="0.1" stroke="#1D4ED8" strokeWidth="1.3" />
            <circle cx="60" cy="75" r={radius * 5} fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          </svg>
        </div>
        <LabSlider spec={{ id: "r", label: { "zh-CN": "半径", "zh-TW": "半徑", en: "Radius" }, min: 2, max: 12, step: 1, initial: 6 }} value={radius} onChange={setRadius} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M047 滑梯隐圆 ══════════════════ */

export function LadderLocusLab() {
  const [ladder, setLadder] = useState(10);
  const [height, setHeight] = useState(6);
  const base = Math.sqrt(Math.max(0, ladder * ladder - height * height));
  const midX = base / 2;
  const midY = height / 2;
  const radius = ladder / 2;

  const readout: Tri = {
    "zh-CN": `梯长 ${ladder}，靠墙高 ${height.toFixed(1)}，底端离墙 ${base.toFixed(1)}：中点 (${midX.toFixed(1)}, ${midY.toFixed(1)}) 到墙角恒为 ${radius}。`,
    "zh-TW": `梯長 ${ladder}，靠牆高 ${height.toFixed(1)}，底端離牆 ${base.toFixed(1)}：中點 (${midX.toFixed(1)}, ${midY.toFixed(1)}) 到牆角恆為 ${radius}。`,
    en: `Ladder ${ladder}, wall height ${height.toFixed(1)}, base ${base.toFixed(1)}: the midpoint (${midX.toFixed(1)}, ${midY.toFixed(1)}) is always ${radius} from the corner.`,
  };

  const S = 10;
  return (
    <LabShell
      intro={{
        "zh-CN": "拖动梯子高度，看中点如何沿着一段圆弧滑动。",
        "zh-TW": "拖動梯子高度，看中點如何沿著一段圓弧滑動。",
        en: "Drag the ladder's height and watch its midpoint slide along an arc.",
      }}
      readout={readout}
      reached={height <= 1 || Math.abs(base) <= 1}
      epiphany={{
        "zh-CN": "梯子两端沿直线走，中点却始终到墙角等距，于是画出隐藏的圆。",
        "zh-TW": "梯子兩端沿直線走，中點卻始終到牆角等距，於是畫出隱藏的圓。",
        en: "The ends move along lines, yet the midpoint stays equidistant from the corner, tracing a hidden circle.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 160" className="w-full max-w-[230px]">
            <line x1="20" y1="140" x2="180" y2="140" stroke="var(--foreground)" strokeWidth="1.3" />
            <line x1="20" y1="140" x2="20" y2="20" stroke="var(--foreground)" strokeWidth="1.3" />
            <circle cx="20" cy="140" r={radius * S} fill="none" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={20 + base * S} y1="140" x2="20" y2={140 - height * S} stroke="#1D4ED8" strokeWidth="2.4" />
            <circle cx={20 + midX * S} cy={140 - midY * S} r="4" fill="#1D4ED8" />
          </svg>
        </div>
        <LabSlider spec={{ id: "ladder", label: { "zh-CN": "梯长", "zh-TW": "梯長", en: "Ladder" }, min: 6, max: 14, step: 2, initial: 10 }} value={ladder} onChange={setLadder} />
        <LabSlider spec={{ id: "h", label: { "zh-CN": "靠墙高度", "zh-TW": "靠牆高度", en: "Wall height" }, min: 1, max: 13, step: 1, initial: 6 }} value={height} onChange={setHeight} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M048 幂的运算 ══════════════════ */

export function ExponentRulesLab() {
  const [base, setBase] = useState(2);
  const [m, setM] = useState(3);
  const [n, setN] = useState(4);
  const product = Math.pow(base, m + n);

  const readout: Tri = {
    "zh-CN": `${base}^${m} × ${base}^${n} = ${base}^${m + n} = ${product}（指数相加）。`,
    "zh-TW": `${base}^${m} × ${base}^${n} = ${base}^${m + n} = ${product}（指數相加）。`,
    en: `${base}^${m} × ${base}^${n} = ${base}^${m + n} = ${product} (exponents add).`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "改变底数与两个指数，验证同底相乘时指数相加。",
        "zh-TW": "改變底數與兩個指數，驗證同底相乘時指數相加。",
        en: "Change the base and both exponents to check that powers add when bases match.",
      }}
      readout={readout}
      reached={m + n >= 10}
      epiphany={{
        "zh-CN": "aᵐ·aⁿ 就是 (m+n) 个 a 相乘，所以指数相加，大数也不怕。",
        "zh-TW": "aᵐ·aⁿ 就是 (m+n) 個 a 相乘，所以指數相加，大數也不怕。",
        en: "aᵐ·aⁿ is m+n copies of a multiplied, so exponents add and huge numbers stay manageable.",
      }}
    >
      <div className="space-y-4">
        <LabSlider spec={{ id: "base", label: { "zh-CN": "底数", "zh-TW": "底數", en: "Base" }, min: 2, max: 5, step: 1, initial: 2 }} value={base} onChange={setBase} />
        <LabSlider spec={{ id: "m", label: { "zh-CN": "指数 m", "zh-TW": "指數 m", en: "Exponent m" }, min: 1, max: 6, step: 1, initial: 3 }} value={m} onChange={setM} />
        <LabSlider spec={{ id: "n", label: { "zh-CN": "指数 n", "zh-TW": "指數 n", en: "Exponent n" }, min: 1, max: 6, step: 1, initial: 4 }} value={n} onChange={setN} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M049 完全平方 ══════════════════ */

export function SquareFormulaLab() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const expanded = a * a + 2 * a * b + b * b;
  const wrong = a * a + b * b;

  const readout: Tri = {
    "zh-CN": `(a+b)² = (${a}+${b})² = ${expanded}；若只算 a² + b² 会得到 ${wrong}，少了 ${2 * a * b}。`,
    "zh-TW": `(a+b)² = (${a}+${b})² = ${expanded}；若只算 a² + b² 會得到 ${wrong}，少了 ${2 * a * b}。`,
    en: `(a+b)² = (${a}+${b})² = ${expanded}; computing only a² + b² gives ${wrong}, missing ${2 * a * b}.`,
  };

  const S = 12;
  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 a 与 b，看大正方形如何拆成 a²、b² 和两块 ab。",
        "zh-TW": "拖動 a 與 b，看大正方形如何拆成 a²、b² 和兩塊 ab。",
        en: "Drag a and b and watch the big square split into a², b² and two ab pieces.",
      }}
      readout={readout}
      reached={a === b}
      epiphany={{
        "zh-CN": "漏项就是漏掉了中间那两块 ab：面积图上它们一直都在。",
        "zh-TW": "漏項就是漏掉了中間那兩塊 ab：面積圖上它們一直都在。",
        en: "Missing terms means missing the two ab pieces, which the area picture always shows.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 180 180" className="w-full max-w-[190px]">
            <rect x="20" y="20" width={a * S} height={a * S} fill="#1D4ED8" fillOpacity="0.25" stroke="var(--foreground)" strokeWidth="1" />
            <rect x={20 + a * S} y="20" width={b * S} height={a * S} fill="#60A5FA" fillOpacity="0.35" stroke="var(--foreground)" strokeWidth="1" />
            <rect x="20" y={20 + a * S} width={a * S} height={b * S} fill="#60A5FA" fillOpacity="0.35" stroke="var(--foreground)" strokeWidth="1" />
            <rect x={20 + a * S} y={20 + a * S} width={b * S} height={b * S} fill="#1D4ED8" fillOpacity="0.12" stroke="var(--foreground)" strokeWidth="1" />
            <text x={20 + (a * S) / 2 - 6} y={20 + (a * S) / 2} className="fill-[var(--foreground)] text-[9px]">a²</text>
            <text x={20 + a * S + (b * S) / 2 - 6} y={20 + (a * S) / 2} className="fill-[var(--foreground)] text-[9px]">ab</text>
            <text x={20 + (a * S) / 2 - 6} y={20 + a * S + (b * S) / 2} className="fill-[var(--foreground)] text-[9px]">ab</text>
            <text x={20 + a * S + (b * S) / 2 - 6} y={20 + a * S + (b * S) / 2} className="fill-[var(--foreground)] text-[9px]">b²</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "a", label: { "zh-CN": "a", "zh-TW": "a", en: "a" }, min: 1, max: 8, step: 1, initial: 3 }} value={a} onChange={setA} />
        <LabSlider spec={{ id: "b", label: { "zh-CN": "b", "zh-TW": "b", en: "b" }, min: 1, max: 8, step: 1, initial: 2 }} value={b} onChange={setB} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M050 因式分解 ══════════════════ */

export function FactorPairLab() {
  const [p, setP] = useState(2);
  const [q, setQ] = useState(3);
  const sum = p + q;
  const product = p * q;

  const readout: Tri = {
    "zh-CN": `(x + ${p})(x + ${q}) = x² + ${sum}x + ${product}：两数和为一次项、积为常数项。`,
    "zh-TW": `(x + ${p})(x + ${q}) = x² + ${sum}x + ${product}：兩數和為一次項、積為常數項。`,
    en: `(x + ${p})(x + ${q}) = x² + ${sum}x + ${product}: the sum is the linear term, the product the constant.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动两个数，看它们的和与积如何拼成一个二次式。",
        "zh-TW": "拖動兩個數，看它們的和與積如何拼成一個二次式。",
        en: "Drag two numbers and watch their sum and product assemble a quadratic.",
      }}
      readout={readout}
      reached={p === q}
      epiphany={{
        "zh-CN": "分解就是倒着展开：先找和与积，再把加减法拆回乘法。",
        "zh-TW": "分解就是倒著展開：先找和與積，再把加減法拆回乘法。",
        en: "Factoring is expansion in reverse: find the sum and product, then turn the sum back into a product.",
      }}
    >
      <div className="space-y-4">
        <LabSlider spec={{ id: "p", label: { "zh-CN": "第一个数", "zh-TW": "第一個數", en: "First number" }, min: 1, max: 8, step: 1, initial: 2 }} value={p} onChange={setP} />
        <LabSlider spec={{ id: "q", label: { "zh-CN": "第二个数", "zh-TW": "第二個數", en: "Second number" }, min: 1, max: 8, step: 1, initial: 3 }} value={q} onChange={setQ} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M052 增根 ══════════════════ */

export function ExtraneousRootLab() {
  const [x, setX] = useState(3);
  const numerator = x + 1;
  const denominator = x - 1;
  const defined = denominator !== 0;
  const lhs = defined ? numerator / denominator : null;

  const readout: Tri = {
    "zh-CN": defined
      ? `x = ${x}：(x + 1)/(x − 1) = ${lhs?.toFixed(2)}，分母 ${denominator} 不为零，解有效。`
      : `x = ${x}：分母为 0，这个「解」必须舍去（增根）。`,
    "zh-TW": defined
      ? `x = ${x}：(x + 1)/(x − 1) = ${lhs?.toFixed(2)}，分母 ${denominator} 不為零，解有效。`
      : `x = ${x}：分母為 0，這個「解」必須捨去（增根）。`,
    en: defined
      ? `x = ${x}: (x + 1)/(x − 1) = ${lhs?.toFixed(2)}, denominator ${denominator} is non-zero, valid.`
      : `x = ${x}: the denominator is 0, so this "solution" must be discarded (extraneous).`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 x，特别停在 x = 1：这里算出来的值看似正常，其实无意义。",
        "zh-TW": "拖動 x，特別停在 x = 1：這裡算出來的值看似正常，其實無意義。",
        en: "Drag x and pause at x = 1: the computed value looks fine but is meaningless.",
      }}
      readout={readout}
      reached={!defined}
      epiphany={{
        "zh-CN": "去分母时乘了可能为零的式子，所以解完必须代回原式检验。",
        "zh-TW": "去分母時乘了可能為零的式子，所以解完必須代回原式檢驗。",
        en: "Clearing denominators multiplies by something possibly zero, so always substitute back.",
      }}
    >
      <div className="space-y-4">
        <LabSlider spec={{ id: "x", label: { "zh-CN": "x", "zh-TW": "x", en: "x" }, min: -4, max: 6, step: 1, initial: 3 }} value={x} onChange={setX} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M053 二次根式 ══════════════════ */

export function RadicalEstimateLab() {
  const [area, setArea] = useState(20);
  const side = Math.sqrt(area);
  const lower = Math.floor(side);
  const upper = lower + 1;
  const lowerGap = area - lower * lower;
  const upperGap = upper * upper - area;

  const readout: Tri = {
    "zh-CN": `面积 ${area}：√${area} ≈ ${side.toFixed(2)}，距 ${lower}² 差 ${lowerGap}，距 ${upper}² 差 ${upperGap}，所以更靠近 ${lowerGap <= upperGap ? lower : upper}。`,
    "zh-TW": `面積 ${area}：√${area} ≈ ${side.toFixed(2)}，距 ${lower}² 差 ${lowerGap}，距 ${upper}² 差 ${upperGap}，所以更靠近 ${lowerGap <= upperGap ? lower : upper}。`,
    en: `Area ${area}: √${area} ≈ ${side.toFixed(2)}, ${lowerGap} from ${lower}² and ${upperGap} from ${upper}², so closer to ${lowerGap <= upperGap ? lower : upper}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动面积，看平方根如何被两个相邻整数夹住，并判断更靠近谁。",
        "zh-TW": "拖動面積，看平方根如何被兩個相鄰整數夾住，並判斷更靠近誰。",
        en: "Drag the area and watch the root get squeezed between consecutive integers, then decide which is nearer.",
      }}
      readout={readout}
      reached={Number.isInteger(side)}
      epiphany={{
        "zh-CN": "比较「差的平方」就能估出根的大小，不需要计算器。",
        "zh-TW": "比較「差的平方」就能估出根的大小，不需要計算器。",
        en: "Comparing squared gaps estimates the root without a calculator.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-3">
          <svg viewBox="0 0 200 120" className="w-full max-w-[230px]">
            <rect x="30" y="20" width={side * 6} height={side * 6} fill="#1D4ED8" fillOpacity="0.14" stroke="#1D4ED8" strokeWidth="1.4" />
            <rect x="30" y="20" width={lower * 6} height={lower * 6} fill="none" stroke="var(--foreground)" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="30" y="20" width={upper * 6} height={upper * 6} fill="none" stroke="var(--foreground)" strokeWidth="1" strokeDasharray="3 2" />
            <text x="34" y="112" className="fill-[#1D4ED8] text-[9px]">√{area} ≈ {side.toFixed(2)}</text>
          </svg>
        </div>
        <LabSlider spec={{ id: "area", label: { "zh-CN": "面积", "zh-TW": "面積", en: "Area" }, min: 2, max: 60, step: 1, initial: 20 }} value={area} onChange={setArea} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ M051 分式 ══════════════════ */

export function FractionDomainLab() {
  const [x, setX] = useState(3);
  const defined = x !== 1;
  const value = defined ? x + 1 : null;

  const readout: Tri = {
    "zh-CN": defined
      ? `x = ${x}：(x² − 1)/(x − 1) = ${value}（约分后是 x + 1）。`
      : `x = ${x}：分母为 0，式子无意义（约分后的 x + 1 在这里也不算数）。`,
    "zh-TW": defined
      ? `x = ${x}：(x² − 1)/(x − 1) = ${value}（約分後是 x + 1）。`
      : `x = ${x}：分母為 0，式子無意義（約分後的 x + 1 在這裡也不算數）。`,
    en: defined
      ? `x = ${x}: (x² − 1)/(x − 1) = ${value}, which simplifies to x + 1.`
      : `x = ${x}: the denominator is 0, so it is undefined; the simplified x + 1 does not count here either.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 x，特别留意 x = 1 那一点。",
        "zh-TW": "拖動 x，特別留意 x = 1 那一點。",
        en: "Drag x and pay special attention to x = 1.",
      }}
      readout={readout}
      reached={!defined}
      epiphany={{
        "zh-CN": "约分后式子看起来更宽，但原来的禁区必须保留：分母为 0 的点永远排除。",
        "zh-TW": "約分後式子看起來更寬，但原來的禁區必須保留：分母為 0 的點永遠排除。",
        en: "The simplified form looks wider, but the original exclusion stays: points where the denominator was 0 are always out.",
      }}
    >
      <div className="space-y-4">
        <LabSlider spec={{ id: "x", label: { "zh-CN": "x", "zh-TW": "x", en: "x" }, min: -5, max: 6, step: 1, initial: 3 }} value={x} onChange={setX} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P006 十进制位置制 ══════════════════ */

export function PlaceValueLab() {
  const [digit, setDigit] = useState(2);
  const [place, setPlace] = useState(1);
  const value = digit * Math.pow(10, place);
  const placeName: Tri = {
    "zh-CN": place === 0 ? "个位" : place === 1 ? "十位" : "百位",
    "zh-TW": place === 0 ? "個位" : place === 1 ? "十位" : "百位",
    en: place === 0 ? "ones" : place === 1 ? "tens" : "hundreds",
  };

  const readout: Tri = {
    "zh-CN": `数字 ${digit} 放在${placeName["zh-CN"]}：代表 ${value}（${digit} × 10^${place}）。`,
    "zh-TW": `數字 ${digit} 放在${placeName["zh-TW"]}：代表 ${value}（${digit} × 10^${place}）。`,
    en: `Digit ${digit} in the ${placeName.en} place: it means ${value} (${digit} × 10^${place}).`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动数字与数位，看同一个数字如何因位置而放大十倍。",
        "zh-TW": "拖動數字與數位，看同一個數字如何因位置而放大十倍。",
        en: "Drag the digit and the place to see the same digit grow ten times per place.",
      }}
      readout={readout}
      reached={place === 2}
      epiphany={{
        "zh-CN": "数字没变，位置变了，代表的数量就放大 10 倍——这就是位置制。",
        "zh-TW": "數字沒變，位置變了，代表的數量就放大 10 倍——這就是位置制。",
        en: "Same digit, new place, ten times the value: that is place value.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <div className="flex items-end gap-3" aria-label="place value blocks">
            {[2, 1, 0].map((p) => (
              <div key={p} className="flex flex-col items-center gap-1">
                <div
                  className="flex items-center justify-center rounded font-mono text-[16px] font-semibold"
                  style={{
                    width: 40 + p * 10,
                    height: 40 + p * 10,
                    background: p === place ? "#1D4ED8" : "transparent",
                    color: p === place ? "#fff" : "var(--foreground)",
                    border: "1.4px solid #1D4ED8",
                    opacity: p <= place ? 1 : 0.35,
                  }}
                >
                  {p === place ? digit : "?"}
                </div>
                <span className="text-[9px] text-[var(--muted-foreground)]">
                  {p === 0 ? "个" : p === 1 ? "十" : "百"}
                </span>
              </div>
            ))}
          </div>
        </div>
        <LabSlider spec={{ id: "digit", label: { "zh-CN": "数字", "zh-TW": "數字", en: "Digit" }, min: 1, max: 9, step: 1, initial: 2 }} value={digit} onChange={setDigit} />
        <LabSlider spec={{ id: "place", label: { "zh-CN": "数位", "zh-TW": "數位", en: "Place" }, min: 0, max: 2, step: 1, initial: 1 }} value={place} onChange={setPlace} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P007 找零与等价交换 ══════════════════ */

export function ChangeMoneyLab() {
  const [price, setPrice] = useState(65);
  const paid = 100;
  const change = paid - price;
  const yuan = Math.floor(change / 10);
  const jiao = change % 10;
  const priceYuan = (price / 10).toFixed(1);

  const readout: Tri = {
    "zh-CN": `付 10 元买 ${priceYuan} 元：10 元 = 9 元 10 角，找零 ${yuan} 元 ${jiao} 角。`,
    "zh-TW": `付 10 元買 ${priceYuan} 元：10 元 = 9 元 10 角，找零 ${yuan} 元 ${jiao} 角。`,
    en: `Pay 10 yuan for ${priceYuan}: 10 yuan = 9 yuan 10 jiao, change ${yuan} yuan ${jiao} jiao.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动商品价格（单位：角），看老板如何把 10 元拆开找你零钱。",
        "zh-TW": "拖動商品價格（單位：角），看老闆如何把 10 元拆開找你零錢。",
        en: "Drag the price (in jiao) and watch the shop break 10 yuan to give change.",
      }}
      readout={readout}
      reached={jiao === 0}
      epiphany={{
        "zh-CN": "找零 = 把大钱拆小、同单位相减：价值守恒，天平才平衡。",
        "zh-TW": "找零 = 把大錢拆小、同單位相減：價值守恆，天平才平衡。",
        en: "Change is breaking big money into smaller units and subtracting like with like: value is conserved.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <div className="text-center">
            <div className="rounded border border-[#1D4ED8] px-3 py-2 font-mono text-[13px] text-[var(--foreground)]">10 元</div>
            <div className="mt-1 text-[9px] text-[var(--muted-foreground)]">付出</div>
          </div>
          <div className="text-[16px] text-[var(--muted-foreground)]">−</div>
          <div className="text-center">
            <div className="rounded border border-[var(--border)] px-3 py-2 font-mono text-[13px] text-[var(--foreground)]">{priceYuan} 元</div>
            <div className="mt-1 text-[9px] text-[var(--muted-foreground)]">商品</div>
          </div>
          <div className="text-[16px] text-[var(--muted-foreground)]">=</div>
          <div className="text-center">
            <div className="rounded bg-[#1D4ED8] px-3 py-2 font-mono text-[13px] text-white">{yuan} 元 {jiao} 角</div>
            <div className="mt-1 text-[9px] text-[#1D4ED8]">找零</div>
          </div>
        </div>
        <LabSlider spec={{ id: "price", label: { "zh-CN": "商品价格（角）", "zh-TW": "商品價格（角）", en: "Price (jiao)" }, min: 10, max: 99, step: 1, initial: 65 }} value={price} onChange={setPrice} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P008 割补平移求面积 ══════════════════ */

export function CutFillAreaLab() {
  const [length, setLength] = useState(6);
  const [height, setHeight] = useState(4);
  const [shift, setShift] = useState(0);
  const area = length * height;

  const readout: Tri = {
    "zh-CN": `拼成长方形：长 ${length} × 宽 ${height} = 面积 ${area}；平移 ${shift} 格，面积不变。`,
    "zh-TW": `拼成長方形：長 ${length} × 寬 ${height} = 面積 ${area}；平移 ${shift} 格，面積不變。`,
    en: `Rectangle: length ${length} × width ${height} = area ${area}; slid ${shift} squares, area unchanged.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动平移格数，把凸出的部分补进缺口，看面积始终不变。",
        "zh-TW": "拖動平移格數，把凸出的部分補進缺口，看面積始終不變。",
        en: "Drag the slide amount to move the bulge into the gap and watch the area stay the same.",
      }}
      readout={readout}
      reached={shift > 0 && shift % length === 0}
      epiphany={{
        "zh-CN": "切走的正好补上，一点不多一点不少：面积守恒，难算变好算。",
        "zh-TW": "切走的正好補上，一點不多一點不少：面積守恆，難算變好算。",
        en: "What you cut exactly fills the gap: area is conserved, and hard becomes easy.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 260 160" className="w-full max-w-[280px]">
            {Array.from({ length: length }).map((_, i) =>
              Array.from({ length: height }).map((__, j) => (
                <rect key={`${i}-${j}`} x={30 + i * 24} y={30 + j * 24} width="22" height="22" fill="none" stroke="var(--border)" strokeWidth="0.8" />
              )),
            )}
            {Array.from({ length: shift }).map((_, i) => (
              <rect key={`f-${i}`} x={30 + (length + i) * 24} y={30} width="22" height={height * 24 - 2} fill="#1D4ED8" fillOpacity="0.18" stroke="#1D4ED8" strokeWidth="1" />
            ))}
            <text x={30} y={22} className="fill-[var(--muted-foreground)] text-[9px]">
              长 {length} · 宽 {height}
            </text>
            <text x={30 + length * 24 + 2} y={150} className="fill-[#1D4ED8] text-[9px]">
              平移 {shift}
            </text>
          </svg>
        </div>
        <LabSlider spec={{ id: "length", label: { "zh-CN": "长", "zh-TW": "長", en: "Length" }, min: 3, max: 8, step: 1, initial: 6 }} value={length} onChange={setLength} />
        <LabSlider spec={{ id: "height", label: { "zh-CN": "宽", "zh-TW": "寬", en: "Width" }, min: 2, max: 6, step: 1, initial: 4 }} value={height} onChange={setHeight} />
        <LabSlider spec={{ id: "shift", label: { "zh-CN": "平移格数", "zh-TW": "平移格數", en: "Slide" }, min: 0, max: 12, step: 1, initial: 0 }} value={shift} onChange={setShift} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P009 小数点移动 ══════════════════ */

export function DecimalShiftLab() {
  const [base, setBase] = useState(9);
  const [hops, setHops] = useState(3);
  const value = base / Math.pow(10, hops);
  const mm = value * 1000;

  const readout: Tri = {
    "zh-CN": `0.00${base} 米（${mm.toFixed(0)} 毫米），小数点右移 ${hops} 位 → ${(value * Math.pow(10, hops)).toFixed(0)} 米，放大 ${Math.pow(10, hops)} 倍。`,
    "zh-TW": `0.00${base} 米（${mm.toFixed(0)} 毫米），小數點右移 ${hops} 位 → ${(value * Math.pow(10, hops)).toFixed(0)} 米，放大 ${Math.pow(10, hops)} 倍。`,
    en: `0.00${base} m (${mm.toFixed(0)} mm); moving the point ${hops} right gives ${(value * Math.pow(10, hops)).toFixed(0)} m, ${Math.pow(10, hops)}× larger.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动小数点移动的位数，看数值如何成倍膨胀，并对应到毫米。",
        "zh-TW": "拖動小數點移動的位數，看數值如何成倍膨脹，並對應到毫米。",
        en: "Drag how many places the decimal point moves and watch the value scale, mapped to millimetres.",
      }}
      readout={readout}
      reached={hops === 3}
      epiphany={{
        "zh-CN": "移动小数点就是乘除 10：换个单位，同一长度换了种说法。",
        "zh-TW": "移動小數點就是乘除 10：換個單位，同一長度換了種說法。",
        en: "Moving the point is multiplying or dividing by ten: same length, another unit.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4 font-mono text-[15px] text-[var(--foreground)]">
          <span className="text-[#1D4ED8]">
            {(() => {
              const digits = (base / Math.pow(10, hops)).toFixed(hops);
              const [int, dec] = digits.split(".");
              return (
                <>
                  {int}
                  <span className="mx-0.5 rounded bg-[#1D4ED8]/15 px-0.5">.</span>
                  {dec}
                </>
              );
            })()}
          </span>
          <span className="ml-2 text-[12px] text-[var(--muted-foreground)]">米</span>
        </div>
        <LabSlider spec={{ id: "hops", label: { "zh-CN": "小数点右移位数", "zh-TW": "小數點右移位數", en: "Hops right" }, min: 0, max: 3, step: 1, initial: 3 }} value={hops} onChange={setHops} />
        <LabSlider spec={{ id: "base", label: { "zh-CN": "末尾数字", "zh-TW": "末尾數字", en: "Last digit" }, min: 1, max: 9, step: 1, initial: 9 }} value={base} onChange={setBase} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P010 分数的单位一 ══════════════════ */

export function FractionUnitLab() {
  const [whole, setWhole] = useState(8);
  const [den, setDen] = useState(2);
  const part = whole / den;

  const readout: Tri = {
    "zh-CN": `整体 ${whole}，平均分成 ${den} 份，取 1 份 = ${part.toFixed(1)}（1/${den}）。`,
    "zh-TW": `整體 ${whole}，平均分成 ${den} 份，取 1 份 = ${part.toFixed(1)}（1/${den}）。`,
    en: `Whole ${whole} split into ${den} equal parts: one part = ${part.toFixed(1)} (1/${den}).`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动整体大小和份数，看同一个 1/几 对应的实际量怎么变。",
        "zh-TW": "拖動整體大小和份數，看同一個 1/幾 對應的實際量怎麼變。",
        en: "Drag the whole's size and the number of parts to see how the same fraction changes.",
      }}
      readout={readout}
      reached={whole % den === 0}
      epiphany={{
        "zh-CN": "同一个分数，整体越大，实际量越大——分数永远要连着「一」一起看。",
        "zh-TW": "同一個分數，整體越大，實際量越大——分數永遠要連著「一」一起看。",
        en: "Same fraction, bigger whole, bigger amount: a fraction always goes with its whole.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-4">
          <svg viewBox="0 0 240 40" className="w-full max-w-[260px]">
            {Array.from({ length: den }).map((_, i) => (
              <rect
                key={i}
                x={20 + (i * 200) / den}
                y={10}
                width={200 / den - 2}
                height={20}
                fill={i === 0 ? "#1D4ED8" : "none"}
                stroke="#1D4ED8"
                strokeWidth="1.2"
              />
            ))}
            <text x={20} y={6} className="fill-[var(--muted-foreground)] text-[9px]">
              整体 {whole} · 1/{den} = {part.toFixed(1)}
            </text>
          </svg>
        </div>
        <LabSlider spec={{ id: "whole", label: { "zh-CN": "整体大小", "zh-TW": "整體大小", en: "Whole" }, min: 2, max: 24, step: 1, initial: 8 }} value={whole} onChange={setWhole} />
        <LabSlider spec={{ id: "den", label: { "zh-CN": "分成几份", "zh-TW": "分成幾份", en: "Parts" }, min: 2, max: 6, step: 1, initial: 2 }} value={den} onChange={setDen} />
      </div>
    </LabShell>
  );
}
