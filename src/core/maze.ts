import { Rng, shuffle } from './rng';

/** 셀마다 열린 방향을 비트로 저장 */
export const N = 1, E = 2, S = 4, W = 8;
export const DIRS = [
  { bit: N, dx: 0, dy: -1, opp: S },
  { bit: E, dx: 1, dy: 0, opp: W },
  { bit: S, dx: 0, dy: 1, opp: N },
  { bit: W, dx: -1, dy: 0, opp: E },
] as const;

export interface Maze {
  cols: number;
  rows: number;
  open: Uint8Array;
}

export const idx = (m: Maze, x: number, y: number) => y * m.cols + x;
export const cellX = (m: Maze, i: number) => i % m.cols;
export const cellY = (m: Maze, i: number) => Math.floor(i / m.cols);

/**
 * 깊이 우선 탐색(백트래킹)으로 완전 미로 생성.
 * loops > 0 이면 벽 몇 개를 더 터서 갈림길(순환로)을 만든다.
 */
export function generateMaze(cols: number, rows: number, rng: Rng, loops = 0): Maze {
  const m: Maze = { cols, rows, open: new Uint8Array(cols * rows) };
  const visited = new Uint8Array(cols * rows);
  const stack: number[] = [0];
  visited[0] = 1;
  while (stack.length) {
    const cur = stack[stack.length - 1];
    const x = cellX(m, cur), y = cellY(m, cur);
    const options = shuffle(rng, DIRS.filter(d => {
      const nx = x + d.dx, ny = y + d.dy;
      return nx >= 0 && ny >= 0 && nx < cols && ny < rows && !visited[idx(m, nx, ny)];
    }));
    if (!options.length) { stack.pop(); continue; }
    const d = options[0];
    const nxt = idx(m, x + d.dx, y + d.dy);
    m.open[cur] |= d.bit;
    m.open[nxt] |= d.opp;
    visited[nxt] = 1;
    stack.push(nxt);
  }
  for (let k = 0; k < loops; k++) {
    const x = Math.floor(rng() * cols), y = Math.floor(rng() * rows);
    const d = DIRS[Math.floor(rng() * 4)];
    const nx = x + d.dx, ny = y + d.dy;
    if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
    m.open[idx(m, x, y)] |= d.bit;
    m.open[idx(m, nx, ny)] |= d.opp;
  }
  return m;
}

export function neighbors(m: Maze, i: number): number[] {
  const x = cellX(m, i), y = cellY(m, i);
  const out: number[] = [];
  for (const d of DIRS) if (m.open[i] & d.bit) out.push(idx(m, x + d.dx, y + d.dy));
  return out;
}

/** 최단 경로 (BFS). 힌트와 아이템 배치에 사용 */
export function shortestPath(m: Maze, from: number, to: number): number[] {
  const prev = new Int32Array(m.cols * m.rows).fill(-1);
  prev[from] = from;
  const q = [from];
  while (q.length) {
    const c = q.shift()!;
    if (c === to) break;
    for (const n of neighbors(m, c)) if (prev[n] === -1) { prev[n] = c; q.push(n); }
  }
  if (prev[to] === -1) return [];
  const path = [to];
  while (path[path.length - 1] !== from) path.push(prev[path[path.length - 1]]);
  return path.reverse();
}
