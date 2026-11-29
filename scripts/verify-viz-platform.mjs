#!/usr/bin/env node
/**
 * 30 秒数学可视化平台 · 强校验
 * ==============================
 *
 * 十条红线，一条不过就**退出码 1**。
 *
 * .. code-block:: text
 *
 *   ① **零外部引擎**——源码与构建配置里不得残留 geogebra / phet /
 *      deployggb.js / jspdf / jsxgraph 之类的第三方仿真或渲染依赖；
 *   ② **零 next/font/google**——构建期不得联网拉字体；
 *   ③ **零 MP4 依赖**——短片本体必须由 Canvas 2D 代码渲染；
 *   ④ 短片数据文件存在，且每一集都有 **30 秒时长 + 四幕结构 +
 *      三语概念卡 + 蓝图 + 3 道测验题**；
 *   ⑤ **画布文案零硬编码**——渲染函数里的每一个字都必须来自
 *      ``canvasText`` 字典（这是「单语纯净」的技术保证）；
 *   ⑥ 音频必须由 **Web Audio API** 实时合成——不得引用任何音频文件；
 *   ⑦ **零中英混排**——所有文案必须成对提供 ``zhCN`` / ``en``；
 *   ⑧ 三条静态顶级路由（``/`` · ``/map`` · ``/lab`` · ``/report`` ·
 *      ``/courses``）必须齐备；
 *   ⑨ **证书闭环**——``localStorage`` 必须按课程 id 记录
 *      ``videoCompleted`` / ``quizPassed`` / ``quizScore`` /
 *      ``completedAt`` / ``learnerName``；
 *   ⑩ 静态资源路径必须**带 basePath**。
 *
 * ⛔ 校验脚本必须看**真正生效的代码**，而不是文档注释。
 */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** 仓库根目录。 */
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
/** Web 目录。 */
const WEB = join(ROOT, "web");
/** 短片数据文件。 */
const COURSES_FILE = join(WEB, "public", "data", "viz-courses.json");

/** 违规清单。 */
const violations = [];

/** 记一条违规。 */
function fail(rule, detail, where) {
  violations.push({ rule, detail, where });
}

/** 遍历目录。 */
function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (
      entry === "node_modules" ||
      entry === ".next" ||
      entry === ".next-build" ||
      entry === "out" ||
      entry === ".git"
    ) {
      continue;
    }
    const full = join(dir, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

/** 剥掉源码里的注释。 */
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

/** 读源码并剥掉注释。 */
function readCode(path) {
  return stripComments(readFileSync(path, "utf8"));
}

/** 相对 web 根的短路径。 */
function rel(path) {
  return path.replace(WEB + "/", "web/");
}

/* ── 红线 ① · 零外部引擎 ─────────────────────────────────────── */

function checkZeroExternalEngines() {
  const banned = [
    "geogebra",
    "deployggb",
    "phet",
    "jsxgraph",
    "matter-js",
    "jspdf",
    "cdn.jsdelivr",
    "unpkg.com",
    "cdnjs.",
  ];

  let checked = 0;
  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts|css|json)$/.test(file)) continue;
    // 数据文件里可能有开源仓库名（openstax 等），不查数据。
    if (file.includes("/public/data/")) continue;
    // package.json 里声明依赖是正常的——只要源码不引用它们。
    if (/package(-lock)?\.json$/.test(file)) continue;
    const source = readCode(file).toLowerCase();
    checked += 1;
    for (const token of banned) {
      if (source.includes(token)) {
        fail("I", `存在第三方引擎依赖「${token}」——短片必须 100% 本地代码渲染`, rel(file));
      }
    }
  }
  return checked;
}

/* ── 红线 ② · 零 next/font/google ─────────────────────────────── */

function checkNoGoogleFont() {
  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts|js|mjs)$/.test(file)) continue;
    const source = readCode(file);
    if (/next\/font\/google/.test(source)) {
      fail("II", "存在 next/font/google——构建期会联网拉字体并可能卡死", rel(file));
    }
  }
}

/* ── 红线 ③ · 零 MP4 依赖 ────────────────────────────────────── */

