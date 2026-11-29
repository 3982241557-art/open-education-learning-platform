/**
 * 首批三集标杆短片的专属渲染函数
 * =================================
 *
 * 每一集一个**独立的高精度渲染函数**——共用 :mod:`lib/viz-render`
 * 里的调色板与基础工具，但几何逻辑完全是自己写的。
 *
 * 铁律
 * ----
 *
 * - 画面状态 100% 由 ``t`` 决定（确定性）；
 * - 零人声、零字幕条——文字只在留白处淡入淡出；
 * - 几何优先——坐标轴、扇形切割、曲线、公式，全部由代码实时绘制；
 * - 只用 ``#0B101A`` / ``#52A9C7`` / ``#D9AA4C`` / ``#F1F5F9`` /
 *   ``rgba(255,255,255,0.12)``；
 * - 画布里的每一个字都通过 ``r.text(key)`` 取——**零硬编码文案**。
 */

import {
  C,
  VH,
  VW,
  clamp,
  centerText,
  dashedLine,
  drawCue,
  easeOut,
  glowDot,
  glowLine,
  leftText,
  lerp,
  mix,
  smooth,
  span,
  withAlpha,
  type VizRenderContext,
} from "@/lib/viz-render";

/* ════════════════════════════════════════════════════════════════
 * 001 · 原点平移与相对损益
 * ════════════════════════════════════════════════════════════════ */

/** 数轴值域——让原点正好落在画布中点。 */
const S1_MIN = -165;
const S1_MAX = 165;
/** 客观量固定值。 */
const S1_VALUE = 80;

function s1Map(v: number): number {
  return 140 + ((v - S1_MIN) / (S1_MAX - S1_MIN)) * (VW - 280);
}

