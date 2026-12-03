#!/usr/bin/env node
/**
 * 数学宇宙强校验
 * ==============
 *
 * 十条红线，一条不过就**退出码 1**。
 *
 * .. code-block:: text
 *
 *   ① 0 处旧中文模块 / 0 个 B 站或 YouTube 播放器
 *   ② 0 处毛玻璃 / 0 处半透明文字框
 *   ③ 0 处旧高饱和亮色（亮蓝 / 亮红 / 亮黄）
 *   ④ 四条纯静态顶级路由（/ · /map · /lab · /report · /courses）且 0 死链
 *   ⑤ 240px 牛津海军蓝左栏 + 主舞台 flex-1 一屏锁死
 *   ⑥ **零第三方仿真**：源码里不得残留 geogebra / phet / jsxgraph /
 *      matter-js 之类
 *   ⑦ **零 CDN**：不得引用 jsdelivr / unpkg / cdnjs
 *   ⑧ **零字体联网**：不得出现 next/font/google
 *   ⑨ 三语资产齐备（繁体表进版本库）
 *   ⑩ 静态资源路径均带 basePath
 *
 * ⛔ 校验脚本必须看**真正生效的代码**，而不是文档注释。
 */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** 仓库根目录。 */
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Web 目录。 */
const WEB = join(ROOT, "web");

/** 校验结果。 */
const violations = [];

/**
 * 记一条违规。
 *
 * @param rule 红线编号（罗马数字）
 * @param detail 具体描述
 * @param where 出处（文件 / 路径）
 */
function fail(rule, detail, where) {
  violations.push({ rule, detail, where });
}

/* ──────────────────────────────────────────────────────────────────
 * 公共工具
 * ────────────────────────────────────────────────────────────────── */

/**
 * 剥掉源码里的注释。
 *
 * ⛔ 校验脚本必须看**真正生效的代码**，而不是文档。
 *    否则「本项目避免使用 h-screen + overflow-hidden」这句话本身
 *    就会被判成违规——一个把规则写在注释里的校验器很荒谬。
 */
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

/** 遍历 web 目录下的 tsx / ts / css。 */
function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (
      entry === "node_modules" ||
      entry === ".next" ||
      entry === ".next-build" ||
      entry === "out"
    ) {
      continue;
    }
    const full = join(dir, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts|css)$/.test(entry)) out.push(full);
  }
  return out;
}

/** 读取源码并剥掉注释。 */
function readCode(path) {
  return stripComments(readFileSync(path, "utf8"));
}

