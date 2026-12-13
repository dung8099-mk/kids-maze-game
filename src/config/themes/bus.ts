import { ThemeDef } from './types';
import * as A from '../../art/bus';
import * as C from '../../art/common';

export const busTheme: ThemeDef = {
  id: 'bus',
  title: ['버스', '미로찾기'],
  guide: '친구들을 태운 노란 버스가 유치원까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '친구들이 버스를 탔어요. 버스를 손가락으로 끌어서 유치원까지 데려다 주세요!',
  voiceClear: '잘했어요! 친구들이 유치원에 도착했어요!',
  voiceLevel: '레벨 {n}! 유치원까지 출발!',
  clearText: '친구들이 유치원에 도착했어요!',
  emoji: '🚌',
  player: A.schoolBus,
  goal: A.kindergarten,
  rider: { x: 0.208, y: 0.378, size: 0.26 },
  items: [A.backpack, A.crayon, A.apple, A.book],
  backgrounds: [
    {
      name: '아침 들길', sky: ['#c8eeff', '#f2fbff'],
      ground: '#d3f0b8', groundEdge: '#96d27c', path: '#ffffff', pathEdge: '#f0b33a', trail: '#ff8a3d',
      decor: [C.flower, C.flowerYellow, C.tree, C.bush], decorDensity: 0.55, clouds: 4, sun: 'sun',
      hills: ['#b8e3a0', '#9ad385'], outside: [C.bigTree, A.busStop, C.butterfly, C.flower, C.balloon],
    },
    {
      name: '동네', sky: ['#c2e8ff', '#fff6dc'],
      ground: '#c6e8ab', groundEdge: '#8cc672', path: '#fffaf0', pathEdge: '#d99b2b', trail: '#ff6b3d',
      decor: [C.house, C.tree, C.bush, C.flower], decorDensity: 0.6, clouds: 3, sun: 'sun',
      hills: ['#b2dc98', '#93cb7c'], outside: [C.tallHouse, A.busStop, C.trafficLight, C.bigTree, C.house],
    },
    {
      name: '큰길', sky: ['#bcdfff', '#ffeccc'],
      ground: '#bfe0a2', groundEdge: '#80bb66', path: '#fffaf2', pathEdge: '#b5812a', trail: '#ff5a3d',
      decor: [C.pine, C.cone, C.house, C.tree], decorDensity: 0.55, clouds: 3, sun: 'sun', skyline: '#c3d6ec',
      hills: ['#a9d690', '#88c470'], outside: [C.building, C.trafficLight, A.busStop, C.cone, C.bigTree],
    },
  ],
};
