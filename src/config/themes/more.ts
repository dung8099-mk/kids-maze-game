import { BgVariant, ThemeDef } from './types';
import * as M from '../../art/more';
import * as C from '../../art/common';

/** 배경 변형을 짧게 쓰기 위한 도우미 */
const bg = (v: Partial<BgVariant> & Pick<BgVariant, 'name' | 'sky' | 'ground' | 'groundEdge' | 'pathEdge' | 'trail' | 'decor' | 'outside'>): BgVariant =>
  ({ path: '#ffffff', decorDensity: 0.55, clouds: 3, sun: 'sun', ...v });

export const animalTheme: ThemeDef = {
  id: 'animal',
  title: ['동물 친구', '미로찾기'],
  guide: '길 잃은 강아지가 멍멍이 집에 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '강아지가 길을 잃었어요. 강아지를 손가락으로 끌어서 집까지 데려다 주세요!',
  voiceClear: '잘했어요! 강아지가 집에 도착했어요!',
  voiceLevel: '레벨 {n}! 강아지야 집에 가자!',
  clearText: '강아지가 무사히 집에 도착했어요!',
  emoji: '🐶',
  player: M.puppy, goal: M.doghouse, goalDoor: 0.85,
  companion: true,
  items: [M.bone, M.ball, M.bowl],
  backgrounds: [
    bg({ name: '꽃밭', sky: ['#c8eeff', '#fff4f8'], ground: '#d3f0b8', groundEdge: '#96d27c', pathEdge: '#f0a0b8', trail: '#c9a27a',
      decor: [C.flower, C.flowerYellow, C.bush], hills: ['#b8e3a0', '#9ad385'], outside: [M.bunny, M.cat, C.bigTree, C.butterfly, C.flower] }),
    bg({ name: '공원', sky: ['#c2e8ff', '#fff6dc'], ground: '#c6e8ab', groundEdge: '#8cc672', pathEdge: '#d9a46a', trail: '#a8744a',
      decor: [C.tree, C.bush, C.flower, M.pawPrint], decorDensity: 0.6, hills: ['#b2dc98', '#93cb7c'], outside: [M.cat, M.bunny, C.bigTree, C.balloon, C.tallHouse] }),
    bg({ name: '저녁 동네', sky: ['#ffc8a0', '#fff0dc'], ground: '#bfe0a2', groundEdge: '#80bb66', pathEdge: '#c98d5a', trail: '#8a5a2f',
      decor: [C.pine, C.house, M.pawPrint, C.bush], hills: ['#a9d690', '#88c470'], skyline: '#f0b998', outside: [C.tallHouse, M.cat, C.bigTree, M.bunny, C.house] }),
  ],
};

export const fruitTheme: ThemeDef = {
  id: 'fruit',
  title: ['과일 가게', '미로찾기'],
  guide: '과일을 실은 트럭이 과일 가게까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '맛있는 과일을 가게에 배달해요. 트럭을 손가락으로 끌어서 과일 가게까지 데려다 주세요!',
  voiceClear: '잘했어요! 과일이 가게에 도착했어요!',
  voiceLevel: '레벨 {n}! 과일 배달 출발!',
  clearText: '싱싱한 과일이 가게에 도착했어요!',
  emoji: '🍓',
  player: M.fruitTruck, goal: M.fruitShop,
  rider: { x: 0.762, y: 0.511, size: 0.234 },
  items: [M.strawberry, M.banana, M.grape, M.watermelon],
  backgrounds: [
    bg({ name: '과수원', sky: ['#cdf0ff', '#f6fff0'], ground: '#d6f2b8', groundEdge: '#98d27a', pathEdge: '#ff9f6b', trail: '#ff5a7a',
      decor: [C.tree, C.flower, C.bush], hills: ['#bde5a0', '#9fd685'], outside: [M.fruitTree, M.basket, C.butterfly, C.flower, M.fruitTree] }),
    bg({ name: '시장 거리', sky: ['#c6ecff', '#fff2dc'], ground: '#cbe9ad', groundEdge: '#8cc672', pathEdge: '#f08a5a', trail: '#ff4b6b',
      decor: [C.tree, C.house, C.flowerYellow], decorDensity: 0.6, hills: ['#b6de9a', '#96cc7e'], outside: [M.basket, C.tallHouse, M.fruitTree, C.balloon, C.house] }),
    bg({ name: '노을 시장', sky: ['#ffbd99', '#ffeedd'], ground: '#c2e2a2', groundEdge: '#80bb66', pathEdge: '#d06a4a', trail: '#ff3b6b',
      decor: [C.pine, C.house, C.bush], hills: ['#acd690', '#8ac470'], skyline: '#f2ae8e', outside: [C.building, M.basket, M.fruitTree, C.trafficLight, C.tallHouse] }),
  ],
};

