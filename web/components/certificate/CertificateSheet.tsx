"use client";

import { cn } from "@/lib/cn";
import {
  CERT_HEIGHT,
  CERT_WIDTH,
  CertPrimitive,
  DividerPrimitive,
  FAMILIES,
  FontFamily,
  GOLD,
  GOLD_FRAME,
  GOLD_FRAME_INNER,
  INK,
  OrnamentPrimitive,
  PAPER,
  RegisterPrimitive,
  RichPrimitive,
  TextPrimitive,
} from "@/lib/certificate-layout";
import { FRAMES } from "@/lib/certificate-builder";
import ClassiqueLogo from "@/components/ClassiqueLogo";

/**
 * 证书 · DOM 渲染器
 * ==================
 *
 * ⛔ **与 Canvas 导出器消费同一串图元**——
 *
 * 这里的每个元素都按 ``buildCertificatePrimitives()`` 给出的
 * **设计画布坐标**（1654 × 2339）绝对定位，再用 ``cqw`` 单位缩放到
 * 实际显示宽度。下载下来的 PNG 用的是同一套坐标——
 * 所以屏幕上看到的与 PNG 里的，比例完全一致。
 *
 * ⛔ **纯白香槟金**——无论全局明暗主题如何，证书纸面永远
 *    是纯白 + 香槟金。不做灰化、不做遮罩。
 *
 * ⛔ **中英双语恒定**——证书本身永远中英双语并置，
 *    只有其中的汉字随 ``简 / 繁`` 切换。
 */

/** 证书纸面容器。 */
export interface CertificateSheetProps {
  /** 图元序列。 */
  primitives: CertPrimitive[];
  /** 额外类名。 */
  className?: string;
}

/** 把设计坐标换算成百分比。 */
function pct(value: number, total: number): string {
  return `${(value / total) * 100}%`;
}

/** 字号换算成容器查询宽度单位。 */
function cqw(size: number): string {
  return `${(size / CERT_WIDTH) * 100}cqw`;
}

/**
 * 渲染一张完整的证书纸面。
 */
export default function CertificateSheet({
  primitives,
  className,
}: CertificateSheetProps) {
  return (
    <div
      data-oe-certificate-sheet
      className={cn(
        "relative w-full overflow-hidden",
        "shadow-[0_40px_90px_-40px_rgba(15,23,42,0.5),0_12px_28px_-16px_rgba(15,23,42,0.28)]",
        className,
      )}
      style={{
        aspectRatio: "210 / 297",
        containerType: "inline-size",
        backgroundColor: PAPER,
        color: INK,
      }}
    >
      {/* 香槟金双框线 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          inset: pct(FRAMES.outer.inset, CERT_WIDTH),
          border: `${FRAMES.outer.width}px solid ${FRAMES.outer.color}`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          inset: pct(FRAMES.inner.inset, CERT_WIDTH),
          border: `${FRAMES.inner.width}px solid ${FRAMES.inner.color}`,
        }}
      />

      {/* 四角香槟金同心圆环角饰 */}
      {(
        [
          [FRAMES.ornamentInset, FRAMES.ornamentInset],
          [CERT_WIDTH - FRAMES.ornamentInset, FRAMES.ornamentInset],
          [FRAMES.ornamentInset, CERT_HEIGHT - FRAMES.ornamentInset],
          [CERT_WIDTH - FRAMES.ornamentInset, CERT_HEIGHT - FRAMES.ornamentInset],
        ] as [number, number][]
      ).map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: pct(x, CERT_WIDTH),
            top: pct(y, CERT_HEIGHT),
            width: cqw(FRAMES.ornamentRadius * 2),
            height: cqw(FRAMES.ornamentRadius * 2),
          }}
        >
          <CornerOrnament />
        </span>
      ))}

      {/* 图元层 */}
      {primitives.map((primitive, index) => (
        <PrimitiveLayer key={index} primitive={primitive} />
      ))}
    </div>
  );
}

/** 四角角饰——双同心圆环 + 中心实心点。 */
function CornerOrnament() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="22" cy="22" r="20" stroke={GOLD_FRAME} strokeWidth="2.6" />
      <circle
        cx="22"
        cy="22"
        r="13"
        stroke={GOLD_FRAME_INNER}
        strokeWidth="1.4"
      />
      <circle cx="22" cy="22" r="3.2" fill={GOLD_FRAME} />
    </svg>
  );
}

/**
 * 渲染单个图元。
 */
function PrimitiveLayer({ primitive }: { primitive: CertPrimitive }) {
  switch (primitive.kind) {
    case "text":
      return <TextLayer primitive={primitive as TextPrimitive} />;
    case "rich":
      return <RichLayer primitive={primitive as RichPrimitive} />;
    case "divider":
      return <DividerLayer primitive={primitive as DividerPrimitive} />;
    case "ornament":
      return null;
    case "badge":
      return <BadgeLayer primitive={primitive} />;
    case "logo":
      return <LogoLayer primitive={primitive} />;
    case "register":
      return <RegisterLayer primitive={primitive as RegisterPrimitive} />;
    default:
      return null;
  }
}