function checkNoMp4Dependency() {
  const player = join(WEB, "components", "viz", "MathVizPlayer.tsx");
  if (!existsSync(player)) {
    fail("III", "缺少 MathVizPlayer.tsx", "web/components/viz/MathVizPlayer.tsx");
    return;
  }
  const source = readCode(player);
  // 允许 captureStream（导出视频），但不允许把 <video> 当作播放源。
  if (/createElement\("video"\)|<video[\s>]/i.test(source)) {
    fail("III", "播放器里出现 <video> 元素——短片本体必须由 Canvas 代码渲染", rel(player));
  }
  if (!/captureStream/.test(source)) {
    fail("III", "播放器缺少 captureStream——「导出视频」按钮无法工作", rel(player));
  }
  if (!/captureStream/.test(source)) {
    fail("III", "播放器缺少 captureStream", rel(player));
  }
}

/* ── 红线 ④ · 短片数据完整性 ─────────────────────────────────── */

function checkCourseData() {
  if (!existsSync(COURSES_FILE)) {
    fail("IV", "缺少短片数据文件", "web/public/data/viz-courses.json");
    return 0;
  }
  let data;
  try {
    data = JSON.parse(readFileSync(COURSES_FILE, "utf8"));
  } catch (error) {
    fail("IV", `短片数据不是合法 JSON：${error.message}`, rel(COURSES_FILE));
    return 0;
  }

  const courses = data.courses ?? [];
  if (courses.length < 3) {
    fail("IV", `短片数量为 ${courses.length}，要求至少 3 集`, rel(COURSES_FILE));
  }

  for (const course of courses) {
    const where = `${rel(COURSES_FILE)}#${course.id ?? "?"}`;

    if (course.duration !== 30) {
      fail("IV", `短片 ${course.id} 时长为 ${course.duration}，要求 30 秒`, where);
    }

    const acts = course.acts ?? [];
    if (acts.length !== 4) {
      fail("IV", `短片 ${course.id} 有 ${acts.length} 幕，要求恰好 4 幕`, where);
    } else {
      const expected = [
        [0, 6],
        [6, 16],
        [16, 24],
        [24, 30],
      ];
      acts.forEach((act, i) => {
        if (act.from !== expected[i][0] || act.to !== expected[i][1]) {
          fail(
            "IV",
            `短片 ${course.id} 第 ${i + 1} 幕时间窗为 ${act.from}–${act.to}s，要求 ${expected[i][0]}–${expected[i][1]}s`,
            where,
          );
        }
      });
    }

    // 概念卡四件套。
    const concept = course.concept ?? {};
    for (const key of ["anchor", "essence", "psychology", "insight"]) {
      const entry = concept[key];
      if (!entry || !entry.zhCN || !entry.en) {
        fail("IV", `短片 ${course.id} 的概念卡缺少「${key}」或缺少双语`, where);
      }
    }
    if (!concept.formula) {
      fail("IV", `短片 ${course.id} 的概念卡缺少核心公式`, where);
    }

    // 蓝图四件套。
    const blueprint = course.blueprint ?? {};
    for (const key of ["variable", "action", "contrast", "epiphany"]) {
      const entry = blueprint[key];
      if (!entry || !entry.zhCN || !entry.en) {
        fail("IV", `短片 ${course.id} 的蓝图缺少「${key}」或缺少双语`, where);
      }
    }

    // 三道测验题。
    const quiz = course.quiz ?? [];
    if (quiz.length !== 3) {
      fail("IV", `短片 ${course.id} 有 ${quiz.length} 道题，要求恰好 3 道`, where);
    }
    quiz.forEach((q, i) => {
      if (!q.stem?.zhCN || !q.stem?.en) {
        fail("IV", `短片 ${course.id} 第 ${i + 1} 题题干缺少双语`, where);
      }
      if (!Array.isArray(q.options?.zhCN) || !Array.isArray(q.options?.en)) {
        fail("IV", `短片 ${course.id} 第 ${i + 1} 题选项缺少双语`, where);
      }
      if (q.options.zhCN.length !== q.options.en.length) {
        fail("IV", `短片 ${course.id} 第 ${i + 1} 题中英选项数量不一致`, where);
      }
      if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.zhCN.length) {
        fail("IV", `短片 ${course.id} 第 ${i + 1} 题答案下标非法`, where);
      }
      if (!q.explain?.zhCN || !q.explain?.en) {
        fail("IV", `短片 ${course.id} 第 ${i + 1} 题解析缺少双语`, where);
      }
    });

    // 画布文案字典。
    const canvasText = course.canvasText ?? {};
    if (Object.keys(canvasText).length < 8) {
      fail("IV", `短片 ${course.id} 的 canvasText 字典条目不足（${Object.keys(canvasText).length} 条）`, where);
    }
    for (const [key, entry] of Object.entries(canvasText)) {
      if (!entry?.zhCN || !entry?.en) {
        fail("IV", `短片 ${course.id} 的画布文案「${key}」缺少双语`, where);
      }
    }
  }

  return courses.length;
}