export const trainTheme: ThemeDef = {
  id: 'train',
  title: ['기차', '미로찾기'],
  guide: '칙칙폭폭 기차가 기차역까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '칙칙폭폭! 기차를 손가락으로 끌어서 기차역까지 데려다 주세요!',
  voiceClear: '잘했어요! 기차가 역에 도착했어요!',
  voiceLevel: '레벨 {n}! 칙칙폭폭 출발!',
  clearText: '기차가 기차역에 도착했어요!',
  emoji: '🚂',
  player: M.train, goal: M.station,
  rider: { x: 0.631, y: 0.344, size: 0.286 },
  items: [M.ticket, M.suitcase, M.lunchbox],
  backgrounds: [
    bg({ name: '들판 철길', sky: ['#c4ecff', '#f2fbff'], ground: '#d0efb4', groundEdge: '#94d07a', pathEdge: '#9a7a5a', trail: '#ff6b3d',
      decor: [C.tree, C.flower, C.bush], hills: ['#b5e19c', '#97d282'], outside: [C.bigTree, M.railSign, C.flower, C.butterfly, M.tunnel] }),
    bg({ name: '산골 마을', sky: ['#bfe6ff', '#fff6e0'], ground: '#c4e6a8', groundEdge: '#88c46c', pathEdge: '#8a6a4a', trail: '#ff5a3d',
      decor: [C.pine, C.house, C.bush], decorDensity: 0.6, hills: ['#9fd08a', '#86c070'], outside: [M.tunnel, C.pine, C.tallHouse, M.railSign, C.bigTree] }),
    bg({ name: '도시 역', sky: ['#bcdcff', '#ffe8cc'], ground: '#bcdea0', groundEdge: '#7eb864', pathEdge: '#6f5a4a', trail: '#ff4b3d',
      decor: [C.tree, C.cone, C.house], hills: ['#a8d48e', '#88c270'], skyline: '#c0d4ea', outside: [C.building, M.railSign, C.trafficLight, C.bigTree, C.tallHouse] }),
  ],
};

