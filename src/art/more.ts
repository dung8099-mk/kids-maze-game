/** 동물 친구, 과일 가게, 기차, 바닷속, 공룡, 농장, 성 테마 그림 (SVG) */
const O = 'stroke="#4a3b2f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const svg = (vb: string, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`;
const eyes = (x1: number, x2: number, y: number, r = 2.4) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#333"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#333"/>`;
const label = (x: number, y: number, t: string, fill = '#fff', fs = 13) =>
  `<text x="${x}" y="${y}" font-size="${fs}" font-weight="900" text-anchor="middle" fill="${fill}" font-family="sans-serif">${t}</text>`;

/* ---------- 동물 친구 ---------- */
export const puppy = svg('0 0 100 80', `<g ${O}>
<ellipse cx="44" cy="54" rx="30" ry="18" fill="#f2c48d"/>
<path d="M14 50 Q4 40 10 34" fill="none"/>
<rect x="22" y="62" width="10" height="14" rx="4" fill="#f2c48d"/><rect x="52" y="62" width="10" height="14" rx="4" fill="#f2c48d"/>
<circle cx="74" cy="34" r="20" fill="#f7d3a5"/>
<path d="M58 20 Q52 36 60 44 Q64 30 62 20 Z" fill="#a8744a"/><path d="M88 20 Q96 36 88 44 Q84 30 86 20 Z" fill="#a8744a"/>
</g>${eyes(68, 80, 32)}<ellipse cx="74" cy="41" rx="4" ry="3" fill="#333"/>
<path d="M70 46 Q74 50 78 46" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="64" cy="40" r="3" fill="#ffb3b3"/><circle cx="84" cy="40" r="3" fill="#ffb3b3"/>
<path d="M30 46 h14" stroke="#ff5a5f" stroke-width="5" stroke-linecap="round"/>`);

export const doghouse = svg('0 0 160 120', `<g ${O}>
<rect x="34" y="52" width="92" height="64" fill="#ffcf8a"/>
<path d="M22 58 L80 14 L138 58 Z" fill="#ff6b6b"/>
<path d="M62 116 V88 Q80 70 98 88 V116 Z" fill="#6b4a2f"/>
</g>${label(80, 48, '멍멍이 집', '#fff', 12)}
<g ${O}><ellipse cx="132" cy="108" rx="14" ry="6" fill="#5ab0ff"/></g>`);

export const bone = svg('0 0 60 40', `<g ${O}><path d="M14 14 A7 7 0 1 1 16 26 H44 A7 7 0 1 1 46 14 A7 7 0 1 1 44 26 H16 A7 7 0 1 1 14 14 Z" fill="#fffaf0"/></g>`);
export const ball = svg('0 0 50 50', `<circle cx="25" cy="25" r="20" fill="#ff8fb1" ${O}/><path d="M8 18 Q25 30 42 18 M8 32 Q25 20 42 32" stroke="#fff" stroke-width="3" fill="none"/>`);
export const bowl = svg('0 0 60 40', `<g ${O}><path d="M6 16 H54 L48 34 H12 Z" fill="#5ab0ff"/></g><circle cx="22" cy="13" r="5" fill="#c97b4a"/><circle cx="32" cy="11" r="5" fill="#a8744a"/><circle cx="40" cy="14" r="5" fill="#c97b4a"/>`);
export const pawPrint = svg('0 0 40 40', `<g fill="#c9a27a"><ellipse cx="20" cy="26" rx="9" ry="8"/><circle cx="9" cy="15" r="4"/><circle cx="16" cy="9" r="4"/><circle cx="24" cy="9" r="4"/><circle cx="31" cy="15" r="4"/></g>`);
export const cat = svg('0 0 60 60', `<g ${O}><ellipse cx="30" cy="44" rx="18" ry="13" fill="#ffb366"/><circle cx="30" cy="24" r="15" fill="#ffb366"/>
<path d="M17 16 L16 4 L26 11 Z M43 16 L44 4 L34 11 Z" fill="#ffb366"/></g>${eyes(25, 35, 23, 2)}<path d="M27 29 Q30 32 33 29" stroke="#333" stroke-width="2" fill="none"/>`);
export const bunny = svg('0 0 50 66', `<g ${O}><ellipse cx="18" cy="16" rx="6" ry="14" fill="#fff"/><ellipse cx="32" cy="16" rx="6" ry="14" fill="#fff"/>
<circle cx="25" cy="40" r="15" fill="#fff"/><ellipse cx="25" cy="58" rx="14" ry="7" fill="#fff"/></g>${eyes(20, 30, 38, 2)}<circle cx="25" cy="44" r="2" fill="#ff8fb1"/>`);

