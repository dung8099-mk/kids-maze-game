/** 병원차 테마 그림 (SVG). 직접 그린 그림으로 바꾸려면 같은 이름으로 PNG 주소를 넣으면 된다. */
const O = 'stroke="#4a3b2f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

export const ambulance = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 124 96">
<g ${O}>
<rect x="48" y="6" width="20" height="12" rx="5" fill="#ff4b4b"/>
<path d="M8 30 Q8 18 20 18 H84 Q92 18 98 26 L114 46 Q118 50 118 58 V74 Q118 80 112 80 H14 Q8 80 8 74 Z" fill="#ffffff"/>
<path d="M84 26 H94 L108 46 H84 Z" fill="#a9e3ff"/>
<rect x="8" y="58" width="110" height="9" fill="#ff5a5f"/>
<circle cx="32" cy="80" r="12" fill="#555"/><circle cx="94" cy="80" r="12" fill="#555"/>
</g>
<circle cx="32" cy="80" r="5" fill="#ddd"/><circle cx="94" cy="80" r="5" fill="#ddd"/>
<path d="M38 30 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 z" fill="#ff4b4b"/>
<circle cx="66" cy="40" r="11" fill="#ffd7ae" stroke="#4a3b2f" stroke-width="2.5"/>
<path d="M56 36 Q60 26 70 29 Q76 31 77 38 Q70 33 62 36 Z" fill="#6b4a2f"/>
<rect x="58" y="39" width="16" height="4" rx="2" fill="#fff" stroke="#bbb" stroke-width="1"/>
<circle cx="62" cy="45" r="1.6" fill="#333"/><circle cx="70" cy="45" r="1.6" fill="#333"/>
<path d="M63 49 Q66 51 69 49" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<circle cx="110" cy="62" r="4" fill="#ffe066" stroke="#4a3b2f" stroke-width="2"/>
<circle cx="102" cy="38" r="2.4" fill="#333"/><path d="M98 50 Q103 54 108 50" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;

export const hospital = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">
<g ${O}>
<rect x="14" y="40" width="132" height="76" rx="4" fill="#f4fbff"/>
<rect x="50" y="18" width="60" height="98" rx="4" fill="#ffffff"/>
<rect x="56" y="24" width="48" height="20" rx="6" fill="#ff5a5f"/>
<rect x="66" y="86" width="28" height="30" fill="#8fd3ff"/>
<path d="M80 86 V116"/>
<rect x="22" y="52" width="18" height="14" fill="#a9e3ff"/><rect x="22" y="76" width="18" height="14" fill="#a9e3ff"/>
<rect x="120" y="52" width="18" height="14" fill="#a9e3ff"/><rect x="120" y="76" width="18" height="14" fill="#a9e3ff"/>
<rect x="58" y="52" width="16" height="12" fill="#a9e3ff"/><rect x="86" y="52" width="16" height="12" fill="#a9e3ff"/>
</g>
<text x="80" y="39" font-size="14" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">병원</text>
<path d="M76 68 h8 v-6 h-8 z M71 70 h18 v6 h-18 z" fill="none"/>
<path d="M77 64 h6 v6 h6 v6 h-6 v6 h-6 v-6 h-6 v-6 h6 z" fill="#ff4b4b" transform="translate(0,-2)"/>
</svg>`;

export const bandage = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
<g transform="rotate(-35 30 30)" ${O}>
<rect x="4" y="20" width="52" height="20" rx="10" fill="#ffd8a8"/>
<rect x="20" y="20" width="20" height="20" fill="#ffeed6"/></g>
<g fill="#e0a96d"><circle cx="27" cy="29" r="1.6"/><circle cx="33" cy="31" r="1.6"/><circle cx="29" cy="35" r="1.6"/><circle cx="31" cy="25" r="1.6"/></g></svg>`;

export const medicine = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
<g ${O}><rect x="16" y="8" width="28" height="10" rx="3" fill="#5ab0ff"/>
<rect x="12" y="18" width="36" height="36" rx="8" fill="#fff6e8"/>
<rect x="18" y="28" width="24" height="16" rx="3" fill="#ffffff"/></g>
<path d="M27 30 h6 v4 h4 v6 h-4 v4 h-6 v-4 h-4 v-6 h4 z" fill="#3ccf7a" transform="translate(0,-2) scale(1)"/></svg>`;

export const heart = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 56">
<path d="M30 50 C6 34 4 18 14 10 C22 4 28 10 30 14 C32 10 38 4 46 10 C56 18 54 34 30 50 Z" fill="#ff6b8b" ${O}/>
<path d="M14 26 h8 l4 -8 l6 16 l4 -8 h10" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

export const firstAid = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 56">
<g ${O}><rect x="22" y="6" width="16" height="10" rx="3" fill="none"/>
<rect x="6" y="14" width="48" height="36" rx="7" fill="#ffffff"/></g>
<path d="M26 20 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 z" fill="#ff4b4b"/></svg>`;

export const thermometer = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
<g transform="rotate(35 30 30)" ${O}><rect x="24" y="4" width="12" height="40" rx="6" fill="#ffffff"/>
<circle cx="30" cy="46" r="9" fill="#ff5a5f"/></g>
<g transform="rotate(35 30 30)"><rect x="28" y="22" width="4" height="22" fill="#ff5a5f"/></g></svg>`;
