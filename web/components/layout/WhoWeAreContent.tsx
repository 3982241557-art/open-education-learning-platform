"use client";

import { useLocale } from "@/context/LocaleContext";
import { useTraditional } from "@/lib/use-bilingual";

/**
 * 弹窗 1 ·「我们是谁」
 * =====================
 *
 * 极简**瘦身**版——一眼看到终点，拒绝堆字。
 *
 * 三层高扫描效率排版：
 *
 * 1. **一句超大字号核心主张**——牛津蓝重点高亮；
 * 2. **三枚极简横向关键词条**——``01 打破边界`` / ``02 东西方融合``
 *    / ``03 家庭共同体``，每条最多 10 字；
 * 3. **底部极简一行机构背书**。
 *
 * ⛔ 三语完整同步——切换语言时整屏跟着切换，绝无中英混排。
 */

/** 三条关键词——编号 + 极短标题 + 一行释义。 */
const KEYS = [
  {
    no: "01",
    labelZh: "打破边界",
    labelEn: "Across Boundaries",
    bodyZh: "学科之间不再各自为政",
    bodyEn: "No discipline stands alone",
  },
  {
    no: "02",
    labelZh: "东西方融合",
    labelEn: "East Meets West",
    bodyZh: "中西课堂经验互为镜鉴",
    bodyEn: "Two classroom traditions, read against each other",
  },
  {
    no: "03",
    labelZh: "家庭共同体",
    labelEn: "Family Community",
    bodyZh: "与孩子一起长期成长",
    bodyEn: "Growing alongside the child, for the long run",
  },
];

export default function WhoWeAreContent() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const tw = useTraditional();

  return (
    <div className="space-y-9">
      {/* ── ① 一句超大字号核心主张 ── */}
      <section>
        <p className="font-[family-name:var(--font-serif-sc)] text-[clamp(21px,3.4vw,36px)] leading-[1.32] font-semibold text-slate-900 dark:text-white">
          {isEn ? (
            <>
              Education without borders:{" "}
              <span className="text-[#1D4ED8] dark:text-[#60A5FA]">
                fuse the disciplines
              </span>
              , raise the thinking, open the world.
            </>
          ) : (
            <>
              无边界创新教育：
              <span className="text-[#1D4ED8] dark:text-[#60A5FA]">
                把学科融合
              </span>
              ，把思维拉高，把世界打开。
            </>
          )}
        </p>
      </section>

      {/* ── ② 三枚极简横向关键词条 ── */}
      <section>
        <p className="text-[10px] font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-[#7C8DAA]">
          {isEn ? "Three Principles" : tw("三条主张")}
        </p>
        <ul className="mt-4 divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-[#22304D] dark:border-[#22304D]">
          {KEYS.map((key) => (
            <li
              key={key.no}
              className="flex items-baseline gap-4 py-3.5 last:pb-3.5"
            >
              <span className="font-mono text-[11px] tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                {key.no}
              </span>
              <span className="font-[family-name:var(--font-serif-sc)] text-[16px] leading-none font-semibold text-slate-900 dark:text-white">
                {isEn ? key.labelEn : tw(key.labelZh)}
              </span>
              <span className="ml-auto text-right text-[12px] text-slate-500 dark:text-[#9AAAC4]">
                {isEn ? key.bodyEn : tw(key.bodyZh)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── ③ 底部极简一行机构背书 ── */}
      <section className="border-t border-slate-200/90 pt-6 dark:border-[#22304D]">
        <p className="text-[12.5px] leading-relaxed text-slate-600 dark:text-[#A8B7CE]">
          {isEn
            ? "Houhai, Shenzhen Bay Headquarters · Official strategic partner of Sibford School, Oxford"
            : tw(
                "深圳湾后海总部 · 英国牛津 Sibford School 官方战略合作伙伴",
              )}
        </p>
      </section>
    </div>
  );
}
