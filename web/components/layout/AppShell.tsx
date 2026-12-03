"use client";

import { Suspense, type ReactNode } from "react";
import WorkspaceSidebar from "@/components/layout/WorkspaceSidebar";
import SidebarFloatingToggle from "@/components/layout/SidebarToggle";
import { useSidebar } from "@/context/SidebarContext";

/**
 * 应用框架
 * ========
 *
 * .. code-block:: text
 *
 *     ┌──────────────┬──────────────────────────────────────┐
 *     │              │                                      │
 *     │  左侧主栏     │        右侧全高主舞台                │
 *     │  240px       │        flex-1 · h-screen            │
 *     │  #0B162C     │        overflow-hidden               │
 *     │              │                                      │
 *     └──────────────┴──────────────────────────────────────┘
 *
 * 可收起侧栏
 * ----------
 *
 * 侧栏收起时，``WorkspaceSidebar`` 的宽度从 ``240px`` 变成 ``0``
 * 并滑出隐藏；主内容区是 ``flex-1``，于是**自动**扩展为 100% 全屏
 * 宽度——不需要额外的宽度计算，也不会有 1px 的缝隙。
 *
 * 收起后主内容区左上角会出现一枚**悬浮展开按钮**（
 * ``SidebarFloatingToggle``），随时可以还原。
 *
 * 零滚动契约
 * ----------
 *
 * 根容器锁死 ``h-screen w-screen overflow-hidden``。所有页面**不能**
 * 靠整页滚动来容纳内容——超出的部分必须在页面内部自己滚。
 *
 * 唯一例外
 * --------
 *
 * 「海量数学学习地图」（``/map``）**允许内部滚动与缩放**——它是全站
 * 唯一一处需要展现浩瀚知识版图的地方。其余页面（首页 / 实验工坊 /
 * 成长报告）一律一屏放下。
 */
export interface AppShellProps {
  /** 首页链接。 */
  homeHref?: string;
  /** 内容最大宽度。 */
  maxWidth?: "default" | "wide";
  children: ReactNode;
}

export default function AppShell({
  children,
  maxWidth = "wide",
}: AppShellProps) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <WorkspaceSidebar />

      {/*
       * 主内容区。
       *
       * ⛔ 侧栏收起时这里就是**100% 全屏**——``flex-1`` 吃掉了侧栏
       *    归零后让出的全部空间。
       */}
      <main
        data-oe-main-stage
        data-oe-sidebar-collapsed={collapsed ? "true" : undefined}
        className="relative min-h-0 min-w-0 flex-1 overflow-hidden"
      >
        <Suspense
          fallback={
            <div
              aria-busy="true"
              className="h-full w-full bg-[var(--background)]"
            />
          }
        >
          <div
            className={
              maxWidth === "wide"
                ? "mx-auto h-full w-full max-w-[1600px]"
                : "mx-auto h-full w-full max-w-[1280px]"
            }
          >
            {children}
          </div>
        </Suspense>

        {/* 侧栏收起后 · 左上角悬浮展开按钮 */}
        <SidebarFloatingToggle />
      </main>
    </div>
  );
}
