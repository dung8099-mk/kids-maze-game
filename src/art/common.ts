/** 여러 테마에서 같이 쓰는 장식 그림 (SVG 문자열). 나중에 직접 그린 PNG로 바꿔도 된다. */
const O = 'stroke="#4a3b2f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

export const tree = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 70">
<rect x="25" y="40" width="10" height="24" rx="3" fill="#a8744a" ${O}/>
<circle cx="30" cy="28" r="22" fill="#5cbf5a" ${O}/>
<circle cx="22" cy="22" r="6" fill="#86d77b"/><circle cx="37" cy="31" r="4" fill="#86d77b"/></svg>`;

export const pine = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 72">
<rect x="26" y="54" width="8" height="14" rx="2" fill="#a8744a" ${O}/>
<path d="M30 4 L52 56 H8 Z" fill="#3fa65a" ${O}/>
<path d="M30 16 L42 44 H18 Z" fill="#62c172"/></svg>`;

export const flower = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
<g ${O}><circle cx="20" cy="10" r="7" fill="#ff8fb1"/><circle cx="30" cy="18" r="7" fill="#ff8fb1"/>
<circle cx="26" cy="30" r="7" fill="#ff8fb1"/><circle cx="14" cy="30" r="7" fill="#ff8fb1"/>
<circle cx="10" cy="18" r="7" fill="#ff8fb1"/><circle cx="20" cy="21" r="6" fill="#ffd84d"/></g></svg>`;

export const flowerYellow = flower.replace(/#ff8fb1/g, '#ffd84d').replace('fill="#ffd84d"/></g>', 'fill="#ff9f43"/></g>');

export const bush = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">
<path d="M6 34 C2 22 12 14 20 18 C22 6 40 6 42 18 C52 14 60 26 54 34 Z" fill="#6fcf6a" ${O}/>
<circle cx="22" cy="24" r="3" fill="#ff6b6b"/><circle cx="38" cy="22" r="3" fill="#ff6b6b"/></svg>`;

export const house = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
<g ${O}><rect x="10" y="26" width="40" height="30" fill="#fff3d6"/>
<path d="M4 28 L30 6 L56 28 Z" fill="#ff8a65"/>
<rect x="25" y="38" width="10" height="18" fill="#a8744a"/>
<rect x="14" y="32" width="8" height="8" fill="#9fdcff"/><rect x="38" y="32" width="8" height="8" fill="#9fdcff"/></g></svg>`;

export const cone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 44">
<g ${O}><path d="M20 4 L32 38 H8 Z" fill="#ff8c3a"/><rect x="4" y="36" width="32" height="6" rx="2" fill="#ff8c3a"/></g>
<path d="M14 22 H26" stroke="#fff" stroke-width="5"/></svg>`;

export const pond = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">
<ellipse cx="30" cy="22" rx="27" ry="15" fill="#7fd3f5" stroke="#4a3b2f" stroke-width="3"/>
<path d="M16 20 q6 -4 12 0 M32 26 q6 -4 12 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;

export const duck = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 40">
<g ${O}><path d="M6 24 C6 34 36 36 38 24 C38 18 30 18 26 20 C28 10 14 6 12 16 C8 16 6 20 6 24 Z" fill="#ffe04d"/>
<path d="M10 14 L2 16 L10 18 Z" fill="#ff9f43"/></g><circle cx="14" cy="13" r="2" fill="#333"/></svg>`;

export const bigTree = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100">
<rect x="34" y="56" width="12" height="40" rx="4" fill="#a8744a" ${O}/>
<circle cx="40" cy="40" r="30" fill="#4fb85a" ${O}/>
<circle cx="24" cy="50" r="16" fill="#5cc466" ${O}/><circle cx="56" cy="50" r="16" fill="#5cc466" ${O}/>
<circle cx="30" cy="30" r="6" fill="#8be07e"/><circle cx="52" cy="40" r="3" fill="#ff6b6b"/><circle cx="34" cy="52" r="3" fill="#ff6b6b"/></svg>`;

export const tallHouse = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 90">
<g ${O}><rect x="10" y="30" width="50" height="56" fill="#ffe0b8"/>
<path d="M4 34 L35 6 L66 34 Z" fill="#5ab0ff"/>
<rect x="29" y="62" width="12" height="24" fill="#a8744a"/>
<rect x="16" y="40" width="12" height="12" fill="#9fdcff"/><rect x="42" y="40" width="12" height="12" fill="#9fdcff"/></g></svg>`;

export const building = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 100">
<rect x="4" y="6" width="42" height="90" rx="3" fill="#ffd9a0" ${O}/>
<g fill="#9fdcff" stroke="#4a3b2f" stroke-width="2">
<rect x="11" y="16" width="10" height="10"/><rect x="29" y="16" width="10" height="10"/>
<rect x="11" y="34" width="10" height="10"/><rect x="29" y="34" width="10" height="10"/>
<rect x="11" y="52" width="10" height="10"/><rect x="29" y="52" width="10" height="10"/>
<rect x="11" y="70" width="10" height="10"/><rect x="29" y="70" width="10" height="10"/></g></svg>`;

