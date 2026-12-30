/**
 * Generative Spatial Web Audio Engine for ÆTHERA SPA.
 * Synthesizes delicate organic room acoustics in real time with zero external audio files:
 * - Sala d'Acqua: warm echoing mineral water movement + crystalline droplets
 * - Giardino Segreto: gentle Mediterranean breeze through olive leaves
 * - Suite Botanica & Santuario: deep warm harmonic singing-bowl drones
 */
export class SpaAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.currentRoom = 'vasche';
    this.master = null;
    this.waterGain = null;
    this.windGain = null;
    this.zenGain = null;
    this.dropTimer = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(ctx.destination);

    // Shared pink-like filtered noise buffer (4 seconds seamless loop)
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      const sample = (b0 + b1 + b2 + white * 0.1848) * 0.08;
      // Crossfade loop ends smoothly
      const edge = Math.min(i, bufferSize - 1 - i) / (ctx.sampleRate * 0.25);
      data[i] = sample * Math.min(1, edge);
      b3 = sample;
    }
    void b3;

    // 1. Water room bed (warm low-pass water flow + slow LFO swell)
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = noiseBuffer;
    waterSrc.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 340;
    waterFilter.Q.value = 0.85;
    const waterLfo = ctx.createOscillator();
    waterLfo.frequency.value = 0.14;
    const waterLfoGain = ctx.createGain();
    waterLfoGain.gain.value = 95;
    waterLfo.connect(waterLfoGain);
    waterLfoGain.connect(waterFilter.frequency);
    this.waterGain = ctx.createGain();
    this.waterGain.gain.value = 0.32;
    waterSrc.connect(waterFilter);
    waterFilter.connect(this.waterGain);
    this.waterGain.connect(this.master);
    waterSrc.start();
    waterLfo.start();

    // 2. Garden breeze bed (airy higher-band leaf rustle + slow wind swell)
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuffer;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 780;
    windFilter.Q.value = 0.65;
    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.09;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 260;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.05;
    windSrc.connect(windFilter);
    windFilter.connect(this.windGain);
    this.windGain.connect(this.master);
    windSrc.start();
    windLfo.start();

    // 3. Massage rooms warm harmonic drone (Fmaj9 meditative chord: 174.6Hz, 261.6Hz, 329.6Hz, 392Hz)
    this.zenGain = ctx.createGain();
    this.zenGain.gain.value = 0.08;
    this.zenGain.connect(this.master);
    [174.61, 261.63, 329.63, 392.0].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.045 / (i + 1);
      const breath = ctx.createOscillator();
      breath.frequency.value = 0.07 + i * 0.023;
      const bg = ctx.createGain();
      bg.gain.value = 0.018 / (i + 1);
      breath.connect(bg);
      bg.connect(g.gain);
      osc.connect(g);
      g.connect(this.zenGain);
      osc.start();
      breath.start();
    });

    this.scheduleDroplets();
    this.setRoom(this.currentRoom);
  }

  scheduleDroplets() {
    if (this.dropTimer) clearInterval(this.dropTimer);
    this.dropTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || document.hidden) return;
      if (this.currentRoom === 'vasche' && Math.random() < 0.55) {
        this.playWaterDrop(0.028);
      } else if (this.currentRoom !== 'vasche' && Math.random() < 0.3) {
        this.playSoftChime();
      }
    }, 2900);
  }

  playWaterDrop(volume = 0.03) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const base = 560 + Math.random() * 420;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.48, now + 0.09);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.34);
  }

  playSoftChime() {
    if (!this.enabled || !this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 987.77];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.016, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 2.5);
  }

  setRoom(roomId) {
    this.currentRoom = roomId;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const mixes = {
      vasche: { water: 0.34, wind: 0.04, zen: 0.09 },
      giardino: { water: 0.06, wind: 0.28, zen: 0.08 },
      suite: { water: 0.04, wind: 0.09, zen: 0.24 },
      santuario: { water: 0.03, wind: 0.06, zen: 0.28 }
    };
    const m = mixes[roomId] || mixes.vasche;
    this.waterGain.gain.setTargetAtTime(m.water, now, 0.8);
    this.windGain.gain.setTargetAtTime(m.wind, now, 0.8);
    this.zenGain.gain.setTargetAtTime(m.zen, now, 0.8);
  }

  toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.enabled ? 0.42 : 0.0001, now, 0.45);
    return this.enabled;
  }
}
