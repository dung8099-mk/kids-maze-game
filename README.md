# 꼬마 미로찾기 (3~6세 손가락 미로 게임)

플레이: https://dung8099-mk.github.io/kids-maze-game/ (`main`에 올리면 자동으로 업데이트됨)

## 실행
- `npm install` → `npm run dev` (같은 와이파이의 휴대폰에서 표시된 주소로 접속)
- `npm run build` → `dist/index.html` 한 파일로 나옴 (오프라인 동작)

## 구조 (앱 전환을 고려해 역할별로 분리)
- `src/core/` 미로 생성(시드 고정 난수), 최단 경로
- `src/config/levels.ts` 레벨 1~15 난이도 표(정답 길이 범위 `path` 포함), 레벨당 맵 수 `MAPS_PER_LEVEL`
- `src/config/themes/` 테마 설정 (새 테마 = 파일 하나 + index.ts 등록). 레벨대별 배경 변형 `backgrounds` (1~5, 6~10, 11~15), 미로판 바깥 풍경(해·언덕·큰 장식)
- `src/art/` 그림(SVG). 직접 그린 PNG로 교체 가능
- `src/game/` 한 판 데이터 만들기(level.ts), 화면/조작(GameScene.ts)
- `src/services/` 저장, 설정, 효과음, 음성 안내 (앱 전환 시 이 부분만 교체)
- `src/ui/app.ts` 화면 전환과 상단 메뉴

## 맵 10개 규칙
- 테마·레벨마다 맵 10개. 맵 번호로 시드가 고정되어 어느 기기에서나 같은 맵이 나온다.
- 한 레벨의 맵은 정답 길이가 `path` 범위 안이고, 정답 길 모양이 서로 다르다.
- "다시"는 같은 맵. 레벨을 새로 시작하면 아직 안 나온 맵이 무작위로 나오고, 10개가 다 나오면 새로 섞는다.
- 난이도 표나 생성 코드를 고친 뒤에는 `npm run check:maps`로 전체 맵을 검사한다.

## 조작/판정 규칙
병원차는 길 가운데 선 위로만 움직이고, 손가락 쪽으로 따라온다. 손가락이 길 밖으로 나가도 괜찮고, 벽 너머 다른 길로는 넘어가지 않는다(틀림 표시 없음).

## 음성
- `src/assets/voice/<이름>.mp3` 57개. 파일을 못 쓰면 기기 음성(TTS)으로 읽는다.
- Supertonic 3(Supertone, OpenRAIL-M 라이선스)의 F2 목소리로 만들었다. 상업적 이용은 가능하지만 AI 음성이라고 밝혀야 해서 설정 화면에 표시한다. 지우지 말 것.
- 문장을 바꾸면 음성도 다시 만들고(`scripts/make-voices.mjs` 맨 위 설명) `lines.json`을 갱신한다. `npm run check:voice`로 빠진 음성을 검사한다.
- 직접 녹음한 파일로 바꾸려면 같은 이름의 mp3를 덮어쓴다.

## 앱으로 만들 때
Capacitor로 `dist`를 감싸 iOS/안드로이드 빌드. `services/storage.ts`를 Preferences로, 음성은 파일로 들어 있어 그대로 쓴다.