/** 文本图元。 */
function TextLayer({ primitive }: { primitive: TextPrimitive }) {
  const style: React.CSSProperties = {
    left: pct(primitive.x, CERT_WIDTH),
    top: pct(primitive.y, CERT_HEIGHT),
    fontSize: cqw(primitive.size),
    fontWeight: primitive.weight,
    fontFamily: FAMILIES[primitive.family],
    fontStyle: primitive.italic ? "italic" : "normal",
    color: primitive.color,
    letterSpacing: primitive.letterSpacing
      ? cqw(primitive.letterSpacing)
      : undefined,
    maxWidth: primitive.maxWidth
      ? pct(primitive.maxWidth, CERT_WIDTH)
      : undefined,
  };

  /*
   * ⛔ **锚点语义必须与 Canvas 完全一致**——
   *    center → 元素中心落在 x；right → 元素右缘落在 x；
   *    left → 元素左缘落在 x。
   *
   *    所以水平位移不能用固定的 ``-50%``，要按对齐方式分别处理。
   */
  const translateX =
    primitive.align === "center"
      ? "-50%"
      : primitive.align === "right"
        ? "-100%"
        : "0%";

  return (
    <span
      data-oe-cert-text
      className="absolute whitespace-nowrap"
      style={{
        ...style,
        transform: `translate(${translateX}, -50%)`,
      }}
    >
      {primitive.text}
    </span>
  );
}

/** 混排文本图元。 */
function RichLayer({ primitive }: { primitive: RichPrimitive }) {
  return (
    <span
      data-oe-cert-rich
      className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
      style={{
        left: pct(primitive.x, CERT_WIDTH),
        top: pct(primitive.y, CERT_HEIGHT),
        fontSize: cqw(primitive.size),
        fontWeight: primitive.weight,
        fontFamily: FAMILIES[primitive.family],
        fontStyle: primitive.italic ? "italic" : "normal",
      }}
    >
      {primitive.segments.map((segment, index) => (
        <span key={index} style={{ color: segment.color }}>
          {segment.text}
        </span>
      ))}
    </span>
  );
}

/** 分割线图元。 */
function DividerLayer({ primitive }: { primitive: DividerPrimitive }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: pct(primitive.x, CERT_WIDTH),
        top: pct(primitive.y, CERT_HEIGHT),
        width: pct(primitive.half * 2, CERT_WIDTH),
        height: 0,
        borderTop: `1.5px solid ${primitive.color}`,
      }}
    >
      <span
        className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2"
        style={{
          width: cqw(14),
          height: cqw(14),
          backgroundColor: GOLD,
          rotate: "45deg",
        }}
      />
    </span>
  );
}

/** 金色双环虚线徽章图元。 */
function BadgeLayer({
  primitive,
}: {
  primitive: { x: number; y: number; r: number; inner: string };
}) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: pct(primitive.x, CERT_WIDTH),
        top: pct(primitive.y, CERT_HEIGHT),
        width: cqw(primitive.r * 2),
        height: cqw(primitive.r * 2),
      }}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
        <circle
          cx="60"
          cy="60"
          r="57"
          stroke={GOLD_FRAME}
          strokeWidth="4.6"
        />
        <circle
          cx="60"
          cy="60"
          r="45"
          stroke={GOLD_FRAME_INNER}
          strokeWidth="2"
          strokeDasharray="9 8"
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-semibold"
        style={{
          fontSize: cqw(primitive.r * 0.44),
          fontFamily: FAMILIES.serif,
          color: INK,
        }}
      >
        {primitive.inner}
      </span>
    </span>
  );
}

/** 商标图元。 */
function LogoLayer({
  primitive,
}: {
  primitive: { x: number; y: number; width: number };
}) {
  return (
    <span
      className="absolute -translate-x-1/2"
      style={{
        left: pct(primitive.x, CERT_WIDTH),
        top: pct(primitive.y, CERT_HEIGHT),
        width: pct(primitive.width, CERT_WIDTH),
      }}
    >
      <ClassiqueLogo tone="on-light" width={primitive.width} />
    </span>
  );
}

/** 矢量 ``®`` 图元。 */
function RegisterLayer({ primitive }: { primitive: RegisterPrimitive }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: pct(primitive.x, CERT_WIDTH),
        top: pct(primitive.y, CERT_HEIGHT),
        width: cqw(primitive.r * 2),
        height: cqw(primitive.r * 2),
        color: INK,
      }}
    >
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none">
        <circle cx="12" cy="12" r="10.2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M8.5 17.2 V6.8 H12.5 C15.4 6.8 15.4 12.2 12.5 12.2 H8.5 M12.2 12.2 L15.6 17.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
