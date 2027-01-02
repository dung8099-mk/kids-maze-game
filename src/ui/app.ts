import { LEVELS } from '../config/levels';
import { getTheme, THEMES, UPCOMING_THEMES, ThemeDef } from '../config/themes';
import { buildLevel } from '../game/level';
import { GameScene } from '../game/GameScene';
import { settings, progressStore, mapStore } from '../services/settings';
import { sfx, music } from '../services/audio';
import { speak, stopSpeaking } from '../services/voice';
import { helloLine, levelLine, VOICE_ON_LINE } from '../config/voiceLines';
import { CHARACTERS } from '../art/characters';
import { sprite } from '../game/sprites';

type Screen = 'home' | 'levels' | 'play';

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
const stars = (n: number, total = 3) => '★'.repeat(n) + '☆'.repeat(total - n);

/** 화면 전환과 상단 메뉴를 담당 */
export class App {
  private screen: Screen = 'home';
  private theme: ThemeDef = THEMES[0];
  private levelNo = 1;
  private mapNo = 0;
  private scene: GameScene | null = null;
  private bar: HTMLElement;
  private main: HTMLElement;

  constructor(private root: HTMLElement) {
    this.bar = h(`<header class="topbar">
      <button data-act="home" class="tb"><span>🏠</span><small>홈</small></button>
      <button data-act="levels" class="tb play-only"><span>🔢</span><small>레벨</small></button>
      <button data-act="restart" class="tb play-only"><span>🔄</span><small>다시</small></button>
      <button data-act="next" class="tb play-only"><span>⏭️</span><small>다음</small></button>
      <div class="spacer"></div>
      <button data-act="hint" class="tb play-only"><span>💡</span><small>힌트</small></button>
      <button data-act="options" class="tb"><span>⚙️</span><small>설정</small></button>
    </header>`);
    this.main = h(`<main class="screen"></main>`);
    root.append(this.bar, this.main);
    this.bar.addEventListener('click', e => {
      const b = (e.target as HTMLElement).closest('button'); if (!b) return;
      sfx.unlock(); sfx.tap();
      const act = b.dataset.act;
      if (act === 'home') this.show('home');
      else if (act === 'levels') this.show('levels');
      else if (act === 'restart') this.play(this.levelNo, this.mapNo);
      else if (act === 'next') this.play(this.levelNo < LEVELS.length ? this.levelNo + 1 : 1);
      else if (act === 'hint') this.scene?.showHint();
      else if (act === 'options') this.openOptions();
    });
    document.addEventListener('pointerdown', () => { sfx.unlock(); music.sync(); }, { once: true });
    this.show('home');
  }

  private show(s: Screen) {
    this.scene?.destroy(); this.scene = null;
    stopSpeaking();
    this.screen = s;
    this.root.dataset.screen = s;
    this.main.innerHTML = '';
    if (s === 'home') this.renderHome();
    if (s === 'levels') this.renderLevels();
  }

  private renderHome() {
    const next = Math.min(progressStore.lastLevel(this.theme.id) + 1, LEVELS.length);
    const el = h(`<div class="home">
      <h1 class="logo"><span>꼬마</span> 미로찾기</h1>
      <p class="sub">손가락으로 길을 따라가요!</p>
      <button class="big-btn start">▶ 시작하기 <small>${this.theme.emoji} ${this.theme.title[0]} · 레벨 ${next}</small></button>
      <h3 class="sec">내 친구 고르기</h3>
      <div class="chars"></div>
      <h3 class="sec">어디로 갈까요?</h3>
      <div class="themes"></div>
    </div>`);
    const chars = el.querySelector('.chars')!;
    for (const c of CHARACTERS) {
      const b = h(`<button class="char ${settings.get().character === c.id ? 'sel' : ''}"><img alt=""><small>${c.name}</small></button>`);
      (b.querySelector('img') as HTMLImageElement).src = sprite(c.head).img.src;
      b.onclick = () => {
        sfx.tap(); settings.set({ character: c.id });
        chars.querySelectorAll('.char').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
        speak(helloLine(c.name), [`hello-${c.id}`]);
      };
      chars.append(b);
    }
    const list = el.querySelector('.themes')!;
    for (const t of THEMES) {
      const done = LEVELS.filter(l => progressStore.stars(t.id, l.level) > 0).length;
      const card = h(`<button class="theme-card ${t === this.theme ? 'sel' : ''}"><span class="emo">${t.emoji}</span><b>${t.title[0]}</b><small>${done}/${LEVELS.length}</small></button>`);
      card.onclick = () => { sfx.tap(); this.theme = t; this.show('levels'); };
      list.append(card);
    }
    for (const u of UPCOMING_THEMES) list.append(h(`<div class="theme-card soon"><span class="emo">${u.emoji}</span><b>${u.name}</b><small>곧 나와요</small></div>`));
    (el.querySelector('.start') as HTMLElement).onclick = () => { sfx.tap(); this.play(next); };
    this.main.append(el);
  }

  private renderLevels() {
    const el = h(`<div class="levels">
      <h2>${this.theme.emoji} ${this.theme.title.join(' ')}</h2>
      <div class="grid"></div>
    </div>`);
    const grid = el.querySelector('.grid')!;
    for (const l of LEVELS) {
      const st = progressStore.stars(this.theme.id, l.level);
      const b = h(`<button class="lv ${st ? 'done' : ''}"><b>${l.level}</b><span class="st">${stars(st)}</span></button>`);
      b.onclick = () => { sfx.tap(); this.play(l.level); };
      grid.append(b);
    }
    this.main.append(el);
  }

