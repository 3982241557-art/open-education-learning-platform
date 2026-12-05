/**
 * 证书文案 · 中英双语恒定
 * ========================
 *
 * ⛔ **证书上的固定文案集中在这里**——
 *    网页预览与 Canvas 导出消费同一份，视觉 100% 同源。
 *
 * ⛔ **永远中英双语并置**——不管网页当前切到简 / 繁 / EN，
 *    证书本身的英文主标题、英文引导句、英文项目名始终在位。
 *    只有**汉字**随 ``简 / 繁`` 同步切换。
 *
 * ⛔ **字号与坐标不在这里**——那些全锁在 ``certificateSpec.ts``。
 *    本文件只管**说什么**，不管**说在哪、用多大**。
 */

/** 证书上要印的中文项目名等三语文案。 */
export interface CertText {
  /** 证书编号标签。 */
  serialLabel: string;
  /** 落款品牌。 */
  brand: string;
}

/**
 * 按当前语言挑出证书要用的可变文案。
 *
 * ⛔ **英文恒定**——标题、引导句、项目名在 ``certificateSpec.ts``
 *    里写死，任何语言下都不变。
 */
export function certTextFor(
  traditional: boolean,
  isEn: boolean,
): CertText {
  return {
    serialLabel: isEn
      ? "Certificate No."
      : traditional
        ? "證書編號"
        : "证书编号",
    brand: isEn
      ? "DreamClass"
      : traditional
        ? "DreamClass 夢想課堂"
        : "DreamClass 梦想课堂",
  };
}
