/**
 * HemodynIQ v4.0 — Interactive Scientific Chart Renderer
 * Features:
 *  - Independent Dual Y-Axes (fixes Bernoulli & Vascular Tree scale squashing)
 *  - Ideal vs. Real Bernoulli curve comparison
 *  - Systolic-Diastolic Pulse Pressure envelope (Module 9 Vascular Tree)
 *  - Interactive mouse-hover crosshair & exact numeric tooltip
 *  - Full Dark & Light (Classroom Projector) theme palettes
 */

export class ScientificChartRenderer {
  constructor(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.hoverMouseX = null;
    this.lastRenderArgs = null;

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.hoverMouseX = e.clientX - rect.left;
      if (this.lastRenderArgs) {
        this.render(...this.lastRenderArgs);
      }
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoverMouseX = null;
      if (this.lastRenderArgs) {
        this.render(...this.lastRenderArgs);
      }
    });
  }

  getPalette(theme) {
    if (theme === 'light') {
      return {
        bg: '#f8fafc',
        grid: 'rgba(15, 23, 42, 0.09)',
        axisText: '#475569',
        titleText: '#1e293b',
        baselineStroke: 'rgba(100, 116, 139, 0.65)',
        tooltipBg: 'rgba(15, 23, 42, 0.94)',
        tooltipText: '#f8fafc',
        crosshair: 'rgba(15, 23, 42, 0.35)'
      };
    }
    return {
      bg: '#0b1324',
      grid: 'rgba(148, 163, 184, 0.12)',
      axisText: '#94a3b8',
      titleText: '#cbd5e1',
      baselineStroke: 'rgba(148, 163, 184, 0.68)',
      tooltipBg: 'rgba(2, 6, 23, 0.94)',
      tooltipText: '#f8fafc',
      crosshair: 'rgba(248, 250, 252, 0.35)'
    };
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.max(320, Math.floor(rect.width * dpr));
    const targetH = Math.max(195, Math.floor(rect.height * dpr));
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width: rect.width || 480, height: rect.height || 210 };
  }

  render(chartConfig, state, baselineState, compareMode, lang = 'tr', theme = 'dark') {
    this.lastRenderArgs = [chartConfig, state, baselineState, compareMode, lang, theme];
    const isTr = lang === 'tr';
    const pal = this.getPalette(theme);
    const { width: w, height: h } = this.resize();
    const ctx = this.ctx;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const points = state.curvePoints || state.axialPoints || [];
    const basePoints = baselineState ? (baselineState.curvePoints || baselineState.axialPoints || []) : [];
    if (!points.length) return;

    const hasDualY = Boolean(chartConfig.dualYAxis && chartConfig.secondaryYKey);
    const padLeft = 52;
    const padRight = hasDualY ? 54 : 20;
    const padTop = 26;
    const padBottom = 36;
    const plotW = w - padLeft - padRight;
    const plotH = h - padTop - padBottom;

    if (chartConfig.isBarChart) {
      this.renderBarChart(ctx, w, h, padLeft, padTop, plotW, plotH, chartConfig, points, basePoints, compareMode, pal, isTr);
      return;
    }

    const xKey = chartConfig.xKey || 'x';
    const yKey = chartConfig.yKey;
    const secKey = chartConfig.secondaryYKey;
    const idealKey = chartConfig.idealYKey;

    const xVals = points.map((p) => p[xKey]);
    const xMin = Math.min(...xVals);
    const xMax = Math.max(...xVals);

    // Primary Left Y-Axis Scale
    let primaryYVals = points.map((p) => p[yKey]);
    if (idealKey) primaryYVals = primaryYVals.concat(points.map((p) => p[idealKey]));
    if (compareMode && basePoints.length) primaryYVals = primaryYVals.concat(basePoints.map((p) => p[yKey]));
    if (state.segments) {
      primaryYVals = primaryYVals.concat(state.segments.map((s) => s.sbpLocal));
    }
    if (!hasDualY && secKey) primaryYVals = primaryYVals.concat(points.map((p) => p[secKey]));
    if (typeof chartConfig.thresholdLine === 'number') primaryYVals.push(chartConfig.thresholdLine);

    let yMin = Math.min(0, ...primaryYVals);
    let yMax = Math.max(...primaryYVals) * 1.12;
    if (yMax - yMin < 1) yMax = yMin + 10;

    // Independent Secondary Right Y-Axis Scale (when dualYAxis === true)
    let y2Min = 0;
    let y2Max = 100;
    if (hasDualY) {
      const secVals = points.map((p) => p[secKey]);
      y2Min = Math.min(0, ...secVals);
      y2Max = Math.max(10, ...secVals) * 1.15;
    }

    const toX = (xv) => padLeft + ((xv - xMin) / Math.max(1e-6, xMax - xMin)) * plotW;
    const toY = (yv) => padTop + plotH - ((yv - yMin) / Math.max(1e-6, yMax - yMin)) * plotH;
    const toY2 = (yv) => padTop + plotH - ((yv - y2Min) / Math.max(1e-6, y2Max - y2Min)) * plotH;

    // Horizontal grid & Left Y-Axis ticks
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    ctx.font = '500 10px Inter, system-ui, sans-serif';
    const numYTicks = 4;
    for (let i = 0; i <= numYTicks; i++) {
      const yVal = yMin + (i / numYTicks) * (yMax - yMin);
      const py = toY(yVal);
      ctx.beginPath();
      ctx.moveTo(padLeft, py);
      ctx.lineTo(padLeft + plotW, py);
      ctx.stroke();

      ctx.fillStyle = hasDualY ? (chartConfig.color || '#f43f5e') : pal.axisText;
      ctx.textAlign = 'right';
      ctx.fillText(Math.abs(yVal) >= 100 ? yVal.toFixed(0) : yVal.toFixed(1), padLeft - 7, py + 3);

      // Right Y-Axis ticks for dual-axis charts
      if (hasDualY) {
        const y2Val = y2Min + (i / numYTicks) * (y2Max - y2Min);
        ctx.fillStyle = '#0284c7';
        ctx.textAlign = 'left';
        ctx.fillText(y2Val >= 50 ? y2Val.toFixed(0) : y2Val.toFixed(1), padLeft + plotW + 7, py + 3);
      }
    }

    // X-Axis ticks (use segment labels if provided on Vascular Tree)
    ctx.fillStyle = pal.axisText;
    ctx.textAlign = 'center';
    if (points.length <= 8 && points[0].label) {
      points.forEach((pt) => {
        ctx.fillText(pt.label, toX(pt[xKey]), padTop + plotH + 15);
      });
    } else {
      const numXTicks = 5;
      for (let i = 0; i <= numXTicks; i++) {
        const xVal = xMin + (i / numXTicks) * (xMax - xMin);
        ctx.fillText(Number.isInteger(xVal) ? xVal : xVal.toFixed(1), toX(xVal), padTop + plotH + 15);
      }
    }

    // Axis titles
    ctx.fillStyle = pal.titleText;
    ctx.font = '600 10px Inter, system-ui, sans-serif';
    ctx.fillText(chartConfig.xLabel || '', padLeft + plotW / 2, h - 5);

    ctx.save();
    ctx.translate(13, padTop + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = hasDualY ? (chartConfig.color || '#f43f5e') : pal.titleText;
    ctx.fillText(chartConfig.yLabel || '', 0, 0);
    ctx.restore();

    if (hasDualY) {
      ctx.save();
      ctx.translate(w - 11, padTop + plotH / 2);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#0284c7';
      ctx.fillText(chartConfig.secondaryYLabel || '', 0, 0);
      ctx.restore();
    }

    // Vascular Tree Systolic–Diastolic Pulse Envelope
    if (state.segments && state.segments.length === points.length) {
      ctx.save();
      ctx.beginPath();
      state.segments.forEach((seg, idx) => {
        const px = toX(seg.x);
        const py = toY(seg.sbpLocal);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      for (let i = state.segments.length - 1; i >= 0; i--) {
        const seg = state.segments[i];
        ctx.lineTo(toX(seg.x), toY(seg.dbpLocal));
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(244, 63, 94, 0.16)';
      ctx.fill();
      ctx.restore();
    }

    // Threshold line
    if (typeof chartConfig.thresholdLine === 'number') {
      const ty = toY(chartConfig.thresholdLine);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(padLeft, ty);
      ctx.lineTo(padLeft + plotW, ty);
      ctx.stroke();
      ctx.fillStyle = theme === 'light' ? '#be123c' : '#fda4af';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(chartConfig.thresholdLabel || '', padLeft + plotW - 4, ty - 5);
      ctx.restore();
    }

    // Normal Baseline reference curve (dashed)
    if (compareMode && basePoints.length && !idealKey) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = pal.baselineStroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      basePoints.forEach((pt, idx) => {
        const px = toX(pt[xKey]);
        const py = toY(pt[yKey]);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Ideal frictionless Bernoulli pressure recovery curve (dashed emerald)
    if (idealKey) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      points.forEach((pt, idx) => {
        const px = toX(pt[xKey]);
        const py = toY(pt[idealKey]);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Secondary Y curve (uses right Y-axis if dualYAxis, else left Y-axis)
    if (secKey) {
      ctx.save();
      ctx.strokeStyle = '#0ea5e9';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      points.forEach((pt, idx) => {
        const px = toX(pt[xKey]);
        const py = hasDualY ? toY2(pt[secKey]) : toY(pt[secKey]);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Primary active curve
    ctx.beginPath();
    points.forEach((pt, idx) => {
      const px = toX(pt[xKey]);
      const py = toY(pt[yKey]);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = chartConfig.color || '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Operating point bullseye
    if (chartConfig.operatingXKey && chartConfig.operatingYKey) {
      const opX = state[chartConfig.operatingXKey];
      const opY = state[chartConfig.operatingYKey];
      if (typeof opX === 'number' && typeof opY === 'number') {
        const px = toX(opX);
        const py = toY(opY);

        if (compareMode && baselineState) {
          const bx = toX(baselineState[chartConfig.operatingXKey]);
          const by = toY(baselineState[chartConfig.operatingYKey]);
          ctx.beginPath();
          ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = pal.axisText;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244, 63, 94, 0.28)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = '#f43f5e';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    }

    // Legend top-right
    ctx.textAlign = 'right';
    ctx.font = '600 10px Inter, system-ui, sans-serif';
    if (idealKey && secKey) {
      ctx.fillStyle = pal.titleText;
      ctx.fillText(
        isTr
          ? `● Gerçek P   --- İdeal Bernoulli   ● Hız (Sağ Eksen)`
          : `● Real P   --- Ideal Bernoulli   ● Velocity (Right Axis)`,
        w - padRight,
        15
      );
    } else if (secKey) {
      ctx.fillStyle = pal.titleText;
      ctx.fillText(`● ${chartConfig.yLabel}   ● ${chartConfig.secondaryYLabel}`, w - padRight, 15);
    } else {
      ctx.fillStyle = chartConfig.color || '#38bdf8';
      ctx.fillText(
        compareMode
          ? (isTr ? '● Aktif Durum   --- Normal Bazal' : '● Active State   --- Normal Baseline')
          : (isTr ? '● Aktif Durum' : '● Active State'),
        w - padRight,
        15
      );
    }

    // Interactive Hover Crosshair & Tooltip
    if (this.hoverMouseX !== null && this.hoverMouseX >= padLeft && this.hoverMouseX <= padLeft + plotW) {
      let closestPt = points[0];
      let minDist = Infinity;
      points.forEach((pt) => {
        const dist = Math.abs(toX(pt[xKey]) - this.hoverMouseX);
        if (dist < minDist) {
          minDist = dist;
          closestPt = pt;
        }
      });

      const hx = toX(closestPt[xKey]);
      const hy1 = toY(closestPt[yKey]);

      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = pal.crosshair;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, padTop);
      ctx.lineTo(hx, padTop + plotH);
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(hx, hy1, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = chartConfig.color || '#38bdf8';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const lines = [
        closestPt.label ? `${closestPt.label}` : `x = ${closestPt[xKey]}`,
        `${chartConfig.yLabel}: ${closestPt[yKey]}`
      ];
      if (idealKey) {
        lines.push(`${isTr ? 'İdeal Bernoulli' : 'Ideal Bernoulli'}: ${closestPt[idealKey]}`);
      }
      if (secKey) {
        lines.push(`${chartConfig.secondaryYLabel}: ${closestPt[secKey]}`);
      }

      const boxW = 158;
      const boxH = 14 + lines.length * 14;
      const boxX = hx + 12 + boxW > w - 8 ? hx - boxW - 12 : hx + 12;
      const boxY = Math.max(padTop + 4, Math.min(padTop + plotH - boxH - 4, hy1 - boxH / 2));

      ctx.fillStyle = pal.tooltipBg;
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      ctx.fillStyle = pal.tooltipText;
      ctx.font = '600 10.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      lines.forEach((ln, i) => {
        ctx.fillText(ln, boxX + 8, boxY + 15 + i * 14, boxW - 14);
      });
    }

    ctx.textAlign = 'left';
  }

  renderBarChart(ctx, w, h, padLeft, padTop, plotW, plotH, chartConfig, points, basePoints, compareMode, pal, isTr) {
    const maxVal = Math.max(
      1500,
      ...points.map((p) => p.flowMlMin),
      ...(compareMode ? basePoints.map((p) => p.flowMlMin) : [0])
    ) * 1.15;

    const colW = plotW / points.length;
    const barW = Math.min(34, colW * 0.52);

    ctx.strokeStyle = pal.grid;
    for (let i = 0; i <= 4; i++) {
      const yv = (i / 4) * maxVal;
      const py = padTop + plotH - (i / 4) * plotH;
      ctx.beginPath();
      ctx.moveTo(padLeft, py);
      ctx.lineTo(padLeft + plotW, py);
      ctx.stroke();
      ctx.fillStyle = pal.axisText;
      ctx.font = '500 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(yv.toFixed(0), padLeft - 6, py + 3);
    }

    points.forEach((pt, idx) => {
      const cx = padLeft + idx * colW + colW / 2;
      const barH = (pt.flowMlMin / maxVal) * plotH;
      const by = padTop + plotH - barH;

      if (compareMode && basePoints[idx]) {
        const baseH = (basePoints[idx].flowMlMin / maxVal) * plotH;
        ctx.strokeStyle = pal.baselineStroke;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(cx - barW / 2 - 2, padTop + plotH - baseH, barW + 4, baseH);
        ctx.setLineDash([]);
      }

      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(cx - barW / 2, by, barW, barH);

      ctx.fillStyle = pal.titleText;
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${pt.flowMlMin}`, cx, by - 5);

      ctx.fillStyle = pal.axisText;
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(pt.label, cx, padTop + plotH + 15);
    });
    ctx.textAlign = 'left';
  }
}