export const balloon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 70">
<path d="M20 44 Q16 56 22 68" stroke="#4a3b2f" stroke-width="2" fill="none"/>
<ellipse cx="20" cy="22" rx="16" ry="20" fill="#ff8fb1" ${O}/><ellipse cx="14" cy="15" rx="4" ry="6" fill="#ffc2d4"/></svg>`;

export const butterfly = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 40">
<g ${O}><ellipse cx="15" cy="14" rx="12" ry="10" fill="#b78cff"/><ellipse cx="35" cy="14" rx="12" ry="10" fill="#b78cff"/>
<ellipse cx="17" cy="30" rx="8" ry="7" fill="#ffd84d"/><ellipse cx="33" cy="30" rx="8" ry="7" fill="#ffd84d"/>
<rect x="23" y="8" width="4" height="28" rx="2" fill="#4a3b2f"/></g></svg>`;

export const trafficLight = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80">
<g ${O}><rect x="13" y="40" width="4" height="38" fill="#888"/><rect x="5" y="4" width="20" height="40" rx="6" fill="#555"/></g>
<circle cx="15" cy="14" r="5" fill="#ff5a5f"/><circle cx="15" cy="25" r="5" fill="#ffd84d"/><circle cx="15" cy="35" r="5" fill="#3ccf7a"/></svg>`;

export const hydrant = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 50">
<g ${O}><rect x="12" y="10" width="16" height="34" rx="4" fill="#ff5a5f"/><rect x="6" y="20" width="28" height="8" rx="3" fill="#ff5a5f"/>
<rect x="8" y="42" width="24" height="6" rx="2" fill="#c94045"/><path d="M12 10 Q20 2 28 10 Z" fill="#c94045"/></g></svg>`;

/* 우주 장식 */
export const star = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
<path d="M20 3 L25 15 L38 16 L28 25 L31 38 L20 31 L9 38 L12 25 L2 16 L15 15 Z" fill="#ffd84d" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/></svg>`;

export const planetRing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 50">
<circle cx="35" cy="25" r="16" fill="#ff9f6b" stroke="#2b2350" stroke-width="3"/>
<ellipse cx="35" cy="27" rx="32" ry="8" fill="none" stroke="#ffd84d" stroke-width="4"/>
<path d="M24 20 q10 -6 22 0" stroke="#ffc49b" stroke-width="3" fill="none"/></svg>`;

export const planetBlue = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
<circle cx="25" cy="25" r="21" fill="#5ab0ff" stroke="#2b2350" stroke-width="3"/>
<path d="M10 18 q8 4 14 -2 q6 -4 14 2 M12 32 q10 -4 16 2" stroke="#3ccf7a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;

export const moonRock = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 34">
<path d="M4 30 Q2 14 16 10 Q24 2 34 8 Q48 10 46 30 Z" fill="#b9b3d6" stroke="#2b2350" stroke-width="3" stroke-linejoin="round"/>
<circle cx="18" cy="20" r="4" fill="#9a93c0"/><circle cx="33" cy="16" r="3" fill="#9a93c0"/></svg>`;

export const comet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 40">
<path d="M8 6 L50 24 L44 32 Z" fill="#9fdcff" opacity=".7"/>
<circle cx="52" cy="28" r="9" fill="#fff6c2" stroke="#ffd84d" stroke-width="3"/></svg>`;

export const ufo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 50">
<g stroke="#2b2350" stroke-width="3" stroke-linejoin="round"><ellipse cx="35" cy="20" rx="14" ry="12" fill="#a9e3ff"/>
<ellipse cx="35" cy="28" rx="32" ry="10" fill="#b78cff"/></g>
<circle cx="18" cy="29" r="3" fill="#ffd84d"/><circle cx="35" cy="32" r="3" fill="#ffd84d"/><circle cx="52" cy="29" r="3" fill="#ffd84d"/>
<circle cx="35" cy="18" r="6" fill="#7be08a"/><circle cx="33" cy="17" r="1.5" fill="#333"/><circle cx="38" cy="17" r="1.5" fill="#333"/></svg>`;
