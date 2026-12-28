import { settings } from './settings';
import { audioContext } from './audio';

/**
 * 음성 안내. 미리 만든 음성 파일(src/assets/voice/<이름>.mp3)을 이어서 재생하고,
 * 파일이 없거나 재생할 수 없으면 기기의 한국어 음성(TTS)으로 읽는다.
 * 직접 녹음한 파일로 바꾸려면 같은 이름의 mp3만 교체하면 된다.
 */
const files = import.meta.glob<string>('../assets/voice/*.mp3', { eager: true, query: '?inline', import: 'default' });
const decoded = new Map<string, Promise<AudioBuffer>>();

function load(ctx: AudioContext, clip: string): Promise<AudioBuffer> {
  let p = decoded.get(clip);
  if (!p) {
    const src = files[`../assets/voice/${clip}.mp3`];
    p = src
      ? ctx.decodeAudioData(Uint8Array.from(atob(src.slice(src.indexOf(',') + 1)), c => c.charCodeAt(0)).buffer)
      : Promise.reject(new Error(`음성 파일 없음: ${clip}`));
    decoded.set(clip, p);
  }
  return p;
}

const GAP = 0.12; // 이어 읽을 때 사이 간격(초)
let turn = 0;     // 새로 말하거나 멈추면 올라가서, 늦게 준비된 이전 음성이 나오지 않게 한다
let playing: AudioBufferSourceNode[] = [];

/** clips를 차례로 재생. text는 파일을 못 쓸 때 기기 음성으로 읽을 문장 */
export async function speak(text: string, clips: string[]) {
  stopSpeaking();
  if (!settings.get().voice) return;
  const mine = turn;
  try {
    const ctx = audioContext();
    if (!ctx) throw new Error('Web Audio 없음');
    const buffers = await Promise.all(clips.map(c => load(ctx, c)));
    if (mine !== turn) return;
    let at = ctx.currentTime + 0.02;
    for (const b of buffers) {
      const node = ctx.createBufferSource();
      node.buffer = b;
      node.connect(ctx.destination);
      node.start(at);
      at += b.duration + GAP;
      playing.push(node);
    }
  } catch {
    if (mine === turn) speakWithDevice(text);
  }
}

export function stopSpeaking() {
  turn++;
  playing.forEach(n => n.stop());
  playing = [];
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function speakWithDevice(text: string) {
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ko-KR';
  u.rate = 0.95;
  u.pitch = 1.25;
  const ko = synth.getVoices().find(v => v.lang.startsWith('ko'));
  if (ko) u.voice = ko;
  synth.speak(u);
}
