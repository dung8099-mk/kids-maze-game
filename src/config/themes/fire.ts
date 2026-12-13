import { ThemeDef } from './types';
import * as A from '../../art/fire';
import * as C from '../../art/common';

export const fireTheme: ThemeDef = {
  id: 'fire',
  title: ['소방차', '미로찾기'],
  guide: '불이 났어요! 소방차가 불난 집까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '불이 났어요! 소방차를 손가락으로 끌어서 불난 집까지 데려다 주세요!',
  voiceClear: '잘했어요! 소방차가 불을 껐어요!',
  voiceLevel: '레벨 {n}! 소방차 출동!',
  clearText: '소방차가 도착해서 불을 껐어요!',
  emoji: '🚒',
  player: A.fireTruck,
  goal: A.burningHouse,
  rider: { x: 0.785, y: 0.458, size: 0.26 },
  items: [A.waterDrop, A.extinguisher, A.helmet],
  backgrounds: [
    {
      name: '마을 길', sky: ['#c4ecff', '#fff4e0'],
      ground: '#cdeeb4', groundEdge: '#90cc78', path: '#ffffff', pathEdge: '#ff8a7a', trail: '#5ab0ff',
      decor: [C.tree, C.flower, C.bush, C.flowerYellow], decorDensity: 0.55, clouds: 4, sun: 'sun',
      hills: ['#b2e09a', '#94cf7c'], outside: [C.bigTree, C.tallHouse, C.hydrant, C.flower, C.butterfly],
    },
    {
      name: '도시', sky: ['#bfe1ff', '#ffe9d1'],
      ground: '#c8e6b0', groundEdge: '#88c06e', path: '#fff8ee', pathEdge: '#e05a4a', trail: '#3d9bff',
      decor: [C.house, C.tree, C.bush, C.cone], decorDensity: 0.6, clouds: 3, sun: 'sun', skyline: '#c9d8ee',
      hills: ['#b0d99a', '#8cc574'], outside: [C.building, C.tallHouse, C.trafficLight, C.hydrant, C.bigTree],
    },
    {
      name: '노을 도시', sky: ['#ffb38a', '#ffe3c4'],
      ground: '#b9dc9e', groundEdge: '#7bb562', path: '#fffaf2', pathEdge: '#c9503f', trail: '#2f8fe0',
      decor: [C.pine, C.house, C.cone, C.tree], decorDensity: 0.55, clouds: 2, sun: 'sun', skyline: '#e79b7e',
      hills: ['#a6d08c', '#86bd6c'], outside: [C.building, C.trafficLight, C.cone, C.tallHouse, C.pine],
    },
  ],
};