/* ── 红线 ⑤ · 画布文案零硬编码 ───────────────────────────────── */

function checkCanvasTextNotHardcoded() {
  const renderers = join(WEB, "lib", "viz-courses-renderers.ts");
  if (!existsSync(renderers)) {
    fail("V", "缺少 viz-courses-renderers.ts", "web/lib/viz-courses-renderers.ts");
    return;
  }
  const source = readCode(renderers);

  // 渲染函数里出现中文字符串字面量 → 硬编码。
  const chineseLiteral = /"[^"\n]*[一-龥][^"\n]*"|'[^'\n]*[一-龥][^'\n]*'/g;
  let match;
  while ((match = chineseLiteral.exec(source)) !== null) {
    fail(
      "V",
      `渲染函数里出现硬编码中文「${match[0]}」——画布文案必须走 canvasText 字典`,
      rel(renderers),
    );
  }

  // 渲染函数必须用 r.text(...) 取文案。
  if (!/r\.text\(/.test(source)) {
    fail("V", "渲染函数没有调用 r.text()——画布文案未走字典", rel(renderers));
  }
}

/* ── 红线 ⑥ · Web Audio 实时合成 ─────────────────────────────── */

function checkWebAudioOnly() {
  const synth = join(WEB, "lib", "MathSynthAudio.ts");
  if (!existsSync(synth)) {
    fail("VI", "缺少 MathSynthAudio.ts", "web/lib/MathSynthAudio.ts");
    return;
  }
  const source = readCode(synth);
  if (!/AudioContext/.test(source)) {
    fail("VI", "MathSynthAudio.ts 没有使用 AudioContext", rel(synth));
  }
  if (!/createMediaStreamDestination/.test(source)) {
    fail("VI", "MathSynthAudio.ts 缺少 createMediaStreamDestination——无法导出带音轨的视频", rel(synth));
  }

  // 不得引用任何音频文件。
  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    const code = readCode(file);
    if (/\.(mp3|wav|ogg|m4a|aac)["'\s)]/.test(code)) {
      fail("VI", "存在音频文件引用——所有声音必须由 Web Audio 实时合成", rel(file));
    }
  }
}

/* ── 红线 ⑦ · 零中英混排 ─────────────────────────────────────── */

function checkNoMixedLanguage() {
  const renderers = join(WEB, "lib", "viz-courses-renderers.ts");
  if (!existsSync(renderers)) return;
  const source = readCode(renderers);

  // 渲染函数里出现的英文字面量只允许是：
  //   ① 语义键（r.text("act1") 的实参）；
  //   ② 数学记号（O、x、q 之类）。
  // 任何「多个单词、带空格」的自然语言英文都视为硬编码文案。
  const allowed = new Set([
    "O",
    "x",
    "q",
    "n",
    "t",
    "r",
    "x0",
    "x'",
    // 渲染器注册表的键——它们是标识符，不是文案。
    "origin-translation",
    "comfort-geometry",
    "bayes-base-rate",
  ]);
  const literal = /"([^"\n]*)"|'([^'\n]*)'/g;
  let match;
  while ((match = literal.exec(source)) !== null) {
    const text = (match[1] ?? match[2] ?? "").trim();
    if (!text) continue;
    if (allowed.has(text)) continue;
    // import 路径与颜色常量不是文案。
    if (text.startsWith("@/") || text.startsWith("http")) continue;
    if (/^(rgba?|hsla?)\(.+\)$/.test(text)) continue;
    if (text.includes("/")) continue;
    // 语义键：全小写 + 驼峰 + 数字，且不含空格。
    if (!/[\s]/.test(text) && /^[a-z][A-Za-z0-9]*$/.test(text)) continue;
    // 数学表达式里常见的记号。
    if (!/[A-Za-z]{3,}/.test(text)) continue;
    fail(
      "VII",
      `渲染函数里出现硬编码英文「${text}」——画布文案必须走 canvasText 字典`,
      rel(renderers),
    );
  }
}

