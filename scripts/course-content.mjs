/**
 * 课程内容文案（供 scripts/sync-course-videos.mjs 调用）
 * ======================================================
 *
 * 与 :mod:`scripts/course-editorial.mjs` 保持一致——它只是把那份
 * 文案表暴露给 Node 侧的同步脚本。
 *
 * 文案依据
 * --------
 *
 * 每一份文案都**紧扣该视频的真实讲解内容**——由 Whisper 对桌面
 * 原始视频逐句听写得到，逐条核对后写成。
 */

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const editorial = require("./course-editorial.mjs");

/**
 * 取一节课的编辑文案。
 *
 * @param {string} no 三位编号
 */
export function getEditorial(no) {
  return editorial.getEditorial(no);
}

/** 全部编号。 */
export function editorialNumbers() {
  return editorial.editorialNumbers();
}
