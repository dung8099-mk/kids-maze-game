import { ThemeDef } from './types';
import * as A from '../../art/hospital';
import * as C from '../../art/common';

export const hospitalTheme: ThemeDef = {
  id: 'hospital',
  title: ['병원차', '미로찾기'],
  guide: '아픈 친구를 태운 병원차가 병원까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '아픈 친구가 병원에 가야 해요. 병원차를 손가락으로 끌어서 병원까지 데려다 주세요!',
  voiceClear: '잘했어요! 아픈 친구가 병원에 도착했어요!',
  voiceLevel: '레벨 {n}! 병원까지 가 볼까요?',
  clearText: '아픈 친구가 병원에 도착했어요!',
  emoji: '🚑',
  player: A.ambulance,
  goal: A.hospital,
  rider: { x: 0.532, y: 0.417, size: 0.312 },
  items: [A.bandage, A.medicine, A.heart, A.firstAid, A.thermometer],
  backgrounds: [
    {
      name: '맑은 들판',
      sky: ['#bfe6ff', '#eaf8ff'],
      ground: '#c9ecb0', groundEdge: '#8fcf7a',
      path: '#ffffff', pathEdge: '#5fb4e8', trail: '#ff7a8a',
      decor: [C.tree, C.flower, C.flowerYellow, C.bush],
      decorDensity: 0.55, clouds: 4, sun: 'sun',
      hills: ['#a8dc8f', '#8fcf7a'], outside: [C.bigTree, C.flower, C.butterfly, C.bush, C.balloon],
    },
    {
      name: '공원 마을',
      sky: ['#c8f0ff', '#fff6dc'],
      ground: '#bfe6a0', groundEdge: '#86c46c',
      path: '#fff8e8', pathEdge: '#e2a65a', trail: '#ff6b6b',
      decor: [C.tree, C.house, C.flower, C.bush, C.pine],
      decorDensity: 0.6, clouds: 3, sun: 'sun',
      hills: ['#b5e09a', '#94cf7c'], outside: [C.tallHouse, C.bigTree, C.house, C.flower, C.trafficLight],
    },
    {
      name: '강가 도시',
      sky: ['#ffd6a8', '#fff0dc'],
      ground: '#a9d98c', groundEdge: '#6fb35a',
      path: '#fffaf0', pathEdge: '#b98552', trail: '#ff5a7a',
      decor: [C.pine, C.pond, C.duck, C.cone, C.house, C.tree],
      decorDensity: 0.55, clouds: 2, sun: 'sun', skyline: '#f3b98a',
      hills: ['#9fd48a', '#7fc06a'], outside: [C.building, C.bigTree, C.pond, C.duck, C.cone, C.tallHouse],
    },
  ],
};
