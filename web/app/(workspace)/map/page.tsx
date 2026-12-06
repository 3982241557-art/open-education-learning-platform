"use client";

import CurriculumDirectory from "@/components/curriculum/CurriculumDirectory";

/**
 * 课程目录（/map）
 * ==================
 *
 * 全站的课程入口——**双学科 × 分龄**。
 *
 * .. code-block:: text
 *
 *   学科一 · 万物皆数学   6–10岁 / 10–14岁 · 初中（19 课） / 14–18岁 · 高中
 *   学科二 · 语言即世界   筹备中
 *
 * ⛔ 这里曾是横向思维导图。现在思维导图**整体删除**——
 *    课程目录采用**出版物式的目录排版**：编号 + 完整课程名 +
 *    导语 + 年龄胶囊 + 掌握星 + 个人备注，横向扫读效率更高，
 *    也更适合在移动端使用。
 *
 * ⛔ 路径仍保留 ``/map``——它已经是站内既有链接，
 *    改路径会让旧书签全部失效。
 */
export default function MapPage() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <CurriculumDirectory />
    </div>
  );
}
