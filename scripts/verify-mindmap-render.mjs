#!/usr/bin/env node
/**
 * 思维导图 · 真实清单渲染断言
 * ===========================
 *
 * 上一版出现「19 课全空」的事故——画布上只剩根节点和延展虚线框。
 *
 * 这个脚本**不复用任何旧解析器**，而是直接把
 * ``web/lib/learning-path.ts`` 与 ``web/lib/mindmap-layout.ts``
 * 里的树构建 + 布局逻辑，用项目内的 TypeScript 编译器**原样加载**，
 * 然后喂进**真实的** ``web/data/courses-manifest.json``。
 *
 * 硬断言
 * ------
 *
 * 1. 主干数 === 4；
 * 2. 课程节点数 === ``courses.length``（当前 19）；
 * 3. 全部 19 课打印坐标，**无 NaN、无越界、无重叠**；
 * 4. 每条边的起点与终点节点**都存在**（0 断线、0 孤岛）。
 *
 * 运行：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-mindmap-render.mjs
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

/* ── 加载 TypeScript 编译器 ───────────────────────────────── */
function requireTypeScript() {
  for (const dir of [
    path.join(REPO, "web/node_modules/typescript"),
    path.join(REPO, "node_modules/typescript"),
  ]) {
    try {
      return createRequire(import.meta.url)(dir);
    } catch {
      /* 试下一个 */
    }
  }
  throw new Error("找不到 typescript 包——请先在 web/ 执行 npm install");
}

const ts = requireTypeScript();

/** 把 TS 源码转成 CommonJS。 */
function transpile(file) {
  const source = fs.readFileSync(file, "utf8");
  return ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;
}

/* ── 读取真实课程清单 ─────────────────────────────────────── */
const manifest = JSON.parse(
  fs.readFileSync(
    path.join(REPO, "web/data/courses-manifest.json"),
    "utf8",
  ),
);
const courses = manifest.courses;

/**
 * 归一化课程编号。
 *
 * ⛔ 课程在清单里的标识方式**可能变**——``order`` 可能是数字 1，
 *    ``id`` 可能是 ``course-001``，``no`` 可能是 ``"001"``，也可能
 *    是带前缀的 slug。所以这里**统一提取数字并补齐三位**，
 *    让任何一种写法都能对上。
 */
function normalizeNo(course) {
  const candidates = [course?.no, course?.id, course?.order, course?.slug];
  for (const raw of candidates) {
    if (raw === undefined || raw === null) continue;
    const digits = String(raw).match(/\d+/);
    if (digits) return digits[0].padStart(3, "0");
  }
  return "";
}

/* ── 加载拓扑配置 ─────────────────────────────────────────── */
const cfgJs = transpile(path.join(REPO, "web/lib/learning-path.ts"));
const cfgSandbox = { module: { exports: {} }, exports: {}, console };
cfgSandbox.globalThis = cfgSandbox;
vm.createContext(cfgSandbox);
vm.runInContext(cfgJs, cfgSandbox);
const cfg = cfgSandbox.exports;

/* ── 加载布局逻辑 ─────────────────────────────────────────── */
/**
 * ⛔ 布局算法原本内嵌在 React 组件里，没法在 Node 里跑。
 *
 * 这里把它**原样**抽到 ``web/lib/mindmap-layout.ts``——组件与自检
 * 脚本**共用同一份实现**，杜绝「脚本验的和页面画的不一样」。
 */
const layoutJs = transpile(path.join(REPO, "web/lib/mindmap-layout.ts"));
const layoutSandbox = { module: { exports: {} }, exports: {}, console };
layoutSandbox.globalThis = layoutSandbox;
vm.createContext(layoutSandbox);
vm.runInContext(layoutJs, layoutSandbox);
const layout = layoutSandbox.exports;

console.log("┌─────────────────────────────────────────────┐");
console.log("│  思维导图 · 真实清单渲染断言              │");
console.log("└─────────────────────────────────────────────┘");
console.log(`  清单课程数：${courses.length}`);
console.log(
  `  编号归一化：${courses
    .slice(0, 3)
    .map((c) => `${c.id}/${c.order} → ${normalizeNo(c)}`)
    .join("  ·  ")}`,
);
console.log("");

/* ── 构建树（真实清单喂进去）─────────────────────────────── */
const built = layout.buildMindMapTree(cfg.LEARNING_TRUNK, courses);

const trunks = built.nodes.filter((n) => n.kind === "trunk" && n.depth === 1);
const branches = built.nodes.filter((n) => n.kind === "trunk" && n.depth === 2);
const rootNodes = built.nodes.filter((n) => n.kind === "root");
const courseNodes = built.nodes.filter((n) => n.kind === "course");

/* ── 断言 1 · 主干数 ──────────────────────────────────────── */
check("主干数 === 4", trunks.length === 4, `实际 ${trunks.length}`);
check("分支节点数 === 2", branches.length === 2, `实际 ${branches.length}`);
check("根节点数 === 1", rootNodes.length === 1, `实际 ${rootNodes.length}`);
check(
  "总节点数 === 1 + 4 + 2 + 19 = 26",
  built.nodes.length === 1 + 4 + 2 + courses.length,
  `实际 ${built.nodes.length}`,
);

