// Desenele evenimentelor cățelului. Fiecare constantă e text (un <svg>),
// ca să o putem pune direct în innerHTML.

/** Decor pentru cer: soare și doi nori care plutesc (animați din CSS). */
export const SCENE = `
  <div class="caine-sun"></div>
  <div class="caine-cloud"></div>
  <div class="caine-cloud two"></div>`;

/** Capul cățelului (doar conținutul, fără <svg>). */
export const DOG_FACE = `
  <ellipse cx="45" cy="85" rx="22" ry="46" fill="#8d5a2b" transform="rotate(20 45 85)"/>
  <ellipse cx="155" cy="85" rx="22" ry="46" fill="#8d5a2b" transform="rotate(-20 155 85)"/>
  <circle cx="100" cy="100" r="62" fill="#e0a96d"/>
  <ellipse cx="100" cy="128" rx="34" ry="26" fill="#f6dfbf"/>
  <circle cx="78" cy="92" r="8" fill="#333"/>
  <circle cx="122" cy="92" r="8" fill="#333"/>
  <circle cx="75" cy="89" r="2.5" fill="#fff"/>
  <circle cx="119" cy="89" r="2.5" fill="#fff"/>
  <ellipse cx="100" cy="115" rx="11" ry="8" fill="#333"/>
  <path d="M90 138 q10 26 20 0 z" fill="#ef6f8a"/>
  <path d="M100 123 v10 M100 133 q-10 10 -20 0 M100 133 q10 10 20 0"
        stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/>`;

/** Cățelul întreg, așezat, cu zgardă. Coada (clasa „caine-tail”) dă din ea. */
export const DOG_SVG = `
<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g class="caine-tail">
    <path d="M188 218 Q245 205 238 150" fill="none" stroke="#8d5a2b" stroke-width="20" stroke-linecap="round"/>
  </g>
  <ellipse cx="130" cy="200" rx="62" ry="54" fill="#e0a96d"/>
  <ellipse cx="130" cy="212" rx="36" ry="38" fill="#f6dfbf"/>
  <ellipse cx="100" cy="248" rx="20" ry="11" fill="#e0a96d"/>
  <ellipse cx="160" cy="248" rx="20" ry="11" fill="#e0a96d"/>
  <g transform="translate(30 -22)">${DOG_FACE}</g>
  <path d="M98 144 Q130 160 162 144" fill="none" stroke="#e53935" stroke-width="9" stroke-linecap="round"/>
  <circle cx="130" cy="158" r="7" fill="#ffc107"/>
</svg>`;

/** Un copac: îl poți muta cu translate(x y). */
export const TREE = `
  <rect x="-9" y="0" width="18" height="52" fill="#8d6e63"/>
  <circle cx="0" cy="-12" r="40" fill="#43a047"/>
  <circle cx="-24" cy="10" r="27" fill="#4caf50"/>
  <circle cx="24" cy="10" r="27" fill="#4caf50"/>`;

// ---------- Mâncare ----------

export const BONE_SVG = `
<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g fill="#f5f0e1" stroke="#b9a98a" stroke-width="6">
    <rect x="50" y="42" width="100" height="36" rx="10"/>
    <circle cx="48" cy="40" r="20"/>
    <circle cx="48" cy="80" r="20"/>
    <circle cx="152" cy="40" r="20"/>
    <circle cx="152" cy="80" r="20"/>
  </g>
  <rect x="52" y="45" width="96" height="30" fill="#f5f0e1"/>
</svg>`;

export const CARROT_SVG = `
<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M25 60 L150 33 Q172 60 150 87 Z" fill="#ff9800" stroke="#e65100"
        stroke-width="5" stroke-linejoin="round"/>
  <path d="M155 60 l28 -24 M155 60 l32 0 M155 60 l28 24"
        stroke="#43a047" stroke-width="10" stroke-linecap="round"/>
</svg>`;

export const FISH_SVG = `
<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="85" cy="60" rx="60" ry="35" fill="#4fc3f7" stroke="#0277bd" stroke-width="5"/>
  <path d="M140 60 L185 25 L185 95 Z" fill="#4fc3f7" stroke="#0277bd"
        stroke-width="5" stroke-linejoin="round"/>
  <circle cx="60" cy="50" r="7" fill="#333"/>
</svg>`;

// ---------- Obiecte (mingea și cele care nu sunt mingea) ----------

export const BALL_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="60" cy="60" r="50" fill="#d4e157" stroke="#9e9d24" stroke-width="5"/>
  <path d="M24 22 Q58 60 24 98 M96 22 Q62 60 96 98"
        fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
</svg>`;

export const BOOT_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M35 20 H70 V62 L98 72 Q110 77 110 90 V100 H35 Z" fill="#8d6e63"
        stroke="#4e342e" stroke-width="5" stroke-linejoin="round"/>
  <rect x="35" y="90" width="75" height="10" fill="#4e342e"/>
</svg>`;

export const CUP_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M25 35 H85 V80 Q85 100 65 100 H45 Q25 100 25 80 Z" fill="#42a5f5"
        stroke="#1565c0" stroke-width="5" stroke-linejoin="round"/>
  <path d="M85 45 H98 Q108 45 108 58 Q108 72 98 72 H85"
        fill="none" stroke="#1565c0" stroke-width="6"/>
</svg>`;

export const BLOCK_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="25" y="25" width="70" height="70" rx="8" fill="#ffb300"
        stroke="#e65100" stroke-width="5"/>
  <rect x="42" y="42" width="36" height="36" rx="4" fill="#ffe082"/>
</svg>`;

// ---------- Lăbuțe: a cățelului și ale altor animale ----------

export const DOG_PAW = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g fill="#8d5a2b">
    <ellipse cx="50" cy="66" rx="25" ry="21"/>
    <ellipse cx="20" cy="44" rx="9" ry="13" transform="rotate(-20 20 44)"/>
    <ellipse cx="38" cy="26" rx="9" ry="13" transform="rotate(-8 38 26)"/>
    <ellipse cx="62" cy="26" rx="9" ry="13" transform="rotate(8 62 26)"/>
    <ellipse cx="80" cy="44" rx="9" ry="13" transform="rotate(20 80 44)"/>
  </g>
</svg>`;

export const BIRD_PAW = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M50 88 V28 M50 62 L18 30 M50 62 L82 30" fill="none" stroke="#f59e0b"
        stroke-width="9" stroke-linecap="round"/>
</svg>`;

export const RABBIT_PAW = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g fill="#78909c">
    <ellipse cx="32" cy="56" rx="13" ry="33"/>
    <ellipse cx="68" cy="56" rx="13" ry="33"/>
  </g>
</svg>`;

export const DUCK_PAW = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M50 88 L16 36 Q33 22 50 38 Q67 22 84 36 Z" fill="#ffa726" stroke="#ef6c00"
        stroke-width="5" stroke-linejoin="round"/>
</svg>`;