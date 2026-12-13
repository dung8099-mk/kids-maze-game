import { settings } from './settings';

/** 음성 안내. 기기의 한국어 음성(TTS)을 사용. 나중에 녹음 파일로 교체 가능 */
export function speak(text: string) {
  if (!settings.get().voice || !('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ko-KR';
  u.rate = 0.95;
  u.pitch = 1.25;
  const ko = synth.getVoices().find(v => v.lang.startsWith('ko'));
  if (ko) u.voice = ko;
  synth.speak(u);
}
export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}
