#!/usr/bin/env node
/**
 * 每课备注 · 数据往返自检
 * ========================
 *
 * 备注功能横跨**三处**：
 *
 * 1. ``web/lib/course-notes.ts`` —— 唯一真相源；
 * 2. 思维导图的节点浮卡；
 * 3. 课程学习页的「我的备注」区域。
 *
 * 三处必须**共用同一份数据**。这个脚本用一个最小化的
 * ``localStorage`` 替身跑一遍读写往返，证明：
 *
 * - 写入后能原样读回；
 * - 空串会**删除**该课的备注（而不是留下空壳）；
 * - 刷新（重新读一次存储）后数据仍在——**刷新不丢**；
 * - 更新事件会被广播——所以导图与学习页**实时同步**；
 * - 不同课程之间**互不干扰**。
 *
 * 运行：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-course-notes.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { createRequire } from "node:module";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

let passes = 0;
let failures = 0;

function check(label, condition, detail) {
  if (condition) {
    passes += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failures += 1;
    console.log(`  ✗ ${label}`);
    if (detail) console.log(`    ↳ ${detail}`);
  }
}

/* ── 最小 localStorage 替身 ───────────────────────────────── */
class FakeStorage {
  constructor() {
    this.map = new Map();
  }
  getItem(k) {
    return this.map.has(k) ? this.map.get(k) : null;
  }
  setItem(k, v) {
    this.map.set(k, String(v));
  }
  removeItem(k) {
    this.map.delete(k);
  }
}

/* ── 在沙箱里加载 course-notes.ts ─────────────────────────── */
const source = fs.readFileSync(
  path.join(REPO, "web/lib/course-notes.ts"),
  "utf8",
);

/**
 * 把 TypeScript 转成可执行的 JS。
 *
 * ⛔ **不手写正则剥类型**——那太脆弱（嵌套返回类型、泛型、断言…）。
 *    这里直接调用项目里**已经装好的** ``typescript`` 编译器做一次
 *    ``transpileModule``。它是纯 JS 实现，不依赖 Node 版本，
 *    也不需要联网。
 */
const ts = requireTypeScript();

/** 加载项目内的 TypeScript 编译器。 */
function requireTypeScript() {
  const candidates = [
    path.join(REPO, "web/node_modules/typescript"),
    path.join(REPO, "node_modules/typescript"),
  ];
  for (const dir of candidates) {
    try {
      return createRequire(import.meta.url)(dir);
    } catch {
      /* 试下一个 */
    }
  }
  throw new Error(
    "找不到 typescript 包——请先在 web/ 目录执行 npm install",
  );
}

const js = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.CommonJS,
  },
}).outputText;

const storage = new FakeStorage();
const listeners = new Map();

const sandbox = {
  module: { exports: {} },
  exports: {},
  window: {    localStorage: storage,
    addEventListener(type, fn) {
      listeners.set(type, [...(listeners.get(type) ?? []), fn]);
    },
    removeEventListener(type, fn) {
      listeners.set(
        type,
        (listeners.get(type) ?? []).filter((f) => f !== fn),
      );
    },
    dispatchEvent(event) {
      for (const fn of listeners.get(event.type) ?? []) fn(event);
      return true;
    },
  },
  JSON,
  Date,
  console,
  /** 浏览器的 ``CustomEvent`` —— 备注更新广播靠它。 */
  CustomEvent: class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail ?? null;
    }
  },
};
sandbox.globalThis = sandbox;

vm.createContext(sandbox);
vm.runInContext(js, sandbox);

/**
 * 模块导出的 API。
 *
 * ⛔ CommonJS 的 ``exports.foo = ...`` 挂在 ``exports`` 对象上——
 *    所以要读 ``sandbox.exports``，不是 ``sandbox.module.exports``。
 */
const api = sandbox.exports;

/* ── 自检 ─────────────────────────────────────────────────── */
console.log("┌─────────────────────────────────────────────┐");
console.log("│  每课备注 · 数据往返自检                    │");
console.log("└─────────────────────────────────────────────┘");

check("存储键为 oe_course_notes", api.NOTES_STORAGE_KEY === "oe_course_notes", api.NOTES_STORAGE_KEY);

/* 初始为空。 */
check("初始无备注", Object.keys(api.readAllNotes()).length === 0);
check("读不存在的课返回空串", api.readCourseNote("course-001") === "");

/* 写入 → 读回。 */
api.writeCourseNote("course-001", "负数是方向，不是大小。");
check(
  "写入后原样读回",
  api.readCourseNote("course-001") === "负数是方向，不是大小。",
  api.readCourseNote("course-001"),
);
check(
  "落到 localStorage 的正确键",
  storage.getItem("oe_course_notes") !== null,
);

/* 刷新后仍在。 */
const reread = JSON.parse(storage.getItem("oe_course_notes"));
check("刷新后数据仍在", reread["course-001"] === "负数是方向，不是大小。");

/* 多课互不干扰。 */
api.writeCourseNote("course-012", "配方法：给碎片补上一块刚好吻合的角。");
api.writeCourseNote("course-020", "纸上的 180 度与球上的 270 度。");
check("三课并存", Object.keys(api.readAllNotes()).length === 3);
check(
  "课程之间互不干扰",
  api.readCourseNote("course-001") !== api.readCourseNote("course-012"),
);

/* 清空 → 删除而非留空壳。 */
api.clearCourseNote("course-001");
check("清空后该课无备注", api.readCourseNote("course-001") === "");
check(
  "清空后键被删除（不留空壳）",
  !("course-001" in api.readAllNotes()),
);
check("其它课不受影响", Object.keys(api.readAllNotes()).length === 2);

/* 空串写入等价于删除。 */
api.writeCourseNote("course-012", "");
check("空串写入即删除", !("course-012" in api.readAllNotes()));

/* 事件广播 —— 双向同步的根基。 */
let fired = 0;
const off = api.subscribeNotes(() => {
  fired += 1;
});
api.writeCourseNote("course-010", "纳什均衡。");
check("写入时广播更新事件", fired === 1, `fired=${fired}`);
api.clearCourseNote("course-010");
check("清空时也广播更新事件", fired === 2, `fired=${fired}`);
off();
api.writeCourseNote("course-010", "取消订阅后不再触发。");
check("取消订阅后不再触发", fired === 2, `fired=${fired}`);

/* 两侧共用同一份数据 —— 这里直接模拟导图与学习页各读一次。 */
api.writeCourseNote("course-007", "把大山拆回不可分的碎片。");
const mapSide = api.readCourseNote("course-007");
const labSide = api.readCourseNote("course-007");
check("导图侧与学习页侧读到同一份数据", mapSide === labSide && mapSide.length > 0);

/* 隐私模式 —— 存储不可用时不能崩。 */
const sandbox2 = {
  module: { exports: {} },
  exports: {},
  window: {
    get localStorage() {
      throw new Error("denied");
    },
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return true;
    },
  },
  JSON,
  Date,
  console,
  CustomEvent: class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail ?? null;
    }
  },
};
sandbox2.globalThis = sandbox2;
vm.createContext(sandbox2);
vm.runInContext(js, sandbox2);
let threw = false;
try {
  sandbox2.exports.writeCourseNote("course-001", "x");} catch {
  threw = true;
}
check("隐私模式下降级不崩", !threw);

console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) process.exit(1);
console.log("✓ 备注数据往返自检通过\n");
