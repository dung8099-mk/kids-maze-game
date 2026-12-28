import { cellX, cellY, DIRS, neighbors, shortestPath } from '../core/maze';
import { createRng } from '../core/rng';
import { BgVariant, ThemeDef } from '../config/themes';
import { LevelData } from './level';
import { drawSprite, Sprite, sprite } from './sprites';
import { sfx } from '../services/audio';
import { settings } from '../services/settings';
import { CHARACTERS } from '../art/characters';

export interface SceneCallbacks {
  onItem?: (collected: number, total: number) => void;
  /** 도착한 순간 (기록 저장용) */
  onArrive?: (stars: number) => void;
  /** 도착 연출이 끝난 뒤 (결과 창용). 그 전에 화면을 떠나면 불리지 않는다 */
  onClear?: (stars: number) => void;
}

interface Particle { x: number; y: number; vx: number; vy: number; rot: number; vr: number; color: string; life: number }
interface Pt { x: number; y: number }

const HINT_IDLE_MS = 7000;
const CONFETTI = ['#ff6b8b', '#ffd84d', '#5ab0ff', '#3ccf7a', '#ff9f43', '#b78cff'];

/**
 * 한 판의 미로 화면.
 * 아이가 손가락으로 병원차를 끌면, 병원차는 "길의 가운데 선" 위로만 따라온다.
 * 그래서 손가락이 길 밖으로 조금 나가도 괜찮고, 벽 너머 다른 길로는 절대 건너가지 않는다.
 */
export class GameScene {
  private canvas = document.createElement('canvas');
  private g = this.canvas.getContext('2d')!;
  private staticLayer = document.createElement('canvas');
  private ro: ResizeObserver;
  private raf = 0;
  private timers: number[] = [];

  // 화면 배치 (CSS 픽셀)
  private w = 0; private h = 0; private dpr = 1;
  private cs = 40; private ox = 0; private oy = 0;
  private hosp = { x: 0, y: 0, w: 0, h: 0, doorY: 0 };

  // 게임 상태 (칸 좌표, 칸 가운데 = i + 0.5)
  private pos: Pt = { x: 0.5, y: 0.5 };
  private cell = 0;
  private edges: [number, number][] = [];   // 지나간 길 (되돌아가도 지우지 않음)
  private edgeKeys = new Set<string>();
  private moved = false;
  private history: { t: number; pos: Pt; cell: number; edges: number }[] = [];
  private lastTarget: Pt | null = null;
  private collected = new Set<number>();
  private cleared = false;
  private dragging = false;
  private facingLeft = false;
  private lastMove = performance.now();
  private hintUntil = 0;
  private hintCells: number[] = [];
  private pulseUntil = 0;
  private itemPops: { x: number; y: number; t: number }[] = [];
  private particles: Particle[] = [];
  private exitPath: Pt[] = [];
  private fade = 1;

  private bg: BgVariant;
  private sPlayer: Sprite; private sGoal: Sprite;
  private sRider: Sprite; private sFull: Sprite;
  private walk: Pt[] = [];  // 지나온 좌표 (따라 걷는 캐릭터용)
  private sItems: Sprite[]; private sDecor: Sprite[]; private sOutside: Sprite[];

  constructor(private host: HTMLElement, private theme: ThemeDef, private level: LevelData, private cb: SceneCallbacks = {}) {
    this.bg = theme.backgrounds[Math.min(level.def.bg, theme.backgrounds.length - 1)];
    this.sPlayer = sprite(theme.player);
    this.sGoal = sprite(theme.goal);
    const ch = CHARACTERS.find(c => c.id === settings.get().character) ?? CHARACTERS[0];
    this.sRider = sprite(theme.rider?.astride ? ch.ride : ch.head); this.sFull = sprite(ch.full);
    this.sItems = theme.items.map(sprite);
    this.sDecor = this.bg.decor.map(sprite);
    this.sOutside = this.bg.outside.map(sprite);

    this.canvas.className = 'maze-canvas';
    host.appendChild(this.canvas);
    this.ro = new ResizeObserver(() => this.layout());
    this.ro.observe(host);
    this.bindInput();
    this.reset();
    Promise.all([this.sPlayer, this.sGoal, this.sRider, this.sFull, ...this.sItems, ...this.sDecor, ...this.sOutside].map(s => s.ready)).then(() => this.renderStatic());
    this.layout();
    this.loop();
    if (location.search.includes('debug')) (window as any).__scene = this;
  }