/* ---------- 과일 가게 ---------- */
export const fruitTruck = svg('0 0 130 90', `<g ${O}>
<rect x="8" y="34" width="76" height="40" rx="6" fill="#7bd87a"/>
<path d="M84 34 H102 Q108 34 112 42 L122 56 V70 Q122 76 116 76 H84 Z" fill="#7bd87a"/>
<path d="M90 40 H102 L110 54 H90 Z" fill="#a9e3ff"/>
<circle cx="32" cy="78" r="11" fill="#555"/><circle cx="100" cy="78" r="11" fill="#555"/>
<circle cx="22" cy="30" r="10" fill="#ff5a5f"/><circle cx="40" cy="26" r="10" fill="#ff9f43"/><circle cx="58" cy="30" r="10" fill="#ffd84d"/><circle cx="74" cy="28" r="9" fill="#b78cff"/>
</g><circle cx="32" cy="78" r="4.5" fill="#ddd"/><circle cx="100" cy="78" r="4.5" fill="#ddd"/>
<circle cx="112" cy="50" r="2.4" fill="#333"/><path d="M108 64 Q113 68 118 64" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>`);

export const fruitShop = svg('0 0 160 120', `<g ${O}>
<rect x="18" y="44" width="124" height="72" fill="#fff6e8"/>
<path d="M12 44 L24 22 H136 L148 44 Z" fill="#ff8fa3"/>
<path d="M12 44 Q22 56 32 44 Q42 56 52 44 Q62 56 72 44 Q82 56 92 44 Q102 56 112 44 Q122 56 132 44 Q140 56 148 44" fill="#fff"/>
<rect x="68" y="76" width="26" height="40" fill="#8fd3ff"/>
<rect x="26" y="92" width="34" height="18" fill="#c97b4a"/><rect x="102" y="92" width="34" height="18" fill="#c97b4a"/>
</g>${label(80, 38, '과일 가게', '#fff', 12)}
<circle cx="34" cy="90" r="5" fill="#ff5a5f"/><circle cx="44" cy="88" r="5" fill="#ff5a5f"/><circle cx="53" cy="90" r="5" fill="#ff5a5f"/>
<circle cx="110" cy="90" r="5" fill="#ff9f43"/><circle cx="120" cy="88" r="5" fill="#ff9f43"/><circle cx="129" cy="90" r="5" fill="#ff9f43"/>`);

export const strawberry = svg('0 0 50 56', `<g ${O}><path d="M25 52 C8 40 4 22 12 16 Q25 10 38 16 C46 22 42 40 25 52 Z" fill="#ff5a5f"/>
<path d="M14 16 L20 6 L25 14 L30 6 L36 16 Z" fill="#3ccf7a"/></g>
<g fill="#ffe066"><circle cx="18" cy="26" r="1.6"/><circle cx="28" cy="24" r="1.6"/><circle cx="22" cy="34" r="1.6"/><circle cx="32" cy="32" r="1.6"/><circle cx="25" cy="42" r="1.6"/></g>`);
export const banana = svg('0 0 60 50', `<g ${O}><path d="M8 14 Q14 42 46 40 Q56 38 54 32 Q28 34 18 10 Z" fill="#ffe04d"/><path d="M8 14 L6 8" /></g>`);
export const grape = svg('0 0 50 60', `<g ${O} fill="#b78cff"><circle cx="18" cy="20" r="7"/><circle cx="32" cy="20" r="7"/><circle cx="25" cy="30" r="7"/><circle cx="14" cy="32" r="7"/><circle cx="36" cy="32" r="7"/><circle cx="25" cy="43" r="7"/></g>
<path d="M25 12 Q26 6 32 4" stroke="#4a3b2f" stroke-width="3" fill="none"/>`);
export const watermelon = svg('0 0 60 40', `<g ${O}><path d="M4 8 H56 A26 26 0 0 1 4 8 Z" fill="#3ccf7a"/><path d="M10 8 H50 A20 20 0 0 1 10 8 Z" fill="#ff6b6b" stroke-width="0"/></g>
<g fill="#333"><circle cx="22" cy="16" r="1.8"/><circle cx="30" cy="20" r="1.8"/><circle cx="38" cy="16" r="1.8"/></g>`);
export const fruitTree = svg('0 0 80 100', `<rect x="34" y="56" width="12" height="40" rx="4" fill="#a8744a" ${O}/><circle cx="40" cy="40" r="30" fill="#5cbf5a" ${O}/>
<circle cx="26" cy="34" r="5" fill="#ff5a5f"/><circle cx="48" cy="28" r="5" fill="#ff5a5f"/><circle cx="54" cy="48" r="5" fill="#ff5a5f"/><circle cx="34" cy="52" r="5" fill="#ff5a5f"/>`);
export const basket = svg('0 0 60 46', `<g ${O}><path d="M14 18 Q30 -4 46 18" fill="none"/><path d="M4 18 H56 L48 42 H12 Z" fill="#d99b5a"/></g>
<circle cx="20" cy="16" r="6" fill="#ff5a5f"/><circle cx="32" cy="14" r="6" fill="#ffd84d"/><circle cx="42" cy="17" r="5" fill="#b78cff"/>`);

