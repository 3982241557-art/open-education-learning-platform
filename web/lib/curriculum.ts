/**
 * 课程目录 · 双学科与分龄架构
 * =============================
 *
 * 全站的课程组织方式在这里定义一次，渲染层只负责按数据呈现。
 *
 * 双学科
 * ------
 *
 * ==================== ===================== =====================
 * 学科                  简中                  英文
 * ==================== ===================== =====================
 * ``math``             万物皆数学             Everything Is Mathematics
 * ``language``         语言即世界             Language Is the World
 * ==================== ===================== =====================
 *
 * 两门学科**各自独立颁证**——数学学科筹备完成时，语文学科的
 * 筹备**不会**卡住数学证书的领取。
 *
 * 分龄
 * ----
 *
 * ==================== ======================= ==============
 * 学段                  范围                     状态
 * ==================== ======================= ==============
 * ``primary``          6–10岁                  筹备中
 * ``middle``           10–14岁                 已开设（31 课）
 * ``high``             14–18岁 · 高中          已开设（2 课）
 * ==================== ======================= ==============
 *
 * ⛔ 数学课程按清单中的 ``band`` 字段分属初中与高中——
 *    历史课程与 ``M021``–``M032`` 在初中段，``H001``–``H002`` 在高中段。
 */

/** 学科 id。 */
export type SubjectId = "math" | "language";

/** 学段 id。 */
export type AgeBandId = "primary" | "middle" | "high" | "university";

/** 一门学科。 */
export interface Subject {
  /** 学科 id。 */
  id: SubjectId;
  /** 学科名（简中）。 */
  nameZh: string;
  /** 学科名（繁体）。 */
  nameTw: string;
  /** 学科名（英文）。 */
  nameEn: string;
  /** 学科专属副标题（简中）。 */
  taglineZh: string;
  /** 学科专属副标题（繁体）。 */
  taglineTw: string;
  /** 学科专属副标题（英文）。 */
  taglineEn: string;
}

/** 一个学段。 */
export interface AgeBand {
  /** 学段 id。 */
  id: AgeBandId;
  /** 学段名（简中）。 */
  nameZh: string;
  /** 学段名（繁体）。 */
  nameTw: string;
  /** 学段名（英文）。 */
  nameEn: string;
  /** 年龄区间（简中）。 */
  ageZh: string;
  /** 年龄区间（繁体）。 */
  ageTw: string;
  /** 年龄区间（英文）。 */
  ageEn: string;
  /** 已开设的课程数——``0`` 表示筹备中。 */
  courseCount: number;
}

/** 双学科清单。 */
export const SUBJECTS: Subject[] = [
  {
    id: "math",
    nameZh: "万物皆数学",
    nameTw: "萬物皆數學",
    nameEn: "Everything Is Mathematics",
    taglineZh: "每一个华人都是数学家",
    taglineTw: "每一個華人都是數學家",
    taglineEn: "Every Chinese Mind Is a Mathematician",
  },
  {
    id: "language",
    nameZh: "语言即世界",
    nameTw: "語言即世界",
    nameEn: "Language Is the World",
    taglineZh: "每一个华人都是哲学家",
    taglineTw: "每一個華人都是哲學家",
    taglineEn: "Every Chinese Mind Is a Philosopher",
  },
];

/** 学段清单——按年龄从小到大。 */
export const AGE_BANDS: AgeBand[] = [
  {
    id: "primary",
    nameZh: "小学",
    nameTw: "小學",
    nameEn: "Primary",
    ageZh: "6–10岁",
    ageTw: "6–10歲",
    ageEn: "Ages 6–10",
    courseCount: 20,
  },
  {
    id: "middle",
    nameZh: "初中",
    nameTw: "初中",
    nameEn: "Middle School",
    ageZh: "10–14岁",
    ageTw: "10–14歲",
    ageEn: "Ages 10–14",
    courseCount: 70,
  },
  {
    id: "high",
    nameZh: "高中",
    nameTw: "高中",
    nameEn: "High School",
    ageZh: "14–18岁",
    ageTw: "14–18歲",
    ageEn: "Ages 14–18",
    courseCount: 2,
  },
  {
    id: "university",
    nameZh: "大学",
    nameTw: "大學",
    nameEn: "University",
    ageZh: "18岁+",
    ageTw: "18歲+",
    ageEn: "Ages 18+",
    courseCount: 10,
  },
];

/** 默认学段——初中（已开设 31 课）。 */
export const DEFAULT_AGE_BAND: AgeBandId = "middle";

/** 默认学科——数学。 */
export const DEFAULT_SUBJECT: SubjectId = "math";

/** 按 id 取学科。 */
export function findSubject(id: SubjectId): Subject {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}

/** 按 id 取学段。 */
export function findAgeBand(id: AgeBandId): AgeBand {
  return AGE_BANDS.find((b) => b.id === id) ?? AGE_BANDS[AGE_BANDS.length - 1];
}

/** 页面语言。 */
export type PageLocale = "zh-CN" | "zh-TW" | "en";

/**
 * 按语言取学科名。
 *
 * ⛔ 三语**逐字对应**——不做中英拼贴。
 */
export function pickSubjectName(
  subject: Subject,
  locale: PageLocale,
): string {
  if (locale === "en") return subject.nameEn;
  if (locale === "zh-TW") return subject.nameTw;
  return subject.nameZh;
}

/** 按语言取学科专属副标题。 */
export function pickSubjectTagline(
  subject: Subject,
  locale: PageLocale,
): string {
  if (locale === "en") return subject.taglineEn;
  if (locale === "zh-TW") return subject.taglineTw;
  return subject.taglineZh;
}

/** 按语言取学段名。 */
export function pickAgeBandName(
  band: AgeBand,
  locale: PageLocale,
): string {
  if (locale === "en") return band.nameEn;
  if (locale === "zh-TW") return band.nameTw;
  return band.nameZh;
}

/** 按语言取年龄段。 */
export function pickAgeBandAge(
  band: AgeBand,
  locale: PageLocale,
): string {
  if (locale === "en") return band.ageEn;
  if (locale === "zh-TW") return band.ageTw;
  return band.ageZh;
}

/**
 * 数学课程的年龄胶囊文案。
 *
 * ⛔ 目录项右侧统一显示这个胶囊——与学段切换条里的年龄段一致，
 *    避免同一页面出现两套年龄说法。
 *
 * ⛔ **它跟着「已开设的学段」走**——现在 19 门数学课都在
 *    「10–14岁 初中」，所以胶囊显示 ``10–14岁``；
 *    将来高中段开课时，这里会跟着切过去。
 */
export function mathAgeChip(locale: PageLocale): string {
  if (locale === "en") return "Ages 10–14";
  if (locale === "zh-TW") return "10–14歲";
  return "10–14岁";
}

/**
 * 已开设学段的 id。
 *
 * ⛔ **全站唯一的「数学课在哪个学段」真相源**——
 *    目录 Tab、课程年龄胶囊、证书徽章、申请文案都用它。
 */
export const OPEN_MATH_BAND: AgeBandId = "middle";
