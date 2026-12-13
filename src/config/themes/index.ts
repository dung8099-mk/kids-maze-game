import { ThemeDef } from './types';
import { hospitalTheme } from './hospital';
import { fireTheme } from './fire';
import { busTheme } from './bus';
import { spaceTheme } from './space';
import { animalTheme, fruitTheme, trainTheme, seaTheme, dinoTheme, farmTheme, castleTheme, raceTheme } from './more';

/** 테마 목록. 지금 12개 */
export const THEMES: ThemeDef[] = [
  hospitalTheme, fireTheme, busTheme, spaceTheme,
  animalTheme, fruitTheme, trainTheme, seaTheme, dinoTheme, farmTheme, castleTheme, raceTheme,
];

/** 홈 화면에 "곧 나와요"로 보여줄 예정 테마 */
export const UPCOMING_THEMES: { emoji: string; name: string }[] = [];

export function getTheme(id: string): ThemeDef {
  return THEMES.find(t => t.id === id) ?? THEMES[0];
}
export type { ThemeDef, BgVariant } from './types';