  /** mapNo를 주면 그 맵을 다시, 안 주면 이 레벨에서 아직 안 나온 맵으로 시작 */
  play(levelNo: number, mapNo = mapStore.next(this.theme.id, levelNo)) {
    this.show('play');
    this.screen = 'play';
    this.root.dataset.screen = 'play';
    this.levelNo = levelNo;
    this.mapNo = mapNo;
    const def = LEVELS[levelNo - 1];
    const t = this.theme;
    const bgv = t.backgrounds[Math.min(def.bg, t.backgrounds.length - 1)];
    const data = buildLevel(def, t.id, mapNo, t.items.length, bgv.decor.length, bgv.decorDensity);

    const el = h(`<div class="play ${bgv.stars || bgv.dark ? 'night' : ''}" style="background:linear-gradient(${bgv.sky[0]}, ${bgv.sky[0]})">
      <div class="play-head">
        <h2 class="title"><span class="t1">${t.title[0]}</span> <span class="t2">${t.title[1]}</span></h2>
        <div class="badge">레벨 ${levelNo}<span class="items"></span></div>
      </div>
      <p class="guide">${t.guide}</p>
      <div class="stage"></div>
    </div>`);
    this.main.append(el);
    const itemsEl = el.querySelector('.items')!;
    const showItems = (k: number, n: number) => { itemsEl.textContent = n ? ` · 🎁 ${k}/${n}` : ''; };
    showItems(0, data.items.length);

    this.scene = new GameScene(el.querySelector('.stage') as HTMLElement, t, data, {
      onItem: showItems,
      onArrive: st => progressStore.record(t.id, levelNo, st),
      onClear: st => this.onClear(st),
    });
    setTimeout(() => {
      if (this.screen !== 'play' || this.levelNo !== levelNo) return;
      if (levelNo === 1) speak(t.voiceIntro, [`${t.id}-intro`]);
      else speak(`${levelLine(levelNo)} ${t.voiceGo}`, [`level-${levelNo}`, `${t.id}-go`]);
    }, 400);
  }

  private onClear(st: number) {
    speak(this.theme.voiceClear, [`${this.theme.id}-clear`]);
    const last = this.levelNo >= LEVELS.length;
    const m = h(`<div class="modal"><div class="card clear">
      <div class="big-stars">${'<i>★</i>'.repeat(st)}${'<i class="off">★</i>'.repeat(3 - st)}</div>
      <h2>잘했어요!</h2>
      <p>${this.theme.clearText}</p>
      <div class="row">
        <button class="big-btn ghost again">🔄 다시</button>
        <button class="big-btn go">${last ? '🏠 처음으로' : '다음 레벨 ▶'}</button>
      </div></div></div>`);
    (m.querySelector('.again') as HTMLElement).onclick = () => { sfx.tap(); m.remove(); this.play(this.levelNo, this.mapNo); };
    (m.querySelector('.go') as HTMLElement).onclick = () => { sfx.tap(); m.remove(); last ? this.show('levels') : this.play(this.levelNo + 1); };
    this.main.append(m);
  }

  private openOptions() {
    const s = settings.get();
    const m = h(`<div class="modal"><div class="card options">
      <h2>⚙️ 설정</h2>
      <label class="tg"><span>🔔 효과음</span><input type="checkbox" data-k="sfx" ${s.sfx ? 'checked' : ''}><i></i></label>
      <label class="tg"><span>🎵 배경음악</span><input type="checkbox" data-k="music" ${s.music ? 'checked' : ''}><i></i></label>
      <label class="tg"><span>🗣️ 음성 안내</span><input type="checkbox" data-k="voice" ${s.voice ? 'checked' : ''}><i></i></label>
      <div class="parent">
        <p>어른 전용: 버튼을 3초 동안 꾹 누르세요</p>
        <button class="hold">기록 지우기<span class="bar"></span></button>
      </div>
      <p class="credit">음성은 AI가 만든 목소리예요 (Supertonic 3)</p>
      <button class="big-btn close">닫기</button>
    </div></div>`);
    m.querySelectorAll<HTMLInputElement>('input[data-k]').forEach(inp => inp.onchange = () => {
      settings.set({ [inp.dataset.k!]: inp.checked });
      music.sync();
      if (inp.dataset.k === 'voice' && inp.checked) speak(VOICE_ON_LINE, ['voice-on']);
    });
    // 부모 잠금: 3초 길게 누르기
    const hold = m.querySelector('.hold') as HTMLElement;
    let timer = 0;
    const start = () => { hold.classList.add('holding'); timer = window.setTimeout(() => {
      progressStore.reset(); mapStore.reset(); hold.classList.remove('holding'); hold.firstChild!.textContent = '지웠어요 ✓';
    }, 3000); };
    const cancel = () => { clearTimeout(timer); hold.classList.remove('holding'); };
    hold.addEventListener('pointerdown', start);
    hold.addEventListener('pointerup', cancel);
    hold.addEventListener('pointerleave', cancel);
    const close = () => { m.remove(); if (this.screen === 'levels') this.show('levels'); };
    (m.querySelector('.close') as HTMLElement).onclick = () => { sfx.tap(); close(); };
    m.addEventListener('click', e => { if (e.target === m) close(); });
    this.root.append(m);
  }
}
export { getTheme };
