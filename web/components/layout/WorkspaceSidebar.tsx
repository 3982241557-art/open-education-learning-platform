"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback, type ReactNode } from "react";
import { Award, Compass, GraduationCap, Moon, Sun } from "lucide-react";
import { LOCALES, useLocale } from "@/context/LocaleContext";
import { useProfile } from "@/context/ProfileContext";
import { UserAvatar } from "@/components/profile/UserAvatar";
import { countPassed } from "@/lib/course-progress";
import { loadCourses } from "@/lib/course-manifest";
import { cn } from "@/lib/cn";
import { useTraditional } from "@/lib/use-bilingual";
import { useAppearance } from "@/context/AppearanceContext";
import ClassiqueLogo from "@/components/ClassiqueLogo";

export interface WorkspaceSidebarProps {
  children?: ReactNode;
}

export default function WorkspaceSidebar({ children }: WorkspaceSidebarProps) {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const { displayName } = useProfile();
  const [profileOpen, setProfileOpen] = useState(false);
  const [stats, setStats] = useState({ done: 0, total: 0 });
  const tw = useTraditional();
  // 默认昵称是简体中文的「学习者」——繁体模式下需要转换。
  const displayLabel =
    displayName === "学习者" ? tw(displayName) : displayName;

  /* ── 课程进度 ─────────────────────────────────────────────── */
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      void loadCourses().then((list) => {
        if (!alive) return;
        setStats({
          done: countPassed(list.map((course) => course.id)),
          total: list.length,
        });
      });
    };
    refresh();
    const onUpdate = () => refresh();
    window.addEventListener("oe:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      alive = false;
      window.removeEventListener("oe:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  const isEn = locale === "en";

  /** 外观（明 / 暗）——用于侧栏的切换开关。 */
  const { appearance, isDark, toggleAppearance } = useAppearance();

  /**
   * 构建版本号——当前 commit 的短哈希。
   *
   * 由构建时注入的 ``NEXT_PUBLIC_BUILD_VERSION`` 提供（见
   * ``scripts/next-build-with-version.mjs``）。本地开发拿不到时
   * 退回 ``dev``。
   */
  const buildVersion = process.env.NEXT_PUBLIC_BUILD_VERSION || "dev";

  /**
   * 强制刷新到最新部署。
   *
   * GitHub Pages 的 CDN 对 HTML 有 10 分钟缓存——部署成功了，用户
   * 却可能还看着旧版。点一下版本号就走 ``location.reload()`` 绕过
   * 本地缓存；带时间戳的查询串还能顺手打散 CDN 的键。
   */
  const forceRefresh = useCallback(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("v", buildVersion);
    window.location.replace(url.toString());
  }, [buildVersion]);

  return (
    <aside className="relative flex h-screen w-60 shrink-0 flex-col bg-[#0B162C] text-white">
      <Link
        href="/?home=1"
        className="flex items-center gap-3 border-b border-white/10 px-5 py-4"
      >
        {/* 主品牌：纯白版 CLASSIQUE®（侧栏是固定深色区域） */}
        <ClassiqueLogo tone="on-dark" width={116} />
        {/* 教育理念副标——极小号的大写字距 */}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-[family-name:var(--font-display)] text-[8.5px] leading-tight font-medium tracking-[0.26em] text-white/55 uppercase">
            Open Education
          </span>
        </span>
      </Link>
      <nav className="shrink-0 px-3 py-3">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium transition-colors",
                active
                  ? "bg-[#1D4ED8] text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white",
              )}
            >
              <item.Icon size={15} strokeWidth={2.2} />
              {isEn ? item.labelEn : tw(item.labelZh)}
            </Link>
          );
        })}
      </nav>

      {children}

      {/* ── 底部：极简三语切换 + 学习者档案 ── */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <div
          className="flex items-center overflow-hidden rounded-lg border border-white/12"
          role="group"
          aria-label={isEn ? "Language" : tw("语言切换")}
        >
          {LOCALES.map((item) => {
            const active = item.id === locale;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLocale(item.id)}
                aria-pressed={active}
                title={item.nativeLabel}
                className={cn(
                  "h-8 flex-1 text-[11.5px] transition-colors",
                  active
                    ? "bg-[#1D4ED8] font-medium text-white"
                    : "text-white/60 hover:bg-white/8 hover:text-white",
                )}
              >
                {item.id === "zh-CN" ? "简" : item.id === "zh-TW" ? "繁" : "EN"}
              </button>
            );
          })}
        </div>

        {/* ── 外观切换：浅色 / 深色 ── */}
        <button
          type="button"
          data-oe-appearance-toggle
          onClick={toggleAppearance}
          aria-pressed={isDark}
          title={
            isEn
              ? isDark
                ? "Switch to light appearance"
                : "Switch to dark appearance"
              : tw(isDark ? "切换到浅色外观" : "切换到深色外观")
          }
          className="mt-2 flex w-full items-center gap-2 rounded-lg border border-white/12 px-2.5 py-2 text-left transition-colors hover:bg-white/8"
        >
          {/* 图标随当前外观变化——指向「切换后的样子」 */}
          <span className="flex h-4 w-4 shrink-0 items-center justify-center">
            {isDark ? (
              <Sun size={14} strokeWidth={2.1} className="text-[#C59B38]" />
            ) : (
              <Moon size={14} strokeWidth={2.1} className="text-[#C59B38]" />
            )}
          </span>
          <span className="min-w-0 flex-1 text-[11.5px] text-white/70">
            {isEn ? (isDark ? "Dark" : "Light") : tw(isDark ? "深色" : "浅色")}
          </span>
          {/* 极克制的状态点 */}
          <span
            aria-hidden
            className={cn(
              "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
              isDark ? "bg-[#C59B38]" : "bg-white/30",
            )}
          />
        </button>

        <button
          type="button"
          onClick={() => setProfileOpen((v) => !v)}
          aria-expanded={profileOpen}
          className="mt-2 flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/8"
        >
          <UserAvatar size={26} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-medium text-white">
              {displayLabel}
            </span>
            <span className="block truncate text-[10px] text-white/50">
              {isEn
                ? `${stats.done} / ${stats.total} courses`
                : locale === "zh-TW"
                  ? `${stats.done} / ${stats.total} 課`
                  : `${stats.done} / ${stats.total} 课`}
            </span>
          </span>
        </button>

        {/* ── 版本号 —— 一眼确认部署刷没刷到最新版 ── */}
        <button
          type="button"
          data-oe-build-version
          onClick={forceRefresh}
          title={
            isEn
              ? "Build version — click to force-refresh the latest deploy"
              : tw("构建版本号——点击强制刷新到最新部署")
          }
          className="mt-1.5 w-full truncate pl-2 text-left font-mono text-[9.5px] tracking-[0.14em] text-white/25 transition-colors hover:text-white/55 select-none"
        >
          v·{buildVersion}
        </button>
      </div>

      {profileOpen ? (
        <div className="absolute bottom-16 left-3 z-50 w-[216px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[0_18px_44px_-14px_rgba(11,22,44,0.35)]">
          <div className="border-b border-[var(--border)] px-3.5 py-3">
            <p className="truncate text-[13px] font-semibold">{displayLabel}</p>
            <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
              {isEn
                ? `${stats.done} of ${stats.total} courses passed`
                : locale === "zh-TW"
                  ? `已完成 ${stats.done} / ${stats.total} 課`
                  : `已完成 ${stats.done} / ${stats.total} 课`}
            </p>
          </div>
          <div className="p-1.5">
            <Link
              href="/report"
              onClick={() => setProfileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors hover:bg-[var(--muted)]"
            >
              <Award size={13} strokeWidth={2.2} className="text-[#C59B38]" />
              {isEn ? "Certificates" : tw("学习凭证与证书")}
            </Link>
            <Link
              href="/map"
              onClick={() => setProfileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors hover:bg-[var(--muted)]"
            >
              <Compass size={13} strokeWidth={2.2} className="text-[#1D4ED8]" />
              {isEn ? "Course Gallery" : tw("课程画廊")}
            </Link>
          </div>
        </div>
      ) : null}
    </aside>
  );
}

/** 主导航三项。 */
const NAV_ITEMS = [
  { href: "/map", labelZh: "课程画廊", labelEn: "Gallery", Icon: Compass },
  {
    href: "/lab",
    labelZh: "课程学习",
    labelEn: "Courses",
    Icon: GraduationCap,
  },
  { href: "/report", labelZh: "成长与报告", labelEn: "Report", Icon: Award },
];
