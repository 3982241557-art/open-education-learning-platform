#!/usr/bin/env python3
"""CLASSIQUE 商标 · 裁净透明边 + 量出 ``®`` 锚点。

输入
----
``web/public/brand/classique-dark.png``  —— 深色版（用于浅色底）
``web/public/brand/classique-light.png`` —— 纯白版（用于深色底）

输出
----
两张 PNG **原地裁净**——按 alpha 通道的包围盒裁掉四周多余透明
留白，让图片右边缘紧贴字母 ``E`` 末端，彻底消除 ``®`` 飘在远处
的问题。

同时重写 ``web/public/brand/classique-logo-meta.json``，给出
``®`` 的锚点百分比与水滴圆珠的视觉直径比例，供前端矢量 ``®``
精确定位。

量法
----
1. **内容包围盒**——alpha > 8 的最小外接矩形；
2. **水滴圆珠直径**——左侧水滴图标顶部那颗独立圆珠的直径，
   它就是 ``®`` 要对齐的视觉直径；
3. **字母 ``E`` 的右上肩**——``E`` 竖干顶端与顶臂右端的交点。

⛔ 裁边后 ``E`` 的右边缘就落在图片右边缘上，``®`` 从那里直接
   向右延伸即可。
"""

import json
import os
import sys

from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO, "web", "public", "brand")

TARGETS = ["classique-dark.png", "classique-light.png"]

# alpha 超过这个值才算「有内容」——抗锯齿的最外圈噪声不算。
ALPHA_SOLID = 8


def content_bbox(image):
    """返回内容包围盒 (left, top, right, bottom)。"""
    alpha = image.getchannel("A")
    mask = alpha.point(lambda value: 255 if value > ALPHA_SOLID else 0)
    bbox = mask.getbbox()
    if bbox is None:
        raise SystemExit("  ✗ 图片完全透明，没有内容")
    return bbox


def column_gaps(image, min_gap=3):
    """找出全透明的列区间——用来切分水滴图标与字标。"""
    pixels = image.load()
    width, height = image.size
    counts = [
        sum(1 for y in range(height) if pixels[x, y][3] > ALPHA_SOLID)
        for x in range(width)
    ]
    gaps = []
    start = None
    for x, count in enumerate(counts):
        if count == 0:
            if start is None:
                start = x
        elif start is not None:
            if x - start >= min_gap:
                gaps.append((start, x - 1))
            start = None
    if start is not None and width - start >= min_gap:
        gaps.append((start, width - 1))
    return gaps


def measure_droplet_bead(image, droplet_span):
    """量出左侧水滴图标**圆珠**的直径。

    ⛔ 这是 ``®`` 要对齐的**视觉直径**——「与水滴等大」。

    商标左侧的水滴图标由**上下两颗水滴**组成，中间是横向涟漪。
    每颗水滴的**圆形头部**就是用户所说的「圆珠」，它的直径才是
    ``®`` 要对齐的尺寸。

    做法
    ----

    从图标**最顶端**逐行向下量实心段宽度，维护「到目前为止的最大
    宽度」。一旦某行的宽度**塌缩到当前最大值的 20% 以下**，说明
    这一颗水滴已经收尾、下面换成了别的图形——立刻停止。

    记录下来的最大宽度就是**圆珠直径**。

    ⛔ 不能直接取「整列最宽的实心行」——图标中段那道横贯全宽的
       涟漪更宽，会把圆珠直径严重高估。
    """
    pixels = image.load()
    width, height = image.size
    x0, x1 = droplet_span

    # 图标自身的纵向范围。
    rows = [
        y
        for y in range(height)
        if any(pixels[x, y][3] > ALPHA_SOLID for x in range(x0, x1 + 1))
    ]
    if not rows:
        raise SystemExit("  ✗ 水滴图标区域没有内容")
    icon_top, icon_bottom = min(rows), max(rows)

    best = 0
    for y in range(icon_top, icon_bottom + 1):
        run = 0
        longest = 0
        for x in range(x0, x1 + 1):
            if pixels[x, y][3] > ALPHA_SOLID:
                run += 1
                longest = max(longest, run)
            else:
                run = 0
        # 宽度塌缩——这颗水滴已经收尾，下面是别的图形。
        if best and longest < best * 0.2:
            break
        best = max(best, longest)

    return best


