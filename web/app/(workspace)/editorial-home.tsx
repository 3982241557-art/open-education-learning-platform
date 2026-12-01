"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import ContactUsContent from "@/components/layout/ContactUsContent";
import DreamClassModal from "@/components/layout/DreamClassModal";
import HeroPhotoCarousel from "@/components/layout/HeroPhotoCarousel";
import WhoWeAreContent from "@/components/layout/WhoWeAreContent";
import ClassiqueLogo from "@/components/ClassiqueLogo";
import { cn } from "@/lib/cn";
import { useTraditional } from "@/lib/use-bilingual";

/**
 * 首页 · 极简留白品牌页
 * =======================
 *
 * .. code-block:: text
 *
 *     ┌────────────────────────────────────────────────────────┐
 *     │                                                        │
 *     │   CLASSIQUE®                        ┌──────────────┐   │
 *     │   ──────────                        │              │   │
 *     │   OPEN EDUCATION                   │  水滴涟漪     │   │
 *     │   随时随地，让思考自然发生。          │  （动态画布） │   │
 *     │                                                        │
 *     │   [ 开始学习 → ]                     └──────────────┘   │
 *     │                                                        │
 *     │  ──────────────────────────────────────────────────   │
 *     │  DreamClass 梦想课堂     [我们是谁] [如何联系我们]       │
 *     └────────────────────────────────────────────────────────┘
 *
 * 四层品牌架构
 * ------------
 *
 * ============== ==================================================
 * 主品牌         ``CLASSIQUE®`` —— 所有语言下固定为注册商标
 * 教育理念       ``OPEN EDUCATION`` —— 所有语言下保留英文大写标识
 * 核心描述       简「随时随地，让思考自然发生。」/ 繁「隨時隨地，讓思考自然發生。」
 *                / EN「Where curiosity turns into clear thinking, anywhere.」
 * 发起团队       简「DreamClass 梦想课堂」/ 繁「DreamClass 夢想課堂」/ EN「DreamClass」
 * ============== ==================================================
 *
 * 极简三原则
 * ----------
 *
 * 1. **做减法**——删掉顶部定位条、课程预览小卡、数据统计栏、
 *    底部大块介绍区。第一屏只留**商标 + 理念 + 一句描述 + 一个按钮**；
 * 2. **留白**——左区大量留白、右区一块深色视觉画框，垂直舒展居中；
 * 3. **单语纯净**——简 / 繁 / EN 全站同步切换，绝不中英混排。
 *
 * ⛔ 严格 100vh 一屏、零垂直滚动。
 */

/** 底部栏打开的弹窗类型。 */
type ModalKind = "about" | "contact" | null;

export default function EditorialHome() {
  const router = useRouter();
  const { locale } = useLocale();
  const [modal, setModal] = useState<ModalKind>(null);

  const isEn = locale === "en";
  const tw = useTraditional();

  /**
   * 「开始学习」——写入 ``oe_entered`` 后跳到**课程画廊**。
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
        className="grid min-h-0 flex-1 grid-cols-1 gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-16 lg:px-16 lg:py-12"
      >
        {/* ── 左 核心区 · 大量留白 ── */}
        <div className="flex min-h-0 flex-col justify-center">
          {/* 主品牌：CLASSIQUE® —— 随明暗主题自适应的商标 */}
          <h1 className="font-[family-name:var(--font-display)]">
            <ClassiqueLogo
              tone="auto"
              width={520}
              priority
              className="w-full max-w-[min(520px,92%)]"
            />
          </h1>

          {/* 教育理念：OPEN EDUCATION —— 克制的大写字母间距 */}
          <p className="mt-6 font-[family-name:var(--font-display)] text-[clamp(13px,1.5vw,19px)] leading-none font-medium tracking-[0.34em] text-[var(--primary)] uppercase">
            Open Education
          </p>

          {/* 细分割线 */}
          <div aria-hidden className="mt-7 flex h-px w-16 items-center">
            <span className="h-px flex-1 bg-[var(--primary)]" />
            <span className="ml-1 h-px w-5 bg-[var(--gold)]" />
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

        {/* ── 右 视觉画框 ── */}
        <div className="min-h-[200px] lg:min-h-0">
          <HeroPhotoCarousel isEn={isEn} />
        </div>
      </section>

      {/* ══════════════ 底部极简 DreamClass 栏 ══════════════ */}
      <footer
        data-oe-home-footer
        className="shrink-0 border-t border-[var(--border)] bg-[var(--card)] px-6 py-5 sm:px-10 lg:px-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* 左：发起团队 */}
          <p className="font-[family-name:var(--font-serif-sc)] text-[15px] font-semibold tracking-[0.02em] text-[var(--foreground)]">
            {isEn ? (
              "DreamClass"
            ) : (
              <>
                DreamClass{" "}
                <span className="text-[var(--primary)]">{tw("梦想课堂")}</span>
              </>
            )}
          </p>

          {/* 右：两个精致按钮 */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setModal("about")}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--muted)]"
            >
              {isEn ? "Who Are We" : tw("我们是谁")}
            </button>
            <button
              type="button"
              onClick={() => setModal("contact")}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--muted)]"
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