/* ── 红线 ⑧ · 静态顶级路由 ───────────────────────────────────── */

function checkStaticRoutes() {
  const required = [
    ["app/(workspace)/page.tsx", "/"],
    ["app/(workspace)/map/page.tsx", "/map"],
    ["app/(workspace)/courses/page.tsx", "/courses"],
    ["app/(workspace)/lab/page.tsx", "/lab"],
    ["app/(workspace)/report/page.tsx", "/report"],
  ];
  for (const [r, route] of required) {
    if (!existsSync(join(WEB, r))) {
      fail("VIII", `缺少顶级静态路由 ${route}`, `web/${r}`);
    }
  }

  const labPage = join(WEB, "app", "(workspace)", "lab", "page.tsx");
  if (existsSync(labPage)) {
    const source = readCode(labPage);
    if (!/useSearchParams/.test(source)) {
      fail("VIII", "/lab 未使用 useSearchParams 读取 course 参数", rel(labPage));
    }
    if (!/Suspense/.test(source)) {
      fail("VIII", "/lab 未包在 <Suspense> 中", rel(labPage));
    }
    // 100vh 一屏——不得出现整页纵向滚动。
    if (!/h-full min-h-0/.test(source)) {
      fail("VIII", "/lab 没有锁死 100vh 一屏", rel(labPage));
    }
  }
}

/* ── 红线 ⑨ · 证书闭环 ───────────────────────────────────────── */

function checkCertificateFlow() {
  const progress = join(WEB, "lib", "viz-progress.ts");
  if (!existsSync(progress)) {
    fail("IX", "缺少 viz-progress.ts", "web/lib/viz-progress.ts");
    return;
  }
  const source = readCode(progress);

  for (const field of [
    "videoCompleted",
    "quizPassed",
    "quizScore",
    "completedAt",
    "learnerName",
  ]) {
    if (!source.includes(field)) {
      fail("IX", `viz-progress.ts 没有持久化字段「${field}」`, rel(progress));
    }
  }
  if (!/localStorage/.test(source)) {
    fail("IX", "viz-progress.ts 没有持久化到 localStorage", rel(progress));
  }
  if (!/isFinalCertificateUnlocked/.test(source)) {
    fail("IX", "viz-progress.ts 缺少结课总证书的解锁判定", rel(progress));
  }
  if (!/isVizCoursePassed/.test(source)) {
    fail("IX", "viz-progress.ts 缺少单课通关判定", rel(progress));
  }

  const report = join(WEB, "app", "(workspace)", "report", "page.tsx");
  if (existsSync(report)) {
    const code = readCode(report);
    if (!/isFinalCertificateUnlocked/.test(code)) {
      fail("IX", "/report 没有使用结课总证书解锁判定", rel(report));
    }
    if (!/window\.print\(\)/.test(code)) {
      fail("IX", "/report 缺少打印 / PDF 导出入口", rel(report));
    }
  }
}

/* ── 红线 ⑩ · 静态资源路径带 basePath ────────────────────────── */

