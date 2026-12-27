import { storage } from './storage';
import { MAPS_PER_LEVEL } from '../config/levels';

export interface Settings { sfx: boolean; music: boolean; voice: boolean; character: string }
const DEFAULTS: Settings = { sfx: true, music: false, voice: true, character: 'boy' };

let current: Settings = storage.get('settings', DEFAULTS);
const listeners: ((s: Settings) => void)[] = [];

export const settings = {
  get: () => current,
  set(patch: Partial<Settings>) {
    current = { ...current, ...patch };
    storage.set('settings', current);
    listeners.forEach(l => l(current));
  },
  onChange(fn: (s: Settings) => void) { listeners.push(fn); },
};

/** 레벨별 별 개수 저장: { [themeId]: { [level]: stars } } */
type Progress = Record<string, Record<number, number>>;
let progress: Progress = storage.get<Progress>('progress', {});

export const progressStore = {
  stars(themeId: string, level: number) { return progress[themeId]?.[level] ?? 0; },
  record(themeId: string, level: number, stars: number) {
    const t = (progress[themeId] ??= {});
    t[level] = Math.max(t[level] ?? 0, stars);
    storage.set('progress', progress);
  },
  lastLevel(themeId: string) {
    const t = progress[themeId] ?? {};
    const done = Object.keys(t).map(Number);
    return done.length ? Math.max(...done) : 0;
  },
  reset() { progress = {}; storage.remove('progress'); },
};

/** 이번 바퀴에 이미 나온 맵 번호: { [themeId]: { [level]: 나온 순서대로 } } */
type PlayedMaps = Record<string, Record<number, number[]>>;
let playedMaps: PlayedMaps = storage.get<PlayedMaps>('maps', {});

export const mapStore = {
  /** 아직 안 나온 맵 중 하나를 무작위로 고른다. 모두 나왔으면 새 바퀴 시작 (직전 맵은 연달아 나오지 않음) */
  next(themeId: string, level: number): number {
    const t = (playedMaps[themeId] ??= {});
    let played = t[level] ?? [];
    const all = Array.from({ length: MAPS_PER_LEVEL }, (_, i) => i);
    let left = all.filter(v => !played.includes(v));
    if (!left.length) {
      const last = played[played.length - 1];
      left = all.filter(v => v !== last);
      played = [];
    }
    const pick = left[Math.floor(Math.random() * left.length)];
    t[level] = [...played, pick];
    storage.set('maps', playedMaps);
    return pick;
  },
  reset() { playedMaps = {}; storage.remove('maps'); },
};
