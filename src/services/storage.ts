/**
 * 저장소 래퍼. 지금은 localStorage, 앱으로 바꿀 때는 이 파일만
 * Capacitor Preferences 등으로 교체하면 된다.
 */
const PREFIX = 'kidsmaze:';

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
    } catch { return fallback; }
  },
  set(key: string, value: unknown) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* 저장 불가 환경은 무시 */ }
  },
  remove(key: string) {
    try { localStorage.removeItem(PREFIX + key); } catch { /* noop */ }
  },
};
