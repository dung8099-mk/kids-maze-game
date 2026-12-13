import { generateMaze, Maze, shortestPath } from '../core/maze';
import { createRng } from '../core/rng';
import { LevelDef } from '../config/levels';

export interface PlacedItem { cell: number; sprite: number }
export interface Decor { x: number; y: number; sprite: number; scale: number }

/** 한 판을 그리는 데 필요한 모든 데이터 (화면과 분리되어 있어 앱/테스트에서 재사용 가능) */
export interface LevelData {
  def: LevelDef;
  seed: number;
  maze: Maze;
  start: number;
  goal: number;
  solution: number[];
  items: PlacedItem[];
  decor: Decor[];
}

export function buildLevel(def: LevelDef, seed: number, itemKinds: number, decorKinds: number, decorDensity: number): LevelData {
  const rng = createRng(seed);
  // 너무 짧은 정답 경로가 나오면 다른 시드로 다시 시도
  let maze: Maze = generateMaze(def.cols, def.rows, rng, def.loops);
  const start = 0;
  const goal = def.cols * def.rows - 1;
  let solution = shortestPath(maze, start, goal);
  for (let t = 0; t < 8 && solution.length < (def.cols + def.rows) * 1.2; t++) {
    maze = generateMaze(def.cols, def.rows, rng, def.loops);
    solution = shortestPath(maze, start, goal);
  }

  // 아이템: 정답 경로 위에 고르게 배치 (출발/도착 바로 옆은 피함)
  const items: PlacedItem[] = [];
  const usable = solution.slice(1, -1);
  for (let k = 0; k < def.items && usable.length; k++) {
    const pos = Math.floor(((k + 1) / (def.items + 1)) * usable.length);
    const cell = usable[Math.min(pos, usable.length - 1)];
    if (!items.some(i => i.cell === cell)) items.push({ cell, sprite: Math.floor(rng() * itemKinds) });
  }

  // 장식: 길과 길 사이 모서리(격자 꼭짓점)에 놓는다
  const decor: Decor[] = [];
  for (let y = 1; y < def.rows; y++) {
    for (let x = 1; x < def.cols; x++) {
      if (rng() < decorDensity) decor.push({ x, y, sprite: Math.floor(rng() * decorKinds), scale: 0.8 + rng() * 0.3 });
    }
  }
  return { def, seed, maze, start, goal, solution, items, decor };
}
