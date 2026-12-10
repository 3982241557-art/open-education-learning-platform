/**
 * 预设头像
 * ========
 *
 * ⛔ **纯客户端常量**——不依赖后端 ``/api/profile/meta``。
 *
 * 静态部署时 `ProfileContext` 的 `meta` 里也有这一份，但
 * `meta` 在挂载后才填充；首帧（SSR / 静态导出）里是空的，
 * 侧栏和「学习者中心」就会闪一下默认渐变。这里给一份
 * 同步可用的常量，任何时候都能画出正确的预设头像。
 */

import type { PresetAvatar } from "@/context/ProfileContext";

/** 八款极简预设头像（渐变配色）。 */
export const PRESET_AVATARS: PresetAvatar[] = [
  { id: "aurora", name: "极光", colors: ["#4e677d", "#1e242b"] },
  { id: "indigo", name: "靛蓝", colors: ["#1e3a8a", "#334155"] },
  { id: "cobalt", name: "钴蓝", colors: ["#5f7a91", "#1e242b"] },
  { id: "slate", name: "石墨", colors: ["#5c646d", "#1e242b"] },
  { id: "teal", name: "青碧", colors: ["#0f766e", "#1e242b"] },
  { id: "plum", name: "紫檀", colors: ["#6d28d9", "#1e242b"] },
  { id: "amber", name: "暖阳", colors: ["#b45309", "#1e242b"] },
  { id: "rose", name: "赭红", colors: ["#9f1239", "#1e242b"] },
];