export const seaTheme: ThemeDef = {
  id: 'sea',
  title: ['바닷속', '미로찾기'],
  guide: '노란 잠수함이 보물상자까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '바닷속 모험을 떠나요! 잠수함을 손가락으로 끌어서 보물상자까지 데려다 주세요!',
  voiceClear: '잘했어요! 보물상자를 찾았어요!',
  voiceLevel: '레벨 {n}! 바닷속으로 출발!',
  clearText: '잠수함이 보물상자를 찾았어요!',
  emoji: '🐠',
  player: M.submarine, goal: M.treasure, goalDoor: 0.62,
  rider: { x: 0.615, y: 0.55, size: 0.247 },
  items: [M.pearlShell, M.starfish, M.smallFish],
  backgrounds: [
    bg({ name: '얕은 바다', sky: ['#7fd6ff', '#2f9fd8'], ground: '#f5deb0', groundEdge: '#d9b77a', path: '#e6faff', pathEdge: '#2f8fd0', trail: '#ff8fa3',
      decor: [M.seaweed, M.rock, C.flower.replace(/#ff8fb1/g, '#ff9f6b')], clouds: 0, sun: undefined, dark: true,
      outside: [M.fishOrange, M.seaweed, M.bubbles, M.coral, M.jellyfish], outsideAnywhere: true }),
    bg({ name: '산호초', sky: ['#4cb8f0', '#1f6fb8'], ground: '#f0d29c', groundEdge: '#c99e5e', path: '#e6faff', pathEdge: '#1f6fb0', trail: '#ffd84d',
      decor: [M.coral, M.seaweed, M.rock], decorDensity: 0.6, clouds: 0, sun: undefined, dark: true,
      outside: [M.coral, M.fishOrange, M.jellyfish, M.bubbles, M.seaweed], outsideAnywhere: true }),
    bg({ name: '깊은 바다', sky: ['#1f5f9f', '#0f2f5f'], ground: '#3a6a9a', groundEdge: '#6aa0d8', path: '#dff6ff', pathEdge: '#5ab0ff', trail: '#7be08a',
      decor: [M.rock, M.seaweed, M.bubbles], clouds: 0, sun: undefined, dark: true, stars: 30,
      outside: [M.jellyfish, M.smallFish, M.bubbles, M.coral, M.fishOrange], outsideAnywhere: true }),
  ],
};

export const dinoTheme: ThemeDef = {
  id: 'dino',
  title: ['공룡', '미로찾기'],
  guide: '아기 공룡이 공룡 둥지에 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '아기 공룡이 엄마를 찾아요. 아기 공룡을 손가락으로 끌어서 둥지까지 데려다 주세요!',
  voiceClear: '잘했어요! 아기 공룡이 둥지에 도착했어요!',
  voiceLevel: '레벨 {n}! 쿵쿵 출발!',
  clearText: '아기 공룡이 둥지에 도착했어요!',
  emoji: '🦕',
  player: M.babyDino, goal: M.nest, goalDoor: 0.7,
  rider: { x: 0.46, y: 0.33, size: 0.36, astride: true },
  items: [M.leaf, M.dinoEgg, M.footprint],
  backgrounds: [
    bg({ name: '풀숲', sky: ['#c8f0e0', '#fbffe8'], ground: '#cdeaa6', groundEdge: '#8cc46a', pathEdge: '#b98a5a', trail: '#8a5a2f',
      decor: [M.fern, C.bush, C.flower], hills: ['#b2dc94', '#94ca78'], outside: [M.palm, M.fern, M.bigDino, C.butterfly, M.palm] }),
    bg({ name: '정글', sky: ['#b8ecd0', '#f0ffe0'], ground: '#b8e094', groundEdge: '#76b458', pathEdge: '#9a6a3a', trail: '#ff8c3a',
      decor: [M.fern, C.pine, C.bush], decorDensity: 0.65, hills: ['#9fd080', '#80bc62'], outside: [M.palm, M.bigDino, M.fern, M.palm, C.bigTree] }),
    bg({ name: '화산 계곡', sky: ['#ffb88a', '#ffe8c8'], ground: '#d8c89a', groundEdge: '#a8946a', pathEdge: '#8a5a3a', trail: '#ff5a3d',
      decor: [M.fern, M.rock, C.bush], hills: ['#c9a87a', '#b08e62'], outside: [M.volcano, M.palm, M.bigDino, M.fern, M.rock] }),
  ],
};

export const farmTheme: ThemeDef = {
  id: 'farm',
  title: ['농장', '미로찾기'],
  guide: '트랙터가 농장 헛간까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '농장에 왔어요! 트랙터를 손가락으로 끌어서 헛간까지 데려다 주세요!',
  voiceClear: '잘했어요! 트랙터가 헛간에 도착했어요!',
  voiceLevel: '레벨 {n}! 부릉부릉 출발!',
  clearText: '트랙터가 농장 헛간에 도착했어요!',
  emoji: '🚜',
  player: M.tractor, goal: M.barn, goalDoor: 0.82,
  rider: { x: 0.608, y: 0.333, size: 0.26 },
  items: [M.carrot, M.egg, M.corn, M.milk],
  backgrounds: [
    bg({ name: '아침 농장', sky: ['#c8eeff', '#fffbe8'], ground: '#d8f0b0', groundEdge: '#9cd27a', pathEdge: '#c9a06a', trail: '#ff8c3a',
      decor: [C.flower, M.hay, C.bush], hills: ['#bfe39c', '#a2d482'], outside: [M.chicken, M.cow, M.sunflower, M.fence, C.bigTree] }),
    bg({ name: '밭', sky: ['#c2e8ff', '#fff6dc'], ground: '#cfe6a0', groundEdge: '#90c06a', pathEdge: '#b08a5a', trail: '#ff6b3d',
      decor: [M.hay, C.flowerYellow, C.bush], decorDensity: 0.6, hills: ['#b8d890', '#9cc878'], outside: [M.sunflower, M.cow, M.fence, M.chicken, M.hay] }),
    bg({ name: '노을 농장', sky: ['#ffc08a', '#fff0d0'], ground: '#cadc98', groundEdge: '#8aba62', pathEdge: '#a0704a', trail: '#ff4b3d',
      decor: [M.hay, C.pine, C.bush], hills: ['#b0d08a', '#92be70'], outside: [M.cow, M.fence, M.sunflower, C.bigTree, M.chicken] }),
  ],
};

export const castleTheme: ThemeDef = {
  id: 'castle',
  title: ['성', '미로찾기'],
  guide: '꽃마차가 멋진 성까지 갈 수 있게 길을 따라가 주세요!',
  voiceIntro: '성에서 파티가 열려요! 꽃마차를 손가락으로 끌어서 성까지 데려다 주세요!',
  voiceClear: '잘했어요! 꽃마차가 성에 도착했어요!',
  voiceLevel: '레벨 {n}! 성으로 출발!',
  clearText: '꽃마차가 성에 도착했어요!',
  emoji: '🏰',
  player: M.carriage, goal: M.castle, goalDoor: 0.86,
  rider: { x: 0.45, y: 0.42, size: 0.286 },
  items: [M.crown, M.gem, M.key, M.wand],
  backgrounds: [
    bg({ name: '꽃 정원', sky: ['#d8ecff', '#fff0fa'], ground: '#d6f0c0', groundEdge: '#9cd282', pathEdge: '#c9a0f0', trail: '#ff8fb1',
      decor: [C.flower, C.flowerYellow, C.bush], hills: ['#c0e6a8', '#a4d68c'], outside: [M.rainbow, M.unicorn, C.butterfly, C.flower, C.balloon] }),
    bg({ name: '성 마을', sky: ['#cfe4ff', '#fff4e8'], ground: '#cce8b4', groundEdge: '#90c678', pathEdge: '#b38cff', trail: '#ff6b9b',
      decor: [C.tree, C.flower, C.house], decorDensity: 0.6, hills: ['#b6dc9e', '#98cc84'], outside: [M.flagTower, M.unicorn, C.bigTree, M.rainbow, C.tallHouse] }),
    bg({ name: '별빛 성', sky: ['#3a3a8a', '#8a6ac0'], ground: '#5a4a9a', groundEdge: '#9a86e0', path: '#f6f0ff', pathEdge: '#c0a0ff', trail: '#ffd84d',
      decor: [C.star, C.bush, C.pine], clouds: 0, sun: 'moon', stars: 80, dark: true,
      hills: ['#4a3a80', '#3a2e6a'], outside: [M.flagTower, M.unicorn, C.pine, M.flagTower] }),
  ],
};

export const raceTheme: ThemeDef = {
  id: 'race',
  title: ['레이스카', '미로찾기'],
  guide: '빨간 레이스카가 결승선까지 달릴 수 있게 길을 따라가 주세요!',
  voiceIntro: '부릉부릉! 레이스카를 손가락으로 끌어서 결승선까지 데려다 주세요!',
  voiceClear: '우승이에요! 레이스카가 결승선에 도착했어요!',
  voiceLevel: '레벨 {n}! 준비, 출발!',
  clearText: '레이스카가 1등으로 결승선을 통과했어요!',
  emoji: '🏎️',
  player: M.raceCar, goal: M.finishLine, goalDoor: 0.88,
  rider: { x: 0.43, y: 0.4, size: 0.26 },
  items: [M.trophy, M.fuel, M.checkFlag],
  backgrounds: [
    bg({ name: '연습 경기장', sky: ['#bfe8ff', '#f4fbff'], ground: '#cdeeb0', groundEdge: '#90cc76', path: '#eef1f5', pathEdge: '#ff5a5f', trail: '#ffd84d',
      decor: [C.bush, C.flower, M.tireStack], hills: ['#b2e09a', '#94cf7c'], outside: [M.grandstand, M.flagBunting, C.bigTree, M.tireStack, M.checkFlag] }),
    bg({ name: '큰 경기장', sky: ['#b8e2ff', '#fff4dc'], ground: '#c4e8a8', groundEdge: '#86c46c', path: '#e9edf2', pathEdge: '#3d7be0', trail: '#ff5a5f',
      decor: [M.tireStack, C.cone, C.bush], decorDensity: 0.6, hills: ['#acd896', '#8cc67a'], outside: [M.grandstand, M.flagBunting, M.tireStack, C.cone, M.checkFlag] }),
    bg({ name: '밤 경기', sky: ['#2a2f6a', '#5a5aa0'], ground: '#3e6a4a', groundEdge: '#6aa07a', path: '#f0f2f8', pathEdge: '#ffd84d', trail: '#ff5a5f',
      decor: [M.tireStack, C.cone, C.bush], clouds: 0, sun: 'moon', stars: 50, dark: true,
      hills: ['#2e4a3a', '#24402f'], outside: [M.grandstand, M.flagBunting, M.tireStack, C.cone, M.checkFlag] }),
  ],
};
