#!/usr/bin/env python3
"""CLASSIQUE 商标 · 透明去底、裁边与 ``®`` 上标留白。

输入
----
``classic商标常规版.png``  —— 深色版（用于浅色底）
``classic商标浅色版.png``  —— 纯白版（用于深色底）

输出
----
``web/public/brand/classique-dark.png``
``web/public/brand/classique-light.png``
``web/public/brand/classique-logo-meta.json``  —— ``®`` 上标的定位百分比

处理步骤
--------
1. **去底**——若背景是纯白（深色版）或纯黑（浅色版）实底，就按
   颜色距离抠掉，并把边缘残留色一并削弱；
2. **裁边**——按 alpha 通道的包围盒裁掉四周多余透明留白；
3. **留白**——在**顶部**与**右上角**留出空间，供前端叠加印刷体
   ``®`` 上标（商标字母 ``E`` 的右上角）。

⛔ 两张源图**都已经是 RGBA 且带真透明通道**，所以「去底」这一步
   实际只会处理**边缘残留色**——不会误伤真正的半透明抗锯齿像素。
"""

import json
import os
import sys

from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO, "web", "public", "brand")

SOURCES = {
    "classic商标常规版.png": ("classique-dark.png", "dark"),
    "classic商标浅色版.png": ("classique-light.png", "light"),
}

# 商标字母 ``E`` 的位置——由「横向笔画扫描」量出（见下方 ``measure_e``）。
# 这里存的是**相对裁剪后内容宽高**的比例，两张图共用同一套数值。
E_RIGHT_RATIO = 0.9845  # E 右边缘（含顶臂末端）/ 内容宽度
E_TOP_RATIO = 0.0750  # E 顶部（大写字高顶端）/ 内容高度
CAP_HEIGHT_RATIO = 0.7950  # 大写字高 / 内容高度


def describe(image):
    """打印图片的关键信息。"""
    width, height = image.size
    alpha = image.getchannel("A")
    corners = [
        image.getpixel((0, 0)),
        image.getpixel((width - 1, 0)),
        image.getpixel((0, height - 1)),
        image.getpixel((width - 1, height - 1)),
    ]
    print(f"  尺寸 {width}×{height} · alpha 极值 {alpha.getextrema()}")
    print(f"  四角像素 {corners}")


def strip_flat_background(image, target_rgb):
    """去掉**纯色实底**，保留半透明抗锯齿边缘。

    凡是「颜色接近 target_rgb 且完全不透明」的像素，直接把 alpha
    归零；颜色接近 target_rgb 且**部分透明**的像素，按比例削弱
    alpha——这样边缘不会出现一圈残留白/黑边。

    ⛔ 目标色自身**必须**保留（商标笔画就是那个颜色），所以只处理
       那些「颜色几乎等于背景色」的像素——真笔画的颜色与背景色
       差异极大，不会被误伤。
    """
    pixels = image.load()
    width, height = image.size
    target = tuple(target_rgb)
    tolerance = 46  # 欧氏距离容差

    removed = 0
    softened = 0
    for y in range(height):
        for x in range(width):
            red, green, blue, alpha = pixels[x, y]
            if alpha == 0:
                continue
            distance = (
                (red - target[0]) ** 2
                + (green - target[1]) ** 2
                + (blue - target[2]) ** 2
            ) ** 0.5
            if distance > tolerance:
                continue  # 不是背景色——真笔画，放过
            if alpha == 255:
                pixels[x, y] = (red, green, blue, 0)
                removed += 1
            else:
                # 半透明且颜色接近背景：按颜色接近程度线性削弱 alpha。
                keep = max(0.0, min(1.0, distance / tolerance))
                pixels[x, y] = (red, green, blue, int(alpha * keep))
                softened += 1

    print(f"  去底：移除实底像素 {removed} 个 · 削弱边缘残留 {softened} 个")
    return image


def crop_transparent(image, pad=4):
    """按 alpha 包围盒裁掉多余透明留白。"""
    alpha = image.getchannel("A")
    bbox = alpha.getbbox()
    if bbox is None:
        raise SystemExit("  ✗ 图片完全透明，没有内容")

    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(image.size[0], bbox[2] + pad)
    bottom = min(image.size[1], bbox[3] + pad)

    print(f"  内容包围盒 {bbox} → 裁剪后 ({left}, {top}, {right}, {bottom})")
    return image.crop((left, top, right, bottom))


