"use client";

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
 * 首页 · 极简垂直居中
 * =====================
 *
 * .. code-block:: text
 *
 *   ┌────────────────────────────────────────────────────────┐
 *   │                                                        │
 *   │                      CLASSIQUE®                        │
 *   │                                                        │
 *   │                    OPEN EDUCATION                      │
 *   │                                                        │
 *   │              随时随地，让思考自然发生。                  │
 *   │                                                        │
 *   │                    [ 开始学习 → ]                      │
 *   │                                                        │
 *   ├────────────────────────────────────────────────────────┤
 *   │  DreamClass 梦想课堂              [我们是谁] [联系我们] │
 *   └────────────────────────────────────────────────────────┘
 *
 * 视觉原则
 * --------
 *
 * 1. **极致居中**——主舞台里的四件东西（商标 / 理念 / 描述 /
 *    主按钮）严格水平居中、垂直居中，四周全是留白；
 * 2. **零分栏**——没有左右双栏，没有中缝分割线，没有右侧宣言；
 * 3. **底部品牌条稳稳压底**——全宽的 ``DreamClass`` 展带贴在
 *    页面最底部，与主舞台之间靠留白分隔。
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
   * 「开始学习」——写入 ``oe_entered`` 后跳到**学习链路**。
   *
   * 这个标记让**再次**直接打开根网址的用户被静默送到 ``/map``，
   * 省掉一次点击。
   */
  const enterLearning = () => {
    try {
      window.localStorage.setItem("classique_entered", "1");
    } catch {
      /* 隐私模式——忽略，站点照常工作 */
    }
    router.push("/map");
  };

  return (
    <div className="flex h-screen min-h-0 flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/*
       * ══════════════ 主舞台 · 严格居中 ══════════════
       *
       * ⛔ **绝对水平居中 + 绝对垂直居中**
       *
       * - 根容器 ``h-screen`` —— 严格贴合视口高度；
       * - ``justify-between`` —— 顶部（主舞台）与底部（品牌展带）各占
       *   一端，两者之间的**全部剩余空间**由主舞台独占；
       * - 主舞台 ``flex-1 ... justify-center`` —— 主舞台内部再把内容
       *   组**上下居中**。
       *
       * 两条 ``justify`` 叠起来，四件东西（商标 / 理念 / 描述 / 主按钮）
       * 就落在「顶部边缘」与「底部 DreamClass 展带」之间的**正中**。
       *
       * ⛔ **删掉了** 原来的 ``py-12``、以及会造成视觉偏上的额外
       *    间距——现在主舞台是 ``py-0``，没有任何偏移。
       */}
      <main
        data-oe-home-hero
        className="flex min-h-0 flex-1 flex-col items-center justify-center px-8 py-0 text-center"
      >
        {/* ① 大号自适应商标 —— 带上锁死水滴大小的矢量 ® */}
        <h1 className="font-[family-name:var(--font-display)]">
          <ClassiqueLogo
            tone="auto"
            width={600}
            priority
            className="max-w-[min(600px,88vw)]"
          />
        </h1>

        {/* ② OPEN EDUCATION —— 极细短分割线 + 克制的字距 */}
        <div className="mt-8 flex items-center gap-4">
          <span
            aria-hidden
            className="h-px w-12 shrink-0 bg-[var(--primary)]/40"
          />
          <p className="font-[family-name:var(--font-display)] text-[clamp(11px,1.3vw,15px)] leading-none font-medium tracking-[0.36em] text-[var(--primary)] uppercase">
            Open Education
          </p>
          <span
            aria-hidden
            className="h-px w-12 shrink-0 bg-[var(--primary)]/40"
          />
        </div>

        {/* ③ 核心描述 */}
        <p className="mt-8 max-w-[34rem] font-[family-name:var(--font-serif-sc)] text-[clamp(20px,2.4vw,31px)] leading-[1.42] text-[var(--foreground)]">
          {isEn
            ? "Where curiosity turns into clear thinking, anywhere."
            : tw("随时随地，让思考自然发生。")}
        </p>

        {/* ④ 唯一主行动按钮 */}
        <button
          type="button"
          onClick={enterLearning}
          className="mt-11 inline-flex h-12 w-fit items-center gap-2.5 rounded-lg bg-[var(--primary)] px-7 text-[14px] font-medium text-[var(--primary-foreground)] transition-all hover:opacity-92 hover:shadow-[0_10px_26px_rgba(11,22,44,0.26)]"
        >
          {isEn ? "Start Learning" : tw("开始学习")}
          <ArrowRight size={16} strokeWidth={2.2} />
        </button>
      </main>

      {/*
       * ══════════════ 底部全宽品牌展带 ══════════════
       *
       * 占满主区域全宽、显著放大体量（``py-8``），左侧大字号品牌名
       * + 一行凝练定位语，右侧宽大饱满的双按钮。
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
