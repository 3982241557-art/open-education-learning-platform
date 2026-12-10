"use client";

import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/context/LocaleContext";
import { useTraditional } from "@/lib/use-bilingual";

/**
 * 互动实验 · 共用基元
 * ===================
 *
 * 19 个互动实验共享的外壳与控件。每个实验**只实现自己的内容**，
 * 外壳负责三语、主题、控件样式与顿悟提示的呈现。
 *
 * ⛔ **禁止空壳占位**——每一课都必须有真正可操作的交互。
 */

/** 一个可拖动的数值。 */
export interface SliderSpec {
  /** 稳定 id。 */
  id: string;
  /** 标签（三语）。 */
  label: { "zh-CN": string; "zh-TW": string; en: string };
  /** 最小值。 */
  min: number;
  /** 最大值。 */
  max: number;
  /** 步长。 */
  step: number;
  /** 初值。 */
  initial: number;
  /** 单位（可选）。 */
  unit?: string;
}

/** 一个按钮选项。 */
export interface ChoiceSpec {
  /** 稳定 id。 */
  id: string;
  /** 标签（三语）。 */
  label: { "zh-CN": string; "zh-TW": string; en: string };
}

/** 实验的外壳属性。 */
export interface LabShellProps {
  /** 一行说明这个实验在做什么（三语）。 */
  intro: { "zh-CN": string; "zh-TW": string; en: string };
  /** 控件区。 */
  children: ReactNode;
  /** 当前状态的一句话读数（三语）。 */
  readout: { "zh-CN": string; "zh-TW": string; en: string };
  /** 操作到位后亮起的顿悟提示（三语）。 */
  epiphany: { "zh-CN": string; "zh-TW": string; en: string };
  /** 是否已达成顿悟条件。 */
  reached: boolean;
}

/** 三语文本。 */
export type Tri = { "zh-CN": string; "zh-TW": string; en: string };

/** 取当前语言对应的文本。 */
export function useTri(): (tri: Tri) => string {
  const { locale } = useLocale();
  const tw = useTraditional();
  return useMemo(() => {
    if (locale === "en") return (t: Tri) => t.en;
    if (locale === "zh-TW") return (t: Tri) => t["zh-TW"];
    return (t: Tri) => t["zh-CN"];
  }, [locale, tw]);
}

/**
 * 实验外壳。
 *
 * 统一提供：顶部说明、控件区、实时读数、底部顿悟提示。
 */
export function LabShell({
  intro,
  children,
  readout,
  epiphany,
  reached,
}: LabShellProps) {
  const t = useTri();

  return (
    <div
      data-oe-lab-shell
      className="flex h-full min-w-0 flex-col overflow-y-auto overflow-x-hidden bg-[var(--card)] px-5 py-4"
    >
      {/* 说明 */}
      <p className="text-[12px] leading-relaxed break-words text-[var(--muted-foreground)]">
        {t(intro)}
      </p>

      {/* 控件区 */}
      <div className="mt-4 flex-1">{children}</div>

      {/* 实时读数 */}
      <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5">
        <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
          {t({ "zh-CN": "当前读数", "zh-TW": "當前讀數", en: "Live readout" })}
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed break-words font-medium text-[var(--foreground)]">
          {t(readout)}
        </p>
      </div>

      {/* 顿悟提示 */}
      <div
        className={cn(
          "mt-2.5 rounded-lg border px-3.5 py-2.5 transition-colors",
          reached
            ? "border-[#1D4ED8]/35 bg-[var(--background)]"
            : "border-[var(--border)] bg-[var(--background)]",
        )}
      >
        <p
          className={cn(
            "text-[12px] leading-relaxed transition-colors",
            reached
              ? "font-medium text-[var(--primary)]"
              : "text-[var(--muted-foreground)]",
          )}
        >
          {t(epiphany)}
        </p>
      </div>
    </div>
  );
}

/**
 * 滑块控件。
 */
export function LabSlider({
  spec,
  value,
  onChange,
}: {
  spec: SliderSpec;
  value: number;
  onChange: (value: number) => void;
}) {
  const t = useTri();
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[12px] font-medium text-[var(--foreground)]">
          {t(spec.label)}
        </span>
        <span className="font-mono text-[11.5px] tabular-nums text-[var(--primary)]">
          {value}
          {spec.unit ? ` ${spec.unit}` : ""}
        </span>
      </span>
      <input
        type="range"
        min={spec.min}
        max={spec.max}
        step={spec.step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--border)] accent-[#1D4ED8]"
      />
    </label>
  );
}

/**
 * 单选按钮组。
 */
export function LabChoice<T extends string>({
  spec,
  value,
  onChange,
  columns = 1,
}: {
  spec: ChoiceSpec[];
  value: T | null;
  onChange: (id: T) => void;
  columns?: number;
}) {
  const t = useTri();
  return (
    <div
      className="grid gap-1.5"
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}
    >
      {spec.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id as T)}
            className={cn(
              "rounded-lg border px-3 py-2 text-left text-[12px] transition-colors",
              active
                ? "border-[#1D4ED8] bg-[var(--card)] font-medium text-[var(--foreground)]"
                : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--muted-foreground)]",
            )}
          >
            {t(item.label)}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 数值输入（带加减按钮）。
 */
