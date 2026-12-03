/**
 * 思维导图布局预览（开发用）
 * ============================
 *
 * 把 ``web/lib/learning-path.ts`` 的树按真实的布局算法排一遍，
 * 输出一张 SVG——用来**肉眼**确认零重叠、零交叉、无孤岛。
 *
 * 用法：
 *
 * .. code-block:: bash
 *
 *    node scripts/preview-learning-path.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

/* ── 解析树（与自检脚本同源）──────────────────────────────── */

function extractTree(source) {
  const start = source.indexOf("export const LEARNING_TRUNK");
  const open = source.indexOf("{", start);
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

function parseTree(literal) {
  const clean = literal.replace(
    /"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/g,
    (_m, key, value) => `"${key}": ${JSON.stringify(value)}`,
  );
  const nodes = new Map();
  const order = [];

  const parseNode = (text) => {
    const idMatch = /\bid:\s*"((?:[^"\\]|\\.)*)"/.exec(text);
    if (!idMatch) return null;
    const id = idMatch[1];
    const kindMatch = /\bkind:\s*"((?:[^"\\]|\\.)*)"/.exec(text);
    const kind = kindMatch ? kindMatch[1] : "course";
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
  return { nodes, order };
}

/* ── 布局 ─────────────────────────────────────────────────── */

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

const source = fs.readFileSync(
  path.join(REPO, "web/lib/learning-path.ts"),
  "utf8",
);
const { nodes, order } = parseTree(extractTree(source));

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
const rootId = order.find((id) => !parentOf.has(id));

const sizeOf = (id) => {
  const kind = nodes.get(id).kind;
  if (kind === "root") return { w: ROOT_W, h: ROOT_H };
  if (kind === "trunk") return { w: TRUNK_W, h: TRUNK_H };
  return { w: NODE_W, h: NODE_H };
};

const depth = new Map();
const setDepth = (id, d) => {
  depth.set(id, d);
  for (const child of childIdsOf.get(id) ?? []) setDepth(child, d + 1);
};
setDepth(rootId, 0);

const coords = new Map();

/**
 * 递归子树高度算法（与组件同源）。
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

function place(id, top) {
  const { w, h } = sizeOf(id);
  const m = measureOf(id);
  const kids = childIdsOf.get(id) ?? [];
  coords.set(id, {
    x: PAD_X + (depth.get(id) ?? 0) * (NODE_W + LEVEL_GAP),
    y: top + m.mid - h / 2,
    w,
    h,
  });
  kids.forEach((kid, i) => place(kid, top + m.offsets[i]));
}
place(rootId, PAD_Y);

let maxX = 0;
let maxY = 0;
for (const v of coords.values()) {
  maxX = Math.max(maxX, v.x + v.w);
  maxY = Math.max(maxY, v.y + v.h);
}
const W = maxX + 240;
const H = maxY + 60;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

let edges = "";
for (const [id] of nodes) {
  const parent = parentOf.get(id);
  if (!parent) continue;
  const a = coords.get(parent);
  const b = coords.get(id);
  const dx = Math.max(28, (b.x - a.x - a.w) * 0.52);
  const d = `M ${a.x + a.w} ${a.y + a.h / 2} C ${a.x + a.w + dx} ${a.y + a.h / 2}, ${b.x - dx} ${b.y + b.h / 2}, ${b.x} ${b.y + b.h / 2}`;
  edges += `<path d="${d}" fill="none" stroke="#1D4ED8" stroke-opacity="0.34" stroke-width="1.5"/>`;
}

let boxes = "";
for (const [id, v] of coords) {
  const node = nodes.get(id);
  const isRoot = node.kind === "root";
  const fill = isRoot ? "#0B162C" : "#FFFFFF";
  const stroke = isRoot ? "#1D4ED8" : "#cbd5e1";
  const tc = isRoot ? "#ffffff" : "#0F172A";
  const txt = isRoot
    ? "一切皆数学 · 七年级脉络"
    : node.kind === "course"
      ? id.replace("course-", "")
      : id.replace("trunk-", "").replace("branch-", "");
  const sub = isRoot ? "ROOT" : node.kind === "trunk" ? "主干 / 分支" : "课程";
  boxes +=
    `<g><rect x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="${v.x + 12}" y="${v.y + v.h / 2 - 4}" font-size="13" fill="${tc}" font-family="sans-serif">${esc(txt)}</text>` +
    `<text x="${v.x + 12}" y="${v.y + v.h / 2 + 15}" font-size="10" fill="${isRoot ? "#93a5c4" : "#94a3b8"}" font-family="sans-serif">${esc(sub)}</text></g>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fbfaf7"/>${edges}${boxes}</svg>`;

const out = path.join(REPO, "scripts/.cache/learning-path-preview.svg");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, svg);
console.log(`✅ 预览已写入：${out}`);
console.log(`   画布 ${W} × ${H} · 节点 ${coords.size} 个`);
