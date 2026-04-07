const AC = window.AudioContext || window.webkitAudioContext;
let ctx = null;
let enabled = true;

function init() {
  try {
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
  } catch (e) {}
}

function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
  if (!enabled) return;
  try {
    init();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    g.gain.setValueAtTime(vol, ctx.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(ctx.currentTime + delay);
    o.stop(ctx.currentTime + delay + dur);
  } catch (e) {}
}

function noise(dur, vol = 0.03) {
  if (!enabled) return;
  try {
    init();
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    const fl = ctx.createBiquadFilter();
    fl.type = 'highpass';
    fl.frequency.value = 2200;
    src.buffer = buf;
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    src.connect(fl);
    fl.connect(g);
    g.connect(ctx.destination);
    src.start();
    src.stop(ctx.currentTime + dur);
  } catch (e) {}
}

export const SFX = {
  select() { tone(660, 0.06); tone(880, 0.1, 'sine', 0.06, 0.03); },
  cut() { noise(0.12, 0.06); tone(1100, 0.04, 'sine', 0.03); },
  cutDone() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'sine', 0.07, i * 0.04)); },
  flip() { tone(1000, 0.04, 'sine', 0.05); noise(0.02, 0.02); },
  rare() { [523, 659, 784, 1047, 1318].forEach((f, i) => tone(f, 0.28, 'sine', 0.08, i * 0.05)); },
  ultra() { [523, 784, 1047, 1318, 1568].forEach((f, i) => { tone(f, 0.38, 'sine', 0.1, i * 0.04); tone(f * 1.5, 0.18, 'triangle', 0.03, i * 0.04); }); },
  coin() { tone(1200, 0.04, 'sine', 0.04); tone(1500, 0.05, 'sine', 0.03, 0.03); },
  error() { tone(200, 0.1, 'sawtooth', 0.05); },
};

export function toggleSound() {
  enabled = !enabled;
  return enabled;
}

export function isSoundOn() {
  return enabled;
}