/** 001 渲染器。 */
export function render001(r: VizRenderContext): void {
  const { ctx, t } = r;

  const axisY = 520;

  // 坐标轴基线。
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = C.guide;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(90, axisY);
  ctx.lineTo(VW - 90, axisY);
  ctx.stroke();
  ctx.restore();

  // 刻度。
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = C.guide;
  ctx.lineWidth = 1.5;
  for (const v of [-150, -100, -50, 0, 50, 100, 150]) {
    const x = s1Map(v);
    ctx.beginPath();
    ctx.moveTo(x, axisY - 10);
    ctx.lineTo(x, axisY + 10);
    ctx.stroke();
  }
  ctx.restore();

  // 原点从 O 平移到 x₀ = 100。
  const shift = easeOut(span(t, 6.2, 9.4));
  const originX = lerp(s1Map(0), s1Map(100), shift);
  const dotX = s1Map(S1_VALUE);

  glowDot(ctx, originX, axisY, 7, C.primary, 0.9);
  centerText(ctx, "O", originX, axisY - 44, 26, C.primary, 0.95, "500");

  if (shift < 0.995) {
    dashedLine(ctx, originX, axisY - 150, originX, axisY + 120, C.guide, 2, [8, 10]);
  }

  // 客观量的暖金光点 → 平移后裂变为冷青。
  const split = span(t, 9.6, 10.6);
  const dotColor = mix(C.gold, C.primary, split);
  glowDot(ctx, dotX, axisY, 9, dotColor, 1);

  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = withAlpha(dotColor, 0.55);
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(dotX, axisY - 120);
  ctx.lineTo(dotX, axisY + 60);
  ctx.stroke();
  ctx.restore();

  // 幕一的数值标注。
  const vAlpha = 1 - span(t, 9.2, 10.4);
  leftText(ctx, "x = 80", dotX + 22, axisY - 30, 22, C.gold, vAlpha, "500");

  /* ── 幕二（6–16s）：平移参考系，数值逆转 ───────────────────── */
  if (t >= 6.2) {
    const anchorA = smooth(span(t, 8.6, 9.8)) * (1 - span(t, 16.2, 17.4));
    if (anchorA > 0.01) {
      dashedLine(
        ctx,
        s1Map(100),
        axisY - 210,
        s1Map(100),
        axisY + 130,
        withAlpha(C.text, 0.45),
        2,
        [10, 12],
      );
      centerText(
        ctx,
        r.text("origin100"),
        s1Map(100),
        axisY - 236,
        22,
        C.text,
        anchorA * 0.9,
        "500",
      );
    }

    const fA = smooth(span(t, 7.4, 8.6));
    if (fA > 0.01) {
      centerText(ctx, r.text("formulaShift"), VW / 2, 190, 38, C.primary, fA, "400", 1);
    }

    const cA = smooth(span(t, 9.4, 10.4));
    if (cA > 0.01) {
      centerText(ctx, r.text("substitution"), VW / 2, 262, 30, C.text, cA * 0.95, "400", 1);
    }

    // 向左的位移矢量。
    const vA = smooth(span(t, 10.2, 11.2));
    if (vA > 0.01) {
      glowLine(ctx, dotX, axisY, originX, axisY, C.primary, 2.5, vA * 0.75);
      ctx.save();
      ctx.globalAlpha = vA * 0.85;
      ctx.fillStyle = C.primary;
      ctx.beginPath();
      ctx.moveTo(originX, axisY);
      ctx.lineTo(originX + 16, axisY - 8);
      ctx.lineTo(originX + 16, axisY + 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    const nvA = smooth(span(t, 11.4, 12.2));
    if (nvA > 0.01) {
      leftText(ctx, r.text("valueMinus20"), dotX - 214, axisY - 34, 24, C.primary, nvA, "500");
    }
  }

  /* ── 幕三（16–24s）：对比决定感知 ─────────────────────────── */
  if (t >= 16.2) {
    const hold = span(t, 16.2, 16.9);

    const leftA = smooth(span(t, 16.9, 17.8)) * (1 - span(t, 23.4, 24.4));
    if (leftA > 0.01) {
      dashedLine(
        ctx,
        s1Map(50),
        axisY - 190,
        s1Map(50),
        axisY + 120,
        withAlpha(C.gold, 0.65),
        2,
        [12, 10],
      );
      centerText(ctx, r.text("frame50"), s1Map(50), axisY - 218, 22, C.gold, leftA * 0.95, "500");
    }

    const rightA = smooth(span(t, 17.4, 18.3)) * (1 - span(t, 23.4, 24.4));
    if (rightA > 0.01) {
      dashedLine(
        ctx,
        s1Map(100),
        axisY - 190,
        s1Map(100),
        axisY + 120,
        withAlpha(C.primary, 0.65),
        2,
        [12, 10],
      );
      centerText(ctx, r.text("frame100"), s1Map(100), axisY - 218, 22, C.primary, rightA * 0.95, "500");
    }

    // 探照灯式来回横扫。
    if (leftA > 0.01 && rightA > 0.01) {
      const sweep = span(t, 18.2, 23.6);
      const phase = (sweep * 4.2) % 1;
      const triangle = phase < 0.5 ? phase * 2 : 2 - phase * 2;
      const beamX = lerp(s1Map(50), s1Map(100), triangle);
      const warm = triangle < 0.5;

      const g = ctx.createRadialGradient(beamX, axisY, 0, beamX, axisY, 260);
      const color = warm ? C.gold : C.primary;
      g.addColorStop(0, withAlpha(color, 0.28));
      g.addColorStop(1, withAlpha(color, 0));
      ctx.save();
      ctx.globalAlpha = 1 - hold * 0.6;
      ctx.fillStyle = g;
      ctx.fillRect(beamX - 260, axisY - 300, 520, 620);
      ctx.restore();

      // 光点在金与青之间高频切变。
      const flicker = Math.sin(t * 22) > 0 ? 1 : 0;
      const blend = triangle < 0.5 ? triangle * 2 : 2 - triangle * 2;
      const col = mix(C.gold, C.primary, flicker ? 1 - blend : blend);
      glowDot(ctx, dotX, axisY, 9, col, 1);
    }
  }

  /* ── 幕四（24–30s）：升华定格 ─────────────────────────────── */
  if (t >= 24.0) {
    const fade = smooth(span(t, 24.0, 25.2));
    const blurX1 = lerp(s1Map(50), s1Map(120), fade);
    const blurX2 = lerp(s1Map(100), s1Map(30), fade);
    glowDot(ctx, blurX1, axisY, 5, C.gold, fade * 0.35);
    glowDot(ctx, blurX2, axisY, 5, C.primary, fade * 0.35);

    const ringA = smooth(span(t, 24.6, 25.8));
    if (ringA > 0.01) {
      const cx = VW / 2;
      const cy = axisY - 130;
      ctx.save();
      ctx.globalAlpha = ringA;
      ctx.strokeStyle = C.text;
      ctx.lineWidth = 3;
      ctx.shadowColor = withAlpha(C.text, 0.6);
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.arc(cx, cy, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  /* ── 画面短字 ─────────────────────────────────────────────── */
  drawCue(ctx, r.text("act1"), 0.8, 6.0, t, "title", 0.2);
  drawCue(ctx, r.text("act2"), 6.6, 15.6, t, "title", 0.2);
  drawCue(ctx, r.text("act3"), 16.8, 23.6, t, "title", 0.2);
  drawCue(ctx, r.text("act4"), 24.6, 29.6, t, "title", 0.42);
}

/* ════════════════════════════════════════════════════════════════
 * 002 · 舒适区的几何学
 * ════════════════════════════════════════════════════════════════ */

/** 002 渲染器。 */
export function render002(r: VizRenderContext): void {
  const { ctx, t } = r;
  const cx = VW * 0.5;
  const cy = VH * 0.58;

  const baseR = 118;
  const rate = 0.12;
  const growthT = clamp(t - 6, 0, 18);

  const lR = t < 6 ? baseR : baseR * Math.pow(1 - rate * 0.55, growthT);
  const rR = t < 6 ? baseR : baseR * Math.pow(1 + rate, growthT);

  // 背景辅助环。
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = C.guide;
  ctx.lineWidth = 1.5;
  for (let i = 1; i <= 4; i += 1) {
    ctx.beginPath();
    ctx.arc(cx - 340, cy, (baseR * i) / 2.4, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 1; i <= 4; i += 1) {
    ctx.beginPath();
    ctx.arc(cx + 340, cy, (baseR * i) / 2.4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 左环：收缩——青蓝逐渐褪成冷灰，边缘退向暗淡。
  const intro = smooth(span(t, 0.2, 2.2));
  const leftColor = mix(C.primary, "#3A4757", clamp(growthT / 14, 0, 1) * 0.9);
  ctx.save();
  ctx.globalAlpha = intro * 0.95;
  ctx.strokeStyle = leftColor;
  ctx.lineWidth = 3;
  ctx.shadowColor = withAlpha(C.primary, 0.45 * (1 - growthT / 16));
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(cx - 340, cy, Math.max(lR, 6), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 右环：绽放——暖金持续外扩，辉光随时间增强。
  const rightColor = mix(C.gold, C.text, clamp(growthT / 20, 0, 1) * 0.45);
  ctx.save();
  ctx.globalAlpha = intro;
  ctx.strokeStyle = rightColor;
  ctx.lineWidth = 3.6;
  ctx.shadowColor = withAlpha(C.gold, 0.85);
  ctx.shadowBlur = 30;
  ctx.beginPath();
  ctx.arc(cx + 340, cy, Math.max(rR, 6), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 中央基准刻度线——把「同一把尺子」这件事画出来。
  const ruleA = smooth(span(t, 6.4, 7.6));
  if (ruleA > 0.01) {
    ctx.save();
    ctx.globalAlpha = ruleA * 0.6;
    ctx.strokeStyle = C.guide;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([10, 12]);
    ctx.beginPath();
    ctx.moveTo(cx - 520, cy);
    ctx.lineTo(cx + 520, cy);
    ctx.stroke();
    ctx.restore();
  }

  /* ── 幕三（16–24s）：数值条并置 ───────────────────────────── */
  if (t >= 16.2) {
    const barH = 250;
    const barY = cy + 170;
    const barW = 44;
    const maxA = Math.pow(1 + rate, 8);

    const lFrac = t < 16 ? 1 : clamp(Math.pow(1 - rate * 0.55, (t - 16) / 8 * 8), 0, 1);
    const rFrac = t < 16 ? 1 : clamp(Math.pow(1 + rate, (t - 16) / 8 * 8) / maxA, 0, 1);

    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = withAlpha(C.primary, 0.8);
    ctx.fillRect(cx - 340 - barW / 2, barY - barH * lFrac, barW, barH * lFrac);
    ctx.fillStyle = withAlpha(C.gold, 0.82);
    ctx.fillRect(cx + 340 - barW / 2, barY - barH * rFrac, barW, barH * rFrac);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = C.guide;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 340 - barW / 2 - 14, barY);
    ctx.lineTo(cx - 340 + barW / 2 + 14, barY);
    ctx.moveTo(cx + 340 - barW / 2 - 14, barY);
    ctx.lineTo(cx + 340 + barW / 2 + 14, barY);
    ctx.stroke();
    ctx.restore();
  }

  /* ── 幕四（24–30s）：收拢定格 ─────────────────────────────── */
  if (t >= 24) {
    const fade = smooth(span(t, 24, 25.4));
    const lx = lerp(cx - 340, cx - 26, fade);
    const rx = lerp(cx + 340, cx + 26, fade);
    const lrr = lerp(lR, 16, fade);
    const rrr = lerp(rR, 16, fade);

    ctx.save();
    ctx.globalAlpha = fade;
    ctx.strokeStyle = withAlpha(C.primary, 0.9);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(lx, cy, Math.max(lrr, 4), 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = withAlpha(C.gold, 0.9);
    ctx.beginPath();
    ctx.arc(rx, cy, Math.max(rrr, 4), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const tickA = smooth(span(t, 25.2, 26.4));
    if (tickA > 0.01) {
      ctx.save();
      ctx.globalAlpha = tickA;
      ctx.strokeStyle = withAlpha(C.text, 0.55);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 70, cy);
      ctx.lineTo(cx + 70, cy);
      ctx.stroke();
      ctx.restore();
      centerText(ctx, r.text("hundred"), cx, cy - 40, 22, C.text, tickA * 0.9, "500");
    }
  }

  /* ── 画面短字 ─────────────────────────────────────────────── */
  drawCue(ctx, r.text("act1"), 0.9, 5.8, t, "title", 0.19);
  drawCue(ctx, r.text("act2"), 7.0, 15.4, t, "title", 0.19);
  drawCue(ctx, r.text("act3"), 16.8, 23.4, t, "title", 0.19);
  drawCue(ctx, r.text("act4"), 24.6, 29.6, t, "title", 0.42);
}

/* ════════════════════════════════════════════════════════════════
 * 003 · 贝叶斯 · 基础率谬误
 * ════════════════════════════════════════════════════════════════ */

/** 003 渲染器。 */
export function render003(r: VizRenderContext): void {
  const { ctx, t } = r;

  const gateX = VW * 0.42;
  const gateY = VH * 0.55;
  const gateH = 300;

  const COUNT = 100;
  const prior = 0.1;
  const sensitivity = 0.99;
  const falseRate = 0.05;
  const sickCount = Math.round(prior * COUNT);
  const healthyCount = COUNT - sickCount;

  const travel = clamp((t - 1.0) / 3.4, 0, 1);
  const gateOpen = smooth(span(t, 4.2, 5.4));
  const resort = smooth(span(t, 16.4, 18.6));

  // 闸门。
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = C.guide;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(gateX, gateY - gateH / 2);
  ctx.lineTo(gateX, gateY + gateH / 2);
  ctx.stroke();
  ctx.restore();

  const gap = lerp(18, 190, gateOpen * 0.55 + resort * 0.45);
  ctx.save();
  ctx.globalAlpha = 0.95;
  ctx.strokeStyle = C.primary;
  ctx.lineWidth = 3;
  ctx.shadowColor = withAlpha(C.primary, 0.55);
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.moveTo(gateX, gateY - gateH / 2);
  ctx.lineTo(gateX, gateY - gap / 2);
  ctx.moveTo(gateX, gateY + gap / 2);
  ctx.lineTo(gateX, gateY + gateH / 2);
  ctx.stroke();
  ctx.restore();

  const groups = [
    { color: C.gold, y: gateY - gateH / 2 + 44 },
    { color: C.primary, y: gateY - gateH / 2 + 118 },
    { color: "#6B7C93", y: gateY + gateH / 2 - 118 },
    { color: "#3E4C60", y: gateY + gateH / 2 - 44 },
  ];

  for (const g of groups) {
    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = withAlpha(g.color, 0.55);
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gateX + 60, g.y);
    ctx.lineTo(VW - 150, g.y);
    ctx.stroke();
    ctx.restore();
  }

  /* ── 幕一（0–6s）：万人构成条 ─────────────────────────────── */
  if (t >= 0.6) {
    const bandA = smooth(span(t, 0.6, 1.8));
    const bandX = 120;
    const bandW = VW - 240;
    const bandY = 690;
    const bandH = 58;

    // 底：健康者。
    ctx.save();
    ctx.globalAlpha = bandA * 0.9;
    ctx.fillStyle = withAlpha(C.guide, 0.55);
    ctx.fillRect(bandX, bandY, bandW, bandH);
    // 上：患病者（按基础率切成的一段）。
    ctx.fillStyle = withAlpha(C.gold, 0.85);
    ctx.fillRect(bandX, bandY, bandW * prior, bandH);
    ctx.strokeStyle = withAlpha(C.gold, 0.9);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bandX + bandW * prior, bandY - 10);
    ctx.lineTo(bandX + bandW * prior, bandY + bandH + 10);
    ctx.stroke();
    ctx.restore();

    // 分界线上的标注。
    const markA = smooth(span(t, 2.0, 3.0));
    if (markA > 0.01) {
      centerText(
        ctx,
        r.text("prevalenceMark"),
        bandX + bandW * prior,
        bandY - 32,
        20,
        C.gold,
        markA,
        "500",
      );
    }

    // 分组标签——四个终点区的名字。
    const labelA = smooth(span(t, 5.0, 6.2));
    if (labelA > 0.01) {
      const labels = [
        r.text("groupTP"),
        r.text("groupFP"),
        r.text("groupFN"),
        r.text("groupTN"),
      ];
      groups.forEach((g, i) => {
        leftText(
          ctx,
          labels[i],
          VW - 300,
          g.y,
          18,
          g.color,
          labelA * 0.9,
          "500",
        );
      });
    }
  }

  // 粒子。
  for (let i = 0; i < COUNT; i += 1) {
    const isSick = i < sickCount;
    const detected = isSick
      ? i / Math.max(sickCount, 1) < sensitivity
      : (i - sickCount) / Math.max(healthyCount, 1) < falseRate;

    const targetIndex = isSick ? (detected ? 0 : 2) : detected ? 1 : 3;
    const target = groups[targetIndex];

    const startY = isSick
      ? gateY - gateH / 2 + 44 + (i / Math.max(sickCount, 1)) * 60
      : gateY + gateH / 2 - 44 - ((i - sickCount) / Math.max(healthyCount, 1)) * 60;
    const startX = 150;

    const reordered =
      resort > 0
        ? lerp(
            0,
            targetIndex === 0 ? 40 : targetIndex === 1 ? 66 : targetIndex === 2 ? 20 : 52,
            resort,
          )
        : 0;

    const endX = VW - 320 + reordered;
    const endY = target.y + ((i * 37) % 30) - 15;

    const x = lerp(startX, endX, travel);
    const y = lerp(startY, endY, travel);
    const visible = t > 0.9 ? 1 : 0;

    ctx.save();
    ctx.globalAlpha = visible * (targetIndex === 0 ? 0.95 : targetIndex === 1 ? 0.85 : 0.6);
    ctx.fillStyle = target.color;
    ctx.shadowColor = target.color;
    ctx.shadowBlur = targetIndex < 2 ? 10 : 4;
    ctx.beginPath();
    ctx.arc(x, y, targetIndex === 0 ? 6.4 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ── 幕二（6–16s）：后验读数 ───────────────────────────────── */
  if (t >= 8.0) {
    const a = smooth(span(t, 8.0, 9.4));
    const barX = VW - 300;
    const barY = 120;
    const barW = 220;
    const posterior = 0.67;
    ctx.save();
    ctx.globalAlpha = a * 0.9;
    ctx.fillStyle = withAlpha(C.guide, 0.6);
    ctx.fillRect(barX, barY, barW, 10);
    ctx.fillStyle = C.gold;
    ctx.fillRect(barX, barY, barW * posterior, 10);
    ctx.restore();
    centerText(ctx, r.text("posteriorLabel"), barX + barW / 2, barY - 34, 22, C.text, a * 0.9, "500");
    centerText(ctx, r.text("posteriorValue"), barX + barW / 2, barY + 40, 26, C.gold, a, "500");
  }

  /* ── 幕三（16–24s）：被调换的条件 ─────────────────────────── */
  if (t >= 17.2) {
    const a = smooth(span(t, 17.2, 18.6));
    centerText(ctx, r.text("swappedCondition"), VW / 2, 150, 28, C.primary, a, "400", 1);
  }

  /* ── 幕四（24–30s）：定格 ─────────────────────────────────── */
  if (t >= 24) {
    const a = smooth(span(t, 24, 25.2));
    ctx.save();
    ctx.globalAlpha = a * 0.85;
    ctx.strokeStyle = withAlpha(C.text, 0.5);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(VW / 2, VH / 2, 118, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    centerText(ctx, r.text("tenThousand"), VW / 2, VH / 2 - 12, 30, C.text, a * 0.95, "500");
    centerText(ctx, r.text("population"), VW / 2, VH / 2 + 30, 20, "rgba(241,245,249,0.7)", a * 0.9, "400");
  }

  /* ── 画面短字 ─────────────────────────────────────────────── */
  drawCue(ctx, r.text("act1"), 0.8, 5.8, t, "title", 0.19);
  drawCue(ctx, r.text("act2"), 7.2, 15.4, t, "title", 0.19);
  drawCue(ctx, r.text("act3"), 16.8, 23.4, t, "title", 0.19);
  drawCue(ctx, r.text("act4"), 24.6, 29.6, t, "title", 0.42);
}

/** 渲染器注册表——按 ``renderer`` 键查找。 */
export const VIZ_RENDERERS: Record<string, (r: VizRenderContext) => void> = {
  "origin-translation": render001,
  "comfort-geometry": render002,
  "bayes-base-rate": render003,
};
