"use client";

import { useState } from "react";
import {
  LabShell,
  LabSlider,
  LabChoice,
  LabScale,
  useTri,
  type Tri,
} from "@/components/interactives/lab-primitives";

/**
 * 小学卷 P011–P020 的互动实验 · 分册 I
 * =====================================
 *
 * 延续黑 / 蓝 / 白极简风格，兼容浅色与深色模式。
 * 每个实验都闭环：拖动参数 → 图形同步 → 读数 → 顿悟。
 *
 * ⛔ 禁止空壳占位——每一课都必须有真正可操作的交互。
 */

const BLUE = "#1D4ED8";

/* ══════════════════ P011 十进制位置制 ══════════════════ */

const PLACE_LABELS: Tri[] = [
  { "zh-CN": "个位", "zh-TW": "個位", en: "Ones" },
  { "zh-CN": "十位", "zh-TW": "十位", en: "Tens" },
  { "zh-CN": "百位", "zh-TW": "百位", en: "Hundreds" },
];

export function PlaceValueScaleLab() {
  const t = useTri();
  const [digit, setDigit] = useState(2);
  const [place, setPlace] = useState(0);
  const value = digit * Math.pow(10, place);
  const boxes = place === 0 ? `${digit} 颗` : place === 1 ? `${digit} 盒` : `${digit} 箱`;

  const readout: Tri = {
    "zh-CN": `数字 ${digit} 在${PLACE_LABELS[place]["zh-CN"]}：${boxes}蓝莓，等于 ${value} 颗。`,
    "zh-TW": `數字 ${digit} 在${PLACE_LABELS[place]["zh-TW"]}：${boxes}藍莓，等於 ${value} 顆。`,
    en: `Digit ${digit} in ${PLACE_LABELS[place].en}: ${boxes} of berries, that is ${value}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动数字和它所在的位，看同一个数字代表的数量如何放大十倍。",
        "zh-TW": "拖動數字和它所在的位，看同一個數字代表的數量如何放大十倍。",
        en: "Drag the digit and its place to watch the same digit grow ten times.",
      }}
      readout={readout}
      reached={place === 2}
      epiphany={{
        "zh-CN": "满十进一：10 颗打包成 1 盒，10 盒再打包成 1 箱。数字没变，位置变了，数量就放大十倍。",
        "zh-TW": "滿十進一：10 顆打包成 1 盒，10 盒再打包成 1 箱。數字沒變，位置變了，數量就放大十倍。",
        en: "Carry at ten: 10 berries make a box, 10 boxes make a crate. Same digit, new place, ten times the value.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-end justify-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)] py-5">
          {[0, 1, 2].map((p) => (
            <div key={p} className="flex flex-col items-center gap-1.5">
              <div
                className="flex items-center justify-center rounded font-mono text-[18px] font-semibold transition-all"
                style={{
                  width: 44 + p * 12,
                  height: 44 + p * 12,
                  background: p === place ? BLUE : "transparent",
                  color: p === place ? "#fff" : "var(--foreground)",
                  border: `1.4px solid ${BLUE}`,
                  opacity: p <= place ? 1 : 0.35,
                }}
              >
                {p === place ? digit : "?"}
              </div>
              <span className="text-[10px] text-[var(--muted-foreground)]">
                {t(PLACE_LABELS[p])}
              </span>
              <span className="font-mono text-[9px] text-[var(--muted-foreground)]">
                ×{Math.pow(10, p)}
              </span>
            </div>
          ))}
        </div>
        <LabSlider spec={{ id: "digit", label: { "zh-CN": "数字", "zh-TW": "數字", en: "Digit" }, min: 1, max: 9, step: 1, initial: 2 }} value={digit} onChange={setDigit} />
        <LabSlider spec={{ id: "place", label: { "zh-CN": "数位", "zh-TW": "數位", en: "Place" }, min: 0, max: 2, step: 1, initial: 0 }} value={place} onChange={setPlace} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P012 找零与等价交换 ══════════════════ */

export function ChangeBackLab() {
  const t = useTri();
  const [priceJiao, setPriceJiao] = useState(65);
  const paid = 100;
  const change = paid - priceJiao;
  const yuan = Math.floor(change / 10);
  const jiao = change % 10;
  const price = (priceJiao / 10).toFixed(1);

  const readout: Tri = {
    "zh-CN": `付 10 元买 ${price} 元：把 10 元拆成 9 元 10 角，9−${Math.floor(priceJiao / 10)} 元、10−${priceJiao % 10} 角，找零 ${yuan} 元 ${jiao} 角。`,
    "zh-TW": `付 10 元買 ${price} 元：把 10 元拆成 9 元 10 角，9−${Math.floor(priceJiao / 10)} 元、10−${priceJiao % 10} 角，找零 ${yuan} 元 ${jiao} 角。`,
    en: `Pay 10 for ${price}: split into 9 yuan 10 jiao, then 9−${Math.floor(priceJiao / 10)} and 10−${priceJiao % 10}, change ${yuan} yuan ${jiao} jiao.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动价格，看老板如何把整张钱拆成元和角，再一一对齐找零。",
        "zh-TW": "拖動價格，看老闆如何把整張錢拆成元和角，再一一對齊找零。",
        en: "Drag the price and watch the note split into yuan and jiao, then aligned to give change.",
      }}
      readout={readout}
      reached={priceJiao % 10 !== 0}
      epiphany={{
        "zh-CN": "只有相同单位才能相减：元减元、角减角。拆钱、对齐、相减，天平才重新平衡。",
        "zh-TW": "只有相同單位才能相減：元減元、角減角。拆錢、對齊、相減，天平才重新平衡。",
        en: "Only like units subtract: yuan from yuan, jiao from jiao. Split, align, subtract, and the balance evens out.",
      }}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-4 text-center">
          <div>
            <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "付出", "zh-TW": "付出", en: "Paid" })}</p>
            <p className="mt-1 font-mono text-[15px] font-semibold text-[var(--foreground)]">10 元</p>
          </div>
          <div>
            <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "拆成", "zh-TW": "拆成", en: "Split" })}</p>
            <p className="mt-1 font-mono text-[15px] font-semibold text-[var(--foreground)]">9 元 10 角</p>
          </div>
          <div>
            <p className="text-[10px] text-[var(--muted-foreground)]">{t({ "zh-CN": "价格", "zh-TW": "價格", en: "Price" })}</p>
            <p className="mt-1 font-mono text-[15px] font-semibold text-[var(--foreground)]">{price} 元</p>
          </div>
          <div className="col-span-3 mt-1 border-t border-[var(--border)] pt-2">
            <p className="font-mono text-[14px] font-semibold text-[#1D4ED8]">
              {t({ "zh-CN": "找零", "zh-TW": "找零", en: "Change" })} = {yuan} 元 {jiao} 角
            </p>
          </div>
        </div>
        <LabSlider spec={{ id: "price", label: { "zh-CN": "商品价格（角）", "zh-TW": "商品價格（角）", en: "Price (jiao)" }, min: 1, max: 99, step: 1, initial: 65 }} value={priceJiao} onChange={setPriceJiao} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P013 割补平移 ══════════════════ */

