"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import ContactUsContent from "@/components/layout/ContactUsContent";
import DreamClassModal from "@/components/layout/DreamClassModal";
import WhoWeAreContent from "@/components/layout/WhoWeAreContent";
import ClassiqueLogo from "@/components/ClassiqueLogo";
import { useTraditional } from "@/lib/use-bilingual";

/**
 * 首页 · 极简年鉴理念宣言碑
 * =========================
 *
 * .. code-block:: text
 *
 *   ┌────────────────────────────────────────────────────────┐
 *   │                                                        │
 *   │   CLASSIQUE®              ┃  理念宣言碑                 │
 *   │   ──────────              ┃                           │
 *   │   OPEN EDUCATION          ┃  打破学科孤岛，              │
 *   │                          ┃  用数学结构连接现实世界。      │
 *   │   随时随地，              ┃                           │
 *   │   让思考自然发生。        ┃  ─────────────────────────  │
 *   │                          ┃  跨学科同构 │ 互动直觉 │ 满星认证 │
 *   │   [ 开始学习 → ]         ┃                           │
 *   │   ────────────────────────────────────────────────────  │
 *   │   DreamClass 梦想课堂              [我们是谁] [联系我们] │
 *   └────────────────────────────────────────────────────────┘
 *
 * 视觉原则
 * --------
 *
 * 1. **无多余框线**——左右两栏靠**比例与留白**取胜，只保留一道
 *    垂直发丝线做中缝；
 * 2. **年鉴宣言碑**——右栏是一块直接排版在留白背景上的理念宣言，
 *    上半区高反差短宣言，下半区三组冷峻品牌锚点；
 * 3. **底部全宽品牌展带**——`DreamClass` 占满全宽、显著放大体量。
 *
 * ⛔ 右栏**没有任何画布或图片**——宣言碑直接排版在留白背景上。
 *
 * ⛔ 严格 100vh 一屏、零垂直滚动。
 */

/** 底部栏打开的弹窗类型。 */
type ModalKind = "about" | "contact" | null;

/** 三组品牌锚点。 */
const ANCHORS = [
  {
    key: "isomorphism",
    titleZh: "跨学科同构",
    titleEn: "Isomorphism",
    bodyZh: "数学公式 × 心理与现实机制",
    bodyEn: "Mathematical structure × the mechanics of mind and reality",
  },
  {
    key: "intuition",
    titleZh: "互动直觉",
    titleEn: "Interactive Intuition",
    bodyZh: "动手操作，亲见变量反差",
    bodyEn: "Operate it yourself and watch the variables diverge",
  },
  {
    key: "mastery",
    titleZh: "满星认证",
    titleEn: "Star Mastery",
    bodyZh: "动态题库考核，官方荣誉签发",
    bodyEn: "A live question bank, an officially issued honour",
  },
];

/** 三句宣言——高亮词单独抽出，用牛津蓝克制点出。 */
const MANIFESTO: Record<
  "zh-CN" | "zh-TW" | "en",
  {
    parts: { text: string; accent?: boolean }[];
    lead: string;
  }
> = {
  "zh-CN": {
    parts: [
      { text: "打破学科孤岛，" },
      { text: "用数学结构连接现实世界", accent: true },
      { text: "。" },
    ],
    lead: "从一页讲解出发，把抽象的符号落到可以亲手推动的变量上。",
  },
  "zh-TW": {
    parts: [
      { text: "打破學科孤島，" },
      { text: "用數學結構連接現實世界", accent: true },
      { text: "。" },
    ],
    lead: "從一頁講解出發，把抽象的符號落到可以親手推動的變數上。",
  },
  en: {
    parts: [
      { text: "Break the islands of the disciplines, and " },
      { text: "connect the real world through mathematical structure", accent: true },
      { text: "." },
    ],
    lead:
      "Every lesson starts on a single page and ends with variables you can push by hand.",
  },
};

