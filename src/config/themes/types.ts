/** 테마 하나를 정의하는 설정. 새 테마 = 이 형식의 파일 하나 추가 + index.ts에 등록 */
export interface BgVariant {
  name: string;
  sky: [string, string];      // 화면 배경 그라데이션 (위, 아래)
  ground: string;             // 미로판 바탕색
  groundEdge: string;
  path: string;               // 길 색
  pathEdge: string;           // 길 테두리 색
  trail: string;              // 아이가 지나온 자국 색
  decor: string[];            // 길 사이에 놓을 장식 그림 (SVG/PNG)
  decorDensity: number;       // 0~1, 꼭짓점마다 장식이 놓일 확률
  clouds: number;             // 구름 수
  sun?: 'sun' | 'moon';       // 하늘의 해/달
  stars?: number;             // 하늘의 작은 별 수 (밤/우주)
  hills?: [string, string];   // 먼 언덕, 가까운 언덕 색
  skyline?: string;           // 먼 건물 실루엣 색
  outside: string[];          // 미로판 바깥 빈 곳을 채우는 큰 장식
  outsideAnywhere?: boolean;
  dark?: boolean;             // 어두운 배경이면 글자를 밝게  // true면 하늘에도 장식 (우주), 아니면 땅 위에만
}

export interface ThemeDef {
  id: string;
  title: [string, string];    // 제목 두 부분 (색을 다르게 표시)
  guide: string;              // 화면 위 안내 문구
  voiceIntro: string;         // 시작할 때 읽어줄 말
  voiceClear: string;         // 도착했을 때 읽어줄 말
  voiceGo: string;            // 레벨 2부터 "레벨 N!" 뒤에 이어서 읽어줄 말
  clearText: string;
  emoji: string;              // 홈 화면 카드용
  player: string;             // 움직이는 주인공 그림
  goal: string;               // 도착 지점 그림
  /** 캐릭터가 탈 자리 (주인공 그림 안의 비율 위치, size = 그림 너비 대비 얼굴 크기) */
  /** astride: true면 얼굴만이 아니라 앉은 전신으로 올라탄다 (창문이 없는 동물용) */
  rider?: { x: number; y: number; size: number; astride?: boolean };
  /** true면 캐릭터가 타지 않고 주인공 뒤를 따라 걷는다 (동물 친구) */
  companion?: boolean;
  goalDoor?: number;          // 도착 그림에서 문의 세로 위치 (0~1, 기본 0.78)
  items: string[];            // 길 위에서 모으는 아이템 그림
  backgrounds: BgVariant[];   // 레벨대별 배경 (levels.ts의 bg 번호)
}
