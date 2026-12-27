/**
 * 레벨 난이도 표. 테마와 무관하게 공통으로 쓰인다.
 * - cols/rows: 미로 칸 수 (세로 화면 기준)
 * - pathWidth: 칸 대비 길 굵기 (레벨이 오를수록 얇아짐)
 * - items: 길 위에 놓을 아이템 수
 * - loops: 추가로 뚫을 갈림길 수
 * - bg: 테마의 배경 변형 번호 (같은 테마라도 레벨대별로 배경이 달라짐)
 * - path: 정답 길이(칸 수)의 [최소, 최대]. 같은 레벨의 맵들이 비슷한 난이도가 되게 한다
 *
 * 레벨마다 시드만 바꿔서 맵 MAPS_PER_LEVEL개를 만든다 (game/level.ts의 buildLevel 참고).
 */
export interface LevelDef {
  level: number;
  cols: number;
  rows: number;
  pathWidth: number;
  items: number;
  loops: number;
  bg: number;
  path: [number, number];
}

export const LEVELS: LevelDef[] = [
  { level: 1, cols: 3, rows: 4, pathWidth: 0.62, items: 1, loops: 0, bg: 0, path: [8, 10] },
  { level: 2, cols: 4, rows: 5, pathWidth: 0.6, items: 2, loops: 0, bg: 0, path: [10, 12] },
  { level: 3, cols: 4, rows: 6, pathWidth: 0.58, items: 2, loops: 1, bg: 0, path: [13, 15] },
  { level: 4, cols: 5, rows: 7, pathWidth: 0.56, items: 3, loops: 1, bg: 0, path: [15, 19] },
  { level: 5, cols: 5, rows: 8, pathWidth: 0.55, items: 3, loops: 1, bg: 0, path: [18, 22] },
  { level: 6, cols: 6, rows: 8, pathWidth: 0.54, items: 3, loops: 2, bg: 1, path: [21, 25] },
  { level: 7, cols: 6, rows: 9, pathWidth: 0.52, items: 3, loops: 2, bg: 1, path: [24, 28] },
  { level: 8, cols: 7, rows: 10, pathWidth: 0.5, items: 4, loops: 2, bg: 1, path: [28, 34] },
  { level: 9, cols: 7, rows: 11, pathWidth: 0.49, items: 4, loops: 3, bg: 1, path: [31, 37] },
  { level: 10, cols: 8, rows: 11, pathWidth: 0.48, items: 4, loops: 3, bg: 1, path: [36, 42] },
  { level: 11, cols: 8, rows: 12, pathWidth: 0.47, items: 5, loops: 3, bg: 2, path: [39, 45] },
  { level: 12, cols: 9, rows: 13, pathWidth: 0.46, items: 5, loops: 4, bg: 2, path: [43, 51] },
  { level: 13, cols: 10, rows: 14, pathWidth: 0.45, items: 5, loops: 4, bg: 2, path: [49, 57] },
  { level: 14, cols: 11, rows: 15, pathWidth: 0.44, items: 6, loops: 5, bg: 2, path: [55, 65] },
  { level: 15, cols: 12, rows: 16, pathWidth: 0.43, items: 6, loops: 5, bg: 2, path: [63, 75] },
];

/** 레벨(단계)마다 준비되는 맵 수 */
export const MAPS_PER_LEVEL = 10;

/** 맵 번호(variant, 0부터)마다 고정된 시드. 같은 번호는 어느 기기에서나 같은 맵이 된다 */
export function makeLevelSeed(themeId: string, level: number, variant: number): number {
  let h = 2166136261;
  for (const ch of `${themeId}:${level}:${variant}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
