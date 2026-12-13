import { ThemeDef } from './types';
import * as A from '../../art/space';
import * as C from '../../art/common';

export const spaceTheme: ThemeDef = {
  id: 'space',
  title: ['우주', '미로찾기'],
  guide: '로켓이 달 기지까지 갈 수 있게 반짝이는 길을 따라가 주세요!',
  voiceIntro: '우주 여행을 떠나요! 로켓을 손가락으로 끌어서 달 기지까지 데려다 주세요!',
  voiceClear: '잘했어요! 로켓이 달 기지에 도착했어요!',
  voiceLevel: '레벨 {n}! 로켓 발사!',
  clearText: '로켓이 달 기지에 무사히 도착했어요!',
  emoji: '🚀',
  player: A.rocket,
  goal: A.moonBase,
  goalDoor: 0.8,
  rider: { x: 0.585, y: 0.5, size: 0.247 },
  items: [A.starItem, A.alien, A.astroHelmet, A.satellite],
  backgrounds: [
    {
      name: '푸른 밤하늘', sky: ['#24306e', '#4b5bb0'],
      ground: '#3a3f8f', groundEdge: '#6c74d8', path: '#eef0ff', pathEdge: '#9aa4ff', trail: '#ffd84d',
      decor: [C.moonRock, C.planetBlue, C.comet], decorDensity: 0.5, clouds: 0, sun: 'moon', stars: 60,
      outside: [C.planetRing, C.planetBlue, C.star, C.comet, C.ufo], outsideAnywhere: true,
    },
    {
      name: '보라 은하', sky: ['#2a1f5c', '#6a3fa0'],
      ground: '#40307a', groundEdge: '#8d6be0', path: '#f4eeff', pathEdge: '#b38cff', trail: '#ffd84d',
      decor: [C.moonRock, C.planetRing, C.comet], decorDensity: 0.55, clouds: 0, sun: 'moon', stars: 90,
      outside: [C.planetRing, C.ufo, C.star, C.comet, C.planetBlue], outsideAnywhere: true,
    },
    {
      name: '깊은 우주', sky: ['#120f33', '#33236b'],
      ground: '#2b2560', groundEdge: '#6a5cc8', path: '#f0edff', pathEdge: '#8a7cf0', trail: '#7be08a',
      decor: [C.moonRock, C.comet, C.planetBlue], decorDensity: 0.55, clouds: 0, stars: 130,
      outside: [C.ufo, C.planetRing, C.comet, C.star, C.planetBlue], outsideAnywhere: true,
    },
  ],
};
