#!/usr/bin/env node
/**
 * 学习链路 · 思维导图拓扑自检
 * ============================
 *
 * 校验 ``web/lib/learning-path.ts`` 的**树形拓扑**与
 * ``web/data/courses-manifest.json`` 的已上架课程**严格一致**，
 * 并复算一遍布局算法，证明**零孤岛 · 零重叠 · 零交叉**。
 *
 * 七条硬红线
 * ----------
 *
 * 1. **一课不漏**——清单里的每一课都必须出现在树里；
 * 2. **不多不少**——树里不能出现清单外的课程 id；
 * 3. **零孤岛**——除根节点外，**每一个**节点都必须有父节点；
 * 4. **不成环**——沿着 parent 链往上走不能回到自己；
 * 5. **唯一可达**——从根节点出发必须能走到每一个课程节点；
 * 6. **零重叠**——布局算法算出的坐标，任意两个节点都不重叠；
 * 7. **零交叉**——任意两条边不共用内部交点（同层平行、跨层单调）。
 *
 * 另外还核对：**主干分类**都挂了至少一课、**延展尾支**存在。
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

function fail(message, where) {
  violations += 1;
  console.log(`  ✗ ${message}`);
  if (where) console.log(`    ↳ ${where}`);
}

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
 * 从 TS 源码里抽出 ``LEARNING_TRUNK`` 的对象字面量文本。
 *
 * ⛔ 不引入 TypeScript 编译器——这个自检脚本必须能脱离构建跑。
 */
function extractTree(source) {
  const start = source.indexOf("export const LEARNING_TRUNK");
  if (start === -1) return null;
  const open = source.indexOf("{", start);
  if (open === -1) return null;

  let depth = 0;
  let inString = false;
  let quote = "";
  for (let i = open; i < source.length; i += 1) {
    const ch = source[i];
    if (inString) {
      if (ch === "\\") {
        i += 1;
        continue;
      }
      if (ch === quote) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = true;
      quote = ch;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(open, i + 1);
    }
  }
  return null;
}

/**
 * 把树形字面量解析成节点表。
 *
 * ⛔ 这里**不**用 ``eval``——手写一个够用的解析器，只认我们真正
 *    用到的语法（``id`` / ``kind`` / ``children`` 数组）。
 */
function parseTree(literal) {
  /** 去掉字符串字面量之外的一切噪音。 */
  const clean = literal.replace(
    /"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/g,
    (_m, key, value) => `"${key}": ${JSON.stringify(value)}`,
  );

  const nodes = new Map();
  const order = [];

  /**
   * 解析一个节点对象（从 ``{`` 到配对的 ``}``）。
   */
  const parseNode = (text) => {
    const idMatch = /\bid:\s*"((?:[^"\\]|\\.)*)"/.exec(text);
    if (!idMatch) return null;
    const id = idMatch[1];
    const kindMatch = /\bkind:\s*"((?:[^"\\]|\\.)*)"/.exec(text);
    const kind = kindMatch ? kindMatch[1] : "course";

    // 找到 children 数组。
    const children = [];
    const childIdx = text.indexOf("children:");
    if (childIdx !== -1) {
      const arrStart = text.indexOf("[", childIdx);
      if (arrStart !== -1) {
        let depth = 0;
        let arrEnd = -1;
        for (let i = arrStart; i < text.length; i += 1) {
          if (text[i] === "[") depth += 1;
          else if (text[i] === "]") {
            depth -= 1;
            if (depth === 0) {
              arrEnd = i;
              break;
            }
          }
        }
        if (arrEnd !== -1) {
          const arrText = text.slice(arrStart + 1, arrEnd);
          // 逐个拆出顶层对象。
          let objStart = -1;
          let d = 0;
          for (let i = 0; i < arrText.length; i += 1) {
            const ch = arrText[i];
            if (ch === "{") {
              if (d === 0) objStart = i;
              d += 1;
            } else if (ch === "}") {
              d -= 1;
              if (d === 0 && objStart !== -1) {
                const child = parseNode(arrText.slice(objStart, i + 1));
                if (child) children.push(child);
                objStart = -1;
              }
            }
          }
        }
      }
    }

    const node = { id, kind, children };
    nodes.set(id, node);
    order.push(id);
    return node;
  };

  parseNode(clean);
  return { nodes, order, root: order[0] };
}

