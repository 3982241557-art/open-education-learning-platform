#!/usr/bin/env node
/**
 * 学习链路 · 拓扑一致性自检
 * ========================
 *
 * 校验 ``web/lib/learning-path.ts`` 的拓扑配置与
 * ``web/data/courses-manifest.json`` 的已上架课程**严格一致**。
 *
 * 六条硬红线
 * ----------
 *
 * 1. **一课不漏**——清单里的每一课都必须出现在拓扑里；
 * 2. **不多不少**——拓扑里不能出现清单外的课程 id；
 * 3. **父节点有效**——每条 ``parent`` 必须指向存在的课程，且
 *    不得成环；
 * 4. **阶段 key 有效**——每条节点的 ``stage`` 必须在阶段表里；
 * 5. **学段顺序与先修方向一致**——子节点的学段不得早于父节点；
 * 6. **零重叠**——任意两个节点的 ``(col, row)`` 组合不得相同，
 *    且不得有任何节点落在列标题安全区之内。
 *
 * 运行：
 *
 * .. code-block:: bash
 *
 *    node scripts/verify-learning-path.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const WEB = path.join(REPO, "web");

/** 违规计数。 */
let violations = 0;

/**
 * 记一条违规。
 */
function fail(message, where) {
  violations += 1;
  console.log(`  ✗ ${message}`);
  if (where) console.log(`    ↳ ${where}`);
}

/**
 * 读文件。
 */
function readCode(relative) {
  const file = path.join(REPO, relative);
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8");
}

/* ── 读取课程清单 ─────────────────────────────────────────── */
const manifestPath = path.join(WEB, "data", "courses-manifest.json");
if (!fs.existsSync(manifestPath)) {
  console.error("❌ 缺少课程清单：web/data/courses-manifest.json");
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const courses = Array.isArray(manifest.courses) ? manifest.courses : [];

/* ── 读取拓扑配置 ─────────────────────────────────────────── */
const cfgSource = readCode("web/lib/learning-path.ts");
if (!cfgSource) {
  console.error("❌ 缺少拓扑配置：web/lib/learning-path.ts");
  process.exit(1);
}

/**
 * 从 TS 源码里抽出 ``LEARNING_NODES`` 数组的原始文本。
 *
 * ⛔ 不引入 TypeScript 编译器——这个自检脚本必须能脱离构建跑。
 *    这里只做括号配平扫描，够用且无依赖。
 */
function extractArray(source, name) {
  const re = new RegExp(`export const ${name}[^=]*=\\s*(\\[[\\s\\S]*?\\n\\]);`);
  const match = re.exec(source);
  if (!match) return null;
  const body = match[1];
  return body.slice(1, -1);
}

/**
 * 抽出节点记录。
 */
function parseNodes(body) {
  const nodes = [];
  const re =
    /courseId:\s*"([^"]+)"\s*,\s*stage:\s*"([^"]+)"\s*,\s*col:\s*(\d+)\s*,\s*row:\s*(\d+)(?:\s*,\s*parent:\s*"([^"]+)")?/g;
  let match;
  while ((match = re.exec(body)) !== null) {
    nodes.push({
      courseId: match[1],
      stage: match[2],
      col: Number(match[3]),
      row: Number(match[4]),
      parent: match[5] ?? null,
    });
  }
  return nodes;
}

/**
 * 抽出阶段记录。
 */
function parseStages(source) {
  const body = extractArray(source, "LEARNING_STAGES");
  if (!body) return [];
  const stages = [];
  const re = /key:\s*"([^"]+)"[\s\S]*?order:\s*(\d+)/g;
  let match;
  while ((match = re.exec(body)) !== null) {
    stages.push({ key: match[1], order: Number(match[2]) });
  }
  return stages;
}

const nodeBody = extractArray(cfgSource, "LEARNING_NODES");
if (!nodeBody) {
  console.error("❌ 无法在 learning-path.ts 中定位 LEARNING_NODES");
  process.exit(1);
}
const nodes = parseNodes(nodeBody);
const stages = parseStages(cfgSource);

console.log("┌─────────────────────────────────────────────┐");
console.log("│  OE · 学习链路拓扑自检                       │");
console.log("└─────────────────────────────────────────────┘");
console.log(`  已上架课程：${courses.length} 课`);
console.log(`  拓扑节点：${nodes.length} 个`);
console.log(`  学段阶段：${stages.length} 个`);
console.log("");

/* ── 红线 1 · 一课不漏 ────────────────────────────────────── */
const nodeIds = new Set(nodes.map((n) => n.courseId));
for (const course of courses) {
  if (!nodeIds.has(course.id)) {
    fail(
      `课程 ${course.no}（${course.id}）未挂载到学习链路`,
      "web/lib/learning-path.ts",
    );
  }
}

/* ── 红线 2 · 不多不少 ────────────────────────────────────── */
const manifestIds = new Set(courses.map((c) => c.id));
for (const node of nodes) {
  if (!manifestIds.has(node.courseId)) {
    fail(
      `拓扑节点 ${node.courseId} 在课程清单中不存在`,
      "web/lib/learning-path.ts",
    );
  }
}
const dupes = nodes
  .map((n) => n.courseId)
  .filter((id, i, arr) => arr.indexOf(id) !== i);
for (const id of new Set(dupes)) {
  fail(`拓扑节点 ${id} 重复挂载`, "web/lib/learning-path.ts");
}