export function CutSlideLab() {
  const t = useTri();
  const [slide, setSlide] = useState(0);
  const [width, setWidth] = useState(6);
  const height = 4;
  const area = width * height;
  const closed = slide >= 100;

  const readout: Tri = {
    "zh-CN": `长 ${width}、宽 ${height}：${closed ? "已拼合成长方形" : `切下的圆弧平移了 ${slide}%`}，面积 = ${width} × ${height} = ${area}。`,
    "zh-TW": `長 ${width}、寬 ${height}：${closed ? "已拼合成長方形" : `切下的圓弧平移了 ${slide}%`}，面積 = ${width} × ${height} = ${area}。`,
    en: `Width ${width}, height ${height}: ${closed ? "joined into a rectangle" : `cut piece slid ${slide}%`}, area = ${width} × ${height} = ${area}.`,
  };

  const cell = 18;
  const w = width * cell;
  const h = height * cell;

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动滑块，把左侧凸出的圆弧平移进右侧缺口，看怪图形变成长方形。",
        "zh-TW": "拖動滑桿，把左側凸出的圓弧平移進右側缺口，看怪圖形變成長方形。",
        en: "Drag the slider to slide the left bulge into the right gap and watch the odd shape become a rectangle.",
      }}
      readout={readout}
      reached={closed}
      epiphany={{
        "zh-CN": "平移不改变大小和形状，只改变位置：切下的部分正好补进缺口，面积不增不减。",
        "zh-TW": "平移不改變大小和形狀，只改變位置：切下的部分正好補進缺口，面積不增不減。",
        en: "Sliding changes only position, never size: the cut piece exactly fills the gap, so the area is unchanged.",
      }}
    >
      <div className="space-y-4">
        <svg viewBox={`-10 -10 ${w + 20} ${h + 20}`} className="w-full text-[var(--foreground)]" role="img">
          <rect x={0} y={0} width={w} height={h} fill="none" stroke="currentColor" strokeWidth={1} opacity={0.35} strokeDasharray="3 3" />
          <rect x={0} y={0} width={w} height={h} fill={BLUE} opacity={0.08} />
          {Array.from({ length: height + 1 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * cell} x2={w} y2={i * cell} stroke="currentColor" strokeWidth={0.4} opacity={0.18} />
          ))}
          {Array.from({ length: width + 1 }).map((_, i) => (
            <line key={`v${i}`} x1={i * cell} y1={0} x2={i * cell} y2={h} stroke="currentColor" strokeWidth={0.4} opacity={0.18} />
          ))}
          {/* 左侧凸出的半圆，随滑块向右平移 */}
          <path
            d={`M 0 0 A ${cell / 2} ${cell / 2} 0 0 0 0 ${h}`}
            fill={BLUE}
            opacity={0.5}
            transform={`translate(${(slide / 100) * w}, 0)`}
          />
          <rect x={0} y={0} width={w} height={h} fill="none" stroke={BLUE} strokeWidth={1.6} />
        </svg>
        <LabSlider spec={{ id: "slide", label: { "zh-CN": "平移量", "zh-TW": "平移量", en: "Slide" }, min: 0, max: 100, step: 5, initial: 0, unit: "%" }} value={slide} onChange={setSlide} />
        <LabSlider spec={{ id: "width", label: { "zh-CN": "长方形长", "zh-TW": "長方形長", en: "Length" }, min: 3, max: 9, step: 1, initial: 6 }} value={width} onChange={setWidth} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P014 小数点移动 ══════════════════ */

