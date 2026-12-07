/**
 * 全局品牌信息
 * =============
 *
 * 所有页面标题、侧边栏标识、页脚文案都从这里取值——改一处即可全局生效。
 *
 * 品牌定位
 * --------
 *
 * **开放教育学习平台**
 * （Open Education Learning Platform）
 *
 * 服务对象是**全球海外华人**——覆盖东亚、东南亚、北美、欧洲、澳新
 * 等大区。所以品牌名必须同时给到**中文归属感**与**国际可读性**：
 *
 * * 「开放教育学习平台」——把**开放教育资源**这件事说清楚。中文
 *   世界对「开放课程 / 开放大学」有天然亲近感，一听就知道是「学得
 *   到的公开课」；
 * * 「Open Education Learning Platform」——英文世界直接可读，不需
 *   要解释；「Open」既指开放教育资源，也指面向全球开放；
 * * 「深圳后海总部」——把**物理锚点**说清楚。海外用户搜「后海」
 *   能定位到我们，而「后海」本身就是一个具体的、真实的、科技聚集
 *   的地方——它让品牌有根。
 *
 * 英文名用 ``Houhai`` 而不是 ``Hou Hai``——深圳的官方英文地名写法
 * 是连写的，跟 Shenzhen 一样。写成 ``Hou Hai`` 会显得像音译。
 */

/** 产品全名（中文）。 */
export const PLATFORM_NAME = "开放教育学习平台";

/** 侧边栏与紧凑位置使用的短名。 */
export const PLATFORM_SHORT_NAME = "开放教育";

/** 英文全名。 */
export const PLATFORM_NAME_EN = "Open Education Learning Platform";

/** 总部标识——中文。 */
export const HQ_LABEL = "深圳后海总部";

/** 总部标识——英文。 */
export const HQ_LABEL_EN = "Houhai HQ, Shenzhen";

/** 一句话定位。 */
export const PLATFORM_TAGLINE = "连接全球华人的终身学习家园";

/** 一句话定位（英文）。 */
export const PLATFORM_TAGLINE_EN = "A lifelong learning hub for global Chinese";

/**
 * 顶栏品牌条——主副标题。
 *
 * 用 ``·`` 分隔而不是 ``|``：竖线在深蓝底上会切出一道视觉上的
 * 硬边，而间隔号只留一个呼吸的间隙——它读起来是「一句话」而不是
 * 「两个标签」。
 */
export const BRAND_SUBTITLE = `${HQ_LABEL} | ${PLATFORM_NAME_EN} · ${HQ_LABEL_EN}`;

/** 页脚品牌栏文案。 */
export const FOOTER_BRAND =
  "开放教育学习平台（深圳后海总部） · 连接全球华人的终身学习家园 | Open Education Learning Platform";

/** 页脚品牌栏文案（英文）。 */
export const FOOTER_BRAND_EN =
  "Open Education Learning Platform (Houhai HQ, Shenzhen) · A lifelong learning hub for global Chinese";

/** 页脚 / 关于面板的一句话描述。 */
export const PLATFORM_DESCRIPTION =
  "汇聚全球顶尖高校的公开课，为海外华人提供流媒体式的自学闭环：视频、时间戳知识节点与 AI 助教伴读。";

/**
 * 核心理念标语（中文简体）。
 *
 * ⛔ **破折号后的「大家」是重点**——它承载「全球华人同为一个
 *    脑袋」的「大咖 / 大师」气度。渲染层会把这一段单独抽出，
 *    用主色 + 微增字重做克制强调。
 */
export const BRAND_TAGLINE_ZH_CN = "天下华人皆一家——大家";

/** 核心理念标语（中文繁体）。 */
export const BRAND_TAGLINE_ZH_TW = "天下華人皆一家——大家";

/** 核心理念标语（英文）。 */
export const BRAND_TAGLINE_EN = "Global Chinese is one mind. — Master mind";

/**
 * 站点元信息（供 layout.tsx 使用）。
 *
 * ⛔ 标题固定为 ``CLASSIQUE® · Open Education``——主品牌在前，
 *    教育理念在后。所有语言下都一致：品牌名是注册商标，理念是
 *    英文大写标识。
 *
 * ⛔ 描述用**核心理念标语**——它是全站唯一的一句主张，
 *    浏览器标签页与搜索结果里都应该看到它。
 */
export const PLATFORM_METADATA = {
  title: "CLASSIQUE® · Open Education",
  description: BRAND_TAGLINE_ZH_CN,
} as const;

/**
 * 品牌层级
 * =========
 *
 * 四层品牌架构——主品牌、教育理念、核心描述、发起团队（品牌署名）。
 * 页面各处都从这里取值，改一处即可全局生效。
 */

/** 主品牌（注册商标）。所有语言下固定。 */
export const BRAND_MAIN = "CLASSIQUE®";

/** 教育理念。所有语言下保留英文大写标识。 */
export const BRAND_PHILOSOPHY = "OPEN EDUCATION";

/** 发起团队 · 品牌署名（中文简体）。 */
export const BRAND_TEAM_ZH_CN = "DreamClass 梦想课堂";

/** 发起团队 · 品牌署名（中文繁体）。 */
export const BRAND_TEAM_ZH_TW = "DreamClass 夢想課堂";

/** 发起团队 · 品牌署名（英文）。 */
export const BRAND_TEAM_EN = "DreamClass";