export default function EditorialHome() {
  const router = useRouter();
  const { locale } = useLocale();
  const [modal, setModal] = useState<ModalKind>(null);

  const isEn = locale === "en";
  const tw = useTraditional();

  const manifesto = isEn ? MANIFESTO.en : MANIFESTO[locale];

  /**
   * 「开始学习」——写入 ``oe_entered`` 后跳到**学习链路**。
   *
   * 这个标记让**再次**直接打开根网址的用户被静默送到 ``/map``，
   * 省掉一次点击。
   */
  const enterLearning = () => {
    try {
      window.localStorage.setItem("oe_entered", "1");
    } catch {
      /* 隐私模式——忽略，站点照常工作 */
    }
    router.push("/map");
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* ══════════════ 首屏主舞台 ══════════════ */}
      <section
        data-oe-home-hero
        className="grid min-h-0 flex-1 grid-cols-1 gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-0 lg:px-16 lg:py-12"
      >
        {/* ── 左 品牌主视觉 · 大留白聚焦 ── */}
        <div className="flex min-h-0 flex-col justify-center pr-0 lg:pr-16">
          {/* 主品牌：CLASSIQUE® —— 随明暗主题自适应的商标 */}
          <h1 className="font-[family-name:var(--font-display)]">
            <ClassiqueLogo
              tone="auto"
              width={520}
              priority
              className="w-full max-w-[min(520px,92%)]"
            />
          </h1>

          {/* 教育理念：OPEN EDUCATION —— 极细横线 + 克制的大写字距 */}
          <div className="mt-7 flex items-center gap-4">
            <span
              aria-hidden
              className="h-px w-14 shrink-0 bg-[var(--primary)]/45"
            />
            <p className="font-[family-name:var(--font-display)] text-[clamp(12px,1.4vw,17px)] leading-none font-medium tracking-[0.34em] text-[var(--primary)] uppercase">
              Open Education
            </p>
          </div>

          {/* 核心描述 */}
          <p className="mt-7 max-w-[30rem] font-[family-name:var(--font-serif-sc)] text-[clamp(20px,2.4vw,31px)] leading-[1.42] text-[var(--foreground)]">
            {isEn
              ? "Where curiosity turns into clear thinking, anywhere."
              : tw("随时随地，让思考自然发生。")}
          </p>

          {/* 唯一主行动按钮 */}
          <button
            type="button"
            onClick={enterLearning}
            className="mt-10 inline-flex h-12 w-fit items-center gap-2.5 rounded-lg bg-[var(--primary)] px-7 text-[14px] font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 hover:shadow-[0_10px_26px_rgba(11,22,44,0.26)]"
          >
            {isEn ? "Start Learning" : tw("开始学习")}
            <ArrowRight size={16} strokeWidth={2.2} />
          </button>
        </div>

        {/*
         * ── 中缝 · 垂直发丝线 ──
         *
         * ⛔ 只用一道 ``1px`` 细线分隔左右两栏，浅色 ``slate-200``、
         *    深色 ``slate-800``。不用卡片、不用边框框住任何一块。
         */}
        <div
          aria-hidden
          className="hidden w-px shrink-0 self-stretch bg-slate-200 lg:block dark:bg-slate-800"
        />

        {/*
         * ── 右 理念宣言碑 ──
         *
         * ⛔ **无卡片、无边框、无画布**——整块宣言直接排版在留白
         *    背景上，靠字号与行距取胜。上半区是高反差短宣言，
         *    下半区是三组冷峻品牌锚点。
         */}
        <div className="flex min-h-0 flex-col justify-center pl-0 lg:pl-16">
          {/* 上半区 · 高反差短宣言 */}
          <div>
            <p className="font-[family-name:var(--font-serif-sc)] text-[clamp(20px,2.3vw,29px)] leading-[1.62] font-normal text-[var(--foreground)]">
              {manifesto.parts.map((part, index) =>
                part.accent ? (
                  <span key={index} className="text-[#1D4ED8] dark:text-[#60A5FA]">
                    {part.text}
                  </span>
                ) : (
                  <span key={index}>{part.text}</span>
                ),
              )}
            </p>
            <p className="mt-6 max-w-[30rem] text-[13.5px] leading-[1.95] text-[var(--muted-foreground)]">
              {manifesto.lead}
            </p>
          </div>

          {/* 下半区 · 极细横线托起 3 组品牌锚点 */}
          <div className="mt-12 grid grid-cols-1 gap-px border-t border-[var(--border)] pt-8 sm:grid-cols-3 sm:gap-6">
            {ANCHORS.map((anchor) => (
              <div key={anchor.key}>
                <p className="font-[family-name:var(--font-serif-sc)] text-[17px] leading-tight font-semibold text-[var(--foreground)]">
                  {isEn ? anchor.titleEn : tw(anchor.titleZh)}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {isEn ? anchor.bodyEn : tw(anchor.bodyZh)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*
       * ══════════════ 底部全宽品牌展带 ══════════════
       *
       * 上一版这里只有一行小字 + 两个小按钮，几乎没人看得见。
       * 现在升级成**占满主区域全宽的底部品牌展带**——体量显著
       * 放大（``py-8 px-10``），左侧大字号品牌名 + 一行凝练定位语，
       * 右侧宽大饱满的双按钮。
       */}
      <footer
        data-oe-home-footer
        className="shrink-0 border-t border-[var(--border)] bg-[var(--card)] px-6 py-8 sm:px-10 lg:px-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          {/* 左：发起团队 */}
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-serif-sc)] text-[22px] leading-none font-semibold tracking-tight text-[var(--foreground)] sm:text-[26px]">
              {isEn ? (
                "DreamClass"
              ) : (
                <>
                  DreamClass{" "}
                  <span className="text-[var(--primary)]">{tw("梦想课堂")}</span>
                </>
              )}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
              {isEn
                ? "Founding Team of Borderless Education"
                : tw("无边界创新教育发起团队")}
            </p>
          </div>

          {/* 右：两个宽大饱满的按钮 */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setModal("about")}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-all hover:border-[var(--primary)] hover:bg-[var(--muted)] hover:shadow-[0_10px_24px_-14px_rgba(11,22,44,0.35)]"
            >
              {isEn ? "Who Are We" : tw("我们是谁")}
            </button>
            <button
              type="button"
              onClick={() => setModal("contact")}
              className="rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 hover:shadow-[0_12px_28px_-14px_rgba(29,78,216,0.6)]"
            >
              {isEn ? "How to Contact Us" : tw("如何联系我们")}
            </button>
          </div>
        </div>
      </footer>

      {/* ══════════════ 双弹窗 ══════════════ */}
      <DreamClassModal
        open={modal === "about"}
        onClose={() => setModal(null)}
        eyebrow={isEn ? "DreamClass" : tw("梦想课堂 · DreamClass")}
        title={isEn ? "Who Are We" : tw("我们是谁")}
      >
        <WhoWeAreContent />
      </DreamClassModal>

      <DreamClassModal
        open={modal === "contact"}
        onClose={() => setModal(null)}
        eyebrow={isEn ? "DreamClass" : tw("梦想课堂 · DreamClass")}
        title={isEn ? "How to Contact Us" : tw("如何联系我们")}
      >
        <ContactUsContent />
      </DreamClassModal>
    </div>
  );
}
