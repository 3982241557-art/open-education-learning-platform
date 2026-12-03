"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Award, Compass, GraduationCap, House, Moon, Sun } from "lucide-react";
import { LOCALES, useLocale } from "@/context/LocaleContext";
import { useProfile } from "@/context/ProfileContext";
import { UserAvatar } from "@/components/profile/UserAvatar";
import { countPassed } from "@/lib/course-progress";
import { loadCourses } from "@/lib/course-manifest";
import { cn } from "@/lib/cn";
import { useTraditional } from "@/lib/use-bilingual";
import { useAppearance } from "@/context/AppearanceContext";
import ClassiqueLogo from "@/components/ClassiqueLogo";
import { HOME_HREF } from "@/lib/home-href";
import { useSidebar } from "@/context/SidebarContext";
import { SidebarCollapseButton } from "@/components/layout/SidebarToggle";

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
    window.addEventListener("classique:course-progress-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      alive = false;
      window.removeEventListener("classique:course-progress-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  const isEn = locale === "en";

  /** 外观（明 / 暗）——用于侧栏的切换开关。 */
  const { isDark, toggleAppearance } = useAppearance();

  /** 侧栏是否已收起。 */
  const { collapsed } = useSidebar();

  return (
    <aside
      data-oe-sidebar
      data-oe-sidebar-collapsed={collapsed ? "true" : undefined}
      className={cn(
        "relative flex h-screen shrink-0 flex-col overflow-hidden bg-[#0B162C] text-white",
        // 收起时宽度归零并滑出隐藏——主内容区无缝扩展为全屏。
        collapsed
          ? "pointer-events-none w-0 -translate-x-full opacity-0"
          : "w-60 translate-x-0 opacity-100",
        "transition-[width,transform,opacity] duration-300 ease-out",
      )}
      aria-hidden={collapsed ? "true" : undefined}
    >      {/*
       * 顶部条 · 品牌区 + 收起按钮
       * ========================
       *
       * ⛔ **改为同行 flex 布局**——之前收起按钮是 ``absolute``
       *    定位在右上角，而 ``CLASSIQUE®`` 商标的总宽（含 ``®``
       *    的间隙与直径，约 ``width × 1.045``）在 ``width=200`` 时
       *    达到 209px，**超出了 ``px-5`` 内边距下的 200px 可用宽度**，
       *    于是商标的 ``®`` 正好压在收起按钮上。
       *
       * 现在两件事在同一行里各自分配空间：
       *
       * - 左侧容器 ``min-w-0 flex-1``——商标可以安全收缩；
       * - 右侧收起按钮 ``shrink-0``——永远不被压缩、不被覆盖。
       */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5">
        {/*
         * ⛔ **商标区是可点击的首页链接**——``cursor-pointer`` +
         *    柔和 hover 反馈，点商标随时回品牌首页。
         *
         * ⛔ 用 ``/?home=1`` 而不是裸 ``/``——``SmartEntryRedirect``
         *    会把「已经进过站」的老用户从裸 ``/`` 静默送到 ``/map``。
         *    加 ``?home=1`` 是显式要求看首页，redirect 会尊重它。
         */}
        <Link
          href={HOME_HREF}
          data-oe-sidebar-home-link
          className="group min-w-0 flex-1 cursor-pointer rounded-md transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          aria-label={isEn ? "Home" : tw("首页")}
        >
          <ClassiqueLogo tone="on-dark" width={148} maxWidth="100%" />
          <span className="mt-1.5 block font-[family-name:var(--font-display)] text-[8.5px] leading-none font-medium tracking-[0.26em] text-white/55 uppercase transition-colors group-hover:text-white/80">
            Open Education
          </span>
        </Link>
        {/*
         * 收起按钮 · 同行靠右。
         *
         * ⛔ 侧栏收起后整个 ``aside`` 是 ``pointer-events-none`` 且宽度
         *    为 0——所以这个按钮在收起时**跟着侧栏一起消失**，
         *    由 ``SidebarFloatingToggle`` 接管展开。
         */}
        <SidebarCollapseButton />
      </div>
      <nav className="shrink-0 px-3 py-3">
        {NAV_ITEMS.map((item) => {
          // ⛔ 首页条目带 ``?home=1``——显式要求看品牌首页，
          //    不被「老用户直达课程」的静默重定向劫持。
          const href = item.href === "/" ? HOME_HREF : item.href;
          // ⛔ 根路径不能用 ``startsWith("/")`` 判高亮——它对
          //    所有路径都为真。用精确匹配。
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={href}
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
              {isEn ? "Curriculum" : tw("课程目录")}
            </Link>
          </div>
        </div>
      ) : null}
    </aside>
  );
}

/**
 * 主导航四项。
 *
 * ⛔ ``labelZh`` 是**简体**原文——繁体由 ``useTraditional`` 自动
 *    转换（``课程目录`` → ``課程目錄``），英文走 ``labelEn``。
 *
 * ⛔ **「首页」排在最前**——用户随时想回品牌首页时，
 *    第一个菜单项就是它，不用去点商标。
 */
const NAV_ITEMS = [
  { href: "/", labelZh: "首页", labelEn: "Home", Icon: House },
  { href: "/map", labelZh: "课程目录", labelEn: "Curriculum", Icon: Compass },
  {
    href: "/lab",
    labelZh: "课程学习",
    labelEn: "Courses",
    Icon: GraduationCap,
  },
  { href: "/report", labelZh: "成长与荣誉", labelEn: "Honours", Icon: Award },
];
