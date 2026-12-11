/**
 * 证书课程索引 · 构建期静态数据
 * =================================
 *
 * ⛔ **为什么需要它**——
 *
 * ``/report`` 是客户端组件。课程清单原本靠 ``fetch`` 异步拉取，
 * 于是静态导出时构建期渲染出来的只是**加载骨架**——
 * 产物 ``web/out/report/index.html`` 里一个证书字都没有，
 * 搜索引擎与爬虫看到的只是一张空壳。
 *
 * 这份索引让整张证书**在首屏 HTML 里就真实存在**。
 *
 * ⛔ **只含证书所需字段**——
 *
 * ``courses-manifest.json`` 有 190 KB（视频摘要、三道题、交互蓝图、
 * 听写节全……），跟证书毫无关系。这份索引只有
 * ``id`` / ``no`` / ``title`` / ``topic``，约 8 KB。
 *
 * ⛔ **构建期生成**——由 ``scripts/build-certificate-index.mjs``
 *    从完整清单裁出来。加新课后重跑一次即可。
 */

import certificateIndexData from "@/data/certificate-index.json";
import type { CourseText } from "@/lib/course-manifest";

/** 索引里的一门课。 */
export interface CertificateIndexCourse {
  /** 课程 id。 */
  id: string;
  /** 三位编号。 */
  no: string;
  band: "primary" | "middle" | "high" | "university";
  /** 学科归属（缺省即数学）。 */
  subject?: "math" | "language";
  /** 课程原名（三语）。 */
  title: CourseText;
  /** 核心知识点（三语）——证书上印的就是它。 */
  topic: CourseText;
}

/** 全部课程索引。 */
export const CERTIFICATE_INDEX: CertificateIndexCourse[] =
  certificateIndexData as CertificateIndexCourse[];

/** 按课程 id 找一门课。 */
export function findIndexedCourse(id: string): CertificateIndexCourse | null {
  if (!id) return null;
  const direct = CERTIFICATE_INDEX.find((course) => course.id === id);
  if (direct) return direct;
  const byNo = CERTIFICATE_INDEX.find((course) => course.no === id);
  if (byNo) return byNo;
  const normalized = id.replace(/^course-/, "");
  return (
    CERTIFICATE_INDEX.find((course) => course.no === normalized) ??
    CERTIFICATE_INDEX.find((course) => course.id === `course-${normalized}`) ??
    null
  );
}
