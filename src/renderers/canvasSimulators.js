/**
 * HemodynIQ v4.0 — 60 FPS Interactive HTML5 Canvas Hemodynamic Visualizers (9 Modules)
 * Supports Dark & Light (Classroom Projector) themes, Pause/Freeze Frame,
 * 3-Manometer Post-Stenotic Bernoulli, Live Brachial Cuff Squeeze, Aortic Regurgitation Jets,
 * True Micro-Scale Capillary Laplace, and Integrated Systemic Vascular Tree Animation.
 */

export class HemodynamicCanvasSimulator {
  constructor(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.particles = [];
    this.time = 0;
    this.initParticles();
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < 90; i++) {
      this.particles.push({
        x: Math.random(),
        rNorm: (Math.random() * 2 - 1) * 0.86,
        phase: Math.random() * Math.PI * 2,
        size: 4.1 + Math.random() * 1.7
      });
    }
  }

  getPalette(theme) {
    if (theme === 'light') {
      return {
        bgTop: '#f8fafc',
        bgBot: '#eef2f7',
        grid: 'rgba(15, 23, 42, 0.06)',
        textPrimary: '#0f172a',
        textMuted: '#475569',
        cardBg: 'rgba(255, 255, 255, 0.92)',
        cardBorder: 'rgba(15, 23, 42, 0.16)',
        valveStroke: '#0f172a',
        endoStroke: '#334155',
        accentCyan: '#0284c7',
        accentPurple: '#7c3aed'
      };
    }
    return {
      bgTop: '#09101f',
      bgBot: '#0d172a',
      grid: 'rgba(148, 163, 184, 0.06)',
      textPrimary: '#f8fafc',
      textMuted: '#cbd5e1',
      cardBg: 'rgba(15, 23, 42, 0.88)',
      cardBorder: 'rgba(148, 163, 184, 0.25)',
      valveStroke: '#f8fafc',
      endoStroke: '#f8fafc',
      accentCyan: '#38bdf8',
      accentPurple: '#e9d5ff'
    };
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.max(400, Math.floor(rect.width * dpr));
    const targetH = Math.max(240, Math.floor(rect.height * dpr));
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width: rect.width || 640, height: rect.height || 280 };
  }

  render(moduleId, state, baselineState, compareMode, dt = 0.016, lang = 'tr', theme = 'dark') {
    const isTr = lang === 'tr';
    const pal = this.getPalette(theme);
    this.time += dt;
    const { width, height } = this.resize();
    const ctx = this.ctx;

    ctx.clearRect(0, 0, width, height);
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, pal.bgTop);
    bgGrad.addColorStop(1, pal.bgBot);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    switch (moduleId) {
      case 'poiseuille':
        this.renderPoiseuille(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'bernoulli':
        this.renderBernoulli(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'reynolds':
        this.renderReynolds(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'laplace':
        this.renderLaplace(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'pascal':
        this.renderPascal(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'windkessel':
        this.renderWindkessel(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'parallel':
        this.renderParallel(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'starling':
        this.renderStarling(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      case 'vascular_tree':
        this.renderVascularTree(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
        break;
      default:
        this.renderPoiseuille(ctx, width, height, state, baselineState, compareMode, dt, isTr, pal);
    }
  }

  drawRBC(ctx, x, y, size, angle = 0, alpha = 0.92) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;

    ctx.beginPath();
    ctx.ellipse(0, 0, size * 1.18, size * 0.82, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ef4444';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#fca5a5';
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.52, size * 0.34, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#991b1b';
    ctx.fill();
    ctx.restore();
  }

  /**
   * MODULE 1: Hagen-Poiseuille Law (Parabolic Velocity Profile + Live Reynolds Laminar Warning)
   */
  renderPoiseuille(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const cy = h * 0.52;
    const padX = 50;
    const vesselLenPx = Math.min(w - padX * 2, (w - padX * 2) * (0.56 + 0.44 * (state.lengthCm / 25)));
    const xStart = (w - vesselLenPx) / 2;
    const xEnd = xStart + vesselLenPx;

    const maxRadiusPx = Math.min(82, h * 0.30);
    const radiusPx = Math.max(15, (state.radiusMm / 2.5) * maxRadiusPx);
    const baseRadiusPx = (baseState.radiusMm / 2.5) * maxRadiusPx;

    if (compareMode) {
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = pal.accentCyan;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xStart, cy - baseRadiusPx);
      ctx.lineTo(xEnd, cy - baseRadiusPx);
      ctx.moveTo(xStart, cy + baseRadiusPx);
      ctx.lineTo(xEnd, cy + baseRadiusPx);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.accentCyan;
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText(
        isTr ? `Normal Bazal r = ${baseState.radiusMm.toFixed(2)} mm` : `Normal Baseline r = ${baseState.radiusMm.toFixed(2)} mm`,
        xStart + 8,
        cy - baseRadiusPx - 7
      );
      ctx.restore();
    }

    const lumenGrad = ctx.createLinearGradient(0, cy - radiusPx, 0, cy + radiusPx);
    lumenGrad.addColorStop(0, 'rgba(185, 28, 28, 0.45)');
    lumenGrad.addColorStop(0.5, 'rgba(239, 68, 68, 0.18)');
    lumenGrad.addColorStop(1, 'rgba(185, 28, 28, 0.45)');
    ctx.fillStyle = lumenGrad;
    ctx.fillRect(xStart, cy - radiusPx, vesselLenPx, radiusPx * 2);

    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(xStart, cy - radiusPx - 5, vesselLenPx, 5);
    ctx.fillRect(xStart, cy + radiusPx, vesselLenPx, 5);

    // Parabolic velocity profile vectors
    const profileX = xStart + vesselLenPx * 0.5;
    const maxArrowLen = Math.min(115, Math.max(12, state.maxVelocityCmS * 0.65));

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(profileX, cy - radiusPx);
    for (let ry = -radiusPx; ry <= radiusPx; ry += 3) {
      const rFrac = ry / radiusPx;
      const vx = maxArrowLen * (1 - rFrac * rFrac);
      ctx.lineTo(profileX + vx, cy + ry);
    }
    ctx.lineTo(profileX, cy + radiusPx);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fill();
    ctx.strokeStyle = pal.accentCyan;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let step = -0.75; step <= 0.76; step += 0.375) {
      const yPos = cy + step * radiusPx;
      const vx = maxArrowLen * (1 - step * step);
      if (vx > 6) {
        ctx.beginPath();
        ctx.moveTo(profileX, yPos);
        ctx.lineTo(profileX + vx, yPos);
        ctx.strokeStyle = pal.accentCyan;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(profileX + vx, yPos);
        ctx.lineTo(profileX + vx - 6, yPos - 3.5);
        ctx.lineTo(profileX + vx - 6, yPos + 3.5);
        ctx.closePath();
        ctx.fillStyle = pal.accentCyan;
        ctx.fill();
      }
    }
    ctx.restore();

    const activeCount = Math.min(this.particles.length, Math.round(24 + (state.hematocrit / 70) * 60));
    const speedScale = Math.min(1.8, Math.max(0.04, state.maxVelocityCmS / 150));

    for (let i = 0; i < activeCount; i++) {
      const p = this.particles[i];
      const radialFactor = Math.max(0.08, 1 - p.rNorm * p.rNorm);
      p.x = (p.x + dt * speedScale * radialFactor * 0.65) % 1;
      const px = xStart + p.x * vesselLenPx;
      const jitter = state.isTurbulentWarning ? Math.sin(this.time * 16 + p.phase) * 4 : 0;
      const py = cy + p.rNorm * (radiusPx - 6) + jitter;
      this.drawRBC(ctx, px, Math.max(cy - radiusPx + 5, Math.min(cy + radiusPx - 5, py)), p.size, p.rNorm * 0.25);
    }

    ctx.fillStyle = pal.textPrimary;
    ctx.font = '600 11.5px Inter, system-ui, sans-serif';
    ctx.fillText(isTr ? `P₁ (Giriş)` : `P₁ (Inlet)`, xStart, cy - radiusPx - 14);
    ctx.textAlign = 'right';
    ctx.fillText(
      isTr ? `P₂ (Çıkış)  [ΔP = ${state.deltaPMmHg} mmHg]` : `P₂ (Outlet)  [ΔP = ${state.deltaPMmHg} mmHg]`,
      xEnd,
      cy - radiusPx - 14
    );
    ctx.textAlign = 'left';

    // Top Reynolds Validity Warning Banner when Re >= 2000
    if (state.isTurbulentWarning) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 1.4;
      ctx.fillRect(16, 10, w - 32, 26);
      ctx.strokeRect(16, 10, w - 32, 26);
      ctx.fillStyle = '#f43f5e';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isTr
          ? `⚠️ Türbülans Uyarısı (Re = ${state.reNumber} > 2000): Poiseuille yasası yalnızca laminer akımda geçerlidir!`
          : `⚠️ Turbulence Alert (Re = ${state.reNumber} > 2000): Hagen-Poiseuille strictly assumes laminar flow!`,
        w / 2,
        27
      );
      ctx.textAlign = 'left';
    }
  }

  /**
   * MODULE 2: Continuity & Bernoulli — NOW WITH 3 MANOMETERS (Proximal P1, Throat P2, Distal P3 showing Post-Stenotic Loss!)
   */
  renderBernoulli(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const cy = h * 0.56;
    const xStart = 42;
    const xEnd = w - 42;
    const vesselW = xEnd - xStart;
    const scalePxPerMm = Math.min(10.5, (h * 0.28) / 8.0);

    const rAt = (xNorm) => {
      const shape = Math.exp(-Math.pow((xNorm - 0.5) / 0.16, 2));
      return state.r1Mm + (state.r2Mm - state.r1Mm) * shape;
    };

    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const xn = i / 80;
      const rPx = rAt(xn) * scalePxPerMm;
      const x = xStart + xn * vesselW;
      if (i === 0) ctx.moveTo(x, cy - rPx);
      else ctx.lineTo(x, cy - rPx);
    }
    for (let i = 80; i >= 0; i--) {
      const xn = i / 80;
      const rPx = rAt(xn) * scalePxPerMm;
      const x = xStart + xn * vesselW;
      ctx.lineTo(x, cy + rPx);
    }
    ctx.closePath();

    const lumenGrad = ctx.createLinearGradient(xStart, 0, xEnd, 0);
    lumenGrad.addColorStop(0, 'rgba(220, 38, 38, 0.30)');
    lumenGrad.addColorStop(0.5, state.isStenosis ? 'rgba(56, 189, 248, 0.42)' : state.isAneurysm ? 'rgba(244, 63, 94, 0.46)' : 'rgba(220, 38, 38, 0.30)');
    lumenGrad.addColorStop(1, 'rgba(220, 38, 38, 0.30)');
    ctx.fillStyle = lumenGrad;
    ctx.fill();

    if (state.isStenosis) {
      const r1Px = state.r1Mm * scalePxPerMm;
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        for (let i = 18; i <= 62; i++) {
          const xn = i / 80;
          const rPx = rAt(xn) * scalePxPerMm;
          const x = xStart + xn * vesselW;
          if (i === 18) ctx.moveTo(x, cy + sign * r1Px);
          ctx.lineTo(x, cy + sign * rPx);
        }
        ctx.lineTo(xStart + (62 / 80) * vesselW, cy + sign * r1Px);
        ctx.closePath();
        ctx.fillStyle = 'rgba(234, 179, 8, 0.68)';
        ctx.fill();
      }
    }

    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#f43f5e';
    ctx.stroke();

    const drawManometer = (xNorm, pressureVal, velVal, label, color) => {
      const mx = xStart + xNorm * vesselW;
      const rLocalPx = rAt(xNorm) * scalePxPerMm;
      const topWallY = cy - rLocalPx;
      const maxTubeH = 54;
      const colH = Math.max(4, Math.min(maxTubeH, (Math.max(0, pressureVal) / 150) * maxTubeH));

      ctx.fillStyle = pal.cardBg;
      ctx.strokeStyle = pal.cardBorder;
      ctx.lineWidth = 1.4;
      ctx.fillRect(mx - 7, topWallY - maxTubeH - 3, 14, maxTubeH + 3);
      ctx.strokeRect(mx - 7, topWallY - maxTubeH - 3, 14, maxTubeH + 3);

      ctx.fillStyle = color;
      ctx.fillRect(mx - 5, topWallY - colH, 10, colH);

      ctx.fillStyle = pal.textPrimary;
      ctx.font = '700 10.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${label}: ${pressureVal.toFixed(0)} mmHg`, mx, topWallY - maxTubeH - 17);
      ctx.fillStyle = pal.accentCyan;
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(`v = ${velVal.toFixed(0)} ${isTr ? 'cm/sn' : 'cm/s'}`, mx, topWallY - maxTubeH - 6);
      ctx.textAlign = 'left';
    };

    drawManometer(0.16, state.p1MmHg, state.v1CmS, isTr ? 'P₁ (Giriş)' : 'P₁ (Inlet)', '#10b981');
    drawManometer(
      0.50,
      state.p2MmHg,
      state.v2CmS,
      state.isStenosis
        ? (isTr ? 'P₂ (Venturi)' : 'P₂ (Venturi)')
        : state.isAneurysm
        ? (isTr ? 'P₂ (Kese)' : 'P₂ (Sac)')
        : (isTr ? 'P₂ (Orta)' : 'P₂ (Mid)'),
      state.isStenosis ? '#0ea5e9' : '#f43f5e'
    );
    drawManometer(
      0.84,
      state.pDistalRealMmHg,
      state.v1CmS,
      isTr ? 'P₃ (Distal)' : 'P₃ (Distal)',
      state.expansionLossMmHg > 8 ? '#f59e0b' : '#10b981'
    );

    for (let i = 0; i < 65; i++) {
      const p = this.particles[i];
      const rLocal = rAt(p.x);
      const areaRatio = Math.pow(state.r1Mm / rLocal, 2);
      const localSpeed = Math.min(2.6, Math.max(0.08, (state.v1CmS / 115) * areaRatio));
      p.x = (p.x + dt * localSpeed * 0.42) % 1;
      const px = xStart + p.x * vesselW;
      // Post-stenotic eddy jitter downstream of throat (p.x > 0.56)
      const postTurb = state.isStenosis && p.x > 0.56 ? Math.sin(this.time * 14 + p.phase) * 5 * Math.min(1, state.expansionLossMmHg / 25) : 0;
      const py = cy + p.rNorm * (rLocal * scalePxPerMm - 5) + postTurb;
      this.drawRBC(ctx, px, Math.max(cy - rLocal * scalePxPerMm + 4, Math.min(cy + rLocal * scalePxPerMm - 4, py)), p.size, 0);
    }
  }

  /**
   * MODULE 3: Reynolds Number (Laminar Parabolic vs. Turbulent Vortex Eddies + Phonocardiogram)
   */
  renderReynolds(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const cy = h * 0.42;
    const xStart = 42;
    const xEnd = w - 42;
    const vesselW = xEnd - xStart;
    const radiusPx = Math.min(62, Math.max(22, (state.diameterMm / 25) * 62));
    const stenosisFrac = state.stenosisPct / 100;

    const rAt = (xNorm) => {
      if (stenosisFrac <= 0.01) return radiusPx;
      const throat = Math.exp(-Math.pow((xNorm - 0.32) / 0.09, 2));
      return radiusPx * (1 - stenosisFrac * 0.76 * throat);
    };

    ctx.beginPath();
    for (let i = 0; i <= 70; i++) {
      const xn = i / 70;
      const x = xStart + xn * vesselW;
      const r = rAt(xn);
      if (i === 0) ctx.moveTo(x, cy - r);
      else ctx.lineTo(x, cy - r);
    }
    for (let i = 70; i >= 0; i--) {
      const xn = i / 70;
      const x = xStart + xn * vesselW;
      const r = rAt(xn);
      ctx.lineTo(x, cy + r);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(185, 28, 28, 0.26)';
    ctx.fill();
    ctx.lineWidth = 3.6;
    ctx.strokeStyle = state.regimeCode === 'turbulent' ? '#f59e0b' : state.regimeCode === 'transitional' ? '#eab308' : '#0ea5e9';
    ctx.stroke();

    const turb = state.turbulenceIntensity;
    ctx.save();
    for (let s = -0.7; s <= 0.71; s += 0.35) {
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const xn = i / 80;
        const x = xStart + xn * vesselW;
        const r = rAt(xn);
        const postStenosisWeight = stenosisFrac > 0 ? Math.max(0.2, Math.min(1, (xn - 0.25) * 2.2)) : 1.0;
        const swirl = turb * postStenosisWeight * 15 * Math.sin(xn * 28 - this.time * 14 + s * 7);
        const y = cy + s * (r - 8) + swirl;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = turb > 0.2 ? 'rgba(245, 158, 11, 0.55)' : 'rgba(14, 165, 233, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.restore();

    const baseSpeed = Math.min(2.2, Math.max(0.15, state.velocityCmS / 65));
    for (let i = 0; i < 65; i++) {
      const p = this.particles[i];
      const rLocal = rAt(p.x);
      const jetBoost = radiusPx / Math.max(8, rLocal);
      p.x = (p.x + dt * baseSpeed * jetBoost * 0.44) % 1;
      const px = xStart + p.x * vesselW;
      const postJet = stenosisFrac > 0 ? Math.max(0.2, Math.min(1, (p.x - 0.28) * 2.5)) : 1.0;
      const eddyY = turb * postJet * 14 * Math.cos(this.time * 12 + p.phase + p.x * 20);
      const py = cy + p.rNorm * (rLocal - 7) + eddyY;
      const spin = turb * postJet * (this.time * 8 + p.phase);
      this.drawRBC(ctx, px, Math.max(cy - rLocal + 5, Math.min(cy + rLocal - 5, py)), p.size, spin);
    }

    // Phonocardiogram trace at bottom
    const phonoY = h * 0.84;
    ctx.fillStyle = pal.cardBg;
    ctx.strokeStyle = pal.cardBorder;
    ctx.lineWidth = 1;
    ctx.fillRect(xStart, phonoY - 18, vesselW, 34);
    ctx.strokeRect(xStart, phonoY - 18, vesselW, 34);

    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const xn = i / 120;
      const x = xStart + xn * vesselW;
      const env = Math.sin(xn * Math.PI * 2) ** 2;
      const noise = turb > 0.05
        ? (Math.sin(xn * 190 + this.time * 45) * 0.6 + Math.cos(xn * 310 - this.time * 60) * 0.4) * 13 * turb * env
        : Math.sin(xn * 20 + this.time * 4) * 0.8;
      const y = phonoY + noise;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = turb > 0.4 ? '#f43f5e' : turb > 0.05 ? '#f59e0b' : '#10b981';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = pal.textMuted;
    ctx.font = '600 11px Inter, system-ui, sans-serif';
    ctx.fillText(
      isTr ? `Stetoskop Fonokardiyogramı: ${state.clinicalSound}` : `Stethoscope Phonocardiogram: ${state.clinicalSound}`,
      xStart + 6,
      phonoY - 24
    );
  }

  /**
   * MODULE 4: Law of Laplace — Supports Macro (mm Aorta/LV) AND True Micro (μm Capillary Paradox!)
   */
  renderLaplace(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const cx = w * 0.34;
    const cy = h * 0.50;
    const pulse = 1 + 0.022 * Math.sin(this.time * 5);

    const isMicro = state.scaleMode === 'micro';
    const innerRPx = isMicro
      ? Math.min(72, Math.max(24, state.radiusMm * 4.5)) * pulse
      : Math.min(82, Math.max(16, state.radiusMm * 2.1)) * pulse;
    const wallPx = isMicro
      ? Math.min(14, Math.max(3, state.thicknessMm * 3.2))
      : Math.min(36, Math.max(4, state.thicknessMm * 2.3));
    const outerRPx = innerRPx + wallPx;

    let wallColor = '#10b981';
    if (state.riskLevel === 'critical') wallColor = '#ef4444';
    else if (state.riskLevel === 'warning') wallColor = '#f59e0b';

    if (compareMode && !isMicro) {
      const baseInnerPx = Math.min(82, Math.max(16, baseState.radiusMm * 2.1));
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = pal.accentCyan;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, baseInnerPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Wall ring
    ctx.beginPath();
    ctx.arc(cx, cy, outerRPx, 0, Math.PI * 2);
    ctx.fillStyle = wallColor;
    ctx.globalAlpha = 0.3;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = isMicro ? 2 : 3;
    ctx.strokeStyle = wallColor;
    ctx.stroke();

    // Lumen
    ctx.beginPath();
    ctx.arc(cx, cy, innerRPx, 0, Math.PI * 2);
    const lumenGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, innerRPx);
    lumenGrad.addColorStop(0, '#dc2626');
    lumenGrad.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = lumenGrad;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#fca5a5';
    ctx.stroke();

    // In micro capillary mode, draw a single flexible RBC fitting snugly inside the 8 μm capillary!
    if (isMicro) {
      this.drawRBC(ctx, cx, cy, Math.min(innerRPx * 0.62, 18), Math.sin(this.time * 2) * 0.2);
    } else {
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * innerRPx * 0.36, cy + Math.sin(ang) * innerRPx * 0.36);
        ctx.lineTo(cx + Math.cos(ang) * innerRPx * 0.86, cy + Math.sin(ang) * innerRPx * 0.86);
        ctx.strokeStyle = 'rgba(254, 226, 226, 0.72)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    // Radius line
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + innerRPx, cy);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.fillText(`r = ${state.radiusMm} ${state.radiusUnit}`, cx + 6, cy - 6);

    // Right Diagnostic Card
    const cardX = w * 0.59;
    const cardW = w * 0.37;
    ctx.fillStyle = pal.cardBg;
    ctx.strokeStyle = wallColor;
    ctx.lineWidth = 1.8;
    ctx.fillRect(cardX, 24, cardW, h - 48);
    ctx.strokeRect(cardX, 24, cardW, h - 48);

    ctx.fillStyle = pal.textPrimary;
    ctx.font = '700 12px Inter, system-ui, sans-serif';
    const headerTxt = isMicro
      ? (isTr ? 'Mikro Ölçek (Kapiller): T = P·r' : 'Micro Scale (Capillary): T = P·r')
      : state.geometry === 'sphere'
      ? (isTr ? 'Küresel Boşluk (SV): σ = P·r / 2h' : 'Spherical LV: σ = P·r / 2h')
      : (isTr ? 'Silindirik Damar: σ = P·r / h' : 'Cylindrical Vessel: σ = P·r / h');
    ctx.fillText(headerTxt, cardX + 14, 48, cardW - 24);

    ctx.fillStyle = wallColor;
    ctx.font = '800 19px Inter, system-ui, sans-serif';
    ctx.fillText(`σ = ${state.wallStressKPa.toFixed(1)} kPa`, cardX + 14, 78);

    ctx.fillStyle = pal.textMuted;
    ctx.font = '600 11.5px Inter, system-ui, sans-serif';
    const tensionStr = state.wallTensionNm < 1 ? `${state.wallTensionNm.toFixed(4)} N/m` : `${state.wallTensionNm.toFixed(1)} N/m`;
    ctx.fillText(`${isTr ? 'Lümen Çapı (2r)' : 'Lumen Diameter'}: ${state.diameterDisplay}`, cardX + 14, 106, cardW - 24);
    ctx.fillText(`${isTr ? 'Duvar Kalınlığı (h)' : 'Wall Thickness (h)'}: ${state.thicknessMm.toFixed(1)} ${state.radiusUnit}`, cardX + 14, 126, cardW - 24);
    ctx.fillText(`${isTr ? 'Duvar Gerilimi (T)' : 'Wall Tension (T)'}: ${tensionStr}`, cardX + 14, 146, cardW - 24);

    const barW = cardW - 28;
    const stressFrac = Math.min(1, state.wallStressKPa / 380);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.fillRect(cardX + 14, 164, barW, 10);
    ctx.fillStyle = wallColor;
    ctx.fillRect(cardX + 14, 164, barW * stressFrac, 10);

    ctx.fillStyle = wallColor;
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.fillText(state.riskStatus, cardX + 14, 194, cardW - 24);
  }

  /**
   * MODULE 5: Pascal's Principle & Hydrostatics — NOW WITH LIVE BRACHIAL ARTERY CUFF SQUEEZE ANIMATION!
   */
  renderPascal(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    // Left third: Tilt-Table Human Column
    const cx = w * 0.22;
    const cy = h * 0.50;
    const bodyLen = Math.min(170, h * 0.64);
    const rad = ((state.tiltAngleDeg - 90) * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rad);

    ctx.fillStyle = '#475569';
    ctx.fillRect(-24, -bodyLen * 0.52, 48, bodyLen * 1.04);

    ctx.beginPath();
    ctx.arc(0, -bodyLen * 0.38, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#94a3b8';
    ctx.fill();

    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(-7, -bodyLen * 0.35);
    ctx.lineTo(-7, bodyLen * 0.45);
    ctx.stroke();

    ctx.lineWidth = 4 + state.pVenFoot / 32;
    ctx.strokeStyle = '#3b82f6';
    ctx.beginPath();
    ctx.moveTo(7, -bodyLen * 0.35);
    ctx.lineTo(7, bodyLen * 0.45);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -8, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f43f5e';
    ctx.fill();
    ctx.restore();

    // Right area: 3 hydrostatic rows + Animated Pascal Brachial Cuff Cross-Section
    const infoX = w * 0.44;
    const infoW = w - infoX - 18;
    ctx.fillStyle = pal.textPrimary;
    ctx.font = '700 12px Inter, system-ui, sans-serif';
    ctx.fillText(
      isTr
        ? `Postür: ${state.tiltAngleDeg}° (${state.tiltAngleDeg === 0 ? 'Supin / Yatış' : state.tiltAngleDeg === 90 ? 'Dik Ayakta' : 'Eğimli'})`
        : `Posture: ${state.tiltAngleDeg}° (${state.tiltAngleDeg === 0 ? 'Supine' : state.tiltAngleDeg === 90 ? 'Upright' : 'Tilted'})`,
      infoX,
      26
    );

    const rows = [
      { site: isTr ? 'Beyin (−38 cm)' : 'Brain (−38 cm)', art: state.pArtBrain, ven: state.pVenBrain, color: '#0284c7' },
      { site: isTr ? 'Kalp (0 cm)' : 'Heart (0 cm)', art: state.mapHeartMmHg, ven: state.cvpHeartMmHg, color: '#10b981' },
      { site: isTr ? 'Ayak (+115 cm)' : 'Ankle (+115 cm)', art: state.pArtFoot, ven: state.pVenFoot, color: '#f59e0b' }
    ];

    rows.forEach((r, idx) => {
      const ry = 46 + idx * 32;
      ctx.fillStyle = pal.cardBg;
      ctx.strokeStyle = pal.cardBorder;
      ctx.lineWidth = 1;
      ctx.fillRect(infoX, ry - 12, infoW, 27);
      ctx.strokeRect(infoX, ry - 12, infoW, 27);

      ctx.fillStyle = r.color;
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText(r.site, infoX + 8, ry + 5);
      ctx.fillStyle = pal.textPrimary;
      ctx.textAlign = 'right';
      ctx.fillText(`Art: ${r.art.toFixed(0)} mmHg  |  Ven: ${r.ven.toFixed(0)} mmHg`, infoX + infoW - 8, ry + 5);
      ctx.textAlign = 'left';
    });

    // Live Animated Brachial Artery Sphygmomanometer Cuff Visual Box (Pascal's Principle!)
    const boxY = 148;
    const boxH = h - boxY - 14;
    ctx.fillStyle = pal.cardBg;
    ctx.strokeStyle = state.korotkoffActive ? '#f59e0b' : '#a855f7';
    ctx.lineWidth = 1.6;
    ctx.fillRect(infoX, boxY, infoW, boxH);
    ctx.strokeRect(infoX, boxY, infoW, boxH);

    ctx.fillStyle = pal.accentPurple;
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.fillText(
      isTr
        ? `Pascal Manşonu (${state.cuffPressureMmHg} mmHg vs Kol ${state.sbpArm}/${state.dbpArm} mmHg)`
        : `Pascal BP Cuff (${state.cuffPressureMmHg} mmHg vs Arm ${state.sbpArm}/${state.dbpArm} mmHg)`,
      infoX + 10,
      boxY + 18,
      infoW - 20
    );

    // Mini animated Brachial Artery Lumen being squeezed by uniform external cuff arrows!
    const artX = infoX + 54;
    const artY = boxY + boxH * 0.62;
    const beatPhase = (this.time * 1.25) % 1;
    const isSystolePeak = beatPhase < 0.25;

    let openFrac = 1.0 - state.brachialCompressionFrac * 0.92;
    if (state.cuffZone === 'occluded') {
      openFrac = 0.08;
    } else if (state.cuffZone === 'korotkoff') {
      // Snaps open during systolic peak, collapses during diastole!
      openFrac = isSystolePeak ? 0.68 : 0.12;
    }

    const rx = 26;
    const ry = Math.max(2.5, 19 * openFrac);

    // Outer cuff pressure ring (uniform Pascal compression!)
    ctx.beginPath();
    ctx.arc(artX, artY, 31, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(168, 85, 247, ${0.25 + (state.cuffPressureMmHg / 160) * 0.75})`;
    ctx.lineWidth = 3 + (state.cuffPressureMmHg / 160) * 4;
    ctx.stroke();

    // Brachial Artery compressed ellipse
    ctx.beginPath();
    ctx.ellipse(artX, artY, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = state.cuffZone === 'occluded' ? '#7f1d1d' : state.korotkoffActive && isSystolePeak ? '#f59e0b' : '#ef4444';
    ctx.fill();
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Status text beside squeezed brachial artery
    const txtX = infoX + 102;
    ctx.fillStyle = state.korotkoffActive ? '#f59e0b' : pal.textPrimary;
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.fillText(state.brachialFlowState, txtX, artY - 4, infoW - 112);
    ctx.fillStyle = pal.textMuted;
    ctx.font = '500 10.5px Inter, system-ui, sans-serif';
    ctx.fillText(
      state.korotkoffActive
        ? (isTr ? 'Her sistolde kesikli açılma → Korotkoff sesi!' : 'Intermittent systolic snap → Korotkoff tap!')
        : state.cuffZone === 'occluded'
        ? (isTr ? 'Eşit dış basınç arteri tam kapattı' : 'Uniform external cuff pressure occluded lumen')
        : (isTr ? 'Arter açık — sessiz laminer akım' : 'Artery open — silent laminar flow'),
      txtX,
      artY + 14,
      infoW - 112
    );
  }

  /**
   * MODULE 6: Windkessel Effect — NOW WITH AORTIC REGURGITATION RETROGRADE LEAKAGE ARROWS!
   */
  renderWindkessel(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const cy = h * 0.54;
    const xStart = 64;
    const xEnd = w - 50;
    const vesselW = xEnd - xStart;

    const cycleSec = 60 / state.heartRateBpm;
    const tMod = this.time % cycleSec;
    const systoleSec = Math.min(0.36, 0.18 + 0.14 * (70 / state.heartRateBpm));
    const isSystole = tMod < systoleSec;
    const hasRegurg = (state.regurgFractionPct || 0) > 4;

    const bulgeAmp = isSystole
      ? Math.sin((tMod / systoleSec) * Math.PI) * (state.complianceMlMmHg * 11) * (state.strokeVolumeMl / 75)
      : Math.exp(-(tMod - systoleSec) / state.tauSec) * (state.complianceMlMmHg * 4.5);

    const baseR = 30;

    ctx.beginPath();
    for (let i = 0; i <= 70; i++) {
      const xn = i / 70;
      const x = xStart + xn * vesselW;
      const r = baseR + bulgeAmp * Math.sin(xn * Math.PI);
      if (i === 0) ctx.moveTo(x, cy - r);
      else ctx.lineTo(x, cy - r);
    }
    for (let i = 70; i >= 0; i--) {
      const xn = i / 70;
      const x = xStart + xn * vesselW;
      const r = baseR + bulgeAmp * Math.sin(xn * Math.PI);
      ctx.lineTo(x, cy + r);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, cy - 55, 0, cy + 55);
    grad.addColorStop(0, 'rgba(168, 85, 247, 0.36)');
    grad.addColorStop(0.5, 'rgba(239, 68, 68, 0.28)');
    grad.addColorStop(1, 'rgba(168, 85, 247, 0.36)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = state.complianceMlMmHg < 1.0 ? 5.5 : 3.4;
    ctx.strokeStyle = state.complianceMlMmHg < 1.0 ? '#f59e0b' : '#a855f7';
    ctx.stroke();

    // Aortic Valve leaflets (with central regurgitant gap in diastole if regurgFractionPct > 4%)
    ctx.beginPath();
    if (isSystole) {
      ctx.moveTo(xStart, cy - baseR);
      ctx.lineTo(xStart + 20, cy - baseR + 8);
      ctx.moveTo(xStart, cy + baseR);
      ctx.lineTo(xStart + 20, cy + baseR - 8);
    } else if (hasRegurg) {
      const gap = 4 + (state.regurgFractionPct / 45) * 10;
      ctx.moveTo(xStart, cy - baseR);
      ctx.lineTo(xStart + 6, cy - gap);
      ctx.moveTo(xStart, cy + baseR);
      ctx.lineTo(xStart + 6, cy + gap);
    } else {
      ctx.moveTo(xStart, cy - baseR);
      ctx.lineTo(xStart + 6, cy);
      ctx.lineTo(xStart, cy + baseR);
    }
    ctx.strokeStyle = pal.valveStroke;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Retrograde Regurgitant Leakage Arrow during Diastole!
    if (!isSystole && hasRegurg) {
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = '#f59e0b';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(xStart + 34, cy);
      ctx.lineTo(xStart - 24, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(xStart - 30, cy);
      ctx.lineTo(xStart - 20, cy - 6);
      ctx.lineTo(xStart - 20, cy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.font = '700 10.5px Inter, system-ui, sans-serif';
      ctx.fillText(isTr ? 'Geri Kaçış!' : 'Regurg!', xStart - 54, cy - 12);
      ctx.restore();
    }

    const midX = xStart + vesselW * 0.5;
    const midR = baseR + bulgeAmp;
    ctx.fillStyle = pal.accentPurple;
    ctx.font = '700 11.5px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      isSystole
        ? (isTr ? 'SİSTOL: Aort Kapağı AÇIK → Elastik Duvar Enerji Depolar' : 'SYSTOLE: Aortic Valve OPEN → Elastic Wall Stores Energy')
        : hasRegurg
        ? (isTr ? 'DİYASTOL: Aort Yetmezliği → Sol Ventriküle Geri Kaçış!' : 'DIASTOLE: Aortic Regurgitation → Retrograde Leak into LV!')
        : (isTr ? 'DİYASTOL: Kapak KAPALI → Elastik Geri Yaylanma Akımı Sürdürür' : 'DIASTOLE: Valve CLOSED → Elastic Recoil Maintains Flow'),
      midX,
      Math.max(22, cy - midR - 18)
    );
    ctx.textAlign = 'left';

    const diastolicFlowFactor = Math.min(1, state.complianceMlMmHg / 1.5);
    const instantSpeed = isSystole ? 1.45 : hasRegurg ? 0.12 : 0.2 + 0.72 * diastolicFlowFactor;

    for (let i = 0; i < 60; i++) {
      const p = this.particles[i];
      // Near valve during diastole with aortic regurg, some RBCs drift backward!
      const dir = !isSystole && hasRegurg && p.x < 0.22 ? -0.9 : 1;
      p.x = (p.x + dt * instantSpeed * 0.45 * dir + 1) % 1;
      const px = xStart + p.x * vesselW;
      const rLocal = baseR + bulgeAmp * Math.sin(p.x * Math.PI);
      const py = cy + p.rNorm * (rLocal - 6);
      this.drawRBC(ctx, px, py, p.size, 0);
    }
  }

  /**
   * MODULE 7: Series vs. Parallel Vascular Networks
   */
  renderParallel(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const leftRailX = 82;
    const rightRailX = w - 82;
    const topY = 24;
    const botY = h - 24;
    const organs = state.organFlows;
    const rowStep = (botY - topY) / Math.max(1, organs.length - 1);

    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(leftRailX, topY);
    ctx.lineTo(leftRailX, botY);
    ctx.stroke();

    ctx.strokeStyle = '#3b82f6';
    ctx.beginPath();
    ctx.moveTo(rightRailX, topY);
    ctx.lineTo(rightRailX, botY);
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.fillText(isTr ? `Aort` : `Aorta`, leftRailX - 44, topY + 6);
    ctx.fillStyle = pal.textMuted;
    ctx.fillText(`${state.mapMmHg} mmHg`, leftRailX - 58, topY + 20);

    ctx.fillStyle = '#3b82f6';
    ctx.fillText(isTr ? `Vena Kava` : `Vena Cava`, rightRailX + 10, topY + 6);

    organs.forEach((org, idx) => {
      const y = organs.length === 1 ? (topY + botY) / 2 : topY + idx * rowStep;
      const lineThickness = Math.max(2, Math.min(8.5, org.flowLMin * 3.6));

      ctx.beginPath();
      ctx.moveTo(leftRailX, y);
      ctx.lineTo(rightRailX, y);
      ctx.strokeStyle = org.color;
      ctx.lineWidth = lineThickness;
      ctx.globalAlpha = 0.55;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const midX = (leftRailX + rightRailX) / 2;
      const boxHalfW = Math.min(130, (rightRailX - leftRailX) * 0.34);
      ctx.fillStyle = pal.cardBg;
      ctx.strokeStyle = org.color;
      ctx.lineWidth = 1.6;
      ctx.fillRect(midX - boxHalfW, y - 12, boxHalfW * 2, 24);
      ctx.strokeRect(midX - boxHalfW, y - 12, boxHalfW * 2, 24);

      ctx.fillStyle = pal.textPrimary;
      ctx.font = '600 10.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${org.name}: R=${org.r}`, midX - boxHalfW + 8, y + 4);
      ctx.fillStyle = org.color;
      ctx.font = '700 10.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`${org.flowMlMin} ${isTr ? 'mL/dk' : 'mL/min'} (${isTr ? '%' + org.pctCO : org.pctCO + '%'})`, midX + boxHalfW - 8, y + 4);
      ctx.textAlign = 'left';

      const dotSpeed = Math.min(1.8, Math.max(0.12, org.flowLMin * 0.45));
      for (let d = 0; d < 4; d++) {
        const prog = (this.time * dotSpeed + d * 0.25 + idx * 0.13) % 1;
        const dx = leftRailX + prog * (rightRailX - leftRailX);
        if (dx < midX - boxHalfW - 4 || dx > midX + boxHalfW + 4) {
          this.drawRBC(ctx, dx, y, 4.1, 0);
        }
      }
    });
  }

  /**
   * MODULE 8: Starling Forces + Fåhræus-Lindqvist Micro-Rheology
   */
  renderStarling(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const capY = h * 0.34;
    const xStart = 36;
    const xEnd = w * 0.65;
    const capW = xEnd - xStart;
    const capR = 23;

    // Interstitial Space fluid swelling scales with edemaSeverity
    const edemaAlpha = Math.min(0.55, 0.08 + state.edemaSeverity * 0.025);
    ctx.fillStyle = `rgba(56, 189, 248, ${edemaAlpha})`;
    ctx.fillRect(xStart, capY + capR + 6, capW, h - (capY + capR + 22));
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.strokeRect(xStart, capY + capR + 6, capW, h - (capY + capR + 22));

    ctx.fillStyle = pal.textPrimary;
    ctx.font = '600 11px Inter, system-ui, sans-serif';
    ctx.fillText(
      isTr
        ? `İnterstisyel Aralık (Jv = ${state.jvNetMlMin >= 0 ? '+' : ''}${state.jvNetMlMin} mL/dk) — ${state.starlingState}`
        : `Interstitial Space (Jv = ${state.jvNetMlMin >= 0 ? '+' : ''}${state.jvNetMlMin} mL/min) — ${state.starlingState}`,
      xStart + 8,
      h - 24,
      capW - 16
    );

    const capGrad = ctx.createLinearGradient(xStart, 0, xEnd, 0);
    capGrad.addColorStop(0, 'rgba(239, 68, 68, 0.45)');
    capGrad.addColorStop(1, 'rgba(59, 130, 246, 0.45)');
    ctx.fillStyle = capGrad;
    ctx.fillRect(xStart, capY - capR, capW, capR * 2);

    ctx.save();
    const gapSize = Math.round(3 + (1 - state.reflectionCoeff) * 14 + (state.kfMlMinMmHg - 1) * 3);
    ctx.setLineDash([12, Math.max(2, gapSize)]);
    ctx.strokeStyle = pal.endoStroke;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(xStart, capY - capR);
    ctx.lineTo(xEnd, capY - capR);
    ctx.moveTo(xStart, capY + capR);
    ctx.lineTo(xEnd, capY + capR);
    ctx.stroke();
    ctx.restore();

    for (let s = 0; s < 5; s++) {
      const frac = s / 4;
      const sx = xStart + 26 + frac * (capW - 52);
      const pcLocal = state.pcArtMmHg + (state.pcVenMmHg - state.pcArtMmHg) * frac;
      const nfpLocal = (pcLocal - state.piMmHg) - state.effectiveOncoticDiff;
      const isFiltration = nfpLocal >= 0;
      const arrowLen = Math.min(44, Math.max(8, Math.abs(nfpLocal) * 1.6 * Math.sqrt(state.kfMlMinMmHg)));

      ctx.strokeStyle = isFiltration ? '#0ea5e9' : '#10b981';
      ctx.fillStyle = isFiltration ? '#0ea5e9' : '#10b981';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (isFiltration) {
        ctx.moveTo(sx, capY + capR - 3);
        ctx.lineTo(sx, capY + capR + arrowLen);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sx, capY + capR + arrowLen + 4);
        ctx.lineTo(sx - 4, capY + capR + arrowLen - 3);
        ctx.lineTo(sx + 4, capY + capR + arrowLen - 3);
        ctx.fill();
      } else {
        ctx.moveTo(sx, capY + capR + arrowLen);
        ctx.lineTo(sx, capY + capR + 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sx, capY + capR - 2);
        ctx.lineTo(sx - 4, capY + capR + 5);
        ctx.lineTo(sx + 4, capY + capR + 5);
        ctx.fill();
      }
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.fillText(`${nfpLocal >= 0 ? '+' : ''}${nfpLocal.toFixed(0)}`, sx - 9, capY - capR - 7);
    }

    for (let i = 0; i < 18; i++) {
      const p = this.particles[i];
      p.x = (p.x + dt * 0.24) % 1;
      const px = xStart + p.x * capW;
      const py = capY + p.rNorm * (capR * 0.44);
      this.drawRBC(ctx, px, py, 5, 0);
    }

    // Right Inset: Fåhræus-Lindqvist
    const insetX = w * 0.68;
    const insetW = w * 0.29;
    ctx.fillStyle = pal.cardBg;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.fillRect(insetX, 20, insetW, h - 40);
    ctx.strokeRect(insetX, 20, insetW, h - 40);

    ctx.fillStyle = '#f59e0b';
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.fillText(isTr ? 'Fåhræus-Lindqvist Etkisi' : 'Fåhræus-Lindqvist Effect', insetX + 10, 42, insetW - 18);
    ctx.fillStyle = pal.textMuted;
    ctx.font = '500 11px Inter, system-ui, sans-serif';
    ctx.fillText(`${isTr ? 'Mikrodamar' : 'Microvessel'} D = ${state.microvesselDiamUm} μm`, insetX + 10, 62);
    ctx.fillStyle = pal.accentCyan;
    ctx.font = '700 13px Inter, system-ui, sans-serif';
    ctx.fillText(`${isTr ? 'Görünür' : 'Apparent'} η = ${state.fahraeusViscosityCp} cP`, insetX + 10, 84);

    const mvY = 136;
    const mvH = 44;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.fillRect(insetX + 12, mvY - mvH / 2, insetW - 24, mvH);
    ctx.strokeStyle = '#f43f5e';
    ctx.strokeRect(insetX + 12, mvY - mvH / 2, insetW - 24, mvH);

    const coreRatio = Math.min(0.85, Math.max(0.28, state.microvesselDiamUm / 180));
    for (let k = 0; k < 7; k++) {
      const rx = insetX + 20 + ((this.time * 38 + k * 24) % Math.max(20, insetW - 40));
      const ry = mvY + Math.sin(k * 2.1) * (mvH * 0.35 * coreRatio);
      this.drawRBC(ctx, rx, ry, 4.8, 0);
    }

    ctx.fillStyle = pal.textMuted;
    ctx.font = '500 10px Inter, system-ui, sans-serif';
    ctx.fillText(isTr ? 'Eksenel göç → duvar kenarında' : 'Axial migration → cell-free', insetX + 12, mvY + 38, insetW - 20);
    ctx.fillText(isTr ? 'hücresiz plazma kayganlaştırması!' : 'plasma lubrication layer!', insetX + 12, mvY + 52, insetW - 20);
  }

  /**
   * MODULE 9 (CAPSTONE): Integrated Systemic Vascular Tree Animation (Aorta -> Capillaries -> Vena Cava)
   */
  renderVascularTree(ctx, w, h, state, baseState, compareMode, dt, isTr, pal) {
    const cy = h * 0.48;
    const xStart = 32;
    const xEnd = w - 32;
    const totalW = xEnd - xStart;
    const segs = state.segments;

    // Normalized visual half-height representing log(Total Cross-Sectional Area) across the 7 segments!
    // Peaks dramatically at Capillaries (idx 4: 4500 cm^2), narrows at Aorta (4.5 cm^2) & Vena Cava (18 cm^2)
    const halfHeightAt = (xNorm) => {
      const idxFloat = xNorm * (segs.length - 1);
      const i0 = Math.min(segs.length - 1, Math.floor(idxFloat));
      const i1 = Math.min(segs.length - 1, i0 + 1);
      const frac = idxFloat - i0;
      const a0 = Math.log10(segs[i0].areaCm2);
      const a1 = Math.log10(segs[i1].areaCm2);
      const logA = a0 + (a1 - a0) * frac;
      // Map log10(4.5)=0.65 .. log10(4500)=3.65 to 16px .. 74px
      return 16 + ((logA - 0.6) / 3.1) * Math.min(64, h * 0.25);
    };

    // Draw expanding-then-narrowing total cross-sectional area silhouette (Arterial Red -> Capillary Purple -> Venous Blue)
    ctx.beginPath();
    for (let i = 0; i <= 70; i++) {
      const xn = i / 70;
      const x = xStart + xn * totalW;
      const r = halfHeightAt(xn);
      if (i === 0) ctx.moveTo(x, cy - r);
      else ctx.lineTo(x, cy - r);
    }
    for (let i = 70; i >= 0; i--) {
      const xn = i / 70;
      const x = xStart + xn * totalW;
      const r = halfHeightAt(xn);
      ctx.lineTo(x, cy + r);
    }
    ctx.closePath();

    const treeGrad = ctx.createLinearGradient(xStart, 0, xEnd, 0);
    treeGrad.addColorStop(0.0, 'rgba(239, 68, 68, 0.42)');
    treeGrad.addColorStop(0.45, 'rgba(245, 158, 11, 0.35)');
    treeGrad.addColorStop(0.67, 'rgba(168, 85, 247, 0.38)');
    treeGrad.addColorStop(1.0, 'rgba(59, 130, 246, 0.42)');
    ctx.fillStyle = treeGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Vertical dividers & segment labels (Area + Pressure + Velocity)
    segs.forEach((seg, idx) => {
      const xn = idx / (segs.length - 1);
      const sx = xStart + xn * totalW;
      const rH = halfHeightAt(xn);

      ctx.strokeStyle = pal.grid;
      ctx.beginPath();
      ctx.moveTo(sx, 22);
      ctx.lineTo(sx, h - 22);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = pal.textPrimary;
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.fillText(seg.label, sx, 16);

      // Mean pressure badge above vessel
      ctx.fillStyle = '#f43f5e';
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.fillText(`${seg.meanPressureMmHg.toFixed(0)} mmHg`, sx, cy - rH - 8);

      // Velocity & Total Area below vessel
      ctx.fillStyle = pal.accentCyan;
      ctx.font = '600 9.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `${seg.velocityCmS < 1 ? seg.velocityCmS.toFixed(2) : seg.velocityCmS.toFixed(0)} ${isTr ? 'cm/sn' : 'cm/s'}`,
        sx,
        cy + rH + 14
      );
      ctx.fillStyle = pal.textMuted;
      ctx.font = '500 9px Inter, system-ui, sans-serif';
      ctx.fillText(`A=${seg.areaCm2} cm²`, sx, cy + rH + 26);
    });
    ctx.textAlign = 'left';

    // Animate RBC particles whose speed visually obeys Continuity (fast in Aorta -> gentle crawl in Capillaries -> fast again in Vena Cava!)
    const speedFactor = state.cardiacOutputLMin / 5.2;
    for (let i = 0; i < 72; i++) {
      const p = this.particles[i];
      const idxFloat = p.x * (segs.length - 1);
      const i0 = Math.min(segs.length - 1, Math.floor(idxFloat));
      const vLocal = segs[i0].velocityCmS;
      // Smoothly map velocity (0.02 .. 35 cm/s) into visually readable crawl vs sprint speed
      const visualSpeed = (0.035 + Math.pow(Math.min(40, vLocal) / 40, 0.55) * 0.45) * speedFactor;
      p.x = (p.x + dt * visualSpeed) % 1;
      const px = xStart + p.x * totalW;
      const rLocal = halfHeightAt(p.x);
      const py = cy + p.rNorm * (rLocal - 6);
      this.drawRBC(ctx, px, py, 3.8, 0);
    }
  }
}
