"use client";

import { Copy, Handshake, Mail, QrCode, Sparkles } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import {
  CONTACT_EMAIL,
  QR_CODE_IMAGE,
  WECHAT_ID,
  hasContactEmail,
  hasQrCode,
  hasWechat,
} from "@/data/site-config";
import { useTraditional } from "@/lib/use-bilingual";

/**
 * 弹窗 2 ·「如何联系我们」
 * =========================
 *
 * 同色系极简**双列预留卡**——官方合作邮箱预留位 + 微信二维码预留框，
 * 外加一行合作通道说明。
 *
 * ⛔ 槽位未配置时呈现**优雅的「即将开放」质感**——细虚线框 + 淡色
 *    提示，绝不显得粗糙，也绝不出现空白的半成品样子。
 *
 * ⛔ 三语完整同步，浅色模式严格跟随纸感配色。
 */
export default function ContactUsContent() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const tw = useTraditional();
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* 不支持剪贴板——用户可以手动选中 */
    }
  };

  return (
    <div className="space-y-5">
      {/* ── 双列预留卡 ── */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* ① 官方合作邮箱 */}
        <section className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-5 dark:border-[#22304D] dark:bg-[#101C33]">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1D4ED8]/10 dark:bg-[var(--primary)]/26">
              <Mail
                size={13}
                strokeWidth={2.2}
                className="text-[#1D4ED8] dark:text-[var(--primary)]"
              />
            </span>
            <p className="text-[10px] font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-[#7C8DAA]">
              {isEn ? "Official Email" : tw("官方合作邮箱")}
            </p>
          </div>

          {hasContactEmail() ? (
            <button
              type="button"
              onClick={() => copy(CONTACT_EMAIL)}
              className="mt-3.5 flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2.5 text-left transition-colors hover:bg-slate-100 dark:border-[#2B3E63] dark:bg-[#0B1526] dark:hover:bg-[#16243F]"
            >
              <span className="truncate text-[13px] text-slate-800 dark:text-white">
                {CONTACT_EMAIL}
              </span>
              {copied ? (
                <Sparkles
                  size={14}
                  strokeWidth={2.3}
                  className="shrink-0 text-[#1D4ED8] dark:text-[var(--gold)]"
                />
              ) : (
                <Copy
                  size={14}
                  strokeWidth={2.2}
                  className="shrink-0 text-slate-400 dark:text-[#8FA0BC]"
                />
              )}
            </button>
          ) : (
            <div className="mt-3.5 rounded-lg border border-dashed border-slate-300 bg-white px-3.5 py-3 dark:border-[#2B3E63] dark:bg-[#0B1526]">
              <p className="text-[12.5px] text-slate-500 dark:text-[#9AAAC4]">
                {isEn
                  ? "Opening soon — the official partnership mailbox is being prepared."
                  : tw("即将开放——官方合作邮箱正在筹备中。")}
              </p>
            </div>
          )}
        </section>

        {/* ② 微信二维码 */}
        <section className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-5 dark:border-[#22304D] dark:bg-[#101C33]">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C59B38]/14 dark:bg-[var(--gold)]/20">
              <QrCode
                size={13}
                strokeWidth={2.2}
                className="text-[#8A6A20] dark:text-[var(--gold)]"
              />
            </span>
            <p className="text-[10px] font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-[#7C8DAA]">
              {isEn ? "Official WeChat" : tw("官方微信")}
            </p>
          </div>

          <div className="mt-3.5 flex items-center gap-3">
            {hasWechat() ? (
              <button
                type="button"
                onClick={() => copy(WECHAT_ID)}
                className="flex h-[84px] flex-1 items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3.5 text-[12.5px] text-slate-800 transition-colors hover:bg-slate-100 dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:hover:bg-[#16243F]"
              >
                {copied ? (
                  <Sparkles
                    size={13}
                    strokeWidth={2.3}
                    className="text-[#1D4ED8] dark:text-[var(--gold)]"
                  />
                ) : (
                  <Copy
                    size={13}
                    strokeWidth={2.2}
                    className="text-slate-400 dark:text-[#8FA0BC]"
                  />
                )}
                {WECHAT_ID}
              </button>
            ) : (
              <div className="flex h-[84px] flex-1 items-center rounded-lg border border-dashed border-slate-300 bg-white px-3.5 dark:border-white/16 dark:bg-[#0B1526]">
                <p className="text-[12.5px] text-slate-500 dark:text-[#9AAAC4]">
                  {isEn
                    ? "Opening soon — the official WeChat account is being prepared."
                    : tw("即将开放——官方微信正在筹备中。")}
                </p>
              </div>
            )}

            {/* 精致方形二维码预留框 */}
            <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white/70 dark:border-[#2B3E63] dark:bg-[#0B1526]">
              {hasQrCode() ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={QR_CODE_IMAGE}
                  alt={isEn ? "Contact QR code" : tw("官方联系二维码")}
                  className="h-full w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1 text-center">
                  <QrCode
                    size={19}
                    strokeWidth={1.6}
                    className="text-slate-400 dark:text-[#64789A]"
                  />
                  <span className="text-[8.5px] tracking-[0.1em] text-slate-400 uppercase dark:text-[#64789A]">
                    {isEn ? "QR" : tw("二维码")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* ── 一行合作通道说明 ── */}
      <section className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-slate-50/60 px-5 py-4 dark:border-[#22304D] dark:bg-[#101C33]">
        <Handshake
          size={14}
          strokeWidth={2.2}
          className="mt-0.5 shrink-0 text-[#1D4ED8] dark:text-[var(--gold)]"
        />
        <p className="text-[12px] leading-relaxed text-slate-600 dark:text-[#A8B7CE]">
          {isEn
            ? "Enquiries from families joining the learning community, and strategic partnership enquiries from overseas Chinese schools and international education institutions, both reach us through the same channel."
            : tw(
                "家庭学习共同体的加入咨询，与海外中文学校、国际教育机构的战略合作咨询，均通过同一通道与我们联系。",
              )}
        </p>
      </section>
    </div>
  );
}