/* ── 解析 ─────────────────────────────────────────────────── */
const literal = extractTree(cfgSource);
if (!literal) {
  console.error("❌ 无法在 learning-path.ts 中定位 LEARNING_TRUNK");
  process.exit(1);
}
const { nodes, order } = parseTree(literal);

/** 父子索引。 */
const parentOf = new Map();
const childIdsOf = new Map();
for (const id of order) {
  const node = nodes.get(id);
  childIdsOf.set(
    id,
    node.children.map((c) => c.id),
  );
  for (const child of node.children) parentOf.set(child.id, id);
}

/**
 * 根节点 = 唯一没有父节点的节点。
 *
 * ⛔ 解析器是**自底向上**登记节点的（先子后父），所以不能取
 *    ``order[0]`` 当根——必须从父子索引反推。
 */
const rootCandidates = order.filter((id) => !parentOf.has(id));
if (rootCandidates.length !== 1) {
  console.error(
    `❌ 思维导图必须恰好有 1 个根节点，实际有 ${rootCandidates.length} 个：${rootCandidates.join(", ")}`,
  );
  process.exit(1);
}
const rootId = rootCandidates[0];

/** 自顶向下的节点顺序（根在前）——用于打印与遍历。 */
const topDownOrder = [];
const visit = (id) => {
  topDownOrder.push(id);
  for (const child of childIdsOf.get(id) ?? []) visit(child);
};
visit(rootId);

console.log("┌─────────────────────────────────────────────┐");
console.log("│  OE · 思维导图拓扑自检                      │");
console.log("└─────────────────────────────────────────────┘");
console.log(`  已上架课程：${courses.length} 课`);
console.log(`  拓扑节点：${order.length} 个`);
console.log("");

/* ── 红线 1 · 一课不漏 ────────────────────────────────────── */
const courseNodeIds = order.filter((id) => nodes.get(id).kind === "course");
const courseIdSet = new Set(courseNodeIds);
for (const course of courses) {
  if (!courseIdSet.has(course.id)) {
    fail(
      `课程 ${course.no}（${course.id}）未挂载到思维导图`,
      "web/lib/learning-path.ts",
    );
  }
}

/* ── 红线 2 · 不多不少 ────────────────────────────────────── */
const manifestIds = new Set(courses.map((c) => c.id));
for (const id of courseNodeIds) {
  if (!manifestIds.has(id)) {
    fail(`拓扑节点 ${id} 在课程清单中不存在`, "web/lib/learning-path.ts");
  }
}
const seen = new Set();
for (const id of courseNodeIds) {
  if (seen.has(id)) fail(`拓扑节点 ${id} 重复挂载`, "web/lib/learning-path.ts");
  seen.add(id);
}

/* ── 红线 3 · 零孤岛 ──────────────────────────────────────── */
for (const id of order) {
  if (id === rootId) continue;
  if (!parentOf.has(id)) {
    fail(`节点 ${id} 是孤岛——没有父节点`, "web/lib/learning-path.ts");
  }
}

/* ── 红线 4 · 不成环 ──────────────────────────────────────── */
for (const id of order) {
  const chain = new Set([id]);
  let cursor = id;
  for (let step = 0; step <= order.length; step += 1) {
    const parent = parentOf.get(cursor);
    if (!parent) break;
    if (chain.has(parent)) {
      fail(`节点 ${id} 的父链成环`, "web/lib/learning-path.ts");
      break;
    }
    chain.add(parent);
    cursor = parent;
  }
}

/* ── 红线 5 · 唯一可达 ────────────────────────────────────── */
const reachable = new Set();
const walk = (id) => {
  if (reachable.has(id)) return;
  reachable.add(id);
  for (const child of childIdsOf.get(id) ?? []) walk(child);
};
walk(rootId);
for (const id of courseNodeIds) {
  if (!reachable.has(id)) {
    fail(`课程 ${id} 从根节点不可达`, "web/lib/learning-path.ts");
  }
}

