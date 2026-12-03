"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * 侧栏可见性 · 上下文
 * =====================
 *
 * 全站共享「左侧导航栏是展开还是收起」这一个状态。
 *
 * 为什么需要它
 * ------------
 *
 * 收起侧栏会牵动**三个地方**：
 *
 * 1. ``AppShell`` 的整体布局——侧栏宽度从 ``240px`` 变成 ``0``，
 *    主内容区从 ``flex-1`` 变成**全屏 100%**；
 * 2. ``WorkspaceSidebar`` 自己——滑出隐藏；
 * 3. 主内容区左上角的那枚**悬浮展开按钮**——收起时才出现。
 *
 * 这三处必须**同步**。如果各管各的，就会出现「侧栏没了但内容没铺满」
 * 或者「按钮点了侧栏不动」的错位。
 *
 * 持久化
 * ------
 *
 * 状态落在 ``localStorage`` 的 ``classique:sidebar-collapsed``。
 *
 * ⛔ 键名带 ``classique.`` 前缀——本项目与官网 **同源**，键名撞车
 *    会互相覆盖用户数据。
 *
 * 读取时机
 * --------
 *
 * ⛔ **先按「展开」渲染，挂载后再读存储**。
 *
 * 如果在服务端渲染阶段就读 ``localStorage``，会拿到展开态；客户端
 * 水合后又变成收起态——React 会报「文本内容不匹配」警告，页面还会
 * 闪一下。所以这里初始值恒为 ``false``，用 ``useEffect`` 在挂载后
 * 同步。
 */

/** 存储键。 */
const STORAGE_KEY = "classique:sidebar-collapsed";

export interface SidebarContextValue {
  /** 侧栏是否已收起。 */
  collapsed: boolean;
  /** 收起侧栏。 */
  collapse: () => void;
  /** 展开侧栏。 */
  expand: () => void;
  /** 切换。 */
  toggle: () => void;
}

const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  collapse: () => {},
  expand: () => {},
  toggle: () => {},
});

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  /* ── 挂载后读取持久化状态 ─────────────────────────────── */
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "1") {
        setCollapsed(true);
      }
    } catch {
      /* 隐私模式——保持默认展开 */
    }
  }, []);

  const collapse = useCallback(() => setCollapsed(true), []);
  const expand = useCallback(() => setCollapsed(false), []);
  const toggle = useCallback(() => setCollapsed((v) => !v), []);

  /* ── 状态变化时写回存储 ───────────────────────────────── */
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, collapsed ? "1" : "0");
    } catch {
      /* 配额满 / 隐私模式——忽略，界面仍然正常 */
    }
  }, [collapsed]);

  const value = useMemo(
    () => ({ collapsed, collapse, expand, toggle }),
    [collapsed, collapse, expand, toggle],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

/** 读取侧栏状态。 */
export function useSidebar(): SidebarContextValue {
  return useContext(SidebarContext);
}