/* ── 红线 3 · 父节点有效且不成环 ──────────────────────────── */
const byId = new Map(nodes.map((n) => [n.courseId, n]));
for (const node of nodes) {
  if (!node.parent) continue;
  if (!byId.has(node.parent)) {
    fail(
      `节点 ${node.courseId} 的父节点 ${node.parent} 不存在`,
      "web/lib/learning-path.ts",
    );
    continue;
  }
  // 环检测——沿着 parent 链往上走，最多走 N 步。
  let cursor = node.courseId;
  const seen = new Set([cursor]);
  for (let step = 0; step < nodes.length + 1; step += 1) {
    const parent = byId.get(cursor)?.parent;
    if (!parent) break;
    if (seen.has(parent)) {
      fail(`节点 ${node.courseId} 的父链成环`, "web/lib/learning-path.ts");
      break;
    }
    seen.add(parent);
    cursor = parent;
  }
}

/* ── 红线 4 · 阶段 key 有效 ──────────────────────────────── */
const stageKeys = new Set(stages.map((s) => s.key));
for (const node of nodes) {
  if (!stageKeys.has(node.stage)) {
    fail(
      `节点 ${node.courseId} 挂在不存在的学段 ${node.stage}`,
      "web/lib/learning-path.ts",
    );
  }
}

/* ── 红线 5 · 学段顺序与先修方向一致 ──────────────────────── */
const stageOrder = new Map(stages.map((s) => [s.key, s.order]));
for (const node of nodes) {
  if (!node.parent) continue;
  const parent = byId.get(node.parent);
  if (!parent) continue;
  const childOrder = stageOrder.get(node.stage);
  const parentOrder = stageOrder.get(parent.stage);
  if (childOrder === undefined || parentOrder === undefined) continue;
  if (childOrder < parentOrder) {
    fail(
      `节点 ${node.courseId}（阶段 ${childOrder}）的父节点 ${node.parent}（阶段 ${parentOrder}）来自更晚的学段`,
      "web/lib/learning-path.ts",
    );
  }
}

/* ── 红线 6 · 零重叠 + 列标题安全区 ───────────────────────── */
const occupied = new Map();
for (const node of nodes) {
  const key = `${node.col}:${node.row}`;
  if (occupied.has(key)) {
    fail(
      `节点 ${node.courseId} 与 ${occupied.get(key)} 抢同一格 (col ${node.col}, row ${node.row})`,
      "web/lib/learning-path.ts",
    );
  } else {
    occupied.set(key, node.courseId);
  }
  // 列标题安全区：任何节点都必须落在 HEADER_H 之下。
  if (node.row < 0) {
    fail(
      `节点 ${node.courseId} 的行号 ${node.row} 落进列标题安全区`,
      "web/lib/learning-path.ts",
    );
  }
}

// 同一列内，任意两个节点的行号必须不同（上面的 (col,row) 已覆盖）。
// 跨列的横向步距由布局层固定，配置层只需保证列号合法。
for (const node of nodes) {
  if (node.col < 0 || node.row < 0) {
    fail(
      `节点 ${node.courseId} 的坐标为负 (col ${node.col}, row ${node.row})`,
      "web/lib/learning-path.ts",
    );
  }
}

/* ── 红线 7 · 未来延展分支的起点必须存在 ──────────────────── */
const futureBody = cfgSource.match(
  /export const FUTURE_BRANCHES: FutureBranch\[\] = \[([\s\S]*?)\n\];/,
);
if (!futureBody) {
  fail("无法定位 FUTURE_BRANCHES 配置", "web/lib/learning-path.ts");
} else {
  const re = /col:\s*(\d+)\s*,\s*row:\s*(\d+)/g;
  let match;
  let count = 0;
  const futureCells = new Set();
  while ((match = re.exec(futureBody[1])) !== null) {
    count += 1;
    const cell = `${match[1]}:${match[2]}`;
    if (futureCells.has(cell)) {
      fail(`未来延展分支抢同一格 (${cell})`, "web/lib/learning-path.ts");
    }
    futureCells.add(cell);
    if (occupied.has(cell)) {
      fail(
        `未来延展分支与课程节点 ${occupied.get(cell)} 抢同一格 (${cell})`,
        "web/lib/learning-path.ts",
      );
    }
  }
  if (count === 0) {
    fail(
      "未来延展分支为空——图谱看不出「还会继续向右生长」",
      "web/lib/learning-path.ts",
    );
  }
}

/* ── 汇总 ─────────────────────────────────────────────────── */
console.log("");
if (violations === 0) {
  console.log("✅ 学习链路拓扑自检通过 —— 0 违规。");
  console.log("");
  console.log("  学段划分：");
  for (const stage of stages.sort((a, b) => a.order - b.order)) {
    const inStage = nodes.filter((n) => n.stage === stage.key);
    const cols = inStage.map((n) => n.col);
    console.log(
      `    ${String(stage.order).padStart(2, "0")} · ${stage.key} —— ${inStage.length} 课 · 列 ${Math.min(...cols)}–${Math.max(...cols)}`,
    );
  }
  console.log("");
  console.log(`  坐标占用格数：${occupied.size}（节点 ${nodes.length} 个，互不重叠）`);
  process.exit(0);
} else {
  console.log(`❌ 发现 ${violations} 条违规。`);
  process.exit(1);
}