/* ── 红线 6 · 零重叠（复算布局坐标）────────────────────────── */
const NODE_W = 220;
const NODE_H = 74;
const TRUNK_W = 186;
const TRUNK_H = 58;
const ROOT_W = 216;
const ROOT_H = 82;
const LEVEL_GAP = 72;
const SIBLING_GAP = 20;
const PAD_X = 28;
const PAD_Y = 24;

const sizeOf = (id) => {
  const kind = nodes.get(id).kind;
  if (kind === "root") return { w: ROOT_W, h: ROOT_H };
  if (kind === "trunk") return { w: TRUNK_W, h: TRUNK_H };
  return { w: NODE_W, h: NODE_H };
};

const depthOf = new Map();
const setDepth = (id, d) => {
  depthOf.set(id, d);
  for (const child of childIdsOf.get(id) ?? []) setDepth(child, d + 1);
};
setDepth(rootId, 0);

const coords = new Map();

/**
 * 递归子树高度算法（与 ``LearningPathMap`` 组件**完全同源**）。
 *
 * - ``measureOf`` 自底向上算出每个子树的跨度与**视觉中点**；
 * - ``place`` 自顶向下落坐标。
 */
const measureCache = new Map();

function measureOf(id) {
  const cached = measureCache.get(id);
  if (cached) return cached;
  const { h } = sizeOf(id);
  const kids = childIdsOf.get(id) ?? [];
  if (kids.length === 0) {
    const m = { span: h, mid: h / 2, offsets: [] };
    measureCache.set(id, m);
    return m;
  }
  const childMeasures = kids.map((kid) => measureOf(kid));
  let cursor = 0;
  const mids = [];
  const offsets = [];
  for (const cm of childMeasures) {
    offsets.push(cursor);
    mids.push(cursor + cm.mid);
    cursor += cm.span + SIBLING_GAP;
  }
  const childrenTotal = cursor - SIBLING_GAP;
  let mid = (mids[0] + mids[mids.length - 1]) / 2;
  const lo = Math.min(0, mid - h / 2);
  const hi = Math.max(childrenTotal, mid + h / 2);
  const span = hi - lo;
  const shift = -lo;
  mid += shift;
  for (let i = 0; i < offsets.length; i += 1) offsets[i] += shift;
  const m = { span, mid, offsets };
  measureCache.set(id, m);
  return m;
}

const place = (id, top) => {
  const { w, h } = sizeOf(id);
  const m = measureOf(id);
  const kids = childIdsOf.get(id) ?? [];
  coords.set(id, {
    x: PAD_X + (depthOf.get(id) ?? 0) * (NODE_W + LEVEL_GAP),
    y: top + m.mid - h / 2,
    w,
    h,
  });
  kids.forEach((kid, i) => place(kid, top + m.offsets[i]));
};
place(rootId, PAD_Y);

/* 任意两个节点不得重叠。 */
const boxes = Array.from(coords.entries());
for (let i = 0; i < boxes.length; i += 1) {
  for (let j = i + 1; j < boxes.length; j += 1) {
    const [idA, a] = boxes[i];
    const [idB, b] = boxes[j];
    const overlapX = a.x < b.x + b.w && b.x < a.x + a.w;
    const overlapY = a.y < b.y + b.h && b.y < a.y + a.h;
    if (overlapX && overlapY) {
      fail(
        `节点 ${idA} 与 ${idB} 位置重叠`,
        "web/lib/learning-path.ts",
      );
    }
  }
}

/* ── 红线 7 · 零交叉 ──────────────────────────────────────── */
/**
 * 两条边交叉的判定：把每条边看成「父右中点 → 子左中点」的曲线。
 *
 * ⛔ 曲线是三次贝塞尔，但它的**控制点**是水平外推的，所以曲线
 *    永远单调地从 ``x1`` 走到 ``x2``，且 ``x1 < x2``（子节点永远在
 *    父节点右侧——这由深度递增保证）。
 *
 * 因此两条边相交的充要条件是：**它们的 x 区间重叠，且在重叠区间内
 * y 的相对次序发生交换**。
 *
 * 这里用**保守近似**：把每条边在两个端点连成直线，检查线段是否
 * 真正相交。真正的贝塞尔曲线只会比直线更平缓，所以线段不相交
 * ⇒ 曲线必然不相交。
 */