export function DecimalJumpLab() {
  const t = useTri();
  const [jump, setJump] = useState(0);
  const [base, setBase] = useState(0.009);
  const value = base * Math.pow(10, jump);
  const mm = value * 1000;

  const readout: Tri = {
    "zh-CN": `${base} 米向右跳 ${jump} 位 = ${Number(value.toFixed(6))} 米 = ${Number(mm.toFixed(3))} 毫米。`,
    "zh-TW": `${base} 米向右跳 ${jump} 位 = ${Number(value.toFixed(6))} 米 = ${Number(mm.toFixed(3))} 毫米。`,
    en: `${base} m jumped ${jump} places right = ${Number(value.toFixed(6))} m = ${Number(mm.toFixed(3))} mm.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动小数点向右跳，看数值每跳一位就放大十倍。",
        "zh-TW": "拖動小數點向右跳，看數值每跳一位就放大十倍。",
        en: "Drag the point right and watch the value grow ten times per jump.",
      }}
      readout={readout}
      reached={jump === 3}
      epiphany={{
        "zh-CN": "右移一位就是乘以 10：表面上少了个 0，实际是整个数放大了一个数量级。",
        "zh-TW": "右移一位就是乘以 10：表面上少了個 0，實際是整個數放大了一個數量級。",
        en: "One place right multiplies by 10: it looks like a lost zero, but the number grew an order of magnitude.",
      }}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-5 text-center">
          <p className="font-mono text-[22px] font-semibold tracking-wide text-[var(--foreground)]">
            {Number(value.toFixed(6))}
            <span className="ml-1 text-[13px] text-[var(--muted-foreground)]">米</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--muted-foreground)]">
            = {Number(mm.toFixed(3))} 毫米
          </p>
        </div>
        <LabSlider spec={{ id: "jump", label: { "zh-CN": "小数点右跳几位", "zh-TW": "小數點右跳幾位", en: "Jumps right" }, min: 0, max: 5, step: 1, initial: 0 }} value={jump} onChange={setJump} />
        <LabChoice
          spec={[
            { id: "0.009", label: { "zh-CN": "起点 0.009 米", "zh-TW": "起點 0.009 米", en: "Start 0.009 m" } },
            { id: "0.5", label: { "zh-CN": "起点 0.5 米", "zh-TW": "起點 0.5 米", en: "Start 0.5 m" } },
          ]}
          value={String(base)}
          onChange={(id) => setBase(Number(id))}
          columns={2}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P015 分数的单位一 ══════════════════ */

export function FractionWholeLab() {
  const t = useTri();
  const [whole, setWhole] = useState(8);
  const [denom, setDenom] = useState(2);
  const piece = whole / denom;

  const readout: Tri = {
    "zh-CN": `整体是 ${whole}：分成 ${denom} 份，每份 1/${denom} 就是 ${piece.toFixed(2)}。`,
    "zh-TW": `整體是 ${whole}：分成 ${denom} 份，每份 1/${denom} 就是 ${piece.toFixed(2)}。`,
    en: `The whole is ${whole}: split into ${denom} parts, each 1/${denom} is ${piece.toFixed(2)}.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动整体的大小和分成几份，看同一个分数代表的大小如何变化。",
        "zh-TW": "拖動整體的大小和分成幾份，看同一個分數代表的大小如何變化。",
        en: "Drag the whole and the number of parts to see the same fraction change size.",
      }}
      readout={readout}
      reached={whole === 16 && denom === 4}
      epiphany={{
        "zh-CN": "分数只讲比例：整体越大，同一个 1/2 就越大；先问「一是谁」，再谈几分之几。",
        "zh-TW": "分數只講比例：整體越大，同一個 1/2 就越大；先問「一是誰」，再談幾分之幾。",
        en: "A fraction is a ratio: the bigger the whole, the bigger the same 1/2. Ask what “one” is first.",
      }}
    >
      <div className="space-y-4">
        <div className="flex h-16 items-end justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3">
          {Array.from({ length: denom }).map((_, i) => (
            <div
              key={i}
              className="rounded-sm"
              style={{
                height: whole * 4,
                flex: 1,
                background: i === 0 ? BLUE : "var(--border)",
                opacity: i === 0 ? 0.9 : 0.5,
              }}
            />
          ))}
        </div>
        <LabSlider spec={{ id: "whole", label: { "zh-CN": "整体大小", "zh-TW": "整體大小", en: "The whole" }, min: 2, max: 16, step: 1, initial: 8 }} value={whole} onChange={setWhole} />
        <LabSlider spec={{ id: "denom", label: { "zh-CN": "分成几份（分母）", "zh-TW": "分成幾份（分母）", en: "Parts (denominator)" }, min: 2, max: 8, step: 1, initial: 2 }} value={denom} onChange={setDenom} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P016 面积守恒 ══════════════════ */

