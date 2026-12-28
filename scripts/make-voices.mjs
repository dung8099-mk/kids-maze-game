// 음성 파일을 만드는 스크립트. 게임 빌드에는 필요 없고, 문장이나 목소리를 바꿀 때만 쓴다.
// 준비: 저장소 밖 폴더에 이 파일과 github.com/supertone-inc/supertonic 의 nodejs/helper.js 를 두고
//       npm i onnxruntime-node fft.js js-yaml @breezystack/lamejs (package.json에 "type": "module")
//       huggingface.co/Supertone/supertonic-3 의 onnx/, voice_styles/ 를 ../tts-dl/ 에 받는다.
// 실행: node make-voices.mjs <목소리 F1~F5, M1~M5> <문장.json {이름: 문장}> <출력 폴더>
//       문장.json 은 npm run -s voice-lines 결과를 쓰되, 레벨 숫자는 한글로 바꾼다 (2 → 이).
//       SEEDS='{"level-2":3}' 처럼 주면 그 문장만 다른 억양으로 다시 만든다.
import fs from 'node:fs';
import { loadTextToSpeech, loadVoiceStyle } from './helper.js';
import { Mp3Encoder } from '@breezystack/lamejs';
const [, , voice, linesFile, out] = process.argv;
let seed = 1; Math.random = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
console.log = () => {};
const tts = await loadTextToSpeech('../tts-dl/onnx');
const style = loadVoiceStyle([`../tts-dl/voice_styles/${voice}.json`]);
const sr = tts.sampleRate; fs.mkdirSync(out, { recursive: true });
const retry = JSON.parse(process.env.SEEDS || '{}');
for (const [name, text] of Object.entries(JSON.parse(fs.readFileSync(linesFile, 'utf8')))) {
  seed = 1000 + (retry[name] || 0) * 7919;
  const { wav, duration } = await tts.call(text, 'ko', style, 12, 0.95);
  let w = Float32Array.from(wav.slice(0, Math.floor(duration[0] * sr)));
  // 앞뒤 무음 자르기, 음량 맞추기
  let a = 0, b = w.length - 1; while (a < b && Math.abs(w[a]) < 0.01) a++; while (b > a && Math.abs(w[b]) < 0.01) b--;
  w = w.slice(Math.max(0, a - sr * 0.03), Math.min(w.length, b + sr * 0.12));
  let peak = 0, sum = 0; for (const v of w) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
  const gain = Math.min(0.95 / peak, 0.14 / Math.sqrt(sum / w.length));
  const pcm = Int16Array.from(w, v => Math.round(v * gain * 32767));
  const enc = new Mp3Encoder(1, sr, 48), parts = [];
  for (let i = 0; i < pcm.length; i += 1152) parts.push(Buffer.from(enc.encodeBuffer(pcm.subarray(i, i + 1152))));
  parts.push(Buffer.from(enc.flush()));
  fs.writeFileSync(`${out}/${name}.mp3`, Buffer.concat(parts));
  process.stdout.write(`${voice} ${name} ${(pcm.length / sr).toFixed(2)}s sr${sr}\n`);
}