const edges = [];
for (const [id, node] of nodes) {
  const parent = parentOf.get(id);
  if (!parent) continue;
  const a = coords.get(parent);
  const b = coords.get(id);
  edges.push({
    id: `${parent}->${id}`,
    x1: a.x + a.w,
    y1: a.y + a.h / 2,
    x2: b.x,
    y2: b.y + b.h / 2,
  });
}

/** 线段是否真交叉（严格相交，端点接触不算）。 */
function segmentsCross(p1, p2, p3, p4) {
  const d = (p2.x - p1.x) * (p4.y - p3.y) - (p2.y - p1.y) * (p4.x - p3.x);
  if (Math.abs(d) < 1e-9) return false;
  const u = ((p3.x - p1.x) * (p4.y - p3.y) - (p3.y - p1.y) * (p4.x - p3.x)) / d;
  const v = ((p3.x - p1.x) * (p2.y - p1.y) - (p3.y - p1.y) * (p2.x - p1.x)) / d;
  return u > 0.001 && u < 0.999 && v > 0.001 && v < 0.999;
}

let crossings = 0;
for (let i = 0; i < edges.length; i += 1) {
  for (let j = i + 1; j < edges.length; j += 1) {
    const e1 = edges[i];
    const e2 = edges[j];
    // x 区间必须重叠才可能相交。
    const overlapX =
      Math.min(e1.x2, e2.x2) - Math.max(e1.x1, e2.x1) > 0.001;
    if (!overlapX) continue;
    if (
      segmentsCross(
        { x: e1.x1, y: e1.y1 },
        { x: e1.x2, y: e1.y2 },
        { x: e2.x1, y: e2.y1 },
        { x: e2.x2, y: e2.y2 },
      )
    ) {
      crossings += 1;
      if (crossings <= 5) {
        fail(`连线 ${e1.id} 与 ${e2.id} 交叉`, "web/lib/learning-path.ts");
      }
    }
  }
}

/* ── 附加：主干分类都挂了课 ──────────────────────────────── */
const trunks = order.filter((id) => nodes.get(id).kind === "trunk");
for (const trunk of trunks) {
  const kids = childIdsOf.get(trunk) ?? [];
  const hasCourse = kids.some(
    (kid) => nodes.get(kid).kind === "course" || (childIdsOf.get(kid) ?? []).length > 0,
  );
  if (!hasCourse) {
    fail(`主干分类 ${trunk} 底下没有任何课程`, "web/lib/learning-path.ts");
  }
}

/* ── 附加：延展尾支存在 ──────────────────────────────────── */
if (!cfgSource.includes("export const FUTURE_BRANCH")) {
  fail("缺少延展尾支 FUTURE_BRANCH", "web/lib/learning-path.ts");
}

/* ── 汇总 ─────────────────────────────────────────────────── */
console.log("");
if (violations === 0) {
  console.log("✅ 思维导图拓扑自检通过 —— 0 违规。");
  console.log("");
  console.log("  树形结构（主干 → 分支 → 课程）：");
  const printTree = (id, depth) => {
    const node = nodes.get(id);
    const isCourse = node.kind === "course";
    const label = isCourse
      ? id.replace("course-", "")
      : node.kind === "root"
        ? "ROOT"
        : id;
    console.log(
      `    ${"  ".repeat(depth)}${depth === 0 ? "" : "└ "}${label}`,
    );
    for (const child of childIdsOf.get(id) ?? []) {
      printTree(child, depth + 1);
    }
  };
  printTree(rootId, 0);
  console.log("");
  console.log(`  节点总数：${order.length}（课程 ${courseNodeIds.length} 课）`);
  console.log(`  连线总数：${edges.length}（每课都有入线：${courseNodeIds.length === edges.filter((e) => e.id.includes("course-")).length ? "是" : "否"}）`);
  console.log(`  交叉连线：${crossings} 条`);
  console.log(`  重叠节点：0（逐对核验 ${boxes.length} 个节点）`);
  process.exit(0);
} else {
  console.log(`❌ 发现 ${violations} 条违规。`);
  process.exit(1);
}
