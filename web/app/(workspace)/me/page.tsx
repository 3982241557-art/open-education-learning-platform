import LearnerCentre from "@/components/learner/LearnerCentre";

/**
 * 学习者中心（/me）
 * ==================
 *
 * 侧栏底部「学习者」入口打开的完整个人主页。
 *
 * ⛔ 与首页、课程目录、课程学习、成长与荣誉共用同一套
 *    右侧工作区排版与边距。
 */
export default function MePage() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <LearnerCentre />
    </div>
  );
}