export function AreaPerimeterLab() {
  const t = useTri();
  const [chairs, setChairs] = useState(12);
  const tables = 8;
  const area = tables;
  const perimeter = chairs;

  const readout: Tri = {
    "zh-CN": `外圈 ${chairs} 把椅子：周长 ${perimeter}，桌面仍是 ${tables} 张，面积 ${area} 不变。`,
    "zh-TW": `外圈 ${chairs} 把椅子：周長 ${perimeter}，桌面仍是 ${tables} 張，面積 ${area} 不變。`,
    en: `${chairs} chairs around: perimeter ${perimeter}, yet still ${tables} tables, area ${area} unchanged.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动椅子改变外圈轮廓，观察周长在变、桌面面积却不动。",
        "zh-TW": "拖動椅子改變外圈輪廓，觀察周長在變、桌面面積卻不動。",
        en: "Drag chairs to change the outline: the perimeter shifts while the surface stays.",
      }}
      readout={readout}
      reached={chairs >= 20}
      epiphany={{
        "zh-CN": "轮廓只是伪装：周长可以上下跳动，占据的真实面积却守恒不变。",
        "zh-TW": "輪廓只是偽裝：周長可以上下跳動，佔據的真實面積卻守恆不變。",
        en: "The outline is a costume: the perimeter jumps, but the real area is conserved.",
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] py-6">
          <div className="relative" style={{ width: 120, height: 120 }}>
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 gap-1">
              {Array.from({ length: tables }).map((_, i) => (
                <div key={i} className="rounded-sm" style={{ background: BLUE, opacity: 0.55 }} />
              ))}
            </div>
            {Array.from({ length: chairs }).map((_, i) => {
              const angle = (i / chairs) * Math.PI * 2;
              return (
                <span
                  key={i}
                  className="absolute h-2 w-2 rounded-full"
                  style={{
                    left: 60 + Math.cos(angle) * 68 - 4,
                    top: 60 + Math.sin(angle) * 68 - 4,
                    background: "var(--muted-foreground)",
                  }}
                />
              );
            })}
          </div>
        </div>
        <LabScale
          segments={[
            { label: t({ "zh-CN": "周长", "zh-TW": "周長", en: "Perimeter" }), active: true, color: "#9CA3AF" },
            { label: t({ "zh-CN": "面积", "zh-TW": "面積", en: "Area" }), active: true, color: BLUE },
          ]}
        />
        <LabSlider spec={{ id: "chairs", label: { "zh-CN": "外圈椅子", "zh-TW": "外圈椅子", en: "Chairs" }, min: 4, max: 28, step: 2, initial: 12 }} value={chairs} onChange={setChairs} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P017 角的度量与分类 ══════════════════ */

function angleClass(deg: number): Tri {
  if (deg < 90) return { "zh-CN": "锐角", "zh-TW": "銳角", en: "Acute" };
  if (deg === 90) return { "zh-CN": "直角", "zh-TW": "直角", en: "Right" };
  if (deg < 180) return { "zh-CN": "钝角", "zh-TW": "鈍角", en: "Obtuse" };
  if (deg === 180) return { "zh-CN": "平角", "zh-TW": "平角", en: "Straight" };
  return { "zh-CN": "优角", "zh-TW": "優角", en: "Reflex" };
}

export function AngleFanLab() {
  const t = useTri();
  const [deg, setDeg] = useState(30);
  const [len, setLen] = useState(60);
  const kind = angleClass(deg);
  const rad = (deg * Math.PI) / 180;

  const readout: Tri = {
    "zh-CN": `张开 ${deg}°，${kind["zh-CN"]}；边长 ${len}，角度读数不变。`,
    "zh-TW": `張開 ${deg}°，${kind["zh-TW"]}；邊長 ${len}，角度讀數不變。`,
    en: `Opening ${deg}°, ${kind.en}; side length ${len}, the angle reading does not change.`,
  };

  return (
    <LabShell
      intro={{
        "zh-CN": "拖动扇子张开，再拉长边，观察角度只随张开的幅度变化。",
        "zh-TW": "拖動扇子張開，再拉長邊，觀察角度只隨張開的幅度變化。",
        en: "Drag the fan open, then lengthen the sides: only the opening changes the angle.",
      }}
      readout={readout}
      reached={len >= 100 && deg > 0}
      epiphany={{
        "zh-CN": "角只看两条边旋转张开的程度，与边画得多长毫无关系。",
        "zh-TW": "角只看兩條邊旋轉張開的程度，與邊畫得多長毫無關係。",
        en: "An angle measures only the opening between two sides, never how long they are drawn.",
      }}
    >
      <div className="space-y-4">
        <svg viewBox="-110 -110 220 220" className="mx-auto w-full max-w-[240px] text-[var(--foreground)]" role="img">
          <circle r={100} fill="none" stroke="currentColor" strokeWidth={0.5} opacity={0.15} />
          {[0, 90, 180, 270].map((a) => (
            <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 100} y2={-Math.sin((a * Math.PI) / 180) * 100} stroke="currentColor" strokeWidth={0.5} opacity={0.12} />
          ))}
          <line x1={0} y1={0} x2={len} y2={0} stroke={BLUE} strokeWidth={2} />
          <line x1={0} y1={0} x2={Math.cos(rad) * len} y2={-Math.sin(rad) * len} stroke={BLUE} strokeWidth={2} />
          <path d={`M ${Math.min(len * 0.35, 28)} 0 A ${Math.min(len * 0.35, 28)} ${Math.min(len * 0.35, 28)} 0 0 0 ${Math.cos(rad) * Math.min(len * 0.35, 28)} ${-Math.sin(rad) * Math.min(len * 0.35, 28)}`} fill="none" stroke="#DC2626" strokeWidth={1.6} />
          <circle r={2.5} fill="currentColor" />
        </svg>
        <LabSlider spec={{ id: "deg", label: { "zh-CN": "张开的度数", "zh-TW": "張開的度數", en: "Opening (°)" }, min: 0, max: 350, step: 5, initial: 30, unit: "°" }} value={deg} onChange={setDeg} />
        <LabSlider spec={{ id: "len", label: { "zh-CN": "边的长度", "zh-TW": "邊的長度", en: "Side length" }, min: 20, max: 100, step: 5, initial: 60 }} value={len} onChange={setLen} />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P018 三角形的稳定性 ══════════════════ */

export function TriangleRigidityLab() {
  const t = useTri();
  const [skew, setSkew] = useState(0);
  const [braced, setBraced] = useState<"free" | "braced">("free");
  const quadSkew = braced === "braced" ? 0 : skew;

  const readout: Tri = {
    "zh-CN": braced === "braced"
      ? `加了斜杆：四边形被劈成两个三角形，拉扯 ${skew} 也纹丝不动。`
      : `四根木棒，拉扯 ${skew}：四边形塌成斜的平行四边形，边长一点没变。`,
    "zh-TW": braced === "braced"
      ? `加了斜桿：四邊形被劈成兩個三角形，拉扯 ${skew} 也紋絲不動。`
      : `四根木棒，拉扯 ${skew}：四邊形塌成斜的平行四邊形，邊長一點沒變。`,
    en: braced === "braced"
      ? `With a diagonal: split into two triangles, it holds against pull ${skew}.`
      : `Four sticks, pulled ${skew}: it collapses into a slanted parallelogram with unchanged sides.`,
  };

  const w = 120;
  const h = 80;
  const offset = (quadSkew / 100) * 40;

  return (
    <LabShell
      intro={{
        "zh-CN": "拉扯四边形，看它塌陷；再点「加斜杆」，看三角形如何锁死结构。",
        "zh-TW": "拉扯四邊形，看它塌陷；再點「加斜桿」，看三角形如何鎖死結構。",
        en: "Pull the quadrilateral and watch it collapse; add a diagonal and see triangles lock it.",
      }}
      readout={readout}
      reached={braced === "braced" && skew >= 60}
      epiphany={{
        "zh-CN": "三角形是唯一边长决定形状的多边形：三条边定住，三个角就锁死了。",
        "zh-TW": "三角形是唯一邊長決定形狀的多邊形：三條邊定住，三個角就鎖死了。",
        en: "A triangle is the only polygon whose sides fix its shape: fix three sides and the three angles lock.",
      }}
    >
      <div className="space-y-4">
        <svg viewBox="0 0 160 110" className="mx-auto w-full max-w-[260px] text-[var(--foreground)]" role="img">
          <polygon points={`20,90 ${20 + w},90 ${20 + w + offset},${90 - h} ${20 + offset},${90 - h}`} fill={BLUE} opacity={0.1} stroke={BLUE} strokeWidth={2} />
          {braced === "braced" && <line x1={20} y1={90} x2={20 + w} y2={90 - h} stroke="#DC2626" strokeWidth={2} />}
          {[[20, 90], [20 + w, 90], [20 + w + offset, 90 - h], [20 + offset, 90 - h]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={3} fill="currentColor" />
          ))}
        </svg>
        <LabSlider spec={{ id: "skew", label: { "zh-CN": "拉扯力度", "zh-TW": "拉扯力度", en: "Pull" }, min: 0, max: 100, step: 5, initial: 0 }} value={skew} onChange={setSkew} />
        <LabChoice
          spec={[
            { id: "free", label: { "zh-CN": "四边形", "zh-TW": "四邊形", en: "Quadrilateral" } },
            { id: "braced", label: { "zh-CN": "加斜杆 → 两个三角形", "zh-TW": "加斜桿 → 兩個三角形", en: "Add diagonal → two triangles" } },
          ]}
          value={braced}
          onChange={(id) => setBraced(id)}
          columns={2}
        />
      </div>
    </LabShell>
  );
}

/* ══════════════════ P019 乘法分配律 ══════════════════ */

export function DistributeLab() {
  const t = useTri();
  const [a, setA] = useState(4);
  const [b, setB] = useState(3);
  const [c, setC] = useState(5);
  const whole = a * (b + c);
  const apart = a * b + a * c;

  const readout: Tri = {
    "zh-CN": `a×(b+c) = ${a}×(${b}+${c}) = ${whole}；a×b + a×c = ${a * b} + ${a * c} = ${apart}。`,
    "zh-TW": `a×(b+c) = ${a}×(${b}+${c}) = ${whole}；a×b + a×c = ${a * b} + ${a * c} = ${apart}。`,
    en: `a×(b+c) = ${a}×(${b}+${c}) = ${whole}; a×b + a×c = ${a * b} + ${a * c} = ${apart}.`,
  };

  const cell = 12;
  return (
    <LabShell
      intro={{
        "zh-CN": "拖动 a、b、c，看大长方形被切开后，两块面积之和与整体面积始终相同。",
        "zh-TW": "拖動 a、b、c，看大長方形被切開後，兩塊面積之和與整體面積始終相同。",
        en: "Drag a, b, c: the two cut areas always add up to the whole rectangle.",
      }}
      readout={readout}
      reached={a >= 6 && b + c >= 10}
      epiphany={{
        "zh-CN": "同一个长方形有两种数法：先合后分，结果永远一样。公式就是可把玩的几何拼图。",
        "zh-TW": "同一個長方形有兩種數法：先合後分，結果永遠一樣。公式就是可把玩的幾何拼圖。",
        en: "One rectangle, two counts: together or apart, the result never changes. The formula is a puzzle you can play.",
      }}
    >
      <div className="space-y-4">
        <svg viewBox={`0 0 ${(b + c) * cell + 2} ${a * cell + 2}`} className="mx-auto w-full max-w-[300px] text-[var(--foreground)]" role="img">
          <rect x={0} y={0} width={b * cell} height={a * cell} fill={BLUE} opacity={0.5} />
          <rect x={b * cell} y={0} width={c * cell} height={a * cell} fill={BLUE} opacity={0.2} />
          <rect x={0} y={0} width={(b + c) * cell} height={a * cell} fill="none" stroke={BLUE} strokeWidth={1.6} />
          <line x1={b * cell} y1={0} x2={b * cell} y2={a * cell} stroke={BLUE} strokeWidth={1.4} strokeDasharray="3 3" />
          <text x={(b * cell) / 2} y={a * cell / 2} fontSize={9} textAnchor="middle" fill="currentColor">a×b</text>
          <text x={b * cell + (c * cell) / 2} y={a * cell / 2} fontSize={9} textAnchor="middle" fill="currentColor">a×c</text>
        </svg>
        <div className="grid grid-cols-3 gap-2">
          <LabSlider spec={{ id: "a", label: { "zh-CN": "a", "zh-TW": "a", en: "a" }, min: 1, max: 8, step: 1, initial: 4 }} value={a} onChange={setA} />
          <LabSlider spec={{ id: "b", label: { "zh-CN": "b", "zh-TW": "b", en: "b" }, min: 1, max: 8, step: 1, initial: 3 }} value={b} onChange={setB} />
          <LabSlider spec={{ id: "c", label: { "zh-CN": "c", "zh-TW": "c", en: "c" }, min: 1, max: 8, step: 1, initial: 5 }} value={c} onChange={setC} />
        </div>
      </div>
    </LabShell>
  );
}

/* ══════════════════ P020 小数加减对齐 ══════════════════ */

export function DecimalAlignLab() {
  const t = useTri();
  const [align, setAlign] = useState<"tail" | "point">("tail");
  const x = 6.4;
  const y = 4.29;
  const wrong = 64 + 429; // 按末尾对齐：64 与 429
  const right = 6.4 + 4.29;

  const readout: Tri = align === "tail"
    ? {
        "zh-CN": `末尾对齐：把 6.4 的 4 和 4.29 的 9 上下放在一起，6.4 → 64，得 ${wrong / 100}，完全错了。`,
        "zh-TW": `末尾對齊：把 6.4 的 4 和 4.29 的 9 上下放在一起，6.4 → 64，得 ${wrong / 100}，完全錯了。`,
        en: `Tail-aligned: 4 under 9 makes 6.4 into 64, giving ${wrong / 100}: completely wrong.`,
      }
    : {
        "zh-CN": `小数点对齐并补 0：6.40 + 4.29 = ${right}，元加元、角加角、分加分。`,
        "zh-TW": `小數點對齊並補 0：6.40 + 4.29 = ${right}，元加元、角加角、分加分。`,
        en: `Point-aligned with padding: 6.40 + 4.29 = ${right}, yuan with yuan, jiao with jiao, fen with fen.`,
      };

  const rows = align === "tail"
    ? [["6", ".", "4"], ["4", ".", "2", "9"]]
    : [["6", ".", "4", "0"], ["4", ".", "2", "9"]];

  return (
    <LabShell
      intro={{
        "zh-CN": "切换两种对齐方式，看末尾对齐如何把角与分混在一起。",
        "zh-TW": "切換兩種對齊方式，看末尾對齊如何把角與分混在一起。",
        en: "Toggle the two alignments and see how tail-alignment mixes jiao with fen.",
      }}
      readout={readout}
      reached={align === "point"}
      epiphany={{
        "zh-CN": "只有相同单位的数才能相加：小数点像磁铁，上下对齐，元角分才各就各位。",
        "zh-TW": "只有相同單位的數才能相加：小數點像磁鐵，上下對齊，元角分才各就各位。",
        en: "Only like units add: the decimal point is a magnet that lines up yuan, jiao and fen.",
      }}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-4">
          <div className="flex justify-end gap-1 font-mono text-[18px] font-semibold text-[var(--foreground)]">
            {rows[0].map((ch, i) => <span key={i} className={ch === "." ? "text-[#DC2626]" : ""}>{ch}</span>)}
          </div>
          <div className="mt-1 flex justify-end gap-1 border-b border-[var(--border)] pb-1 font-mono text-[18px] font-semibold text-[var(--foreground)]">
            {rows[1].map((ch, i) => <span key={i} className={ch === "." ? "text-[#DC2626]" : ""}>{ch}</span>)}
          </div>
          <div className="mt-1 flex justify-end font-mono text-[18px] font-semibold text-[#1D4ED8]">
            {align === "tail" ? (wrong / 100).toFixed(2) : right.toFixed(2)}
          </div>
        </div>
        <LabChoice
          spec={[
            { id: "tail", label: { "zh-CN": "按末尾对齐（整数习惯）", "zh-TW": "按末尾對齊（整數習慣）", en: "Tail-aligned (integer habit)" } },
            { id: "point", label: { "zh-CN": "按小数点对齐 + 补 0", "zh-TW": "按小數點對齊 + 補 0", en: "Point-aligned + pad" } },
          ]}
          value={align}
          onChange={(id) => setAlign(id)}
        />
      </div>
    </LabShell>
  );
}
