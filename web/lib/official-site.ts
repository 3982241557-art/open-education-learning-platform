/**
 * 官网（dreamclass.cn）链接常量
 * =============================
 *
 * ⛔ **为什么需要它**
 * ------------------
 *
 * 本项目作为**子栏目**部署在 ``https://dreamclass.cn/classique/`` 下。
 * 在这个项目里写 ``href="/"`` 会被 Next 的 ``basePath`` 自动带到
 * ``/classique/``——指向**自己**，而不是官网首页。
 *
 * 想回官网首页，必须写**绝对地址** ``https://dreamclass.cn/``。
 *
 * 这里把官网地址集中成一个常量，避免到处散落硬编码字符串——
 * 官网域名一改，只需改这一处。
 */

/**
 * 官网首页的**绝对地址**。
 *
 * ⛔ **必须带结尾斜杠**——这样从 ``/classique/`` 点过去时，浏览器
 *    不会先请求 ``https://dreamclass.cn`` 再被 301 到 ``/``。
 */
export const OFFICIAL_SITE_URL = "https://dreamclass.cn/";

/**
 * 官网「数学」子栏目的**绝对地址**。
 *
 * 本项目自己的首页——用它做「返回官网」的对照入口时是多余的，
 * 留着是因为官网可能需要引用（也方便将来做跨站跳转）。
 */
export const OFFICIAL_SITE_MATH_URL = "https://dreamclass.cn/classique/";
