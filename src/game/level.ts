import { generateMaze, Maze, shortestPath } from '../core/maze';
import { createRng, Rng } from '../core/rng';
import { LevelDef, makeLevelSeed } from '../config/levels';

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

const MAX_TRIES = 500;

/** 정답 길이가 레벨 범위(def.path) 안이고, used에 없는 새로운 길 모양인 미로를 찾는다 */
function pickMaze(def: LevelDef, rng: Rng, used: Set<string>): { maze: Maze; solution: number[] } {
  const [min, max] = def.path;
  for (let t = 1; ; t++) {
    const maze = generateMaze(def.cols, def.rows, rng, def.loops);
    const solution = shortestPath(maze, 0, def.cols * def.rows - 1);
    const ok = solution.length >= min && solution.length <= max && !used.has(solution.join());
    // 난이도 표를 잘못 고쳐도 게임이 멈추지 않도록 시도 횟수를 제한
    if (ok || t >= MAX_TRIES) return { maze, solution };
  }
}

/**
 * 테마·레벨의 variant번째 맵을 만든다. 항상 같은 결과가 나온다.
 * 앞 번호 맵들을 먼저 만들어 보고 겹치지 않는 길을 고르므로, 한 레벨 안의 맵은 모두 다르다.
 */
export function buildLevel(def: LevelDef, themeId: string, variant: number, itemKinds: number, decorKinds: number, decorDensity: number): LevelData {
  const used = new Set<string>();
  for (let v = 0; v < variant; v++) {
    used.add(pickMaze(def, createRng(makeLevelSeed(themeId, def.level, v)), used).solution.join());
  }
  const seed = makeLevelSeed(themeId, def.level, variant);
  const rng = createRng(seed);
  const { maze, solution } = pickMaze(def, rng, used);
  const start = 0;
  const goal = def.cols * def.rows - 1;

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