/* ---------- 기차 ---------- */
export const train = svg('0 0 130 90', `<g ${O}>
<rect x="18" y="8" width="16" height="22" rx="3" fill="#555"/>
<rect x="8" y="28" width="56" height="44" rx="6" fill="#5ab0ff"/>
<rect x="62" y="14" width="40" height="58" rx="6" fill="#ff5a5f"/>
<path d="M102 44 H116 Q122 44 122 52 V72 H102 Z" fill="#ffd84d"/>
<rect x="70" y="22" width="24" height="18" rx="4" fill="#a9e3ff"/>
<circle cx="26" cy="76" r="10" fill="#555"/><circle cx="52" cy="76" r="10" fill="#555"/><circle cx="86" cy="76" r="12" fill="#555"/>
</g><circle cx="26" cy="76" r="4" fill="#ddd"/><circle cx="52" cy="76" r="4" fill="#ddd"/><circle cx="86" cy="76" r="5" fill="#ddd"/>
<circle cx="82" cy="31" r="6" fill="#ffd7ae"/><path d="M75 27 H89 V24 Q82 18 75 24 Z" fill="#2f5f9f"/>
<circle cx="26" cy="4" r="5" fill="#eee"/><circle cx="16" cy="2" r="3.5" fill="#eee"/>
<circle cx="114" cy="58" r="3.5" fill="#fff" stroke="#4a3b2f" stroke-width="2"/>`);

export const station = svg('0 0 160 120', `<g ${O}>
<rect x="18" y="46" width="124" height="70" fill="#fff1dc"/>
<path d="M8 50 L30 22 H130 L152 50 Z" fill="#5ab0ff"/>
<circle cx="80" cy="36" r="10" fill="#fff"/><path d="M80 30 V36 H85" stroke-width="2.5"/>
<rect x="64" y="76" width="32" height="40" fill="#8fd3ff"/>
<rect x="28" y="62" width="24" height="20" fill="#a9e3ff"/><rect x="108" y="62" width="24" height="20" fill="#a9e3ff"/>
<rect x="56" y="52" width="48" height="16" rx="4" fill="#ff5a5f"/>
</g>${label(80, 64.5, '기차역', '#fff', 11)}`);

export const ticket = svg('0 0 60 40', `<g ${O}><path d="M4 8 H56 V16 A4 4 0 0 0 56 24 V32 H4 V24 A4 4 0 0 0 4 16 Z" fill="#ffd84d"/><path d="M40 8 V32" stroke-dasharray="3 3"/></g>
<path d="M12 16 H32 M12 24 H28" stroke="#ff9f43" stroke-width="3" stroke-linecap="round"/>`);
export const suitcase = svg('0 0 56 50', `<g ${O}><path d="M20 12 V6 H36 V12" fill="none"/><rect x="6" y="12" width="44" height="34" rx="6" fill="#ff8a65"/>
<path d="M18 12 V46 M38 12 V46"/></g>`);
export const lunchbox = svg('0 0 56 46', `<g ${O}><rect x="6" y="14" width="44" height="28" rx="6" fill="#5ab0ff"/><rect x="6" y="8" width="44" height="10" rx="4" fill="#ff8fb1"/></g>
<circle cx="28" cy="29" r="6" fill="#fff"/>`);
export const railSign = svg('0 0 40 80', `<g ${O}><rect x="18" y="20" width="4" height="58" fill="#888"/>
<path d="M4 6 L36 30 M36 6 L4 30" stroke="#ff5a5f" stroke-width="7"/></g><circle cx="20" cy="40" r="5" fill="#ff5a5f"/>`);
export const tunnel = svg('0 0 90 60', `<g ${O}><path d="M4 58 Q4 4 45 4 Q86 4 86 58 Z" fill="#9a93a0"/><path d="M24 58 Q24 24 45 24 Q66 24 66 58 Z" fill="#3a3340"/></g>`);

/* ---------- 바닷속 ---------- */
export const submarine = svg('0 0 130 80', `<g ${O}>
<rect x="56" y="10" width="20" height="18" rx="4" fill="#ffd84d"/><path d="M66 10 V2 H76" fill="none"/>
<ellipse cx="62" cy="44" rx="52" ry="26" fill="#ffd84d"/>
<path d="M10 44 L2 30 V58 Z" fill="#ff9f43"/>
<circle cx="50" cy="44" r="10" fill="#a9e3ff"/><circle cx="80" cy="44" r="10" fill="#a9e3ff"/>
</g><circle cx="80" cy="45" r="6" fill="#ffd7ae"/><circle cx="78" cy="44" r="1.3" fill="#333"/><circle cx="83" cy="44" r="1.3" fill="#333"/>
<circle cx="108" cy="40" r="2.6" fill="#333"/><path d="M104 54 Q109 58 114 54" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="122" cy="20" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="114" cy="10" r="3" fill="none" stroke="#fff" stroke-width="2"/>`);

