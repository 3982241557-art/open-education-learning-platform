/**
 * 证书申请文案 · 生成器
 * =======================
 *
 * ⛔ **申请信息在这里生成一次**——
 *    网页预览弹窗里显示的、复制到剪贴板的、发给 Sherry 的，
 *    **是同一段文字**。
 *
 * ⛔ **三语**——
 *    简 / 繁 / EN 各自成文，不是中英拼贴。
 */

/** 申请信息的输入。 */
export interface ApplicationTextInput {
  /** 学员姓名。 */
  name: string;
  /** 已全勤完成的课程数。 */
  completed: number;
  /** 课程总数。 */
  total: number;
  /** 页面语言。 */
  locale: "zh-CN" | "zh-TW" | "en";
  /** 学段年龄串（如「10–14岁」）。 */
  bandAge: string;
  /** 学段名（如「初中」）。 */
  bandName: string;
}

/** 生成申请信息正文。 */
export function buildApplicationText(input: ApplicationTextInput): string {
  const { name, completed, total, locale, bandAge, bandName } = input;

  if (locale === "en") {
    return [
      `Dear Sherry,`,
      ``,
      `I would like to apply for the official CLASSIQUE® certificate of completion.`,
      ``,
      `Student name: ${name}`,
      `Programme: Everything Is Mathematics · ${bandName} (Ages ${bandAge.replace("Ages ", "")})`,
      `Full attendance: ${completed} / ${total} courses completed — every course has been fully mastered.`,
      ``,
      `Please let me know if any further information is required.`,
      ``,
      `Best regards,`,
      `${name}`,
    ].join("\n");
  }

  if (locale === "zh-TW") {
    return [
      `Sherry 老師您好：`,
      ``,
      `我想申請 CLASSIQUE® 官方認證證書，特此說明如下：`,
      ``,
      `學員姓名：${name}`,
      `學段：${bandAge} · ${bandName}數學`,
      `全勤完成證明：已完成全部 ${completed} / ${total} 課，每門課均達滿星精通。`,
      ``,
      `如需補充任何資料，請隨時告知。`,
      ``,
      `謹祝 教安`,
      `${name}`,
    ].join("\n");
  }

  return [
    `Sherry 老师您好：`,
    ``,
    `我想申请 CLASSIQUE® 官方认证证书，特此说明如下：`,
    ``,
    `学员姓名：${name}`,
    `学段：${bandAge} · ${bandName}数学`,
    `全勤完成证明：已完成全部 ${completed} / ${total} 课，每门课均达满星精通。`,
    ``,
    `如需补充任何资料，请随时告知。`,
    ``,
    `谨祝 教安`,
    `${name}`,
  ].join("\n");
}
