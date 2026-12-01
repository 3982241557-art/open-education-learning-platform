"use client";

import { Globe, Heart, Link2, Sparkles } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { DREAM_CLASSROOM } from "@/data/site-config";
import { GLOBAL_VIEW, HQ_SPACE, PILLARS } from "@/data/home-editorial";
import { useTraditional } from "@/lib/use-bilingual";

/**
 * 弹窗 1 ·「我们是谁」
 * =====================
 *
 * 高质感**编辑部杂志式**排版——靠**字号层级**与**主题色**把信息
 * 分层，而不是大段平铺黑字：
 *
 * 1. **超大号核心宣言**——深午夜蓝底 + 关键短语高亮；
 * 2. **三大理念彩色胶囊**——深蓝 / 钴蓝 / 暖金三层区分；
 * 3. **机构背景与合作亮点**——字号主次分明，关键词加粗。
 *
 * ⛔ 三语完整同步——切换语言时整屏跟着切换，绝无中英混排。
 */
export default function WhoWeAreContent() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const tw = useTraditional();

  /** 三大理念的主题色——克制的深蓝 / 钴蓝 / 暖金。 */
  const accents = ["#1D4ED8", "#3B6FE0", "#C59B38"];
  const icons = [Globe, Link2, Heart];

  return (
    <div className="space-y-8">
      {/* ── ① 超大号核心宣言 ── */}
      <section>
        <p className="font-[family-name:var(--font-serif-sc)] text-[clamp(23px,3.7vw,40px)] leading-[1.3] font-semibold text-white">
          {isEn ? (
            <>
              Education without boundaries:{" "}
              <span className="text-[var(--primary)]">fuse the disciplines</span>,{" "}
              <span className="text-[var(--primary)]">raise the thinking</span>,{" "}
              <span className="text-[var(--gold)]">open the world</span> — awaken
              thinking through inspiration.
            </>
          ) : (
            <>
              无边界创新教育：
              <span className="text-[var(--primary)]">把学科融合</span>，
              <span className="text-[var(--primary)]">把思维拉高</span>，
              <span className="text-[var(--gold)]">把世界打开</span>
              ——以启发唤醒思考。
            </>
          )}
        </p>
      </section>

      {/* ── ② 三大核心理念彩色胶囊 ── */}
      <section>
        <p className="text-[10px] font-medium tracking-[0.22em] text-[#7C8DAA] uppercase">
          {isEn ? "Three Principles" : tw("三大核心理念")}
        </p>
        <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const accent = accents[index % accents.length];
            const Icon = icons[index % icons.length];
            return (
              <div
                key={pillar.no}
                className="rounded-xl border border-[#22304D] bg-[#101C33] p-4"
                style={{ boxShadow: `inset 3px 0 0 ${accent}` }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-md"
                    style={{ backgroundColor: `${accent}26` }}
                  >
                    <Icon size={12} strokeWidth={2.3} style={{ color: accent }} />
                  </span>
                  <span
                    className="font-mono text-[10.5px] tabular-nums"
                    style={{ color: accent }}
                  >
                    {pillar.no}
                  </span>
                </div>
                <h3 className="mt-2.5 font-[family-name:var(--font-serif-sc)] text-[15.5px] font-semibold text-white">
                  {isEn ? pillar.title.en : tw(pillar.title.zh)}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#A8B7CE]">
                  {isEn ? pillar.body.en : tw(pillar.body.zh)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── ③ 机构背景与合作亮点 ── */}
      <section className="grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
        <div>
          <p className="text-[10px] font-medium tracking-[0.22em] text-[#7C8DAA] uppercase">
            {isEn ? "Our Headquarters" : tw("机构背景")}
          </p>
          <p className="mt-2.5 font-[family-name:var(--font-serif-sc)] text-[16px] leading-snug font-semibold text-white">
            {isEn
              ? "Houhai, Shenzhen Bay Headquarters"
              : tw(DREAM_CLASSROOM.hqLabel)}
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-[#A8B7CE]">
            {isEn ? HQ_SPACE.body.en : tw(HQ_SPACE.body.zh)}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-medium tracking-[0.22em] text-[#7C8DAA] uppercase">
            {isEn ? "Global Collaboration" : tw("合作亮点")}
          </p>
          <p className="mt-2.5 font-[family-name:var(--font-serif-sc)] text-[16px] leading-snug font-semibold text-white">
            {isEn ? GLOBAL_VIEW.partner.en : tw(GLOBAL_VIEW.partner.zh)}
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-[#A8B7CE]">
            {isEn
              ? GLOBAL_VIEW.paragraphs[0].en
              : tw(GLOBAL_VIEW.paragraphs[0].zh)}
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#6B551F] bg-[#2A2312] px-3 py-1.5 text-[11.5px] text-[var(--gold)]">
            <Sparkles size={12} strokeWidth={2.3} />
            {isEn
              ? "A family learning community built for long-term companionship and deep growth"
              : tw("家庭学习共同体——长期陪伴与深度成长")}
          </p>
        </div>
      </section>
    </div>
  );
}
