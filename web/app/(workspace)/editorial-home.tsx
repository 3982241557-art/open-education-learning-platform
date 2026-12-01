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
import { BRAND } from "@/data/site-config";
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
 *     │   OpenEducation                    ┌──────────────┐   │
 *     │   开放教育学习平台                   │              │   │
 *     │   ─────────────                     │  视觉画框     │   │
 *     │   随时随地，让思考自然发生。          │  （轮播）     │   │
 *     │                                                        │
 *     │   [ 开始学习 → ]                     └──────────────┘   │
 *     │                                                        │
 *     │  ──────────────────────────────────────────────────   │
 *     │  DreamClass 梦想课堂     [我们是谁] [如何联系我们]       │
 *     └────────────────────────────────────────────────────────┘
 *
 * 极简三原则
 * ----------
 *
 * 1. **做减法**——删掉顶部定位条、课程预览小卡、数据统计栏、
 *    底部大块介绍区。第一屏只留**品牌名 + 一句标语 + 一个按钮**；
 * 2. **留白**——左区大量留白、右区一块视觉画框，垂直舒展居中；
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
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[#F8FAFC]">
      {/* ══════════════ 首屏主舞台 ══════════════ */}
      <section
        data-oe-home-hero
        className="grid min-h-0 flex-1 grid-cols-1 gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-16 lg:px-16 lg:py-12"
      >
        {/* ── 左 核心区 · 大量留白 ── */}
        <div className="flex min-h-0 flex-col justify-center">
          {/* 品牌主标 */}
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(40px,6.2vw,86px)] leading-[0.96] font-semibold tracking-[-0.028em] text-[#0B162C]">
            OpenEducation
          </h1>

          {/* 副标 */}
          <p className="mt-4 font-[family-name:var(--font-serif-sc)] text-[clamp(17px,2.1vw,27px)] leading-tight font-medium tracking-[0.05em] text-[#1D4ED8]">
            {isEn ? "Open Education Learning Platform" : tw(BRAND.nameZh)}
          </p>

          {/* 细分割线 */}
          <div aria-hidden className="mt-7 flex h-px w-16 items-center">
            <span className="h-px flex-1 bg-[#1D4ED8]" />
            <span className="ml-1 h-px w-5 bg-[#C59B38]" />
          </div>

          {/* 核心标语 */}
          <p className="mt-7 max-w-[30rem] font-[family-name:var(--font-serif-sc)] text-[clamp(20px,2.4vw,31px)] leading-[1.42] text-[#0F172A]">
            {isEn
              ? "Where curiosity turns into clear thinking, anywhere."
              : tw("随时随地，让思考自然发生。")}
          </p>

          {/* 唯一主行动按钮 */}
          <button
            type="button"
            onClick={enterLearning}
            className="mt-10 inline-flex h-12 w-fit items-center gap-2.5 rounded-lg bg-[#0B162C] px-7 text-[14px] font-medium text-white transition-all hover:bg-[#152a4d] hover:shadow-[0_10px_26px_rgba(11,22,44,0.26)]"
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
        className="shrink-0 border-t border-[#E2E8F0] bg-white px-6 py-5 sm:px-10 lg:px-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* 左：品牌标题 */}
          <p className="font-[family-name:var(--font-serif-sc)] text-[15px] font-semibold tracking-[0.02em] text-[#0B162C]">
            {isEn ? (
              "DreamClass"
            ) : (
              <>
                DreamClass{" "}
                <span className="text-[#1D4ED8]">{tw("梦想课堂")}</span>
              </>
            )}
          </p>

          {/* 右：两个精致按钮 */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setModal("about")}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#F8FAFC]"
            >
              {isEn ? "Who Are We" : tw("我们是谁")}
            </button>
            <button
              type="button"
              onClick={() => setModal("contact")}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#F8FAFC]"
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
