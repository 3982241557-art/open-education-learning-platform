/**
 * 证书申请状态
 * ============
 *
 * ⛔ **「已申请」是本地状态**——
 *    学员向 Sherry 申请证书这件事发生在站外（微信 / 邮件），
 *    本站不替她提交，只负责：
 *
 *    1. 校验「全部课程全勤」；
 *    2. 生成一段**可复制的申请信息**；
 *    3. 记住「已经申请过了」——这样「下载证书」才放行。
 *
 * ⛔ **存哪儿**——
 *    跟课程进度账本放在一起（``classique:course-progress``），
 *    这样清浏览器数据时两者一起清，不会出现
 *    「进度没了但证书还锁着」的诡异状态。
 *
 * ⛔ **不存姓名**——
 *    姓名由课程账本的 ``learnerName`` 负责，
 *    这里只记「申请过」这件事本身 + 申请时间。
 */

/** 申请状态。 */
export interface CertificateApplication {
  /** 是否已向 Sherry 提出申请。 */
  hasApplied: boolean;
  /** 申请时间戳（毫秒）。 */
  appliedAt: number;
}

/** 空状态。 */
function emptyApplication(): CertificateApplication {
  return { hasApplied: false, appliedAt: 0 };
}

/** 安全拿 localStorage。 */
function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    const probe = "__oe_apply_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

/** 存储键——与课程账本同一个槽位。 */
const STORAGE_KEY = "classique:certificate-application";

/**
 * 读申请状态。
 */
export function readCertificateApplication(): CertificateApplication {
  const s = store();
  if (!s) return emptyApplication();
  try {
    const raw = s.getItem(STORAGE_KEY);
    if (!raw) return emptyApplication();
    const parsed = JSON.parse(raw) as Partial<CertificateApplication>;
    return {
      hasApplied: Boolean(parsed?.hasApplied),
      appliedAt: Number(parsed?.appliedAt ?? 0),
    };
  } catch {
    return emptyApplication();
  }
}

/**
 * 写入申请状态。
 *
 * ⛔ **幂等**——重复提交只是更新时间戳，不会把状态搞乱。
 */
export function writeCertificateApplication(
  application: CertificateApplication,
): void {
  const s = store();
  if (!s) return;
  try {
    s.setItem(
      STORAGE_KEY,
      JSON.stringify({
        hasApplied: Boolean(application.hasApplied),
        appliedAt: Number(application.appliedAt ?? 0),
      }),
    );
  } catch {
    /* 配额满——忽略 */
  }
}

/**
 * 标记「已向 Sherry 申请」。
 */
export function markCertificateApplied(): CertificateApplication {
  const next: CertificateApplication = {
    hasApplied: true,
    appliedAt: Date.now(),
  };
  writeCertificateApplication(next);
  return next;
}

/**
 * 撤销申请（重新申请时用得上）。
 */
export function clearCertificateApplication(): CertificateApplication {
  const next = emptyApplication();
  writeCertificateApplication(next);
  return next;
}