export function LabStepper({
  spec,
  value,
  onChange,
}: {
  spec: SliderSpec;
  value: number;
  onChange: (value: number) => void;
}) {
  const t = useTri();
  const step = spec.step || 1;
  return (
    <div>
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[12px] font-medium text-[var(--foreground)]">
          {t(spec.label)}
        </span>
        <span className="font-mono text-[11.5px] tabular-nums text-[var(--primary)]">
          {value}
          {spec.unit ? ` ${spec.unit}` : ""}
        </span>
      </span>
      <div className="mt-1.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(spec.min, value - step))}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
        >
          −
        </button>
        <input
          type="range"
          min={spec.min}
          max={spec.max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--border)] accent-[#1D4ED8]"
        />
        <button
          type="button"
          onClick={() => onChange(Math.min(spec.max, value + step))}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
        >
          +
        </button>
      </div>
    </div>
  );
}

/**
 * 分段刻度条——用于「量级标尺」「分配条」这类可视化。
 */
export function LabScale({
  segments,
}: {
  segments: { label: string; active: boolean; color?: string }[];
}) {
  return (
    <div className="flex items-stretch gap-1">
      {segments.map((seg, index) => (
        <div key={index} className="flex-1">
          <div
            className="h-7 rounded-md transition-colors"
            style={{
              backgroundColor: seg.active
                ? (seg.color ?? "#1D4ED8")
                : "var(--border)",
              opacity: seg.active ? 1 : 0.55,
            }}
          />
          <p className="mt-1 text-center font-mono text-[9.5px] text-[var(--muted-foreground)]">
            {seg.label}
          </p>
        </div>
      ))}
    </div>
  );
}

/** 参数表里的一行。 */
export interface ParamRow {
  /** 符号（如 ``r_A``、``d``、``h``）。 */
  symbol: string;
  /** 当前数值（已格式化）。 */
  value: string;
  /** 中文说明。 */
  labelZh: string;
  labelTw: string;
  labelEn: string;
}

/**
 * 基础参数表
 * ==========
 *
 * 列出当前所有输入量与衍生基础量。画布上每个参与运算的对象
 * 都应在这里有对应的一行（同名符号），保证「画面 ↔ 数字」一致。
 */
export function LabParams({ rows }: { rows: ParamRow[] }) {
  const { locale } = useLocale();
  const label = (row: ParamRow) =>
    locale === "en" ? row.labelEn : locale === "zh-TW" ? row.labelTw : row.labelZh;
  return (
    <div
      data-oe-lab-params
      className="grid grid-cols-2 gap-x-3 gap-y-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 sm:grid-cols-3"
    >
      {rows.map((row) => (
        <div key={row.symbol} className="flex items-baseline gap-1.5 text-[10.5px]">
          <span className="font-mono font-semibold text-[var(--primary)]">
            {row.symbol}
          </span>
          <span className="font-mono tabular-nums text-[var(--foreground)]">
            {row.value}
          </span>
          <span className="truncate text-[var(--muted-foreground)]">
            {label(row)}
          </span>
        </div>
      ))}
    </div>
  );
}

/** 推导链条中的一步。 */
export interface DerivationStep {
  /** 公式原型，如 ``S(A∩B) = π·min(r_A,r_B)²``。 */
  formula: string;
  /** 当前数值代入，如 ``= 3.1416 × 28²``。 */
  substituted?: string;
  /** 最终结果，如 ``= 2463.01``。 */
  result?: string;
  /** 这一步的结论说明（三语）。 */
  note?: Tri;
}

/**
 * 实时推导区
 * ==========
 *
 * 随滑块动态展示：**公式原型 → 当前数值代入 → 最终结果**。
 * 每一步一行，最后一步高亮为结论。
 */
export function LabDerivation({
  title,
  steps,
}: {
  title?: Tri;
  steps: DerivationStep[];
}) {
  const t = useTri();
  const heading = title ?? {
    "zh-CN": "实时推导",
    "zh-TW": "實時推導",
    en: "Live derivation",
  };
  return (
    <div
      data-oe-lab-derivation
      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2"
    >
      <p className="text-[10px] font-medium tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
        {t(heading)}
      </p>
      <ol className="mt-1.5 space-y-1">
        {steps.map((step, index) => (
          <li
            key={index}
            className={cn(
              "font-mono text-[11px] leading-relaxed break-words",
              index === steps.length - 1
                ? "font-semibold text-[var(--primary)]"
                : "text-[var(--foreground)]/80",
            )}
          >
            <span>{step.formula}</span>
            {step.substituted ? (
              <span className="text-[var(--muted-foreground)]"> {step.substituted}</span>
            ) : null}
            {step.result ? <span> {step.result}</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * 一个简单的滑块状态 hook。
 */
export function useSliderState(
  specs: SliderSpec[],
): [Record<string, number>, (id: string, value: number) => void] {
  const [values, setValues] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const spec of specs) init[spec.id] = spec.initial;
    return init;
  });

  const set = (id: string, value: number) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  return [values, set];
}