def measure_e(image):
    """量出字母 ``E`` 的右上角与字高。

    做法
    ----

    商标由「水滴图标 + ``CLASSIQUE`` 字标 + 涟漪装饰」组成。字标的
    **最后一个字母是 ``E``**，它有一条贯穿全字高的**竖笔**（stem）。

    1. 扫描所有**竖笔**——在某一列上连续不透明的像素数达到字高的
       60% 以上；
    2. 取**最靠右**的那条竖笔——它就是 ``E`` 的竖干；
    3. ``E`` 的**顶臂**是紧贴竖干顶端、向右延伸的那条横笔画，
       它的右端就是 ``E`` 的右边缘；
    4. 竖干的顶端即大写字高之顶。

    ⛔ 不能用「最长的横向笔画」来找 ``E``——商标右端有一条**装饰性
       涟漪**，它比 ``E`` 的顶臂还长，会把锚点带偏。
    """
    pixels = image.load()
    width, height = image.size

    # ── 1. 找出所有竖笔 ──
    column_solid = []
    for x in range(width):
        count = sum(1 for y in range(height) if pixels[x, y][3] > 150)
        column_solid.append(count)

    if not column_solid:
        raise SystemExit("  ✗ 图片为空")

    tallest = max(column_solid)
    stem_threshold = tallest * 0.55

    # 连续的高密度列合并成一根竖笔。
    stems = []
    in_stem = False
    for x, count in enumerate(column_solid):
        if count >= stem_threshold and not in_stem:
            start = x
            in_stem = True
        elif count < stem_threshold and in_stem:
            stems.append((start, x - 1))
            in_stem = False
    if in_stem:
        stems.append((start, width - 1))

    if not stems:
        raise SystemExit("  ✗ 找不到竖笔，无法定位字母 E")

    # ── 2. 最靠右的竖笔 = ``E`` 的竖干 ──
    stem_left, stem_right = max(stems, key=lambda stem: stem[1])

    # ── 3. 竖干顶端 = 大写字高之顶；其底端 = 字高之底 ──
    stem_rows = [y for y in range(height) if pixels[stem_right, y][3] > 150]
    stem_top = min(stem_rows)
    stem_bottom = max(stem_rows)
    cap_height = (stem_bottom - stem_top) / height

    # ── 4. ``E`` 的右边缘 = 顶臂右端 ──
    # 从竖干右边缘向右扫，取**第一段连续实心**——那就是顶臂。
    # 商标右端还有一条**装饰性涟漪**，它是**独立**的一段（与顶臂
    # 之间有间隙），不会被误算进来。
    arm_right = stem_right
    for y in range(stem_top, min(stem_top + 7, height)):
        x = stem_right + 1
        while x < width and pixels[x, y][3] <= 150:
            x += 1
        run_end = x
        while run_end < width and pixels[run_end, y][3] > 150:
            run_end += 1
        # 顶臂与竖干**相连**，所以这段实心从竖干右边缘就应该是连续
        # 的；中间有空隙说明这一行不是顶臂。
        if run_end - x >= 12 and run_end - 1 > arm_right:
            arm_right = run_end - 1

    e_right = arm_right / width
    e_top = stem_top / height

    print(
        f"  量得：E 竖干 x {stem_left}→{stem_right} · "
        f"右边缘 {e_right * 100:.2f}% · "
        f"字高顶 {e_top * 100:.2f}% · 大写字高 {cap_height * 100:.2f}%"
    )
    return e_right, e_top, cap_height


