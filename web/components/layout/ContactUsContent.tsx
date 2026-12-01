"use client";

import { Copy, Heart, Handshake, Mail, QrCode, Sparkles } from "lucide-react";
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
 * 三个美观的**预留信息卡**——官方合作邮箱 / 官方微信与二维码 /
 * 合作通道说明。
 *
 * ⛔ 槽位未配置时呈现**优雅的「即将开放」质感**——细虚线框 + 淡色
 *    提示，绝不显得粗糙，也绝不出现空白的半成品样子。
 *
 * ⛔ 三语完整同步。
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
    <div className="space-y-4">
      {/* ── ① 官方合作邮箱 ── */}
      <section className="rounded-xl border border-[#22304D] bg-[#101C33] p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary)]/26">
            <Mail size={13} strokeWidth={2.2} className="text-[var(--primary)]" />
          </span>
          <p className="text-[10px] font-medium tracking-[0.2em] text-[#7C8DAA] uppercase">
            {isEn ? "Official Email" : tw("官方合作邮箱")}
          </p>
        </div>

        {hasContactEmail() ? (
          <button
            type="button"
            onClick={() => copy(CONTACT_EMAIL)}
            className="mt-3 flex w-full items-center justify-between gap-3 rounded-lg border border-[#2B3E63] bg-[#101C33] px-3.5 py-2.5 text-left transition-colors hover:bg-[#16243F]"
          >
            <span className="truncate text-[13px] text-white">{CONTACT_EMAIL}</span>
            {copied ? (
              <Sparkles size={14} strokeWidth={2.3} className="shrink-0 text-[var(--gold)]" />
            ) : (
              <Copy size={14} strokeWidth={2.2} className="shrink-0 text-[#8FA0BC]" />
            )}
          </button>
        ) : (
          <div className="mt-3 rounded-lg border border-dashed border-[#2B3E63] bg-[#0B1526] px-3.5 py-3">
            <p className="text-[12.5px] text-[#9AAAC4]">
              {isEn
                ? "Opening soon — the official partnership mailbox is being prepared."
                : tw("即将开放——官方合作邮箱正在筹备中。")}
            </p>
          </div>
        )}
      </section>

      {/* ── ② 官方微信 / 二维码 ── */}
      <section className="rounded-xl border border-[#22304D] bg-[#101C33] p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--gold)]/20">
            <QrCode size={13} strokeWidth={2.2} className="text-[var(--gold)]" />
          </span>
          <p className="text-[10px] font-medium tracking-[0.2em] text-[#7C8DAA] uppercase">
            {isEn ? "Official WeChat" : tw("官方微信")}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-3">
          {hasWechat() ? (
            <button
              type="button"
              onClick={() => copy(WECHAT_ID)}
              className="flex h-[84px] flex-1 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-3.5 text-[12.5px] text-white transition-colors hover:bg-[#16243F]"
            >
              {copied ? (
                <Sparkles size={13} strokeWidth={2.3} className="text-[var(--gold)]" />
              ) : (
                <Copy size={13} strokeWidth={2.2} className="text-[#8FA0BC]" />
              )}
              {WECHAT_ID}
            </button>
          ) : (
            <div className="flex h-[84px] flex-1 items-center rounded-lg border border-dashed border-white/16 bg-white/[0.02] px-3.5">
              <p className="text-[12.5px] text-[#9AAAC4]">
                {isEn
                  ? "Opening soon — the official WeChat account is being prepared."
                  : tw("即将开放——官方微信正在筹备中。")}
              </p>
            </div>
          )}

          {/* 精致方形二维码预留框 */}
          <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-lg border border-dashed border-[#2B3E63] bg-[#0B1526]">
            {hasQrCode() ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={QR_CODE_IMAGE}
                alt={isEn ? "Contact QR code" : tw("官方联系二维码")}
                className="h-full w-full rounded-lg object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-1 text-center">
                <QrCode size={19} strokeWidth={1.6} className="text-[#64789A]" />
                <span className="text-[8.5px] tracking-[0.1em] text-[#64789A] uppercase">
                  {isEn ? "QR" : tw("二维码")}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── ③ 合作通道说明 ── */}
      <section className="rounded-xl border border-[#22304D] bg-[#101C33] p-5">
        <p className="text-[10px] font-medium tracking-[0.2em] text-[#7C8DAA] uppercase">
          {isEn ? "Partnership Channels" : tw("合作通道说明")}
        </p>
        <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-[#1E2B46] bg-[#0E1930] p-3.5">
            <div className="flex items-center gap-1.5">
              <Heart size={13} strokeWidth={2.2} className="text-[var(--primary)]" />
              <span className="text-[11.5px] font-semibold text-white">
                {isEn ? "Family Community Enquiries" : tw("家庭共同体加入咨询")}
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#9AAAC4]">
              {isEn
                ? "For families joining Dream Classroom — enquiries about the learning community, enrolment and companionship programmes."
                : tw(
                    "面向希望加入梦想课堂的家庭——学习共同体、入组方式与长期陪伴项目的咨询。",
                  )}
            </p>
          </div>

          <div className="rounded-lg border border-[#1E2B46] bg-[#0E1930] p-3.5">
            <div className="flex items-center gap-1.5">
              <Handshake size={13} strokeWidth={2.2} className="text-[var(--gold)]" />
              <span className="text-[11.5px] font-semibold text-white">
                {isEn ? "Overseas Schools & Institutions" : tw("海外学校与教育机构战略合作")}
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#9AAAC4]">
              {isEn
                ? "For overseas Chinese schools and international education institutions — strategic partnership, platform access and curriculum co-creation."
                : tw(
                    "面向海外中文学校与国际教育机构——战略合作、平台体系接入与教研共创。",
                  )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