  reset() {
    this.pos = this.center(this.level.start);
    this.cell = this.level.start;
    this.edges = []; this.edgeKeys.clear(); this.moved = false; this.history = [];
    this.collected.clear();
    this.cleared = false;
    this.particles = [];
    this.exitPath = [];
    this.fade = 1;
    this.walk = [{ ...this.pos }];
    this.lastMove = performance.now();
    this.hintUntil = 0;
    this.facingLeft = false;
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.timers.forEach(t => clearTimeout(t));
    this.ro.disconnect();
    this.canvas.remove();
  }

  /** 지금 위치에서 다음 길을 잠깐 보여준다 (힌트 버튼용) */
  showHint() {
    this.hintCells = shortestPath(this.level.maze, this.cell, this.level.goal).slice(1, 6);
    this.hintUntil = performance.now() + 3000;
  }

  // ---------- 배치 ----------
  private center(i: number): Pt { return { x: cellX(this.level.maze, i) + 0.5, y: cellY(this.level.maze, i) + 0.5 }; }
  private px(p: Pt) { return { x: this.ox + p.x * this.cs, y: this.oy + p.y * this.cs }; }

  private layout() {
    const r = this.host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.w = r.width; this.h = r.height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 3);
    for (const c of [this.canvas, this.staticLayer]) {
      c.width = Math.round(this.w * this.dpr);
      c.height = Math.round(this.h * this.dpr);
    }
    this.canvas.style.width = this.w + 'px';
    this.canvas.style.height = this.h + 'px';

    const { cols, rows } = this.level.def;
    const side = 0.45, top = 1.0;
    const bottomPx = Math.min(Math.max(this.h * 0.17, 80), 150); // 병원 자리
    this.cs = Math.min(this.w / (cols + side * 2), (this.h - bottomPx) / (rows + top + 0.45));
    this.ox = (this.w - cols * this.cs) / 2;
    const used = (rows + top + 0.45) * this.cs + bottomPx;
    this.oy = Math.max(0, (this.h - used) / 2) + top * this.cs;

