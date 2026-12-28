import { settings } from './settings';

/** 효과음/배경음은 Web Audio로 직접 합성 (음원 파일 없이 동작, 나중에 파일로 교체 가능) */
let ctx: AudioContext | null = null;
/** 효과음과 음성이 함께 쓰는 오디오 출구 (첫 터치 때 잠금 해제됨) */
export const audioContext = ac;
function ac(): AudioContext | null {
  if (!ctx) {
    const C = window.AudioContext || (window as any).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.18) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  const t = c.currentTime + start;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export const sfx = {
  /** 첫 터치 때 호출해서 모바일 오디오 잠금 해제 */
  unlock() { ac(); },
  tap() { if (settings.get().sfx) tone(660, 0, 0.08, 'triangle', 0.12); },
  item() {
    if (!settings.get().sfx) return;
    [880, 1175, 1568].forEach((f, i) => tone(f, i * 0.07, 0.18, 'triangle'));
  },
  bump() { if (settings.get().sfx) tone(180, 0, 0.12, 'sine', 0.1); },
  clear() {
    if (!settings.get().sfx) return;
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3, 'triangle', 0.2));
  },
  siren() {
    if (!settings.get().sfx) return;
    [988, 784, 988, 784].forEach((f, i) => tone(f, i * 0.18, 0.17, 'square', 0.05));
  },
};

/** 아주 간단한 배경음 (반복 멜로디) */
const MELODY = [523, 587, 659, 523, 659, 698, 784, 0, 784, 698, 659, 587, 523, 587, 523, 0];
let musicTimer: number | null = null;
export const music = {
  start() {
    if (musicTimer !== null || !settings.get().music) return;
    let i = 0;
    musicTimer = window.setInterval(() => {
      const f = MELODY[i++ % MELODY.length];
      if (f) tone(f / 2, 0, 0.32, 'sine', 0.06);
    }, 340);
  },
  stop() { if (musicTimer !== null) { clearInterval(musicTimer); musicTimer = null; } },
  sync() { settings.get().music ? music.start() : music.stop(); },
};
