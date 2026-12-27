// 모든 테마·레벨의 맵을 만들어 규칙(정답 길이 범위, 중복 없음, 아이템 수, 항상 같은 결과)을 검사한다
import { createServer } from 'vite';

const s = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error' });
const { LEVELS, MAPS_PER_LEVEL } = await s.ssrLoadModule('/src/config/levels.ts');
const { THEMES } = await s.ssrLoadModule('/src/config/themes/index.ts');
const { buildLevel } = await s.ssrLoadModule('/src/game/level.ts');

let errors = 0, total = 0;
const fail = msg => { errors++; console.error('✗ ' + msg); };
for (const d of LEVELS) {
  let min = Infinity, max = 0, slow = 0;
  for (const t of THEMES) {
    const bg = t.backgrounds[Math.min(d.bg, t.backgrounds.length - 1)];
    const make = v => buildLevel(d, t.id, v, t.items.length, bg.decor.length, bg.decorDensity);
    const seen = new Set();
    for (let v = 0; v < MAPS_PER_LEVEL; v++) {
      const name = `${t.id} 레벨 ${d.level} 맵 ${v}`;
      const t0 = performance.now();
      const l = make(v);
      slow = Math.max(slow, performance.now() - t0);
      const n = l.solution.length;
      if (n < d.path[0] || n > d.path[1]) fail(`${name}: 정답 길이 ${n}`);
      if (seen.has(l.solution.join())) fail(`${name}: 앞 맵과 같은 길`);
      if (l.items.length !== d.items) fail(`${name}: 아이템 ${l.items.length}/${d.items}`);
      if (JSON.stringify(make(v)) !== JSON.stringify(l)) fail(`${name}: 만들 때마다 다름`);
      seen.add(l.solution.join());
      min = Math.min(min, n); max = Math.max(max, n); total++;
    }
  }
  console.log(`레벨 ${d.level}: 정답 ${min}~${max}칸, 최대 ${slow.toFixed(1)}ms`);
}
await s.close();
console.log(`맵 ${total}개 검사, 문제 ${errors}개`);
process.exit(errors ? 1 : 0);
