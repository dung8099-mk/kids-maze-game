import { storage } from './storage';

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
