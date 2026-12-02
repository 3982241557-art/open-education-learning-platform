"use client";

/**
 * 全站外观（明 / 暗）上下文
 * =========================
 *
 * 站点外壳的浅色与深色两套配色**已经写好了**——``web/app/globals.css``
 * 里的 ``:root`` 与 ``.dark`` 两组 CSS 变量定义了同一套令牌的两套
 * 值（背景、卡片、文字、边框、阴影、语义色……）。
 *
 * 缺的是**接线**：把 ``<html class="dark">`` 挂上，并把用户的
 * 选择持久化。
 *
 * 为什么用 ``class`` 而不是 ``data-theme``
 * --------------------------------------
 *
 * Tailwind 的 ``dark:`` 变体默认走 ``class`` 策略，而且 CSS 里已经
 * 有一整套 ``.dark { --xxx }`` 令牌——接上去就能用，不需要重写任何
 * 一处样式。
 *
 * 防闪烁（FOUC）
 * --------------
 *
 * 主题必须在**首帧绘制之前**就定下来，否则深色用户会看到一瞬间的
 * 白底。所以除了 React 侧，这里还往 ``<head>`` 注入一段**同步
 * 脚本**（见 ``web/app/layout.tsx``）——它在任何 React 代码运行前
 * 就把 ``dark`` 类挂到 ``<html>`` 上。
 *
 * 持久化
 * ------
 *
 * 键：``oe:appearance``，值：``light`` | ``dark``。
 *
 * 「跟随系统」暂时不提供——只有两个明确选项，用户的选择不会因为
 * 系统主题变化而突然改变。
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/** 外观取值。 */
export type Appearance = "light" | "dark";

/** localStorage 键。 */
export const APPEARANCE_STORAGE_KEY = "classique:appearance";

interface AppearanceContextValue {
  /** 当前外观。 */
  appearance: Appearance;
  /** 切换外观。 */
  toggleAppearance: () => void;
  /** 显式设置外观。 */
  setAppearance: (next: Appearance) => void;
  /** 是否为深色外观。 */
  isDark: boolean;
}

const AppearanceContext = createContext<AppearanceContextValue | null>(null);

/**
 * 读出**已持久化**的外观。
 *
 * 浏览器端直接读 ``localStorage``；服务端渲染时返回 ``null``
 * ——服务端不参与主题决策，主题完全由客户端脚本决定。
 */
function readStoredAppearance(): Appearance | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (raw === "light" || raw === "dark") return raw;
  } catch {
    // 隐私模式 / 禁用存储——退回系统偏好。
  }
  return null;
}

/** 系统是否偏好深色。 */
function prefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

/**
 * 把外观挂到 ``<html>`` 上。
 *
 * ⛔ 还要同步 ``color-scheme``——否则浏览器自己的表单控件、滚动条
 *    仍然是浅色的，在深色页面里会突兀。
 */
function applyAppearance(appearance: Appearance) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", appearance === "dark");
  root.style.colorScheme = appearance;
  root.dataset.oeAppearance = appearance;
}

/**
 * 平滑过渡的开关时长。
 *
 * ⛔ 只在**用户主动切换**时开启过渡类；首帧挂载时不开——否则页面
 *    加载会「闪」一下过渡动画。
 */
const TRANSITION_CLASS = "theme-transition";
const TRANSITION_MS = 200;

export function AppearanceProvider({ children }: { children: ReactNode }) {
  // 初始值：已存的值 > 系统偏好 > 浅色。
  const [appearance, setAppearanceState] = useState<Appearance>(() => {
    if (typeof window === "undefined") return "light";
    return readStoredAppearance() ?? (prefersDark() ? "dark" : "light");
  });

  // 挂载后同步到 DOM——首帧之后的第一件事。
  useEffect(() => {
    applyAppearance(appearance);
  }, [appearance]);

  // 另一个标签页改了外观，这边跟着变。
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== APPEARANCE_STORAGE_KEY) return;
      const next = event.newValue;
      if (next === "light" || next === "dark") {
        setAppearanceState(next);
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setAppearance = useCallback((next: Appearance) => {
    const root = document.documentElement;
    // 先开过渡类，再换值——让浏览器把这次变化动画出来。
    root.classList.add(TRANSITION_CLASS);
    setAppearanceState(next);
    applyAppearance(next);
    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, next);
    } catch {
      // 存不了就算了——外观在本次会话内依然生效。
    }
    window.setTimeout(() => {
      root.classList.remove(TRANSITION_CLASS);
    }, TRANSITION_MS);
  }, []);

  const toggleAppearance = useCallback(() => {
    setAppearance(appearance === "dark" ? "light" : "dark");
  }, [appearance, setAppearance]);

  const value = useMemo<AppearanceContextValue>(
    () => ({
      appearance,
      isDark: appearance === "dark",
      setAppearance,
      toggleAppearance,
    }),
    [appearance, setAppearance, toggleAppearance],
  );

  return (
    <AppearanceContext.Provider value={value}>
      {children}
    </AppearanceContext.Provider>
  );
}

/**
 * 读取外观上下文。
 *
 * ⛔ 在 ``AppearanceProvider`` 之外使用时**返回默认值**而不是抛错——
 *    这样单个组件（比如证书页）可以脱离外壳独立渲染与打印。
 */
export function useAppearance(): AppearanceContextValue {
  const context = useContext(AppearanceContext);
  if (context) return context;
  return {
    appearance: "light",
    isDark: false,
    setAppearance: () => {},
    toggleAppearance: () => {},
  };
}