/** 相对 web 根的短路径。 */
function rel(path) {
  return path.replace(WEB + "/", "web/");
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ① · 旧模块清零 + 0 外部视频播放器
 * ────────────────────────────────────────────────────────────────── */

/**
 * 旧架构残留清零校验。
 *
 * ⛔ 新宇宙只有数学——中文模块与旧视频源必须**连目录都不存在**，
 *    否则它们会被静态导出顺手带上线。
 */
function checkLegacyPurged() {
  const legacyDirs = [
    "app/(workspace)/learning",
    "app/(workspace)/learn",
    "app/(workspace)/k12",
    "app/(workspace)/hub",
    "app/(workspace)/admin",
    "app/(workspace)/ask",
    "app/(workspace)/plan",
    "app/(workspace)/settings",
    "app/(workspace)/space",
  ];

  for (const r of legacyDirs) {
    if (existsSync(join(WEB, r))) {
      fail("I", `旧模块目录仍然存在：${r}`, `web/${r}`);
    }
  }

  // 旧布局组件必须不存在。
  for (const r of [
    "components/layout/BottomFloatingDock.tsx",
    "components/layout/TopNav.tsx",
    "components/layout/BrandBar.tsx",
    "components/layout/FeaturePage.tsx",
    "components/layout/SplitPane.tsx",
    "components/layout/ChainFilter.tsx",
    "components/profile/ProfileDrawer.tsx",
    "components/ai/KhanmigoCopilot.tsx",
    "components/ai/MainAiPanel.tsx",
  ]) {
    if (existsSync(join(WEB, r))) {
      fail("I", `旧布局/AI 组件仍然存在：${r}`, `web/${r}`);
    }
  }

  // 0 个 B 站 / YouTube 播放器。
  for (const file of walk(WEB)) {
    if (!/\.tsx$/.test(file)) continue;
    const source = readCode(file).toLowerCase();
    for (const token of [
      "player.bilibili.com",
      "bilibili",
      "youtube.com",
      "youtu.be",
    ]) {
      if (source.includes(token)) {
        fail(
          "I",
          `存在外部视频源 ${token}——新宇宙不引入旧视频播放器`,
          rel(file),
        );
      }
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ② · 零毛玻璃 + 零半透明文字框
 * ────────────────────────────────────────────────────────────────── */

/**
 * 半透明文字框的形态。
 *
 * ⛔ 只检查**承载文字的容器**，不检查装饰层。
 *
 * 判定规则：
 *
 * 1. ``bg-white/50`` 这类**带文字的**半透明白底 → 违规；
 * 2. ``backdrop-blur`` + 半透明底 + 文字 → 违规；
 * 3. ``bg-slate-950/60 backdrop-blur-sm`` —— 这是**模态框遮罩**，
 *    规范明确允许（它不承载文字，文字在上面的纯白卡片里）。
 */
function checkNoTranslucentTextBoxes() {
  let checked = 0;

  const translucentBg =
    /bg-(?:white|black|slate-\d+|gray-\d+|\[#?[0-9a-fA-F]{3,8}\])\/\d{1,3}\b/;

  for (const file of walk(WEB)) {
    const source = readCode(file);
    checked += 1;

    // 模态框遮罩——规范明确允许。
    const withoutModals = source.replace(
      /bg-slate-950\/\d{1,3}[^"'\n]*backdrop-blur[^"'\n]*/g,
      "",
    );

    const tagPattern =
      /<(\w+)([^>]*?)className=\{?["']([^"']*)["']\}?([^>]*)>([\s\S]{0,400}?)<\/\1>/g;
    let match;
    while ((match = tagPattern.exec(withoutModals)) !== null) {
      const [, , , className, , children] = match;
      if (!className || !children) continue;
      if (!translucentBg.test(className)) continue;
      // 有实质文字内容？
      const text = children.replace(/<[^>]*>/g, "").trim();
      if (text.length < 2) continue;
      fail(
        "II",
        `半透明文字框：className="${className.trim()}"`,
        rel(file),
      );
    }
  }

  // ── 全站 0 处毛玻璃 ──
  //
  // 毛玻璃强制浏览器每帧重采样背景像素，在低端机上直接掉帧。
  for (const file of walk(WEB)) {
    const source = readCode(file);
    if (/backdrop-blur|backdrop-filter/.test(source)) {
      fail(
        "II",
        "存在毛玻璃（backdrop-blur / backdrop-filter）——应改为 100% 实心底色",
        rel(file),
      );
    }
  }

  return checked;
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ③ · 零高饱和亮色
 * ────────────────────────────────────────────────────────────────── */

/**
 * 高饱和亮色校验。
 *
 * ⛔ 新宇宙的色板是**牛津海军蓝 + 纯白 + 纯画布**：
 *    - ``#0B162C`` 主色（牛津海军蓝）
 *    - ``#0B101A`` 短片画布（暗蓝黑）
 *    - ``#52A9C7`` 短片主色（青蓝）
 *    - ``#D9AA4C`` 短片主色（暖金）
 *    - ``#FFFFFF`` 卡片（100% 实心 + 1px 边框）
 *    - ``#1D4ED8`` 交互蓝（这是**允许**的）
 *
 * 被禁的是**旧高饱和亮蓝 / 亮红 / 亮黄**那一套。
 */
function checkNoHighSaturation() {
  const banned = [
    "#2563eb",
    "#dc2626",
    "#f59e0b",
    "#ef4444",
    "#3b82f6",
    "#b84a39",
    "#d97706",
  ];

  for (const file of walk(WEB)) {
    const source = readCode(file).toLowerCase();
    for (const color of banned) {
      if (source.includes(color)) {
        fail(
          "III",
          `存在旧高饱和色 ${color}——应使用牛津海军蓝色板`,
          rel(file),
        );
      }
    }
  }

  // ── tailwind 高饱和类名 ──
  const bannedTw = [
    "blue-600",
    "blue-700",
    "blue-500",
    "red-500",
    "red-600",
    "amber-500",
    "amber-600",
    "amber-400",
  ];
  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    const source = readCode(file);
    for (const cls of bannedTw) {
      const pattern = new RegExp(
        "(?:text|bg|border|ring|fill|stroke)-" + cls + "(?![\\w-])",
      );
      if (pattern.test(source)) {
        fail(
          "III",
          `存在旧高饱和 tailwind 类名 ${cls}——应使用牛津海军蓝色板`,
          rel(file),
        );
      }
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ④ · 纯静态顶级路由 + 全链路可达
 * ────────────────────────────────────────────────────────────────── */

/**
 * 路由可达性校验。
 *
 * 必须存在且必须是**顶层静态路由**：
 *
 * - ``/``        品牌首页
 * - ``/map``     全课程视觉画廊（唯一可滚动）
 * - ``/courses`` 课程画廊
 * - ``/lab``     30 秒短片学习页（``?course=<id>``）
 * - ``/report``  学习凭证与证书
 *
 * ⛔ 深层动态路由在 GitHub Pages 的子路径部署下会 404——必须不存在。
 */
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
      fail("IV", `缺少顶级静态路由 ${route}`, `web/${r}`);
    }
  }

  // ── 深层动态路由必须不存在 ──
  for (const r of [
    "app/(workspace)/learning",
    "app/(workspace)/hub",
  ]) {
    if (existsSync(join(WEB, r))) {
      fail(
        "IV",
        `深层动态路由 ${r} 仍然存在——子路径部署会 404`,
        `web/${r}`,
      );
    }
  }

  // ── /lab 必须用查询参数驱动 ──
  const labPage = join(WEB, "app", "(workspace)", "lab", "page.tsx");
  if (existsSync(labPage)) {
    const source = readCode(labPage);
    if (!/useSearchParams/.test(source)) {
      fail(
        "IV",
        "/lab 未使用 useSearchParams 读取 course 参数",
        "web/app/(workspace)/lab/page.tsx",
      );
    }
    if (!/Suspense/.test(source)) {
      fail(
        "IV",
        "/lab 未包在 <Suspense> 中",
        "web/app/(workspace)/lab/page.tsx",
      );
    }
  }

  // ── /map 必须允许自由漫游（唯一例外） ──
  //
  // 学习链路的思维导图画布从左向右生长，所以它是全站**唯一**允许
  // 自由漫游的区域。
  //
  // ⛔ 2026-12 改版：思维导图从「横向滚动」升级为**拖拽平移 + 缩放**，
  //    所以不再要求 ``overflow-x-auto``——现在要求它有
  //    **画布平移（translate）** 与**缩放（scale）** 两套机制。
  {
    const file = join(WEB, "components/LearningPathMap.tsx");
    if (existsSync(file)) {
      const source = readCode(file);
      if (!/translate\(/.test(source) || !/scale\(/.test(source)) {
        fail(
          "IV",
          "components/LearningPathMap.tsx 必须支持画布平移与缩放——/map 是全站唯一可自由漫游的区域",
          "web/components/LearningPathMap.tsx",
        );
      }
    }
  }

  // ── 全站不得写死原生 <a href="/..."> 绝对路径 ──
  for (const file of walk(WEB)) {
    if (!/\.tsx$/.test(file)) continue;
    const source = readCode(file);
    const raw = /<a\s[^>]*href=["'](?:\/|https?:\/\/)/g;
    let match;
    while ((match = raw.exec(source)) !== null) {
      fail(
        "IV",
        `原生 <a href="${match[1]}"> 绝对路径——必须用 Next.js Link`,
        rel(file),
      );
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ⑤ · 240px 牛津海军蓝左栏 + 一屏锁死
 * ────────────────────────────────────────────────────────────────── */

/**
 * 布局契约校验。
 *
 * - ``AppShell`` 必须锁死 ``h-screen w-screen overflow-hidden``，
 *   并且左侧挂 ``WorkspaceSidebar``、右侧是 ``flex-1``；
 * - ``WorkspaceSidebar`` 必须是 ``w-60``（240px）且底色 ``#0B162C``；
 * - 旧的底部悬浮岛 / 顶部栏必须不存在。
 */
function checkLayoutContract() {
  const shell = join(WEB, "components", "layout", "AppShell.tsx");
  if (!existsSync(shell)) {
    fail("V", "缺少 AppShell.tsx", "web/components/layout/AppShell.tsx");
    return;
  }
  const shellCode = readCode(shell);

  if (!/h-screen/.test(shellCode) || !/w-screen/.test(shellCode)) {
    fail("V", "AppShell 未锁死 h-screen w-screen", rel(shell));
  }
  if (!/overflow-hidden/.test(shellCode)) {
    fail("V", "AppShell 未锁死 overflow-hidden", rel(shell));
  }
  if (!/WorkspaceSidebar/.test(shellCode)) {
    fail("V", "AppShell 没有挂 WorkspaceSidebar", rel(shell));
  }
  if (!/flex-1/.test(shellCode)) {
    fail("V", "AppShell 主舞台不是 flex-1", rel(shell));
  }

  const sidebar = join(WEB, "components", "layout", "WorkspaceSidebar.tsx");
  if (!existsSync(sidebar)) {
    fail("V", "缺少 WorkspaceSidebar.tsx", "web/components/layout/WorkspaceSidebar.tsx");
    return;
  }
  const sidebarCode = readCode(sidebar);
  if (!/w-60/.test(sidebarCode)) {
    fail("V", "WorkspaceSidebar 宽度不是 240px（w-60）", rel(sidebar));
  }
  if (!/#0B162C/.test(sidebarCode)) {
    fail("V", "WorkspaceSidebar 底色不是 #0B162C", rel(sidebar));
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ⑥ · 零第三方仿真
 * ────────────────────────────────────────────────────────────────── */

/**
 * 第三方仿真引擎清零校验。
 *
 * ⛔ 30 秒短片平台的一切画面都是 Canvas 2D 代码渲染——任何第三方
 *    仿真引擎（GeoGebra / PhET / jsxgraph / matter-js）都是架构性
 *    倒退：它们会带来外部脚本超时、iframe 沙箱问题与不可控的加载失败。
 */
function checkZeroThirdPartyEngines() {
  const banned = ["geogebra", "deployggb", "phet", "jsxgraph", "matter-js"];

  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    const source = readCode(file).toLowerCase();
    for (const token of banned) {
      if (source.includes(token)) {
        fail(
          "VI",
          `存在第三方仿真引擎「${token}」——短片必须 100% 本地代码渲染`,
          rel(file),
        );
      }
    }
  }

  // package.json 里也不能再声明这些依赖。
  const pkgPath = join(WEB, "package.json");
  if (existsSync(pkgPath)) {
    const pkg = readFileSync(pkgPath, "utf8").toLowerCase();
    for (const token of banned) {
      if (pkg.includes(`"${token}"`)) {
        fail(
          "VI",
          `package.json 里仍然依赖「${token}」`,
          "web/package.json",
        );
      }
    }
  }

  // 0 个 iframe。
  for (const file of walk(WEB)) {
    if (!/\.tsx$/.test(file)) continue;
    const source = readCode(file);
    if (/<iframe/i.test(source)) {
      fail("VI", "存在 iframe——短片平台不引入任何外部框架", rel(file));
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ⑦ · 零 CDN
 * ────────────────────────────────────────────────────────────────── */

/**
 * CDN 清零校验。
 *
 * ⛔ CDN 是「构建能过、线上白屏」的经典来源。字体、KaTeX、图标
 *    全部走本地依赖或系统字体栈。
 */
function checkZeroCdn() {
  const banned = [
    "cdn.jsdelivr.net",
    "unpkg.com",
    "cdnjs.cloudflare.com",
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "esm.sh",
    "skypack.dev",
  ];

  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts|css)$/.test(file)) continue;
    const source = readCode(file).toLowerCase();
    for (const token of banned) {
      if (source.includes(token)) {
        fail("VII", `存在 CDN 引用「${token}」——必须全部本地化`, rel(file));
      }
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ⑧ · 零字体联网
 * ────────────────────────────────────────────────────────────────── */

/**
 * ``next/font/google`` 校验。
 *
 * ⛔ 它在构建期联网拉字体——本地离线构建会**卡死**在编译阶段。
 */
function checkNoGoogleFont() {
  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    const source = readCode(file);
    if (/next\/font\/google/.test(source)) {
      fail("VIII", "存在 next/font/google——构建期会联网拉字体并可能卡死", rel(file));
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ⑨ · 三语资产齐备
 * ────────────────────────────────────────────────────────────────── */

/**
 * 繁体模式依赖的字符转换表必须**已进版本库**。
 *
 * 为什么这是独立的一条红线
 * ----------------------
 *
 * ``s2t-chars.json`` 由 ``scripts/build-s2t-table.mjs`` 用 Python +
 * OpenCC 生成。CI 环境没有 opencc、pip 也装不上，所以**没法在构建期
 * 现场生成**——它必须提交进仓库。
 *
 * 它的失败模式极其阴险：``.gitignore`` 里 ``web/public/data/*`` 把
 * 整个目录排除了，只对 ``math-taxonomy.json`` 开了白名单。转换表就这么
 * 被误伤。结果是线上 ``/data/s2t-chars.json`` 返回 404，
 * 而**页面不会报错**——``toTraditional()`` 拿到空表就原样返回，
 * 繁体模式安静地退化成简体。
 */
function checkBilingualAssets() {
  const S2T_FILE = join(WEB, "public", "data", "s2t-chars.json");
  if (!existsSync(S2T_FILE)) {
    fail(
      "IX",
      "缺少简繁转换表——繁体模式会静默退化成简体",
      "web/public/data/s2t-chars.json",
    );
    return;
  }

  let table;
  try {
    table = JSON.parse(readFileSync(S2T_FILE, "utf8"));
  } catch (error) {
    fail("IX", `简繁转换表不是合法 JSON：${error.message}`, rel(S2T_FILE));
    return;
  }

  const count = Object.keys(table).length;
  if (count < 1000) {
    fail(
      "IX",
      `简繁转换表只有 ${count} 条——预期 1000 条以上`,
      "web/public/data/s2t-chars.json",
    );
    return;
  }

  // 抽查几个高频字，确认映射是真的（而不是空壳占位）。
  const SPOT_CHECKS = { 学: "學", 数: "數", 长: "長", 点: "點" };
  for (const [simplified, traditional] of Object.entries(SPOT_CHECKS)) {
    if (table[simplified] !== traditional) {
      fail(
        "IX",
        `简繁转换表抽查未通过：「${simplified}」应为「${traditional}」，实际为「${table[simplified] ?? "未定义"}」`,
        "web/public/data/s2t-chars.json",
      );
      return;
    }
  }

  // 课程清单也必须进版本库。
  const COURSE_FILE = join(WEB, "data", "courses-manifest.json");
  if (!existsSync(COURSE_FILE)) {
    fail("IX", "缺少课程清单文件", "web/data/courses-manifest.json");
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 红线 ⑩ · 静态资源路径均带 basePath
 * ────────────────────────────────────────────────────────────────── */

/**
 * 静态资源路径必须走 ``staticUrl()``。
 *
 * 站点部署在 GitHub Pages 的**二级路径**下（``/open-education-learning-platform``），
 * 写死 ``/data/xxx.json`` 会 404。
 */
function checkStaticPathsUseBasePath() {
  const ALLOWED = [
    /import\s+\w+\s+from\s+["']@\/lib\/static-data["']/,
    /staticUrl\(/,
    /staticFetch(<[^>]*>)?\(/,
    /fetchStatic(Json|Text)(<[^>]*>)?\(/,
    /from\s+["']@\/lib\/static-data["']/,
    // 路径常量本身——真正的取值发生在 staticUrl() 调用处。
    /VIZ_DATA_PATH/,
    /staticFetch(<[^>]*>)?\(/,
    /fetchStatic(Json|Text)(<[^>]*>)?\(/,
    /from\s+["']next\//,
    /from\s+["']react/,
    /from\s+["']lucide-react["']/,
    /from\s+["']katex["']/,
    /from\s+["']@\/lib\//,
    /from\s+["']@\/context\//,
    /from\s+["']@\/data\//,
  ];

  for (const file of walk(WEB)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    const lines = readCode(file).split("\n");
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (!line.trim()) continue;
      if (ALLOWED.some((a) => a.test(line))) continue;

      const re = /(?<![\w/])(["'])(\/data\/[^"'\s]+)\1/g;
      let m;
      re.lastIndex = 0;
      while ((m = re.exec(line)) !== null) {
        fail(
          "X",
          `静态资源路径「${m[2]}」没有走 staticUrl()——` +
            "部署到 GitHub Pages 二级路径下会 404",
          `${rel(file)}:${i + 1}`,
        );
      }
    }
  }
}

/* ──────────────────────────────────────────────────────────────────
 * 主流程
 * ────────────────────────────────────────────────────────────────── */

console.log("┌─────────────────────────────────────────────┐");
console.log("│  OE · 数学宇宙强校验                        │");
console.log("└─────────────────────────────────────────────┘\n");

checkLegacyPurged();
console.log("红线 ①    旧模块清零 + 0 视频源        已检查");

const fileCount = checkNoTranslucentTextBoxes();
console.log(`红线 ②    零毛玻璃 + 零半透明文字框    ${fileCount} 个文件已扫描`);

checkNoHighSaturation();
console.log("红线 ③    零旧高饱和色                 已检查");

checkStaticRoutes();
console.log("红线 ④    五条纯静态路由 + 全链路可达  已检查");

checkLayoutContract();
console.log("红线 ⑤    240px 海军蓝左栏 + 一屏锁死  已检查");

checkZeroThirdPartyEngines();
console.log("红线 ⑥    零第三方仿真 · 零 iframe     已检查");

checkZeroCdn();
console.log("红线 ⑦    零 CDN                       已检查");

checkNoGoogleFont();
console.log("红线 ⑧    零 next/font/google          已检查");

checkBilingualAssets();
console.log("红线 ⑨    三语资产齐备（繁体表进库）  已检查");

checkStaticPathsUseBasePath();
console.log("红线 ⑩    静态资源路径均带 basePath    已检查");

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
