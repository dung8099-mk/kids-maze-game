/**
 * 레벨 난이도 표. 테마와 무관하게 공통으로 쓰인다.
 * - cols/rows: 미로 칸 수 (세로 화면 기준)
 * - pathWidth: 칸 대비 길 굵기 (레벨이 오를수록 얇아짐)
 * - items: 길 위에 놓을 아이템 수
 * - loops: 추가로 뚫을 갈림길 수
 * - bg: 테마의 배경 변형 번호 (같은 테마라도 레벨대별로 배경이 달라짐)
 *
 * 시판 버전에서는 "단계(stage)"마다 이 표의 한 줄을 쓰고,
 * 시드만 바꿔서 단계별 10개 맵을 무작위로 만든다 (makeLevelSeed 참고).
 */
export interface LevelDef {
  level: number;
  cols: number;
  rows: number;
  pathWidth: number;
  items: number;
  loops: number;
  bg: number;
}

export const LEVELS: LevelDef[] = [
  { level: 1, cols: 3, rows: 4, pathWidth: 0.62, items: 1, loops: 0, bg: 0 },
  { level: 2, cols: 4, rows: 5, pathWidth: 0.6, items: 2, loops: 0, bg: 0 },
  { level: 3, cols: 4, rows: 6, pathWidth: 0.58, items: 2, loops: 1, bg: 0 },
  { level: 4, cols: 5, rows: 7, pathWidth: 0.56, items: 3, loops: 1, bg: 0 },
  { level: 5, cols: 5, rows: 8, pathWidth: 0.55, items: 3, loops: 1, bg: 0 },
  { level: 6, cols: 6, rows: 8, pathWidth: 0.54, items: 3, loops: 2, bg: 1 },
  { level: 7, cols: 6, rows: 9, pathWidth: 0.52, items: 3, loops: 2, bg: 1 },
  { level: 8, cols: 7, rows: 10, pathWidth: 0.5, items: 4, loops: 2, bg: 1 },
  { level: 9, cols: 7, rows: 11, pathWidth: 0.49, items: 4, loops: 3, bg: 1 },
  { level: 10, cols: 8, rows: 11, pathWidth: 0.48, items: 4, loops: 3, bg: 1 },
  { level: 11, cols: 8, rows: 12, pathWidth: 0.47, items: 5, loops: 3, bg: 2 },
  { level: 12, cols: 9, rows: 13, pathWidth: 0.46, items: 5, loops: 4, bg: 2 },
  { level: 13, cols: 10, rows: 14, pathWidth: 0.45, items: 5, loops: 4, bg: 2 },
  { level: 14, cols: 11, rows: 15, pathWidth: 0.44, items: 6, loops: 5, bg: 2 },
  { level: 15, cols: 12, rows: 16, pathWidth: 0.43, items: 6, loops: 5, bg: 2 },
];

/** 맵 생성 방식: sample = 레벨마다 고정된 맵, random = 할 때마다 새 맵 */
export type MapMode = 'sample' | 'random';
export const MAP_MODE: MapMode = 'sample';

/** 샘플 모드의 고정 시드. variant(0~9)는 시판 시 단계별 10개 맵 번호로 쓸 수 있다 */
export function makeLevelSeed(themeId: string, level: number, variant = 0): number {
  let h = 2166136261;
  for (const ch of `${themeId}:${level}:${variant}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
