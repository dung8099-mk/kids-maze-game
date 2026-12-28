// 게임에서 읽어 주는 문장 목록을 코드에서 뽑는다.
//   node scripts/voice-lines.mjs          → { 파일이름: 문장 } 출력
//   node scripts/voice-lines.mjs --check  → 음성 파일이 모두 있고, 문장이 바뀌지 않았는지 검사 (npm run check:voice)
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'vite';

const s = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error' });
const { THEMES } = await s.ssrLoadModule('/src/config/themes/index.ts');
const { LEVELS } = await s.ssrLoadModule('/src/config/levels.ts');
const { CHARACTERS } = await s.ssrLoadModule('/src/art/characters.ts');
const L = await s.ssrLoadModule('/src/config/voiceLines.ts');
await s.close();

const lines = {};
for (const t of THEMES) {
  lines[`${t.id}-intro`] = t.voiceIntro;
  lines[`${t.id}-go`] = t.voiceGo;
  lines[`${t.id}-clear`] = t.voiceClear;
}
for (const l of LEVELS) if (l.level > 1) lines[`level-${l.level}`] = L.levelLine(l.level);
for (const c of CHARACTERS) lines[`hello-${c.id}`] = L.helloLine(c.name);
lines['voice-on'] = L.VOICE_ON_LINE;

if (!process.argv.includes('--check')) console.log(JSON.stringify(lines, null, 1));
else {
  const dir = 'src/assets/voice';
  const made = JSON.parse(readFileSync(`${dir}/lines.json`, 'utf8'));
  const bad = Object.keys(lines).filter(k => !existsSync(`${dir}/${k}.mp3`) || made[k] !== lines[k]);
  bad.forEach(k => console.error(`✗ ${k}: 음성을 다시 만들어야 함 — ${lines[k]}`));
  console.log(`음성 ${Object.keys(lines).length}개 검사, 문제 ${bad.length}개`);
  process.exit(bad.length ? 1 : 0);
}
