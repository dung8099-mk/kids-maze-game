const O = 'stroke="#2b2350" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

export const rocket = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 80">
<path d="M6 40 L26 30 L30 40 L26 50 Z" fill="#ffb02e"/><path d="M12 40 L26 35 L26 45 Z" fill="#ffe066"/>
<g ${O}>
<path d="M34 24 L18 10 L46 22 Z" fill="#ff5a5f"/><path d="M34 56 L18 70 L46 58 Z" fill="#ff5a5f"/>
<path d="M26 28 H86 Q114 28 126 40 Q114 52 86 52 H26 Z" fill="#f4f6ff"/>
<path d="M100 30 Q116 33 126 40 Q116 47 100 50 Z" fill="#ff5a5f"/>
<circle cx="76" cy="40" r="10" fill="#a9e3ff"/>
</g>
<circle cx="76" cy="41" r="6" fill="#ffd7ae"/><circle cx="74" cy="40" r="1.3" fill="#333"/><circle cx="79" cy="40" r="1.3" fill="#333"/>
<circle cx="50" cy="40" r="4" fill="#5ab0ff"/></svg>`;

export const moonBase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">
<g ${O}>
<ellipse cx="80" cy="104" rx="78" ry="16" fill="#cfc9ec"/>
<path d="M28 102 Q28 40 80 40 Q132 40 132 102 Z" fill="#a9e3ff"/>
<rect x="66" y="74" width="28" height="30" rx="10" fill="#ffd84d"/>
<path d="M118 46 V12"/><path d="M118 12 H140 L134 20 H118 Z" fill="#ff5a5f"/>
</g>
<circle cx="56" cy="66" r="6" fill="#fff" opacity=".7"/><circle cx="104" cy="70" r="4" fill="#fff" opacity=".7"/>
<text x="80" y="64" font-size="13" font-weight="900" text-anchor="middle" fill="#2b2350" font-family="sans-serif">달 기지</text>
</svg>`;

export const starItem = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
<path d="M20 3 L25 15 L38 16 L28 25 L31 38 L20 31 L9 38 L12 25 L2 16 L15 15 Z" fill="#ffd84d" ${O}/>
<circle cx="16" cy="21" r="1.6" fill="#333"/><circle cx="24" cy="21" r="1.6" fill="#333"/></svg>`;

export const alien = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 56">
<g ${O}><path d="M16 10 L12 2 M34 10 L38 2"/><ellipse cx="25" cy="28" rx="18" ry="22" fill="#7be08a"/></g>
<circle cx="12" cy="2" r="3" fill="#ffd84d"/><circle cx="38" cy="2" r="3" fill="#ffd84d"/>
<ellipse cx="18" cy="26" rx="5" ry="7" fill="#fff"/><ellipse cx="32" cy="26" rx="5" ry="7" fill="#fff"/>
<circle cx="18" cy="27" r="2.5" fill="#333"/><circle cx="32" cy="27" r="2.5" fill="#333"/>
<path d="M19 40 Q25 44 31 40" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;

export const astroHelmet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56">
<g ${O}><circle cx="28" cy="26" r="22" fill="#f4f6ff"/><rect x="12" y="16" width="32" height="20" rx="10" fill="#5ab0ff"/>
<rect x="14" y="44" width="28" height="8" rx="3" fill="#ddd"/></g>
<path d="M18 22 Q22 18 26 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

export const satellite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 40">
<g ${O}><rect x="2" y="10" width="20" height="20" fill="#5ab0ff"/><rect x="42" y="10" width="20" height="20" fill="#5ab0ff"/>
<rect x="24" y="12" width="16" height="16" rx="3" fill="#ffd84d"/><path d="M22 20 H24 M40 20 H42 M32 12 V4"/></g>
<circle cx="32" cy="4" r="3" fill="#ff5a5f"/></svg>`;