    const hw = Math.min((bottomPx * 0.95) / 0.75, this.w * 0.55);
    const hh = hw * 0.75;
    let hx = this.ox + (cols - 0.5) * this.cs;
    hx = Math.min(Math.max(hx, hw / 2 + 4), this.w - hw / 2 - 4);
    const hy = this.oy + rows * this.cs + 0.4 * this.cs + hh / 2;
    this.hosp = { x: hx, y: hy, w: hw, h: hh, doorY: hy - hh / 2 + hh * (this.theme.goalDoor ?? 0.78) };
    this.renderStatic();
  }

  // ---------- 고정 배경 그리기 ----------
  private renderStatic() {
    const g = this.staticLayer.getContext('2d')!;
    const { cs, ox, oy, bg } = this;
    const { maze, def } = this.level;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.w, this.h);

    // 하늘
    const sky = g.createLinearGradient(0, 0, 0, this.h);
    sky.addColorStop(0, bg.sky[0]); sky.addColorStop(1, bg.sky[1]);
    g.fillStyle = sky; g.fillRect(0, 0, this.w, this.h);

    const rng = createRng(this.level.seed ^ 0x9e37);
    this.drawScenery(g, rng);

    // 미로판
    const pad = cs * 0.28;
    g.fillStyle = bg.ground; g.strokeStyle = bg.groundEdge; g.lineWidth = 4;
    roundRect(g, ox - pad, oy - pad, def.cols * cs + pad * 2, def.rows * cs + pad * 2, cs * 0.35);
    g.fill(); g.stroke();

    // 장식 (길과 길 사이 꼭짓점)
    const room = (1 - def.pathWidth) * cs;
    for (const d of this.level.decor) {
      const s = this.sDecor[d.sprite % this.sDecor.length];
      drawSprite(g, s, ox + d.x * cs, oy + d.y * cs, room * 1.05 * d.scale * Math.min(1, s.aspect));
    }
    // 바깥 테두리 장식
    for (let y = 0; y <= def.rows; y += 2) {
      for (const x of [ox - pad * 0.1, ox + def.cols * cs + pad * 0.1]) {
        if (rng() < 0.6) drawSprite(g, this.sDecor[Math.floor(rng() * this.sDecor.length)], x, oy + y * cs, pad * 1.4);
      }
    }

    // 길: 테두리 → 안쪽 색 순서로 두 번 그린다
    const segs: [Pt, Pt][] = [];
    for (let i = 0; i < maze.open.length; i++) {
      const a = this.center(i);
      if (maze.open[i] & DIRS[1].bit) segs.push([a, { x: a.x + 1, y: a.y }]);
      if (maze.open[i] & DIRS[2].bit) segs.push([a, { x: a.x, y: a.y + 1 }]);
    }
    const s0 = this.center(this.level.start);
    segs.push([s0, { x: s0.x, y: -0.45 }]);
    const gc = this.center(this.level.goal);
    const doorCell = { x: (this.hosp.x - ox) / cs, y: (this.hosp.doorY - oy) / cs };
    segs.push([gc, { x: gc.x, y: def.rows + 0.25 }]);
    segs.push([{ x: gc.x, y: def.rows + 0.25 }, { x: doorCell.x, y: def.rows + 0.25 }]);
    segs.push([{ x: doorCell.x, y: def.rows + 0.25 }, doorCell]);

    const pw = def.pathWidth * cs;
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [color, width] of [[bg.pathEdge, pw + Math.max(5, cs * 0.12)], [bg.path, pw]] as const) {
      g.strokeStyle = color; g.lineWidth = width;
      g.beginPath();
      for (const [a, b] of segs) { const pa = this.px(a), pb = this.px(b); g.moveTo(pa.x, pa.y); g.lineTo(pb.x, pb.y); }
      g.stroke();
    }

    // 병원 + 표지판
    drawSprite(g, this.sGoal, this.hosp.x, this.hosp.y, this.hosp.w);
    const fs = Math.max(13, Math.min(cs * 0.36, 22));
    const sp = this.px({ x: s0.x, y: -0.45 });
    sign(g, '출발!', sp.x + pw / 2 + fs * 0.6, sp.y + fs * 0.2, fs, '#ffcf3f', 'left');
    const arriveX = this.hosp.x < this.w / 2 ? this.hosp.x + this.hosp.w / 2 + 6 : this.hosp.x - this.hosp.w / 2 - 6;
    sign(g, '도착!', arriveX, this.hosp.y + this.hosp.h * 0.1, fs, '#ff8fa3', this.hosp.x < this.w / 2 ? 'left' : 'right');
  }

  /** 미로판 바깥 배경: 별, 해/달, 구름, 먼 건물, 언덕, 큰 장식 */
  private drawScenery(g: CanvasRenderingContext2D, rng: () => number) {
    const { cs, ox, oy, bg, w, h } = this;
    const { cols, rows } = this.level.def;
    const pad = cs * 0.28;
    const board = { x: ox - pad, y: oy - pad, w: cols * cs + pad * 2, h: rows * cs + pad * 2 };
    const goal = { x: this.hosp.x - this.hosp.w / 2, y: this.hosp.y - this.hosp.h / 2, w: this.hosp.w, h: this.hosp.h };
    const horizon = oy + rows * cs * 0.3;

    for (let i = 0; i < (bg.stars ?? 0) * Math.max(1, (w * h) / 300000); i++) {
      g.fillStyle = `rgba(255,255,255,${0.4 + rng() * 0.6})`;
      g.beginPath(); g.arc(rng() * w, rng() * h, 0.6 + rng() * 1.6, 0, Math.PI * 2); g.fill();
    }
    if (bg.sun) {
      const r = Math.max(26, Math.min(w, h) * 0.06), sx = w - r * 1.4, sy = r * 1.5;
      if (bg.sun === 'sun') {
        g.strokeStyle = '#ffd23f'; g.lineWidth = 4; g.lineCap = 'round';
        for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; g.beginPath(); g.moveTo(sx + Math.cos(a) * r * 1.2, sy + Math.sin(a) * r * 1.2); g.lineTo(sx + Math.cos(a) * r * 1.5, sy + Math.sin(a) * r * 1.5); g.stroke(); }
        g.fillStyle = '#ffd84d';
      } else g.fillStyle = '#fff6c2';
      g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.fill();
      if (bg.sun === 'moon') { g.fillStyle = 'rgba(200,190,150,.5)'; g.beginPath(); g.arc(sx - r * 0.3, sy + r * 0.2, r * 0.2, 0, Math.PI * 2); g.arc(sx + r * 0.35, sy - r * 0.3, r * 0.13, 0, Math.PI * 2); g.fill(); }
    }
    for (let i = 0; i < bg.clouds * Math.max(1, w / 420); i++) {
      this.cloud(g, rng() * w, 20 + rng() * Math.max(40, horizon - 20), Math.max(cs * 0.35, 14 + rng() * 10));
    }
    if (bg.skyline) {
      g.fillStyle = bg.skyline;
      for (let x = -10; x < w; ) { const bw = 24 + rng() * 34, bh = 40 + rng() * 90; g.fillRect(x, horizon - bh + 20, bw, bh + h); x += bw + 2; }
    }
    if (bg.hills) {
      bg.hills.forEach((col, k) => {
        const base = horizon + k * Math.max(50, h * 0.12);
        g.fillStyle = col; g.beginPath(); g.moveTo(0, h);
        const waves = 2 + Math.round(w / 300), amp = 26 + k * 6, ph = rng() * 6;
        for (let x = 0; x <= w; x += 8) g.lineTo(x, base + Math.sin((x / w) * Math.PI * waves + ph) * amp);
        g.lineTo(w, h); g.closePath(); g.fill();
      });
    }
    // 큰 장식: 빈 곳에만, 위에서 아래 순서로 그려서 자연스럽게 겹침
    const hit = (r: { x: number; y: number; w: number; h: number }, x: number, y: number, m: number) =>
      x > r.x - m && x < r.x + r.w + m && y > r.y - m && y < r.y + r.h + m;
    const placed: { x: number; y: number; s: number; sp: Sprite }[] = [];
    const size = Math.min(Math.max(cs * 1.1, 40), 90);
    const startPt = this.px({ x: 0.5, y: -0.45 });
    const minY = bg.outsideAnywhere ? 0 : horizon + 10;
    const free = Math.max(0, w * (h - minY) - board.w * board.h - goal.w * goal.h);
    const maxCount = Math.round(free / (size * size * 3.5));
    for (let tries = 0; tries < 500 && this.sOutside.length && placed.length < maxCount; tries++) {
      const s = size * (0.7 + rng() * 0.5);
      const x = rng() * w, y = minY + rng() * (h - minY);
      if (hit(board, x, y, s * 0.55) || hit(goal, x, y, s * 0.4)) continue;
      if (Math.hypot(x - startPt.x, y - startPt.y) < cs * 1.4 + s * 0.5) continue;
      if (x < s * 0.3 || x > w - s * 0.3 || y > h - s * 0.2) continue;
      if (placed.some(p => Math.hypot(p.x - x, p.y - y) < (p.s + s) * 0.6)) continue;
      placed.push({ x, y, s, sp: this.sOutside[Math.floor(rng() * this.sOutside.length)] });
    }
    placed.sort((a, b) => a.y - b.y).forEach(p => drawSprite(g, p.sp, p.x, p.y - (p.s / p.sp.aspect) / 2, p.s));
  }

  private cloud(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.beginPath();
    g.arc(x - r, y, r * 0.8, 0, Math.PI * 2);
    g.arc(x, y - r * 0.4, r, 0, Math.PI * 2);
    g.arc(x + r, y, r * 0.8, 0, Math.PI * 2);
    g.fill();
  }

  // ---------- 입력 ----------
  private bindInput() {
    const toCell = (e: PointerEvent): Pt => {
      const r = this.canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left - this.ox) / this.cs, y: (e.clientY - r.top - this.oy) / this.cs };
    };
    this.canvas.addEventListener('pointerdown', e => {
      sfx.unlock();
      if (this.cleared) return;
      const t = toCell(e);
      // 넉넉한 터치 영역: 차 주변 넓은 원 + 차에서 길을 따라 2칸 이내의 길 위
      const grab = Math.max(1.8, 100 / this.cs);
      if (Math.hypot(t.x - this.pos.x, t.y - this.pos.y) <= grab || this.nearOnPath(t, 2)) {
        this.dragging = true;
        this.canvas.setPointerCapture(e.pointerId);
        this.history = [];
        this.snapshot();
        this.lastTarget = t;
        this.moveToward(t);
        this.snapshot();
      } else {
        // 병원차가 아닌 곳을 누르면 병원차가 반짝이며 "나를 잡아요" 알려줌
        this.pulseUntil = performance.now() + 1200;
        sfx.tap();
      }
    });
    this.canvas.addEventListener('pointermove', e => {
      if (!this.dragging) return;
      const t = toCell(e);
      // 아주 작은 떨림은 무시
      if (this.lastTarget && Math.hypot(t.x - this.lastTarget.x, t.y - this.lastTarget.y) < 0.06) return;
      this.lastTarget = t;
      this.moveToward(t);
      this.snapshot();
    });
    const end = (e: PointerEvent) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.lastTarget = null;
      // 손가락을 뗄 때 손끝이 살짝 굴러서 생기는 뒤로 밀림을 되돌림 (태블릿에서 흔함)
      if (e.type === 'pointerup' && !this.cleared) {
        const now = performance.now();
        const snap = [...this.history].reverse().find(h => now - h.t >= 120);
        const older = this.history.find(h => snap && snap.t - h.t >= 150);
        const back = snap && older &&
          (this.pos.x - snap.pos.x) * (snap.pos.x - older.pos.x) + (this.pos.y - snap.pos.y) * (snap.pos.y - older.pos.y) < 0;
        if (snap && back && Math.hypot(snap.pos.x - this.pos.x, snap.pos.y - this.pos.y) < 0.45) {
          this.pos = { ...snap.pos };
          this.cell = snap.cell;
        }
      }
      this.history = [];
    };
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);
  }

  /**
   * 손가락 쪽으로 조금씩 이동하되, 현재 칸에서 열린 길(선분) 위로만 움직인다.
   * 1) 열린 선분들 중 손가락에 가장 가까운 지점(D)을 찾고
   * 2) 지금 같은 선분 위에 있으면 D 쪽으로, 아니면 칸 가운데(갈림목)로 먼저 이동
   */
  private moveToward(t: Pt) {
    const m = this.level.maze;
    for (let it = 0; it < 120 && !this.cleared; it++) {
      const c = this.center(this.cell);
      let dest = c, destD = Math.hypot(c.x - t.x, c.y - t.y), destSeg: [Pt, Pt] | null = null;
      for (const d of DIRS) {
        if (!(m.open[this.cell] & d.bit)) continue;
        const seg: [Pt, Pt] = [c, { x: c.x + d.dx, y: c.y + d.dy }];
        const p = projectSeg(t, seg[0], seg[1]);
        const dd = Math.hypot(p.x - t.x, p.y - t.y);
        if (dd < destD - 1e-6) { destD = dd; dest = p; destSeg = seg; }
      }
      const onSeg = !destSeg || distSeg(this.pos, destSeg[0], destSeg[1]) < 1e-3;
      const aim = onSeg ? dest : c;
      const dx = aim.x - this.pos.x, dy = aim.y - this.pos.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.004) break; // 더 갈 수 없음
      const step = Math.min(dist, 0.1);
      const best = { x: this.pos.x + (dx / dist) * step, y: this.pos.y + (dy / dist) * step };
      if (Math.hypot(best.x - this.pos.x, best.y - this.pos.y) < 0.004) break; // 더 갈 수 없음
      if (Math.abs(best.x - this.pos.x) > 0.01) this.facingLeft = best.x < this.pos.x;
      this.pos = best;
      this.moved = true;
      this.lastMove = performance.now();
      this.hintUntil = 0;

      const nc = Math.min(m.cols - 1, Math.max(0, Math.floor(this.pos.x))) + Math.min(m.rows - 1, Math.max(0, Math.floor(this.pos.y))) * m.cols;
      if (nc !== this.cell) {
        const prevCell = this.cell;
        this.cell = nc;
        const a = Math.min(prevCell, nc), b = Math.max(prevCell, nc);
        if (!this.edgeKeys.has(a + ':' + b)) { this.edgeKeys.add(a + ':' + b); this.edges.push([a, b]); }
      }
      this.checkItems();
      const gc = this.center(this.level.goal);
      if (this.cell === this.level.goal && Math.hypot(this.pos.x - gc.x, this.pos.y - gc.y) < 0.3) this.clear();
    }
  }

  /** 손가락이 놓인 칸이 지금 칸에서 길을 따라 maxSteps 칸 이내인지 */
  private nearOnPath(t: Pt, maxSteps: number): boolean {
    const m = this.level.maze;
    const x = Math.floor(t.x), y = Math.floor(t.y);
    if (x < 0 || y < 0 || x >= m.cols || y >= m.rows) return false;
    const target = y * m.cols + x;
    let frontier = [this.cell];
    const seen = new Set(frontier);
    for (let d = 0; d <= maxSteps; d++) {
      if (frontier.includes(target)) return true;
      const next: number[] = [];
      for (const c of frontier) for (const n of neighbors(m, c)) if (!seen.has(n)) { seen.add(n); next.push(n); }
      frontier = next;
    }
    return false;
  }

  private snapshot() {
    const now = performance.now();
    this.history.push({ t: now, pos: { ...this.pos }, cell: this.cell, edges: this.edges.length });
    if (this.history.length > 60) this.history.shift();
  }

  private checkItems() {
    for (const it of this.level.items) {
      if (this.collected.has(it.cell)) continue;
      const c = this.center(it.cell);
      if (Math.hypot(c.x - this.pos.x, c.y - this.pos.y) < 0.4) {
        this.collected.add(it.cell);
        this.itemPops.push({ ...this.px(c), t: performance.now() });
        sfx.item();
        this.cb.onItem?.(this.collected.size, this.level.items.length);
      }
    }
  }

  private clear() {
    this.cleared = true;
    this.dragging = false;
    const rows = this.level.def.rows, gx = this.center(this.level.goal).x;
    const door = { x: (this.hosp.x - this.ox) / this.cs, y: (this.hosp.doorY - this.oy) / this.cs };
    this.exitPath = [{ x: gx, y: rows + 0.25 }, { x: door.x, y: rows + 0.25 }, door];
    sfx.siren();
    this.timers.push(window.setTimeout(() => sfx.clear(), 700));
    const n = this.level.items.length, k = this.collected.size;
    const stars = n === 0 ? 3 : 1 + (k * 2 >= n ? 1 : 0) + (k === n ? 1 : 0);
    this.cb.onArrive?.(stars);
    for (let i = 0; i < 90; i++) {
      this.particles.push({
        x: this.w / 2 + (Math.random() - 0.5) * this.w * 0.6, y: this.h * 0.35,
        vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 10 - 3,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        color: CONFETTI[i % CONFETTI.length], life: 1,
      });
    }
    this.timers.push(window.setTimeout(() => this.cb.onClear?.(stars), 1300));
  }

  // ---------- 매 프레임 그리기 ----------
  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    this.draw(performance.now());
  };

  private draw(now: number) {
    const g = this.g, { cs } = this;
    const { def } = this.level;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    g.drawImage(this.staticLayer, 0, 0);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 오래 멈춰 있으면 힌트
    if (!this.cleared && !this.dragging && now - this.lastMove > HINT_IDLE_MS && now > this.hintUntil) {
      this.showHint();
      this.lastMove = now;
    }

    // 지나온 자국
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = this.bg.trail; g.globalAlpha = 0.75;
    g.lineWidth = Math.max(4, def.pathWidth * cs * 0.28);
    g.setLineDash([g.lineWidth * 0.1, g.lineWidth * 1.6]);
    g.beginPath();
    for (const [a, b] of this.edges) { const pa = this.px(this.center(a)), pb = this.px(this.center(b)); g.moveTo(pa.x, pa.y); g.lineTo(pb.x, pb.y); }
    const cc = this.px(this.center(this.cell)), pp = this.px(this.pos);
    g.moveTo(cc.x, cc.y); g.lineTo(pp.x, pp.y);
    g.stroke(); g.setLineDash([]); g.globalAlpha = 1;

    // 힌트 점
    if (now < this.hintUntil) {
      const a = 0.5 + 0.5 * Math.sin(now / 160);
      this.hintCells.forEach((c, i) => {
        const p = this.px(this.center(c));
        g.fillStyle = `rgba(255, 210, 60, ${a * (1 - i * 0.15)})`;
        g.beginPath(); g.arc(p.x, p.y, def.pathWidth * cs * 0.22, 0, Math.PI * 2); g.fill();
      });
    }

    // 아이템
    for (const it of this.level.items) {
      if (this.collected.has(it.cell)) continue;
      const p = this.px(this.center(it.cell));
      const bob = Math.sin(now / 300 + it.cell) * cs * 0.04;
      drawSprite(g, this.sItems[it.sprite % this.sItems.length], p.x, p.y + bob, Math.max(def.pathWidth * cs * 0.9, cs * 0.62, 26));
    }
    // 아이템 먹었을 때 반짝
    this.itemPops = this.itemPops.filter(pop => now - pop.t < 600);
    for (const pop of this.itemPops) {
      const k = (now - pop.t) / 600;
      g.strokeStyle = `rgba(255, 200, 40, ${1 - k})`; g.lineWidth = 4;
      g.beginPath(); g.arc(pop.x, pop.y - k * cs * 0.4, cs * (0.2 + k * 0.5), 0, Math.PI * 2); g.stroke();
    }

    // 도착 후에는 병원 문으로 들어가는 연출
    if (this.cleared && this.exitPath.length) {
      const tgt = this.exitPath[0];
      const dx = tgt.x - this.pos.x, dy = tgt.y - this.pos.y, d = Math.hypot(dx, dy);
      if (d < 0.05) this.exitPath.shift();
      else { const st = Math.min(d, 0.06); this.pos = { x: this.pos.x + dx / d * st, y: this.pos.y + dy / d * st }; if (Math.abs(dx) > 0.01) this.facingLeft = dx < 0; }
    }

    // 주인공
    const pw = Math.max(def.pathWidth * cs * 1.45, cs * 0.85, 40);
    const p = this.px(this.pos);
    if (now < this.pulseUntil || (!this.dragging && !this.cleared && !this.moved)) {
      const k = (now % 1000) / 1000;
      g.strokeStyle = `rgba(255, 90, 110, ${1 - k})`; g.lineWidth = 4;
      g.beginPath(); g.arc(p.x, p.y, pw * (0.45 + k * 0.35), 0, Math.PI * 2); g.stroke();
    }
    const wobble = 0;
    if (this.cleared && !this.exitPath.length) this.fade = Math.max(0, this.fade - 0.04);
    // 지나온 좌표 기록 (따라 걷기용)
    const lastW = this.walk[this.walk.length - 1];
    if (!lastW || Math.hypot(lastW.x - this.pos.x, lastW.y - this.pos.y) > 0.03) { this.walk.push({ ...this.pos }); if (this.walk.length > 200) this.walk.shift(); }
    g.globalAlpha = this.fade;
    const sz = pw * (0.6 + 0.4 * this.fade);
    if (this.theme.companion) {
      // 캐릭터가 주인공 뒤를 따라 길 위를 걷는다
      let need = 0.55, q = this.walk[this.walk.length - 1];
      for (let i = this.walk.length - 1; i > 0 && need > 0; i--) {
        const a = this.walk[i], b = this.walk[i - 1], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d >= need) { q = { x: a.x + (b.x - a.x) * (need / d), y: a.y + (b.y - a.y) * (need / d) }; need = 0; }
        else { need -= d; q = b; }
      }
      const cp = this.px(q);
      const step = this.dragging ? Math.abs(Math.sin(now / 120)) * sz * 0.06 : 0;
      drawSprite(g, this.sFull, cp.x, cp.y - sz * 0.12 - step, sz * 0.62, q.x > this.pos.x + 0.01);
    }
    drawSprite(g, this.sPlayer, p.x, p.y + wobble, sz, this.facingLeft);
    const r = this.theme.rider;
    if (r && this.sPlayer.img.naturalWidth) {
      const ph = sz / this.sPlayer.aspect;
      const rx = this.facingLeft ? 1 - r.x : r.x;
      drawSprite(g, this.sRider, p.x + (rx - 0.5) * sz, p.y + wobble + (r.y - 0.5) * ph, sz * r.size, !!r.astride && this.facingLeft);
    }
    g.globalAlpha = 1;

    // 꽃가루
    if (this.particles.length) {
      for (const q of this.particles) {
        q.x += q.vx; q.y += q.vy; q.vy += 0.25; q.vx *= 0.99; q.rot += q.vr; q.life -= 0.006;
        g.save(); g.translate(q.x, q.y); g.rotate(q.rot); g.globalAlpha = Math.max(0, q.life);
        g.fillStyle = q.color; g.fillRect(-5, -3, 10, 6); g.restore();
      }
      this.particles = this.particles.filter(q => q.life > 0 && q.y < this.h + 20);
      g.globalAlpha = 1;
    }
  }
}

function distSeg(p: Pt, a: Pt, b: Pt) { const q = projectSeg(p, a, b); return Math.hypot(q.x - p.x, q.y - p.y); }

function projectSeg(p: Pt, a: Pt, b: Pt): Pt {
  const vx = b.x - a.x, vy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy)));
  return { x: a.x + vx * t, y: a.y + vy * t };
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function sign(g: CanvasRenderingContext2D, text: string, x: number, y: number, fs: number, color: string, align: 'left' | 'right') {
  g.font = `900 ${fs}px "Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`;
  const tw = g.measureText(text).width;
  const w = tw + fs * 1.0, h = fs * 1.6;
  const left = align === 'left' ? x : x - w;
  g.fillStyle = color; g.strokeStyle = '#4a3b2f'; g.lineWidth = 2.5;
  roundRect(g, left, y - h / 2, w, h, h * 0.35);
  g.fill(); g.stroke();
  g.fillStyle = '#4a3b2f'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, left + w / 2, y + fs * 0.05);
}