function checkStaticPathsUseBasePath() {
  const ALLOWED = [
    /import\s+\w+\s+from\s+["']@\/lib\/static-data["']/,
    /staticUrl\(/,
    /from\s+["']@\/lib\/static-data["']/,
    /from\s+["']@\/lib\/zh-tw["']/,
    /from\s+["']next\//,
    /from\s+["']react/,
    /from\s+["']lucide-react["']/,
    /from\s+["']katex["']/,
    /require\(["']katex["']\)/,
    /from\s+["']@\/lib\/viz-courses["']/,
    /from\s+["']@\/lib\/viz-render["']/,
    /from\s+["']@\/lib\/viz-i18n["']/,
    /from\s+["']@\/lib\/viz-progress["']/,
    /from\s+["']@\/lib\/MathSynthAudio["']/,
    /from\s+["']@\/lib\/cn["']/,
    /from\s+["']@\/lib\/use-bilingual["']/,
    /from\s+["']@\/context\//,
    /from\s+["']@\/data\//,
    // 这些文件内部的静态路径都走自己的 staticFetch 包装。
    /staticFetch(<[^>]*>)?\(/,
    /VIZ_DATA_PATH/,
    // static-data.ts 是 staticUrl 的定义处——它本身就是「带 basePath」的实现。
    /staticUrl\(/,
    // fetchStaticJson / fetchStaticText 内部就是 staticUrl。
    /fetchStatic(Json|Text)(<[^>]*>)?\(/,
  ];

  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    const lines = readCode(file).split("\n");
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (!line.trim()) continue;
      if (ALLOWED.some((a) => a.test(line))) continue;

      // 只查「字符串字面量里的绝对静态路径」，注释里的说明不算。
      const re = /(?<![\w\/])(["'])(\/data\/[^"'\s]+)\1/g;
      let m;
      while ((m = re.exec(line)) !== null) {
        fail(
          "X",
          `静态资源路径「${m[2]}」没有走 staticUrl()——部署到二级路径下会 404`,
          `${rel(file)}:${i + 1}`,
        );
      }
    }
  }
}

/* ── 主流程 ───────────────────────────────────────────────────── */

console.log("┌─────────────────────────────────────────────┐");
console.log("│  OE · 30 秒数学可视化平台强校验             │");
console.log("└─────────────────────────────────────────────┘\n");

const scanned = checkZeroExternalEngines();
console.log(`红线 ①    零外部引擎（geogebra/phet/CDN） ${scanned} 个文件已扫描`);

checkNoGoogleFont();
console.log("红线 ②    零 next/font/google                已检查");

checkNoMp4Dependency();
console.log("红线 ③    零 MP4 播放依赖 · 导出视频可用     已检查");

const count = checkCourseData();
console.log(`红线 ④    短片数据齐备（30s/四幕/三语/3题） ${count} 集已检查`);

checkCanvasTextNotHardcoded();
console.log("红线 ⑤    画布文案零硬编码                   已检查");

checkWebAudioOnly();
console.log("红线 ⑥    Web Audio 实时合成（零音频文件）   已检查");

checkNoMixedLanguage();
console.log("红线 ⑦    零中英混排                         已检查");

checkStaticRoutes();
console.log("红线 ⑧    五条静态顶级路由 + 100vh 一屏     已检查");

checkCertificateFlow();
console.log("红线 ⑨    观影-测验-证书全链路闭环           已检查");

checkStaticPathsUseBasePath();
console.log("红线 ⑩    静态资源路径均带 basePath          已检查");

console.log("");

if (violations.length === 0) {
  console.log("✅ 十条红线全部通过 —— 0 违规。\n");
  process.exit(0);
}

console.log(`❌ 发现 ${violations.length} 条违规：\n`);
const grouped = new Map();
for (const item of violations) {
  const list = grouped.get(item.rule) ?? [];
  list.push(item);
  grouped.set(item.rule, list);
}
for (const [rule, list] of grouped) {
  console.log(`  红线 ${rule} —— ${list.length} 条`);
  for (const item of list.slice(0, 20)) {
    console.log(`    · ${item.detail}`);
    console.log(`      ↳ ${item.where}`);
  }
  if (list.length > 20) {
    console.log(`    … 还有 ${list.length - 20} 条`);
  }
  console.log("");
}
process.exit(1);