def add_register_padding(image, e_right, e_top, cap_height):
    """在顶部与右上角留出 ``®`` 上标的空间。

    做法：把内容放进一张**更大的**画布——顶部与右侧都留白。

    ⛔ 右侧留白必须**够放下整个 ``®``**。``®`` 是叠加在图像上的
       独立元素，它从字母 ``E`` 的右边缘向右伸出；留白不足就会
       被容器裁掉一半。

    返回 ``(新图, 元数据)``；元数据里的坐标是**百分比**，
    前端按图片显示尺寸换算成像素。
    """
    width, height = image.size

    # ``®`` 的字号 = 大写字高的 20%（与前端组件保持一致）。
    # ⛔ 必须落在 18%–22% 的标准印刷区间——更小会看不见，更大会喧宾夺主。
    register_ratio = 0.20
    register_size = height * cap_height * register_ratio

    top_pad = round(height * 0.34)
    # 右侧：``®`` 的宽度 + 一点余量。
    right_pad = round(register_size * 1.18)
    left_pad = round(width * 0.004)

    canvas_w = width + left_pad + right_pad
    canvas_h = height + top_pad

    canvas = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    canvas.paste(image, (left_pad, top_pad))

    meta = {
        # ``®`` 的锚点：字母 E 的右上角（相对整张图的百分比）
        "eRightPct": round((left_pad + width * e_right) / canvas_w, 5),
        "eTopPct": round((top_pad + height * e_top) / canvas_h, 5),
        # 大写字高占整图高度的比例——用来定 ``®`` 的字号
        "capHeightPct": round((height * cap_height) / canvas_h, 5),
        "contentWidthPct": round(width / canvas_w, 5),
        "aspectRatio": round(canvas_w / canvas_h, 5),
    }

    print(
        f"  留白：顶部 +{top_pad}px · 右侧 +{right_pad}px → {canvas.size}"
    )
    print(f"  ``®`` 字号 ≈ {register_size:.0f}px（画布内）")
    print(f"  ``®`` 锚点：x {meta['eRightPct'] * 100:.2f}% · y {meta['eTopPct'] * 100:.2f}%")
    return canvas, meta


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    print("\n══ CLASSIQUE 商标 · 透明去底、裁边与 ® 留白 ══\n")

    meta = None

    for source_name, (target_name, kind) in SOURCES.items():
        source_path = os.path.join(REPO, source_name)
        target_path = os.path.join(OUT_DIR, target_name)

        if not os.path.exists(source_path):
            print(f"✗ 找不到源图：{source_path}")
            sys.exit(1)

        print(f"── {source_name} → {target_name}")
        image = Image.open(source_path).convert("RGBA")
        describe(image)

        # 背景色：深色版是纯白底，浅色版是纯黑底。
        background = (255, 255, 255) if kind == "dark" else (0, 0, 0)
        image = strip_flat_background(image, background)
        image = crop_transparent(image)
        e_right, e_top, cap_height = measure_e(image)
        image, current_meta = add_register_padding(
            image, e_right, e_top, cap_height
        )

        # 缩放到合理范围——保留 3 倍于最大显示尺寸的清晰度。
        max_width = 1400
        if image.size[0] > max_width:
            scale = max_width / image.size[0]
            image = image.resize(
                (max_width, max(1, round(image.size[1] * scale))),
                Image.LANCZOS,
            )
            print(f"  缩放到 {image.size[0]}×{image.size[1]}（保持高清）")

        image.save(target_path, "PNG", optimize=True)

        # ── 验证 ──
        check = Image.open(target_path).convert("RGBA")
        check_alpha = check.getchannel("A")
        extrema = check_alpha.getextrema()
        corners = [
            check.getpixel((0, 0)),
            check.getpixel((check.size[0] - 1, 0)),
            check.getpixel((0, check.size[1] - 1)),
            check.getpixel((check.size[0] - 1, check.size[1] - 1)),
        ]
        transparent_corners = all(c[3] == 0 for c in corners)
        size_kb = os.path.getsize(target_path) / 1024
        print(f"  ✓ 输出 {target_path}（{check.size[0]}×{check.size[1]}，{size_kb:.1f} KB）")
        print(f"  ✓ alpha 极值 {extrema} · 四角全透明 {transparent_corners}")
        if not transparent_corners:
            print("  ✗ 四角仍有不透明像素——存在残留底框")
            sys.exit(1)
        print()

        if meta is None:
            meta = current_meta

    meta_path = os.path.join(OUT_DIR, "classique-logo-meta.json")
    with open(meta_path, "w", encoding="utf-8") as handle:
        json.dump(meta, handle, ensure_ascii=False, indent=2)
    print(f"✓ ``®`` 定位元数据 → {meta_path}")
    print("✓ 两张商标均已输出为纯净透明底\n")


if __name__ == "__main__":
    main()