export const treasure = svg('0 0 160 120', `<g ${O}>
<ellipse cx="80" cy="108" rx="74" ry="12" fill="#f5deb0"/>
<rect x="34" y="56" width="92" height="50" rx="6" fill="#c97b4a"/>
<path d="M34 58 Q34 26 80 26 Q126 26 126 58 Z" fill="#d99b5a"/>
<path d="M34 58 H126 M58 28 V106 M102 28 V106" stroke="#ffd84d" stroke-width="6"/>
<rect x="72" y="60" width="16" height="18" rx="3" fill="#ffd84d"/>
</g><circle cx="80" cy="68" r="3" fill="#4a3b2f"/>
<path d="M50 24 L54 14 L58 24 Z M104 22 L108 12 L112 22 Z" fill="#fff6a0"/>
${label(80, 98, '보물상자', '#fff', 12)}`);

export const pearlShell = svg('0 0 56 46', `<g ${O}><path d="M4 40 Q4 6 28 6 Q52 6 52 40 Z" fill="#ffc2d4"/><path d="M16 40 L22 10 M28 40 V6 M40 40 L34 10" stroke-width="2"/></g>
<circle cx="28" cy="38" r="6" fill="#fff" stroke="#4a3b2f" stroke-width="2"/>`);
export const starfish = svg('0 0 50 50', `<path d="M25 3 L31 18 L47 19 L35 29 L39 46 L25 37 L11 46 L15 29 L3 19 L19 18 Z" fill="#ff9f6b" ${O}/>${eyes(21, 29, 24, 1.8)}`);
export const smallFish = svg('0 0 60 40', `<g ${O}><path d="M10 20 Q28 2 46 20 Q28 38 10 20 Z" fill="#5ab0ff"/><path d="M46 20 L58 10 V30 Z" fill="#5ab0ff"/></g>
<circle cx="20" cy="18" r="2.4" fill="#333"/><path d="M28 12 V28" stroke="#fff" stroke-width="3"/>`);
export const fishOrange = smallFish.replace(/#5ab0ff/g, '#ff9f43');
export const seaweed = svg('0 0 40 80', `<g ${O} fill="#3ccf7a"><path d="M14 78 Q4 60 14 44 Q24 28 14 8 Q30 26 22 44 Q14 60 24 78 Z"/></g>`);
export const coral = svg('0 0 60 60', `<g ${O} fill="#ff6b8b"><path d="M26 58 V36 Q12 32 12 14 M26 40 Q40 34 42 16 M26 46 Q36 46 46 36" fill="none" stroke="#ff6b8b" stroke-width="7"/></g>
<path d="M26 58 V36 Q12 32 12 14 M26 40 Q40 34 42 16 M26 46 Q36 46 46 36" fill="none" stroke="#4a3b2f" stroke-width="1.5" opacity=".4"/>`);
export const bubbles = svg('0 0 40 60', `<g fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"><circle cx="20" cy="48" r="8"/><circle cx="12" cy="26" r="5"/><circle cx="26" cy="12" r="4"/></g>`);
export const rock = svg('0 0 60 36', `<path d="M4 34 Q2 16 18 10 Q30 2 42 10 Q58 14 56 34 Z" fill="#a9a3b8" ${O}/>`);
export const jellyfish = svg('0 0 50 64', `<g ${O}><path d="M6 30 Q6 6 25 6 Q44 6 44 30 Z" fill="#ffb3e0"/><path d="M14 30 Q10 44 16 58 M25 30 V60 M36 30 Q40 44 34 58" fill="none"/></g>${eyes(19, 31, 20, 2)}`);

/* ---------- 공룡 ---------- */
export const babyDino = svg('0 0 110 80', `<g ${O}>
<path d="M10 56 Q20 50 30 52" fill="none"/>
<path d="M12 54 L14 43 L22 49 L26 38 L35 47" fill="#ffd84d"/>
<path d="M6 57 Q22 43 38 45 Q52 47 68 42 L72 60 Q60 74 30 70 Q14 68 6 57 Z" fill="#7be08a"/>
<path d="M39 45 Q51 47 63 43 L64 55 Q51 60 38 56 Z" fill="#ffb84d"/>
<rect x="30" y="64" width="10" height="12" rx="4" fill="#7be08a"/><rect x="54" y="62" width="10" height="14" rx="4" fill="#7be08a"/>
<path d="M66 44 Q68 20 86 18 Q104 18 104 34 Q104 46 86 46 Q74 46 70 56 Z" fill="#7be08a"/>
</g>${eyes(90, 98, 28)}<path d="M88 38 Q94 42 100 37" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="84" cy="34" r="3" fill="#ffb3b3"/>`);

export const nest = svg('0 0 160 120', `<g ${O}>
<path d="M120 112 L134 60 Q150 40 156 70 L150 112 Z" fill="#7be08a"/>
<ellipse cx="74" cy="96" rx="64" ry="20" fill="#c9a06a"/>
<ellipse cx="54" cy="76" rx="14" ry="18" fill="#fff6e0"/><ellipse cx="78" cy="72" rx="14" ry="18" fill="#cdf0ff"/><ellipse cx="100" cy="78" rx="13" ry="17" fill="#ffe0ec"/>
<path d="M14 94 Q40 108 74 108 Q110 108 136 94" fill="none"/>
</g><path d="M48 72 l4 -4 l4 4 M74 66 l4 -4 l4 4" stroke="#4a3b2f" stroke-width="2" fill="none"/>
${label(74, 104, '공룡 둥지', '#fff', 12)}`);

export const leaf = svg('0 0 50 50', `<g ${O}><path d="M8 42 Q6 10 42 8 Q44 40 8 42 Z" fill="#3ccf7a"/><path d="M8 42 L34 16" /></g>`);
export const dinoEgg = svg('0 0 40 50', `<ellipse cx="20" cy="27" rx="16" ry="20" fill="#cdf0ff" ${O}/><circle cx="14" cy="20" r="3" fill="#7bc8ff"/><circle cx="25" cy="32" r="4" fill="#7bc8ff"/>`);
export const footprint = svg('0 0 40 44', `<g fill="#8a6a46"><ellipse cx="20" cy="30" rx="11" ry="12"/><ellipse cx="8" cy="10" rx="4" ry="6"/><ellipse cx="20" cy="6" rx="4" ry="6"/><ellipse cx="32" cy="10" rx="4" ry="6"/></g>`);
export const palm = svg('0 0 80 100', `<g ${O}><path d="M38 98 Q34 60 42 34 L48 34 Q42 60 46 98 Z" fill="#c9884a"/>
<path d="M44 34 Q20 14 4 30 Q24 24 44 34 Q30 6 50 4 Q46 20 44 34 Q66 10 78 24 Q60 22 44 34 Q70 30 72 50 Q58 34 44 34 Z" fill="#3fbf5a"/></g>`);
export const fern = svg('0 0 60 50', `<g ${O} fill="#4fb85a"><path d="M30 48 Q10 40 4 20 Q20 26 30 48 Z"/><path d="M30 48 Q50 40 56 20 Q40 26 30 48 Z"/><path d="M30 48 Q24 24 30 4 Q36 24 30 48 Z"/></g>`);
export const volcano = svg('0 0 120 90', `<g ${O}><path d="M4 88 L44 24 H76 L116 88 Z" fill="#a8744a"/><path d="M44 24 Q52 34 60 26 Q68 34 76 24 Z" fill="#ff8c3a"/></g>
<circle cx="52" cy="12" r="8" fill="#ddd"/><circle cx="66" cy="6" r="6" fill="#ddd"/>`);
export const bigDino = svg('0 0 120 90', `<g ${O}><path d="M6 70 Q30 56 44 60 Q56 40 84 46 L80 86 L70 86 L68 72 H52 L50 86 H40 L40 70 Q20 74 6 70 Z" fill="#b78cff"/>
<path d="M80 50 Q84 10 96 6 Q110 4 112 16 Q112 24 100 24 Q94 40 90 58 Z" fill="#b78cff"/></g><circle cx="104" cy="13" r="2.4" fill="#333"/>`);

/* ---------- 농장 ---------- */
export const tractor = svg('0 0 120 90', `<g ${O}>
<rect x="56" y="12" width="34" height="34" rx="4" fill="#a9e3ff"/><path d="M52 12 H94" stroke-width="5"/>
<path d="M10 46 H100 Q108 46 110 54 V66 H10 Z" fill="#ff5a5f"/>
<rect x="22" y="26" width="8" height="20" fill="#555"/>
<circle cx="30" cy="70" r="12" fill="#555"/><circle cx="88" cy="64" r="20" fill="#555"/>
</g><circle cx="30" cy="70" r="5" fill="#ffd84d"/><circle cx="88" cy="64" r="8" fill="#ffd84d"/>
<circle cx="73" cy="30" r="7" fill="#ffd7ae"/><path d="M64 26 H82 L78 20 H68 Z" fill="#ffd84d" stroke="#4a3b2f" stroke-width="1.5"/>
<circle cx="104" cy="54" r="3.5" fill="#fff" stroke="#4a3b2f" stroke-width="2"/>`);

export const barn = svg('0 0 160 120', `<g ${O}>
<path d="M22 116 V50 L50 22 H110 L138 50 V116 Z" fill="#ff5a5f"/>
<path d="M14 54 L50 18 H110 L146 54" fill="none" stroke-width="5"/>
<rect x="60" y="70" width="40" height="46" fill="#fff"/><path d="M60 70 L100 116 M100 70 L60 116"/>
<rect x="68" y="34" width="24" height="18" fill="#ffd84d"/>
</g>${label(80, 64, '농장', '#fff', 12)}`);

export const carrot = svg('0 0 50 56', `<g ${O}><path d="M18 18 L34 18 L26 54 Z" fill="#ff9f43"/><path d="M26 18 Q18 4 22 2 Q26 8 26 18 Q30 2 36 4 Q32 12 26 18" fill="#3ccf7a"/></g>`);
export const egg = svg('0 0 40 50', `<ellipse cx="20" cy="27" rx="15" ry="19" fill="#fffaf0" ${O}/><ellipse cx="14" cy="20" rx="3" ry="5" fill="#fff"/>`);
export const corn = svg('0 0 40 60', `<g ${O}><ellipse cx="20" cy="26" rx="10" ry="20" fill="#ffd84d"/><path d="M10 40 Q4 50 12 58 Q16 46 20 46 Q24 46 28 58 Q36 50 30 40" fill="#3ccf7a"/></g>
<path d="M16 14 H24 M15 22 H25 M15 30 H25" stroke="#e0a800" stroke-width="2"/>`);
export const milk = svg('0 0 40 56', `<g ${O}><path d="M12 4 H28 V12 L34 20 V52 H6 V20 L12 12 Z" fill="#fff"/><rect x="6" y="28" width="28" height="14" fill="#5ab0ff"/></g>`);
export const hay = svg('0 0 60 44', `<g ${O}><rect x="4" y="8" width="52" height="32" rx="8" fill="#ffd27a"/><path d="M4 22 H56" /></g>
<path d="M12 14 l4 4 M30 12 l3 5 M44 28 l4 4 M18 30 l3 5" stroke="#c99a3a" stroke-width="2"/>`);
export const fence = svg('0 0 80 44', `<g ${O} fill="#fff1dc"><path d="M6 42 V10 L12 4 L18 10 V42 Z M30 42 V10 L36 4 L42 10 V42 Z M54 42 V10 L60 4 L66 10 V42 Z"/>
<rect x="2" y="16" width="76" height="6"/><rect x="2" y="30" width="76" height="6"/></g>`);
export const sunflower = svg('0 0 50 90', `<g ${O}><path d="M25 40 V88" stroke="#3ccf7a" stroke-width="5"/><path d="M25 66 Q38 56 44 62 Q36 72 25 66 Z" fill="#3ccf7a"/></g>
<g fill="#ffd84d" stroke="#4a3b2f" stroke-width="2">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="25" cy="10" rx="5" ry="10" transform="rotate(${i * 36} 25 24)"/>`).join('')}</g>
<circle cx="25" cy="24" r="9" fill="#a8744a" stroke="#4a3b2f" stroke-width="2.5"/>`);
export const chicken = svg('0 0 56 56', `<g ${O}><ellipse cx="26" cy="34" rx="20" ry="16" fill="#fff"/><circle cx="38" cy="18" r="10" fill="#fff"/>
<path d="M36 8 Q38 2 42 6 Q44 2 46 8" fill="#ff5a5f"/><path d="M48 18 L54 20 L48 22 Z" fill="#ffb02e"/></g><circle cx="41" cy="16" r="2" fill="#333"/>`);
export const cow = svg('0 0 80 60', `<g ${O}><rect x="10" y="16" width="50" height="28" rx="12" fill="#fff"/><rect x="16" y="40" width="8" height="16" fill="#fff"/><rect x="46" y="40" width="8" height="16" fill="#fff"/>
<circle cx="64" cy="20" r="12" fill="#fff"/><ellipse cx="68" cy="26" rx="8" ry="5" fill="#ffc2d4"/></g>
<ellipse cx="26" cy="26" rx="8" ry="6" fill="#4a3b2f"/><ellipse cx="44" cy="34" rx="6" ry="5" fill="#4a3b2f"/><circle cx="62" cy="16" r="2" fill="#333"/>`);

/* ---------- 성 ---------- */
export const carriage = svg('0 0 120 90', `<g ${O}>
<path d="M20 60 Q14 20 54 16 Q94 20 88 60 Z" fill="#ffb3e0"/>
<path d="M54 16 V6" /><circle cx="54" cy="5" r="4" fill="#ffd84d"/>
<rect x="40" y="28" width="28" height="20" rx="10" fill="#a9e3ff"/>
<path d="M88 50 H110" stroke-width="4"/>
<circle cx="30" cy="70" r="13" fill="#fff6c2"/><circle cx="80" cy="70" r="13" fill="#fff6c2"/>
</g><circle cx="54" cy="40" r="6" fill="#ffd7ae"/><path d="M48 34 L51 28 L54 33 L57 28 L60 34 Z" fill="#ffd84d"/>
<path d="M30 60 V80 M20 70 H40 M80 60 V80 M70 70 H90" stroke="#4a3b2f" stroke-width="2"/>`);

export const castle = svg('0 0 160 120', `<g ${O}>
<rect x="30" y="50" width="100" height="66" fill="#f0e6ff"/>
<rect x="14" y="36" width="28" height="80" fill="#e0d2ff"/><rect x="118" y="36" width="28" height="80" fill="#e0d2ff"/>
<path d="M10 38 L28 10 L46 38 Z M114 38 L132 10 L150 38 Z" fill="#ff8fb1"/>
<path d="M60 52 L80 18 L100 52 Z" fill="#ff8fb1"/>
<path d="M66 116 V88 Q80 72 94 88 V116 Z" fill="#a8744a"/>
<path d="M28 10 V0 L38 4 L28 6" fill="#ffd84d"/><path d="M132 10 V0 L142 4 L132 6" fill="#ffd84d"/>
<rect x="22" y="56" width="12" height="16" rx="6" fill="#a9e3ff"/><rect x="126" y="56" width="12" height="16" rx="6" fill="#a9e3ff"/>
</g>${label(80, 68, '성', '#7a5cc8', 14)}`);

export const crown = svg('0 0 60 46', `<g ${O}><path d="M6 38 L4 10 L18 22 L30 6 L42 22 L56 10 L54 38 Z" fill="#ffd84d"/></g>
<circle cx="30" cy="28" r="4" fill="#ff5a5f"/><circle cx="16" cy="30" r="3" fill="#5ab0ff"/><circle cx="44" cy="30" r="3" fill="#3ccf7a"/>`);
export const gem = svg('0 0 50 46', `<g ${O}><path d="M4 16 L14 4 H36 L46 16 L25 44 Z" fill="#7bd0ff"/><path d="M4 16 H46 M14 4 L20 16 L25 44 L30 16 L36 4" stroke-width="2"/></g>`);
export const key = svg('0 0 60 40', `<g ${O}><circle cx="16" cy="20" r="11" fill="#ffd84d"/><path d="M26 20 H56 M48 20 V30 M40 20 V28" stroke-width="5"/></g><circle cx="16" cy="20" r="4" fill="#fff"/>`);
export const wand = svg('0 0 56 56', `<path d="M8 50 L34 22" stroke="#4a3b2f" stroke-width="5" stroke-linecap="round"/>
<path d="M38 4 L42 14 L52 15 L44 22 L47 32 L38 26 L29 32 L32 22 L24 15 L34 14 Z" fill="#ffd84d" ${O}/>`);
export const rainbow = svg('0 0 120 64', `<g fill="none" stroke-width="8"><path d="M8 62 A52 52 0 0 1 112 62" stroke="#ff6b6b"/><path d="M16 62 A44 44 0 0 1 104 62" stroke="#ffb02e"/>
<path d="M24 62 A36 36 0 0 1 96 62" stroke="#ffe04d"/><path d="M32 62 A28 28 0 0 1 88 62" stroke="#3ccf7a"/><path d="M40 62 A20 20 0 0 1 80 62" stroke="#5ab0ff"/></g>`);
export const flagTower = svg('0 0 50 90', `<g ${O}><rect x="12" y="34" width="26" height="54" fill="#e0d2ff"/><path d="M8 36 L25 12 L42 36 Z" fill="#b78cff"/>
<path d="M25 12 V2 L36 6 L25 9" fill="#ff8fb1"/></g><rect x="20" y="50" width="10" height="14" rx="5" fill="#a9e3ff"/>`);
export const unicorn = svg('0 0 80 70', `<g ${O}><ellipse cx="34" cy="40" rx="22" ry="14" fill="#fff"/><rect x="16" y="48" width="7" height="18" fill="#fff"/><rect x="44" y="48" width="7" height="18" fill="#fff"/>
<path d="M50 34 Q56 12 70 14 Q78 18 72 28 Q62 28 58 40 Z" fill="#fff"/><path d="M66 14 L72 2 L70 16" fill="#ffd84d"/>
<path d="M52 18 Q44 22 46 32" stroke="#ff8fb1" stroke-width="5" fill="none"/></g><circle cx="68" cy="20" r="2" fill="#333"/>`);

/* ---------- 레이스카 ---------- */
export const raceCar = svg('0 0 130 70', `<g ${O}>
<path d="M6 42 L10 30 H22 L30 20 H70 Q80 20 86 28 L112 34 Q124 38 124 48 V52 H6 Z" fill="#ff3b3b"/>
<rect x="2" y="22" width="16" height="8" rx="2" fill="#333"/><path d="M12 30 V36" />
<path d="M40 24 H66 Q72 24 76 32 H40 Z" fill="#a9e3ff"/>
<circle cx="32" cy="54" r="12" fill="#333"/><circle cx="100" cy="54" r="12" fill="#333"/>
</g><circle cx="32" cy="54" r="5" fill="#ddd"/><circle cx="100" cy="54" r="5" fill="#ddd"/>
<circle cx="58" cy="42" r="9" fill="#fff" stroke="#4a3b2f" stroke-width="2"/>${label(58, 46.5, '1', '#ff3b3b', 12)}
<path d="M84 40 H118" stroke="#fff" stroke-width="4"/><circle cx="56" cy="28" r="5" fill="#ffd84d"/>
<circle cx="117" cy="44" r="3" fill="#ffe066" stroke="#4a3b2f" stroke-width="2"/>`);

export const finishLine = svg('0 0 160 120', `<g ${O}>
<rect x="14" y="14" width="10" height="102" fill="#ddd"/><rect x="136" y="14" width="10" height="102" fill="#ddd"/>
<rect x="10" y="14" width="140" height="30" fill="#fff"/>
</g>
<g fill="#333">${Array.from({ length: 14 }, (_, i) => `<rect x="${10 + i * 10}" y="${i % 2 ? 14 : 29}" width="10" height="15"/>`).join('')}</g>
<rect x="10" y="14" width="140" height="30" fill="none" stroke="#4a3b2f" stroke-width="3"/>
<g stroke="#4a3b2f" stroke-width="3" stroke-linejoin="round"><path d="M64 64 L72 54 H88 L96 64 V74 H64 Z" fill="#ffd84d"/><rect x="74" y="74" width="12" height="16" fill="#ffd84d"/><rect x="66" y="90" width="28" height="8" rx="2" fill="#c97b4a"/></g>
${label(80, 116, '결승선', '#4a3b2f', 12)}`);

export const trophy = svg('0 0 50 56', `<g ${O}><path d="M12 6 H38 V20 Q38 34 25 34 Q12 34 12 20 Z" fill="#ffd84d"/><path d="M12 10 Q2 10 4 20 Q6 26 12 24 M38 10 Q48 10 46 20 Q44 26 38 24" fill="none"/>
<rect x="20" y="34" width="10" height="10" fill="#ffd84d"/><rect x="12" y="44" width="26" height="8" rx="2" fill="#c97b4a"/></g>`);
export const fuel = svg('0 0 50 56', `<g ${O}><rect x="8" y="12" width="30" height="40" rx="5" fill="#3ccf7a"/><path d="M38 20 L46 26 V44" fill="none"/><rect x="14" y="18" width="18" height="12" fill="#fff"/></g>`);
export const tire = svg('0 0 50 50', `<circle cx="25" cy="25" r="21" fill="#333" ${O}/><circle cx="25" cy="25" r="10" fill="#ccc" stroke="#4a3b2f" stroke-width="2"/><circle cx="25" cy="25" r="3" fill="#888"/>`);
export const checkFlag = svg('0 0 50 60', `<path d="M8 4 V58" stroke="#4a3b2f" stroke-width="4" stroke-linecap="round"/>
<rect x="10" y="6" width="34" height="24" fill="#fff" stroke="#4a3b2f" stroke-width="3"/>
<g fill="#333"><rect x="10" y="6" width="8.5" height="8"/><rect x="27" y="6" width="8.5" height="8"/><rect x="18.5" y="14" width="8.5" height="8"/><rect x="35.5" y="14" width="8.5" height="8"/><rect x="10" y="22" width="8.5" height="8"/><rect x="27" y="22" width="8.5" height="8"/></g>`);
export const tireStack = svg('0 0 50 60', `<g ${O} fill="#333"><ellipse cx="25" cy="50" rx="20" ry="8"/><ellipse cx="25" cy="38" rx="20" ry="8"/><ellipse cx="25" cy="26" rx="20" ry="8"/></g><ellipse cx="25" cy="24" rx="8" ry="3" fill="#888"/>`);
export const grandstand = svg('0 0 120 80', `<g ${O}><path d="M4 76 V40 L116 12 V76 Z" fill="#e8eef6"/><path d="M4 40 L116 12" /></g>
${Array.from({ length: 18 }, (_, i) => `<circle cx="${14 + (i % 9) * 11}" cy="${44 - (i % 9) * 2.6 + Math.floor(i / 9) * 14}" r="4" fill="${['#ff5a5f', '#5ab0ff', '#ffd84d', '#3ccf7a', '#ff8fb1'][i % 5]}"/>`).join('')}
<path d="M4 76 H116" stroke="#4a3b2f" stroke-width="3"/>`);
export const flagBunting = svg('0 0 100 30', `<path d="M2 4 Q50 16 98 4" stroke="#4a3b2f" stroke-width="2" fill="none"/>
${[0, 1, 2, 3, 4].map(i => `<path d="M${8 + i * 18} ${6 + (i === 2 ? 4 : i % 2 ? 3 : 1)} l7 16 l7 -15 Z" fill="${['#ff5a5f', '#ffd84d', '#5ab0ff', '#3ccf7a', '#ff8fb1'][i]}"/>`).join('')}`);
