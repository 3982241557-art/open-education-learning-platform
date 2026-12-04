"use client";

import { cn } from "@/lib/cn";
import {
  CERT_HEIGHT,
  CERT_WIDTH,
  FAMILIES,
  GOLD,
  GOLD_FRAME,
  GOLD_FRAME_INNER,
  INK,
  PAPER,
} from "@/lib/certificate-layout";
import { FRAMES } from "@/lib/certificate-builder";
import ClassiqueLogo from "@/components/ClassiqueLogo";
import type { Course } from "@/lib/course-manifest";

/**
 * 单课通关凭证 · 竖版迷你双语
 * =================================
 *
 * 满 3 星后点「单课通关凭证」展开的那张竖版小卡——
 * 与总证书**同源同色**（纯白 + 香槟金），只是尺寸小一档。
 *
 * ⛔ **印上该课的中英文课程名 + 精通星标**——
 *    知识点中英并置、课程原名双语跟进，
 *    最后是金色 ``★ 3 ★`` 精通标。
 */

/** 迷你凭证的比例（竖版）。 */
const MINI_ASPECT = "3 / 4";

/** 迷你凭证的文案。 */
export interface CourseCredentialLabels {
  titleEn: string;
  titleZh: string;
  titleTw: string;
  leadEn: string;
  starsLabel: string;
  serialLabel: string;
  dateLabel: string;
  brand: string;
}

/** 单课凭证的属性。 */
export interface CourseCredentialCardProps {
  /** 课程。 */
  course: Course;
  /** 课程中文名（由调用方按当前语言取值）。 */
  titleZh: string;
  /** 知识点中文名。 */
  topicZh: string;
  /** 知识点英文名。 */
  topicEn: string;
  /** 精通星数。 */
  stars: number;
  /** 编号。 */
  serial: string;
  /** 日期。 */
  date: string;
  /** 中文是否用繁体。 */
  traditional: boolean;
  /** 文案。 */
  labels: CourseCredentialLabels;
  /** 额外类名。 */
  className?: string;
}

export default function CourseCredentialCard({
  course,
  titleZh,
  topicZh,
  topicEn,
  stars,
  serial,
  date,
  traditional,
  labels,
  className,
}: CourseCredentialCardProps) {
  const titleTw = labels.titleTw;

  return (
    <div
      data-oe-course-credential
      className={cn(
        "relative w-full overflow-hidden",
        "shadow-[0_30px_70px_-30px_rgba(15,23,42,0.6)]",
        className,
      )}
      style={{
        aspectRatio: MINI_ASPECT,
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
          inset: "3.2%",
          border: `2.5px solid ${GOLD_FRAME}`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          inset: "4.8%",
          border: `1px solid ${GOLD_FRAME_INNER}`,
        }}
      />

      {/* 四角角饰 */}
      {(
        [
          ["left-[4.2%] top-[4.2%]", ""],
          ["right-[4.2%] top-[4.2%]", ""],
          ["left-[4.2%] bottom-[4.2%]", ""],
          ["right-[4.2%] bottom-[4.2%]", ""],
        ] as [string, string][]
      ).map(([pos]) => (
        <span
          key={pos}
          aria-hidden="true"
          className={cn("pointer-events-none absolute", pos)}
          style={{ width: "7%", height: "7%" }}
        >
          <svg viewBox="0 0 44 44" className="h-full w-full" fill="none">
            <circle cx="22" cy="22" r="20" stroke={GOLD_FRAME} strokeWidth="2.6" />
            <circle cx="22" cy="22" r="13" stroke={GOLD_FRAME_INNER} strokeWidth="1.4" />
            <circle cx="22" cy="22" r="3.2" fill={GOLD_FRAME} />
          </svg>
        </span>
      ))}

      <div className="absolute inset-0 flex flex-col items-center px-[9%] text-center">
        {/* 徽章 */}
        <span className="relative mt-[7%] block h-[13%] w-[19%]">
          <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
            <circle cx="60" cy="60" r="57" stroke={GOLD_FRAME} strokeWidth="4.6" />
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
              fontSize: "6.2cqw",
              fontFamily: FAMILIES.serif,
              color: INK,
            }}
          >
            {course.no}
          </span>
        </span>

        {/* 商标 */}
        <span className="mt-[5%] block w-[52%]">
          <ClassiqueLogo tone="on-light" width={260} />
        </span>

        {/* 主标题 */}
        <p
          className="mt-[7%] font-semibold"
          style={{
            fontSize: "5.4cqw",
            fontFamily: FAMILIES.serif,
            letterSpacing: "0.08em",
            color: INK,
          }}
        >
          {labels.titleEn}
        </p>
        <p
          className="mt-[1.5%] font-medium"
          style={{
            fontSize: "3.6cqw",
            fontFamily: FAMILIES.serifSc,
            color: GOLD,
          }}
        >
          {traditional ? titleTw : labels.titleZh}
        </p>

        {/* 引导句 */}
        <p
          className="mt-[6%] italic"
          style={{
            fontSize: "2.7cqw",
            fontFamily: FAMILIES.serif,
            color: "rgba(30,41,59,0.55)",
          }}
        >
          {labels.leadEn}
        </p>

        {/* 知识点中英并置 */}
        <p
          className="mt-[5%] font-semibold"
          style={{
            fontSize: "4.2cqw",
            fontFamily: FAMILIES.serifSc,
            color: INK,
          }}
        >
          {topicEn} · {topicZh}
        </p>

        {/* 课程原名 */}
        <p
          className="mt-[4%] max-w-full"
          style={{
            fontSize: "2.9cqw",
            fontFamily: FAMILIES.serifSc,
            color: "rgba(30,41,59,0.68)",
            lineHeight: 1.6,
          }}
        >
          {titleZh}
        </p>

        {/* 精通星标 */}
        <p
          className="mt-[5%] font-semibold"
          style={{
            fontSize: "4.6cqw",
            fontFamily: FAMILIES.serif,
            color: GOLD,
          }}
        >
          ★ {stars} ★
        </p>
        <p
          className="mt-[1%] tracking-[0.18em] uppercase"
          style={{
            fontSize: "2.1cqw",
            fontFamily: FAMILIES.sans,
            color: "rgba(30,41,59,0.45)",
          }}
        >
          {labels.starsLabel}
        </p>

        {/* 落款 */}
        <div className="mt-auto mb-[7%] flex w-full flex-col items-center">
          <span
            aria-hidden="true"
            className="block h-px w-[46%]"
            style={{ backgroundColor: "rgba(30,41,59,0.18)" }}
          />
          <p
            className="mt-[4%] font-semibold"
            style={{
              fontSize: "3.4cqw",
              fontFamily: FAMILIES.serifSc,
              color: INK,
            }}
          >
            {labels.brand}
          </p>
          <p
            className="mt-[1.5%] tracking-[0.26em] uppercase"
            style={{
              fontSize: "1.9cqw",
              fontFamily: FAMILIES.sans,
              color: "rgba(30,41,59,0.42)",
            }}
          >
            Open Education
          </p>
          <p
            className="mt-[4%] w-full"
            style={{
              fontSize: "2.3cqw",
              fontFamily: FAMILIES.serif,
              color: "rgba(30,41,59,0.7)",
            }}
          >
            <span className="float-left">{`${labels.dateLabel}  ${date}`}</span>
            <span className="float-right">{`${labels.serialLabel}  ${serial}`}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
