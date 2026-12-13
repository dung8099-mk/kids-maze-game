/** 고를 수 있는 캐릭터. head = 탈것에 탈 때 (얼굴만), full = 옆에서 걸을 때 (전신) */
const S = 'stroke="#4a3b2f" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const face = (skin: string) => `<circle cx="30" cy="32" r="20" fill="${skin}" ${S}/>
<circle cx="23" cy="33" r="2.6" fill="#333"/><circle cx="37" cy="33" r="2.6" fill="#333"/>
<path d="M25 40 Q30 44 35 40" stroke="#333" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<circle cx="18" cy="39" r="3" fill="#ffb3b3" opacity=".8"/><circle cx="42" cy="39" r="3" fill="#ffb3b3" opacity=".8"/>`;

export interface CharacterArt { id: string; name: string; head: string; full: string }

function make(id: string, name: string, back: string, front: string, skin: string, shirt: string): CharacterArt {
  const headInner = `${back}${face(skin)}${front}`;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">${headInner}</svg>`;
  const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100">
<g ${S}><rect x="20" y="78" width="8" height="18" rx="4" fill="#555"/><rect x="32" y="78" width="8" height="18" rx="4" fill="#555"/>
<path d="M14 84 Q12 56 30 54 Q48 56 46 84 Z" fill="${shirt}"/>
<path d="M16 64 L6 76 M44 64 L54 74" stroke-width="5"/></g>
<g transform="translate(0,2)">${headInner}</g></svg>`;
  return { id, name, head, full };
}

export const CHARACTERS: CharacterArt[] = [
  make('boy', '하늘이',
    '',
    `<path d="M10 30 Q10 10 30 10 Q50 10 50 30 Q40 20 30 22 Q20 18 10 30 Z" fill="#5a3a22" ${S}/>`,
    '#ffd7ae', '#5ab0ff'),
  make('girl', '별이',
    `<circle cx="9" cy="30" r="8" fill="#6b4a2f" ${S}/><circle cx="51" cy="30" r="8" fill="#6b4a2f" ${S}/>`,
    `<path d="M10 32 Q8 10 30 10 Q52 10 50 32 Q44 18 30 20 Q18 20 10 32 Z" fill="#6b4a2f" ${S}/><circle cx="44" cy="14" r="5" fill="#ff6b8b" ${S}/>`,
    '#ffdcbc', '#ff8fb1'),
  make('bear', '곰돌이',
    `<circle cx="14" cy="16" r="8" fill="#b07a4a" ${S}/><circle cx="46" cy="16" r="8" fill="#b07a4a" ${S}/>`,
    `<ellipse cx="30" cy="40" rx="8" ry="6" fill="#f2d2a8"/><circle cx="30" cy="38" r="2.5" fill="#333"/>`,
    '#b07a4a', '#ffd84d'),
  make('rabbit', '토순이',
    `<ellipse cx="21" cy="10" rx="6" ry="13" fill="#fff" ${S}/><ellipse cx="39" cy="10" rx="6" ry="13" fill="#fff" ${S}/><ellipse cx="21" cy="11" rx="2.5" ry="8" fill="#ffc2d4"/><ellipse cx="39" cy="11" rx="2.5" ry="8" fill="#ffc2d4"/>`,
    `<circle cx="30" cy="38" r="2" fill="#ff8fb1"/>`,
    '#ffffff', '#b78cff'),
  make('cat', '야옹이',
    `<path d="M12 22 L12 6 L26 14 Z M48 22 L48 6 L34 14 Z" fill="#ffb366" ${S}/>`,
    `<path d="M12 38 H2 M12 42 H4 M48 38 H58 M48 42 H56" stroke="#4a3b2f" stroke-width="1.5"/><path d="M24 18 L26 24 M30 16 V22 M36 18 L34 24" stroke="#d98a3a" stroke-width="3"/>`,
    '#ffb366', '#3ccf7a'),
  make('penguin', '펭펭이',
    `<circle cx="30" cy="32" r="23" fill="#2f3b52" ${S}/>`,
    `<path d="M26 38 L30 43 L34 38 Z" fill="#ffb02e" stroke="#4a3b2f" stroke-width="1.5"/>`,
    '#f4f6ff', '#2f3b52'),
];