def measure_e_shoulder(image, wordmark_span):
    """量出字母 ``E`` 竖干顶端与顶臂右端。

    做法与旧脚本一致：找最靠右的**贯穿字高的竖笔**，那正是 ``E``
    的竖干；顶臂是紧贴竖干顶端向右延伸的那条横笔画。
    """
    pixels = image.load()
    width, height = image.size
    x0, x1 = wordmark_span

    column_solid = []
    for x in range(x0, x1 + 1):
        column_solid.append(
            sum(1 for y in range(height) if pixels[x, y][3] > 150)
        )

    tallest = max(column_solid)
    threshold = tallest * 0.55

    stems = []
    in_stem = False
    for offset, count in enumerate(column_solid):
        x = x0 + offset
        if count >= threshold and not in_stem:
            start = x
            in_stem = True
        elif count < threshold and in_stem:
            stems.append((start, x - 1))
            in_stem = False
    if in_stem:
        stems.append((start, x1))

    if not stems:
        raise SystemExit("  ✗ 找不到竖笔，无法定位字母 E")

    stem_left, stem_right = max(stems, key=lambda stem: stem[1])

    stem_rows = [
        y for y in range(height) if pixels[stem_right, y][3] > 150
    ]
    stem_top = min(stem_rows)
    stem_bottom = max(stem_rows)

    # 顶臂右端——从竖干右边缘向右扫，取第一段足够长的实心。
    arm_right = stem_right
    for y in range(stem_top, min(stem_top + 7, height)):
        x = stem_right + 1
        while x <= x1 and pixels[x, y][3] <= 150:
            x += 1
        run_end = x
        while run_end <= x1 and pixels[run_end, y][3] > 150:
            run_end += 1
        if run_end - x >= 12 and run_end - 1 > arm_right:
            arm_right = run_end - 1

    return {
        "stem_left": stem_left,
        "stem_right": stem_right,
        "stem_top": stem_top,
        "stem_bottom": stem_bottom,
        "arm_right": arm_right,
        "cap_height": stem_bottom - stem_top,
    }


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    print("\n══ CLASSIQUE 商标 · 裁净透明边 + ® 锚点量测 ══\n")

    meta = None

    for name in TARGETS:
        path = os.path.join(OUT_DIR, name)
        image = Image.open(path).convert("RGBA")
        before = image.size

        print(f"── {name}")
        print(f"  裁前尺寸 {before[0]}×{before[1]}")

        # ── 1. 裁净四周透明留白 ──
        bbox = content_bbox(image)
        image = image.crop(bbox)
        after = image.size
        print(
            f"  裁边包围盒 {bbox} → 裁后 {after[0]}×{after[1]}"
            f"（去掉 左{bbox[0]} 上{bbox[1]} 右{before[0]-bbox[2]} 下{before[1]-bbox[3]}）"
        )

        pixels = image.load()
        width, height = image.size

        # ── 2. 切分水滴图标与字标 ──
        #
        # ⛔ 商标右端还有一条**装饰性涟漪**，它与字标之间的间隔
        #    可能比「水滴 ↔ 字标」的间隔还宽。所以不能简单取
        #    「最宽的间隔」——要找**最靠左的那一道大间隔**。
        gaps = column_gaps(image)
        if not gaps:
            raise SystemExit("  ✗ 找不到列间隔，无法切分图标与字标")
        # 忽略左右两端贴边的空隙，只看**内部**间隔。
        inner_gaps = [gap for gap in gaps if gap[0] > 0 and gap[1] < width - 1]
        if not inner_gaps:
            raise SystemExit("  ✗ 找不到图标与字标之间的间隔")
        # 最靠左的那道间隔——水滴图标与字标的分界。
        icon_gap = min(inner_gaps, key=lambda gap: gap[0])
        droplet_span = (0, icon_gap[0] - 1)
        wordmark_span = (icon_gap[1] + 1, width - 1)
        print(
            f"  水滴图标 x {droplet_span[0]}–{droplet_span[1]}"
            f" · 字标 x {wordmark_span[0]}–{wordmark_span[1]}"
        )

        # ── 3. 量水滴圆珠直径 ──
        bead = measure_droplet_bead(image, droplet_span)
        print(f"  水滴圆珠直径 {bead}px")

        # ── 4. 量字母 E 的右上肩 ──
        e = measure_e_shoulder(image, wordmark_span)
        print(
            f"  E 竖干 x {e['stem_left']}–{e['stem_right']}"
            f" · 顶臂右端 x {e['arm_right']}"
            f" · 字高顶 y {e['stem_top']}"
        )

        # ── 5. 保存 ──
        image.save(path, "PNG", optimize=True)
        size_kb = os.path.getsize(path) / 1024
        print(f"  ✓ 输出 {path}（{width}×{height}，{size_kb:.1f} KB）")

        # 裁边后重新验证四角全透明。
        check = Image.open(path).convert("RGBA")
        cw, ch = check.size
        corners = [
            check.getpixel((0, 0)),
            check.getpixel((cw - 1, 0)),
            check.getpixel((0, ch - 1)),
            check.getpixel((cw - 1, ch - 1)),
        ]
        if not all(pixel[3] == 0 for pixel in corners):
            print("  ✗ 裁后四角仍有不透明像素")
            sys.exit(1)
        print("  ✓ 裁后四角全透明\n")

        if meta is None:
            meta = {
                # ``®`` 的锚点——字母 E 的右上肩（相对裁后图）
                "eRightPct": round(e["arm_right"] / width, 5),
                "eTopPct": round(e["stem_top"] / height, 5),
                # 大写字高占整图高度的比例
                "capHeightPct": round(e["cap_height"] / height, 5),
                # 水滴圆珠直径占整图高度的比例——``®`` 的目标直径
                "beadPct": round(bead / height, 5),
                # 整图宽高比
                "aspectRatio": round(width / height, 5),
            }

    meta_path = os.path.join(OUT_DIR, "classique-logo-meta.json")
    with open(meta_path, "w", encoding="utf-8") as handle:
        json.dump(meta, handle, ensure_ascii=False, indent=2)
    print(f"✓ ``®`` 定位元数据 → {meta_path}")
    for key, value in meta.items():
        print(f"    {key} = {value}")
    print()


if __name__ == "__main__":
    main()
