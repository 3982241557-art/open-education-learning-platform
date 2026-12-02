/**
 * CLASSIQUE 商标 · 几何元数据
 * ============================
 *
 * 这里的每个数值都由 ``scripts/crop-classique-logo.py`` 从
 * ``web/public/brand/classique-*.png`` **实测**得出，不手写。
 *
 * - ``eRightPct`` —— 字母 ``E`` 右上肩的横向位置（占整图宽度）；
 * - ``eTopPct``   —— 字母 ``E`` 上沿的纵向位置（占整图高度）；
 * - ``capHeightPct`` —— 大写字高占整图高度的比例；
 * - ``beadPct``   —— 左侧水滴图标顶部圆珠的直径占整图高度的比例，
 *   也就是 ``®`` 的**目标视觉直径**；
 * - ``aspectRatio`` —— 整图宽高比。
 *
 * ⛔ **改 PNG 就必须重跑那个脚本**——否则锚点会漂。
 */

export const LOGO_META = {
  /** 字母 ``E`` 右上肩的横向位置（占整图宽度百分比）。 */
  eRightPct: 0.9978,
  /** 字母 ``E`` 上沿的纵向位置（占整图高度百分比）。 */
  eTopPct: 0.04891,
  /** 大写字高占整图高度百分比。 */
  capHeightPct: 0.69022,
  /** 水滴圆珠直径占整图高度百分比——``®`` 的目标直径。 */
  beadPct: 0.2663,
  /** 整图宽高比（宽 / 高）。 */
  aspectRatio: 7.40217,
} as const;
