/**
 * HemodynIQ v4.0 — Pure Web Audio API Clinical Stethoscope Synthesizer
 * Synthesizes realistic S1–S2 heart sounds, crescendo-decrescendo systolic murmurs / bruits
 * (driven by Reynolds turbulenceIntensity), diastolic aortic regurgitation murmurs, and
 * rhythmic Korotkoff tapping sounds (for Pascal sphygmomanometry) with ZERO external audio files.
 */

export class StethoscopeAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timerId = null;
    this.noiseBuffer = null;
    this.latestContext = {
      moduleId: 'reynolds',
      hrBpm: 72,
      turbulenceIntensity: 0,
      korotkoffActive: false,
      regurgFractionPct: 0
    };
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  createNoiseBuffer() {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 1.5;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink-ish noise filter for realistic turbulent vascular whoosh
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.09) * 1.6;
    }
    this.noiseBuffer = buffer;
  }

  updateParams(params) {
    this.latestContext = { ...this.latestContext, ...params };
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  start() {
    if (!this.ensureContext()) return false;
    this.isPlaying = true;
    this.scheduleNextBeat();
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  scheduleNextBeat() {
    if (!this.isPlaying || !this.ctx) return;
    const { moduleId, hrBpm, turbulenceIntensity, korotkoffActive, regurgFractionPct } = this.latestContext;
    const cycleMs = Math.max(420, Math.min(1400, (60 / Math.max(45, hrBpm || 72)) * 1000));
    const now = this.ctx.currentTime + 0.03;

    if (moduleId === 'pascal') {
      // Brachial Artery Korotkoff Auscultation: sharp tapping ONLY between DBP and SBP
      if (korotkoffActive) {
        this.playKorotkoffTap(now);
      }
    } else {
      // S1 ("Lub") at t=0, S2 ("Dub") at t=0.29s
      const systoleDur = Math.min(0.34, (cycleMs / 1000) * 0.36);
      this.playHeartThump(now, 62, 0.095, 0.42); // S1
      this.playHeartThump(now + systoleDur, 82, 0.075, 0.32); // S2

      // Reynolds / Bernoulli Systolic Turbulent Murmur / Bruit
      if (turbulenceIntensity > 0.06) {
        this.playTurbulentMurmur(now + 0.04, systoleDur - 0.04, turbulenceIntensity, 340);
      }

      // Windkessel Diastolic Decrescendo Murmur for Aortic Regurgitation
      if (moduleId === 'windkessel' && regurgFractionPct > 8) {
        const regIntensity = Math.min(1, regurgFractionPct / 45);
        this.playDiastolicRegurg(now + systoleDur + 0.02, (cycleMs / 1000) - systoleDur - 0.08, regIntensity);
      }
    }

    this.timerId = setTimeout(() => this.scheduleNextBeat(), cycleMs);
  }

  playHeartThump(startTime, freqHz, duration, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqHz * 1.25, startTime);
    osc.frequency.exponentialRampToValueAtTime(freqHz * 0.55, startTime + duration);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(140, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playTurbulentMurmur(startTime, duration, intensity, centerFreq = 360) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq + intensity * 260, startTime);
    filter.Q.setValueAtTime(1.6, startTime);

    const gain = this.ctx.createGain();
    const peak = Math.min(0.55, 0.08 + intensity * 0.45);
    // Diamond-shaped crescendo-decrescendo systolic murmur envelope
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + duration * 0.48);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    src.start(startTime);
    src.stop(startTime + duration + 0.03);
  }

  playDiastolicRegurg(startTime, duration, intensity) {
    if (!this.noiseBuffer || duration < 0.1) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    const gain = this.ctx.createGain();
    const peak = Math.min(0.4, 0.08 + intensity * 0.3);
    // Early diastolic decrescendo blowing murmur
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    src.start(startTime);
    src.stop(startTime + duration + 0.03);
  }

  playKorotkoffTap(startTime) {
    // Crisp arterial wall snapping tap + brief systolic turbulent whoosh
    this.playHeartThump(startTime, 125, 0.055, 0.55);
    this.playTurbulentMurmur(startTime + 0.01, 0.09, 0.55, 480);
  }
}
