#!/usr/bin/env node
/**
 * 观影 → 测验 → 证书 全链路自检
 * ================================
 *
 * 在 Node 里跑一遍**真实**的进度账本逻辑（``lib/viz-progress.ts``），
 * 验证两级证书的解锁条件与单调性。
 *
 * 覆盖场景
 * --------
 *
 * 1. 空账本 → 单课凭证**未**解锁、结课总证书**未**解锁；
 * 2. 只看完短片（没测验）→ 单课凭证**未**解锁；
 * 3. 只通过测验（没看完）→ 单课凭证**未**解锁；
 * 4. 完播 + 通过 → 单课凭证**解锁**；
 * 5. 全部课程通关 → 结课总证书**解锁**；
 * 6. **单调性**——重测考砸不会把已得的凭证收回去；
 * 7. 证书编号**稳定**（同样输入 → 同样编号）且**可区分**（不同人 → 不同编号）。
 *
 * ⛔ 不开浏览器。⛔ 不联网。
 */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const require = createRequire(join(ROOT, "web", "package.json"));

/* ── 一个极简的 localStorage 替身 ─────────────────────────────── */

const store = new Map();
globalThis.window = {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  },
  dispatchEvent: () => {},
  setTimeout: (fn, ms) => setTimeout(fn, ms),
};
globalThis.localStorage = globalThis.window.localStorage;

/* ── 加载被测模块 ─────────────────────────────────────────────── */

const ts = require("typescript");

function loadModule(file, relativeImports) {
  const src = readFileSync(join(ROOT, "web", file), "utf8");
  const js = ts.transpileModule(src, {
    fileName: file,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;

  const module = { exports: {} };
  // eslint-disable-next-line no-new-func
  const factory = new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    js,
  );
  factory(
    module.exports,
    (id) => {
      if (id in relativeImports) return relativeImports[id];
      return require(id);
    },
    module,
    join(ROOT, "web", file),
    join(ROOT, "web"),
  );
  return module.exports;
}

const vizProgress = loadModule("lib/viz-progress.ts", {});

const {
  markVideoCompleted,
  recordVizQuiz,
  isVizCoursePassed,
  isFinalCertificateUnlocked,
  countVizPassed,
  readVizRecord,
  vizCertificateNumber,
  vizCourseSerial,
  setLearnerName,
  readLearnerName,
} = vizProgress;

const data = JSON.parse(
  readFileSync(
    join(ROOT, "web", "public", "data", "viz-courses.json"),
    "utf8",
  ),
);
const ids = data.courses.map((c) => c.id);

/** 违规清单。 */
const failures = [];
function check(label, condition) {
  if (!condition) failures.push(label);
  console.log(`  ${condition ? "✓" : "✗"} ${label}`);
}

console.log("┌─────────────────────────────────────────────┐");
console.log("│  OE · 观影-测验-证书全链路自检               │");
console.log("└─────────────────────────────────────────────┘\n");

/* ── 1. 空账本 ────────────────────────────────────────────────── */

check("空账本：单课凭证未解锁", !isVizCoursePassed(ids[0]));
check("空账本：结课总证书未解锁", !isFinalCertificateUnlocked(ids));
check("空账本：已通关数为 0", countVizPassed(ids) === 0);

/* ── 2. 只看完短片 ────────────────────────────────────────────── */

markVideoCompleted(ids[0]);
check("只完播：单课凭证仍未解锁", !isVizCoursePassed(ids[0]));
check("只完播：记录里 videoCompleted 为真", readVizRecord(ids[0]).videoCompleted === true);
check("只完播：quizPassed 为假", readVizRecord(ids[0]).quizPassed === false);

/* ── 3. 只通过测验 ────────────────────────────────────────────── */

recordVizQuiz(ids[1], 3, true);
check("只过测：单课凭证仍未解锁", !isVizCoursePassed(ids[1]));
check("只过测：quizScore 记为 3", readVizRecord(ids[1]).quizScore === 3);

/* ── 4. 完播 + 通过 → 解锁 ───────────────────────────────────── */

recordVizQuiz(ids[0], 2, true);
check("完播 + 通过：单课凭证解锁", isVizCoursePassed(ids[0]));
check("完播 + 通过：completedAt 已写入", readVizRecord(ids[0]).completedAt > 0);
check("完播 + 通过：结课总证书仍未解锁", !isFinalCertificateUnlocked(ids));

/* ── 5. 全部通关 → 结课总证书解锁 ────────────────────────────── */

for (const id of ids.slice(1)) {
  markVideoCompleted(id);
  recordVizQuiz(id, 3, true);
}
check("全部通关：结课总证书解锁", isFinalCertificateUnlocked(ids));
check("全部通关：已通关数 = 总数", countVizPassed(ids) === ids.length);

/* ── 6. 单调性 ────────────────────────────────────────────────── */

// 重测考砸（0 题）——已得的凭证不能被收回。
recordVizQuiz(ids[0], 0, false);
check("单调性：重测考砸后单课凭证仍解锁", isVizCoursePassed(ids[0]));
check("单调性：quizScore 不回退", readVizRecord(ids[0]).quizScore === 2);
check("单调性：quizPassed 不回退", readVizRecord(ids[0]).quizPassed === true);
check("单调性：结课总证书仍解锁", isFinalCertificateUnlocked(ids));

/* ── 7. 证书编号 ──────────────────────────────────────────────── */

const at = 1_700_000_000_000;
const serialA = vizCertificateNumber("林一", ids, at);
const serialB = vizCertificateNumber("林一", ids, at);
const serialC = vizCertificateNumber("林二", ids, at);

check("证书编号：同输入同输出（稳定）", serialA === serialB);
check("证书编号：不同人得到不同编号", serialA !== serialC);
check("证书编号：格式正确", /^OE-VIZ-\d{5}-[0-9A-F]{8}$/.test(serialA));
check("单课凭证编号：格式正确", /^OE-V\d{5}-[0-9A-F]{6}$/.test(vizCourseSerial(ids[0], at)));

/* ── 8. 学习者姓名 ────────────────────────────────────────────── */

setLearnerName("林一");
check("学习者姓名已持久化", readLearnerName() === "林一");

console.log("");
if (failures.length === 0) {
  console.log("✅ 观影-测验-证书全链路自检通过 —— 0 违规。\n");
  process.exit(0);
}
console.log(`❌ 发现 ${failures.length} 条违规：\n`);
for (const f of failures) console.log(`  · ${f}`);
console.log("");
process.exit(1);