/* ── 断言 2 · 课程节点数 === courses.length ───────────────── */
check(
  "课程节点数 === courses.length",
  courseNodes.length === courses.length,
  `渲染 ${courseNodes.length} / 清单 ${courses.length}`,
);

/* ── 断言 3 · 课程编号全覆盖 ──────────────────────────────── */
const renderedNos = new Set(courseNodes.map((n) => n.courseNo));
const missingNos = courses.map(normalizeNo).filter((no) => !renderedNos.has(no));
check(
  "每一课都命中节点（零漏课）",
  missingNos.length === 0,
  missingNos.length ? `缺 ${missingNos.join(", ")}` : `${renderedNos.size}/${courses.length}`,
);
check(
  "无重复节点",
  courseNodes.length === new Set(courseNodes.map((n) => n.id)).size,
);
/* ⛔ 课程节点的 id 必须是**清单里真实的 id**——否则渲染层查不到详情。 */
const realIds = new Set(courses.map((c) => c.id));
check(
  "课程节点 id 全部来自真实清单",
  courseNodes.every((n) => realIds.has(n.id)),
  courseNodes.filter((n) => !realIds.has(n.id)).map((n) => n.id).join(", "),
);

/* ── 断言 4 · 坐标健康 ────────────────────────────────────── */
const badNumber = courseNodes.filter(
  (n) =>
    !Number.isFinite(n.x) ||
    !Number.isFinite(n.y) ||
    !Number.isFinite(n.w) ||
    !Number.isFinite(n.h),
);
check(
  "无 NaN / Infinity 坐标",
  badNumber.length === 0,
  `${badNumber.length} 个异常`,
);

const maxX = Math.max(...built.nodes.map((n) => n.x + n.w));
const maxY = Math.max(...built.nodes.map((n) => n.y + n.h));
const minX = Math.min(...built.nodes.map((n) => n.x));
const minY = Math.min(...built.nodes.map((n) => n.y));
check("坐标不越界（≥ 0）", minX >= 0 && minY >= 0, `minX=${minX} minY=${minY}`);
check(
  "坐标在画布范围内",
  maxX <= built.canvasWidth && maxY <= built.canvasHeight,
  `maxX=${maxX}≤${built.canvasWidth} · maxY=${maxY}≤${built.canvasHeight}`,
);

/* 重叠检测。 */
const boxes = built.nodes.map((n) => ({ id: n.id, ...n }));
let overlapCount = 0;
const overlapSamples = [];
for (let i = 0; i < boxes.length; i += 1) {
  for (let j = i + 1; j < boxes.length; j += 1) {
    const a = boxes[i];
    const b = boxes[j];
    const ox = a.x < b.x + b.w && b.x < a.x + a.w;
    const oy = a.y < b.y + b.h && b.y < a.y + a.h;
    if (ox && oy) {
      overlapCount += 1;
      if (overlapSamples.length < 4) {
        overlapSamples.push(`${a.id} × ${b.id}`);
      }
    }
  }
}
check(
  "节点零重叠",
  overlapCount === 0,
  `${overlapCount} 处：${overlapSamples.join(" · ")}`,
);

/* ── 断言 5 · 边完整 ──────────────────────────────────────── */
const nodeIds = new Set(built.nodes.map((n) => n.id));
const dangling = built.edges.filter(
  (e) => !nodeIds.has(e.fromId) || !nodeIds.has(e.toId),
);
check("0 断线（每条边两端节点都存在）", dangling.length === 0, `${dangling.length} 条`);

const hasParent = new Set(
  built.nodes.filter((n) => n.parentId).map((n) => n.id),
);
const orphans = courseNodes.filter((n) => !hasParent.has(n.id));
check("0 孤岛（每课都有入线）", orphans.length === 0, `${orphans.length} 个`);

/* ── 打印 19 课坐标 ───────────────────────────────────────── */
console.log("");
console.log("  全部课程节点坐标：");
const sorted = [...courseNodes].sort((a, b) =>
  (a.courseNo ?? "").localeCompare(b.courseNo ?? ""),
);
for (const n of sorted) {
  const title =
    courses.find((c) => normalizeNo(c) === n.courseNo)?.title?.["zh-CN"] ?? "";
  console.log(
    `    ${n.courseNo}  (${String(n.x).padStart(4)}, ${String(n.y).padStart(4)})  ` +
      `w=${n.w} h=${n.h}  ${title.split("：")[0]}`,
  );
}
console.log("");
console.log(`  坐标范围：x ∈ [${minX}, ${maxX}] · y ∈ [${minY}, ${maxY}]`);
console.log(
  `  画布尺寸：${built.canvasWidth} × ${built.canvasHeight} · 节点 ${built.nodes.length} 个 · 连线 ${built.edges.length} 条`,
);

/* ── 汇总 ─────────────────────────────────────────────────── */
console.log(`\n══ 结果：${passes} 项通过 · ${failures} 项失败 ══\n`);
if (failures > 0) process.exit(1);
console.log("✓ 思维导图渲染断言通过 —— 19 课全部命中\n");
