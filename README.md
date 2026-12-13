# 꼬마 미로찾기 (3~6세 손가락 미로 게임)

## 실행
- `npm install` → `npm run dev` (같은 와이파이의 휴대폰에서 표시된 주소로 접속)
- `npm run build` → `dist/index.html` 한 파일로 나옴 (오프라인 동작)

## 구조 (앱 전환을 고려해 역할별로 분리)
- `src/core/` 미로 생성(시드 고정 난수), 최단 경로
- `src/config/levels.ts` 레벨 1~15 난이도 표, 샘플/랜덤 맵 모드
- `src/config/themes/` 테마 설정 (새 테마 = 파일 하나 + index.ts 등록). 레벨대별 배경 변형 `backgrounds` (1~5, 6~10, 11~15), 미로판 바깥 풍경(해·언덕·큰 장식)
- `src/art/` 그림(SVG). 직접 그린 PNG로 교체 가능
- `src/game/` 한 판 데이터 만들기(level.ts), 화면/조작(GameScene.ts)
- `src/services/` 저장, 설정, 효과음, 음성 안내 (앱 전환 시 이 부분만 교체)
- `src/ui/app.ts` 화면 전환과 상단 메뉴

## 조작/판정 규칙
병원차는 길 가운데 선 위로만 움직이고, 손가락 쪽으로 따라온다. 손가락이 길 밖으로 나가도 괜찮고, 벽 너머 다른 길로는 넘어가지 않는다(틀림 표시 없음).

## 앱으로 만들 때
Capacitor로 `dist`를 감싸 iOS/안드로이드 빌드. `services/storage.ts`를 Preferences로, `services/voice.ts`를 녹음 음성 등으로 교체.
