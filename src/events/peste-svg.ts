// Desenele evenimentelor pestelui. Fiecare constanta e text SVG,
// ca sa o putem pune direct in innerHTML.

/** Infasoara niste forme intr-un <svg> cu viewBox-ul dat. */
export function svg(viewBox: string, inner: string, cls = ''): string {
  return `<svg class="${cls}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

// ---------- Pestisorul (auriu, cu fata spre dreapta) ----------

const FISH_SHAPES = `
  <g stroke="#e65100" stroke-width="5" stroke-linejoin="round">
    <path d="M60 75 L12 36 Q26 75 12 114 Z" fill="#ffa726"/>
    <path d="M86 44 Q106 6 150 30 Z" fill="#ffa726"/>
    <ellipse cx="118" cy="78" rx="70" ry="46" fill="#ff9800"/>
  </g>
  <ellipse cx="126" cy="98" rx="44" ry="18" fill="#ffcc80" opacity="0.75"/>
  <path d="M90 60 q12 16 0 34 M108 56 q12 20 0 42" fill="none" stroke="#f57c00" stroke-width="4" stroke-linecap="round"/>
  <path d="M110 96 Q96 126 126 118 Z" fill="#ffb74d" stroke="#e65100" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="152" cy="92" r="8" fill="#ff7043" opacity="0.45"/>
  <circle cx="160" cy="66" r="14" fill="#fff" stroke="#333" stroke-width="3"/>
  <circle cx="164" cy="67" r="7.5" fill="#333"/>
  <circle cx="167" cy="63" r="2.6" fill="#fff"/>
  <path d="M176 90 q9 3 5 11" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round"/>`;

export const FISH_SVG = svg('0 0 200 150', FISH_SHAPES);

/** Pestele ca element HTML pozitionat in acvariu (centrul la x, y procente). */
export function fishHtml(x: number, y: number, extraClass = ''): string {
  return `
    <div class="peste-fish ${extraClass}" style="left:${x}%;top:${y}%">
      <div class="peste-fish-body">${FISH_SVG}</div>
    </div>`;
}

// ---------- Acvariul: bol oval de sticla, apa, pietris si alge ----------

// Corpul bolului: oval, cu gura mai ingusta sus (viewBox 1000 x 710).
const BOWL_PATH =
  'M300 118 C130 165 25 285 25 430 C25 590 230 690 500 690 C770 690 975 590 975 430 C975 285 870 165 700 118 Z';

// Linia de sus a pietrisului.
const GRAVEL_PATH = 'M0 604 Q180 574 360 594 T720 590 T1000 598 V710 H0 Z';

/** Un smoc de alge care se leagana (animat din CSS). */
function weed(x: number, scale: number, delay: number): string {
  return `
    <g transform="translate(${x} 612) scale(${scale})">
      <g class="peste-weed" style="animation-delay:-${delay}s" fill="none" stroke-linecap="round">
        <path d="M0 0 C-26 -60 24 -112 -6 -172 C-20 -202 4 -234 -4 -262" stroke="#2e7d32" stroke-width="18"/>
        <path d="M-22 0 C-42 -42 -12 -82 -36 -122 C-44 -140 -38 -158 -42 -170" stroke="#43a047" stroke-width="15"/>
        <path d="M22 0 C38 -52 8 -92 30 -140" stroke="#66bb6a" stroke-width="14"/>
      </g>
    </g>`;
}

const BOWL_INNER = `
  <defs>
    <clipPath id="peste-clip"><path d="${BOWL_PATH}"/></clipPath>
    <linearGradient id="peste-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b3e5fc"/>
      <stop offset="1" stop-color="#4fa3e0"/>
    </linearGradient>
    <linearGradient id="peste-gravel-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.3"/>
    </linearGradient>
    <!-- Textura de pietricele: o "tigla" care se repeta pe tot fundul -->
    <pattern id="peste-gravel" width="84" height="52" patternUnits="userSpaceOnUse">
      <rect width="84" height="52" fill="#7b6a5c"/>
      <g stroke="#5d4e42" stroke-width="2">
        <ellipse cx="11" cy="10" rx="12" ry="8" fill="#bcaaa4"/>
        <ellipse cx="36" cy="7" rx="10" ry="7" fill="#a1887f"/>
        <ellipse cx="61" cy="12" rx="13" ry="9" fill="#d7ccc8"/>
        <ellipse cx="80" cy="32" rx="9" ry="8" fill="#90a4ae"/>
        <ellipse cx="22" cy="33" rx="13" ry="9" fill="#78909c"/>
        <ellipse cx="50" cy="36" rx="11" ry="9" fill="#bcaaa4"/>
        <ellipse cx="3" cy="44" rx="8" ry="7" fill="#a1887f"/>
        <ellipse cx="68" cy="48" rx="10" ry="6" fill="#cfd8dc"/>
      </g>
      <g fill="#fff" opacity="0.35">
        <ellipse cx="7" cy="7" rx="4" ry="2"/>
        <ellipse cx="57" cy="8" rx="5" ry="2.5"/>
        <ellipse cx="18" cy="29" rx="5" ry="2.5"/>
        <ellipse cx="46" cy="32" rx="4" ry="2"/>
      </g>
    </pattern>
  </defs>

  <ellipse cx="500" cy="696" rx="400" ry="14" fill="#000" opacity="0.14"/>
  <path d="${BOWL_PATH}" fill="#fff" opacity="0.35"/>

  <g clip-path="url(#peste-clip)">
    <rect x="0" y="190" width="1000" height="520" fill="url(#peste-water)"/>
    <path d="M380 190 L300 610 H380 L450 190 Z M560 190 L540 610 H590 L600 190 Z" fill="#fff" opacity="0.1"/>
    ${weed(110, 1, 0)}
    ${weed(200, 0.7, 1.3)}
    ${weed(880, 0.95, 0.6)}
    ${weed(800, 0.6, 2.1)}
    ${weed(520, 0.45, 1.7)}
    <path d="${GRAVEL_PATH}" fill="url(#peste-gravel)"/>
    <path d="${GRAVEL_PATH}" fill="url(#peste-gravel-shade)"/>
    <path d="M0 604 Q180 574 360 594 T720 590 T1000 598" fill="none" stroke="#fff" stroke-width="4" opacity="0.25"/>
    <g stroke="#000" stroke-opacity="0.25" stroke-width="3">
      <ellipse cx="300" cy="646" rx="28" ry="16" fill="#b0bec5"/>
      <ellipse cx="470" cy="668" rx="22" ry="12" fill="#d7ccc8"/>
      <ellipse cx="650" cy="652" rx="32" ry="17" fill="#a1887f"/>
      <ellipse cx="790" cy="630" rx="20" ry="12" fill="#90a4ae"/>
    </g>
    <rect class="peste-murk" x="0" y="190" width="1000" height="520" fill="#7d8f35" opacity="0"/>
    <path d="M0 190 Q125 178 250 190 T500 190 T750 190 T1000 190 V204 H0 Z" fill="#e1f5fe" opacity="0.8"/>
  </g>

  <path d="${BOWL_PATH}" fill="none" stroke="#37474f" stroke-width="7"/>
  <path d="M118 300 C78 380 88 480 140 560" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity="0.6"/>
  <path d="M176 236 C162 250 152 262 144 276" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.6"/>
  <path d="M880 330 C905 390 905 450 885 500" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.35"/>
  <ellipse cx="500" cy="118" rx="206" ry="20" fill="#e3f2fd" fill-opacity="0.6" stroke="#37474f" stroke-width="7"/>`;

/** Acvariul complet: desenul + bule + ce pune evenimentul inauntru (pestele, obiecte). */
export function bowlHtml(content: string): string {
  const bubbles = [
    { x: 16, d: 0 },
    { x: 30, d: 2.2 },
    { x: 84, d: 1.1 },
    { x: 72, d: 3.4 },
  ]
    .map((b) => `<span class="peste-bubble" style="left:${b.x}%;animation-delay:-${b.d}s"></span>`)
    .join('');
  return `
    <div class="peste-bowl">
      ${svg('0 0 1000 710', BOWL_INNER, 'peste-bowl-svg')}
      ${bubbles}
      ${content}
    </div>`;
}

// ---------- Mancare ----------

export const FOOD_SVG = svg(
  '0 0 120 140',
  `
  <rect x="24" y="12" width="72" height="24" rx="7" fill="#1e88e5" stroke="#0d47a1" stroke-width="5"/>
  <path d="M34 20 h52" stroke="#64b5f6" stroke-width="4" stroke-linecap="round"/>
  <rect x="16" y="34" width="88" height="98" rx="18" fill="#ffb74d" stroke="#e65100" stroke-width="5"/>
  <rect x="26" y="58" width="68" height="48" rx="10" fill="#fff"/>
  <path d="M46 82 L34 72 V92 Z" fill="#ff9800"/>
  <ellipse cx="62" cy="82" rx="18" ry="11" fill="#ff9800"/>
  <circle cx="70" cy="79" r="2.6" fill="#333"/>
  <g fill="#bf360c"><circle cx="34" cy="118" r="3"/><circle cx="52" cy="122" r="3"/><circle cx="74" cy="117" r="3"/><circle cx="88" cy="123" r="3"/></g>
  <path d="M24 44 v28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
);

/** Cateva fulgi de mancare care cad in apa. */
export const FLAKES_HTML = `
  <span style="left:0;top:4px;background:#d84315"></span>
  <span style="left:14px;top:0;background:#ff8a65"></span>
  <span style="left:26px;top:8px;background:#8d6e63"></span>
  <span style="left:8px;top:14px;background:#ff7043"></span>`;

// ---------- Curatenie ----------

/** O pata de alge / murdarie pe sticla. */
export const ALGAE_SVG = svg(
  '0 0 100 100',
  `
  <path d="M50 8 C70 6 90 22 88 42 C96 60 84 86 62 88 C46 98 20 90 16 70 C4 54 12 30 28 22 C34 12 42 9 50 8 Z"
        fill="#7c9a3d" stroke="#558b2f" stroke-width="4"/>
  <g fill="#5f7a2a"><circle cx="38" cy="36" r="8"/><circle cx="64" cy="58" r="10"/><circle cx="34" cy="68" r="5"/></g>
  <g fill="#9ccc65" opacity="0.8"><circle cx="60" cy="28" r="5"/><circle cx="48" cy="52" r="4"/><circle cx="72" cy="40" r="3"/></g>`,
);

export const SPONGE_SVG = svg(
  '0 0 120 90',
  `
  <rect x="8" y="30" width="104" height="52" rx="12" fill="#ffd54f" stroke="#f9a825" stroke-width="5"/>
  <rect x="8" y="12" width="104" height="24" rx="10" fill="#66bb6a" stroke="#2e7d32" stroke-width="5"/>
  <g fill="#f9a825"><circle cx="30" cy="52" r="5"/><circle cx="56" cy="62" r="6"/><circle cx="84" cy="50" r="5"/><circle cx="96" cy="68" r="4"/><circle cx="40" cy="70" r="3"/></g>`,
);

// ---------- Ascunzatori ----------

export const ROCK_SVG = svg(
  '0 0 120 120',
  `
  <path d="M6 114 C2 82 20 52 46 46 C70 28 104 42 112 70 C118 90 116 106 112 114 Z"
        fill="#90a4ae" stroke="#455a64" stroke-width="5" stroke-linejoin="round"/>
  <path d="M28 72 C38 60 54 56 64 60" fill="none" stroke="#cfd8dc" stroke-width="6" stroke-linecap="round"/>
  <g fill="#78909c"><ellipse cx="82" cy="92" rx="11" ry="6"/><ellipse cx="40" cy="98" rx="7" ry="4"/></g>`,
);

export const PLANT_SVG = svg(
  '0 0 120 120',
  `
  <g stroke="#1b5e20" stroke-width="4">
    <ellipse cx="34" cy="76" rx="20" ry="42" fill="#66bb6a" transform="rotate(-22 34 76)"/>
    <ellipse cx="86" cy="76" rx="20" ry="42" fill="#66bb6a" transform="rotate(22 86 76)"/>
    <ellipse cx="60" cy="60" rx="24" ry="54" fill="#43a047"/>
    <ellipse cx="60" cy="88" rx="22" ry="30" fill="#81c784"/>
  </g>
  <path d="M60 14 V112" stroke="#2e7d32" stroke-width="3" opacity="0.5"/>`,
);

export const SHELL_SVG = svg(
  '0 0 120 120',
  `
  <path d="M60 110 C28 104 8 80 10 56 C12 32 36 18 60 18 C84 18 108 32 110 56 C112 80 92 104 60 110 Z"
        fill="#f8bbd0" stroke="#ad1457" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60 106 V24 M60 106 L34 26 M60 106 L86 26 M60 106 L16 48 M60 106 L104 48"
        stroke="#ec407a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
  <path d="M46 104 h28 v12 h-28 z" fill="#f48fb1" stroke="#ad1457" stroke-width="4" stroke-linejoin="round"/>`,
);

export const CASTLE_SVG = svg(
  '0 0 120 120',
  `
  <g stroke="#455a64" stroke-width="4" stroke-linejoin="round">
    <rect x="36" y="44" width="48" height="70" fill="#cfd8dc"/>
    <rect x="42" y="34" width="9" height="12" fill="#cfd8dc"/>
    <rect x="56" y="34" width="9" height="12" fill="#cfd8dc"/>
    <rect x="70" y="34" width="9" height="12" fill="#cfd8dc"/>
    <rect x="8" y="36" width="32" height="78" fill="#b0bec5"/>
    <rect x="80" y="36" width="32" height="78" fill="#b0bec5"/>
    <rect x="8" y="26" width="9" height="12" fill="#b0bec5"/>
    <rect x="19.5" y="26" width="9" height="12" fill="#b0bec5"/>
    <rect x="31" y="26" width="9" height="12" fill="#b0bec5"/>
    <rect x="80" y="26" width="9" height="12" fill="#b0bec5"/>
    <rect x="91.5" y="26" width="9" height="12" fill="#b0bec5"/>
    <rect x="103" y="26" width="9" height="12" fill="#b0bec5"/>
    <path d="M47 114 V92 a13 13 0 0 1 26 0 V114 Z" fill="#5d4037"/>
  </g>
  <rect x="18" y="52" width="12" height="18" rx="6" fill="#37474f"/>
  <rect x="90" y="52" width="12" height="18" rx="6" fill="#37474f"/>
  <path d="M24 26 V6" stroke="#455a64" stroke-width="4" stroke-linecap="round"/>
  <path d="M24 6 L42 12 L24 18 Z" fill="#e53935"/>`,
);

// ---------- Recompensa si ilustratii pentru meniu ----------

export const STAR_SVG = svg(
  '0 0 100 100',
  `<path d="M50 6 L62 37 L95 38 L69 59 L78 92 L50 73 L22 92 L31 59 L5 38 L38 37 Z"
         fill="#ffca28" stroke="#f57f17" stroke-width="5" stroke-linejoin="round"/>
   <path d="M44 30 L50 16 L54 26" fill="none" stroke="#fff59d" stroke-width="5" stroke-linecap="round"/>`,
);

/** Castelul cu pestisorul care se uita de dupa el (pentru cartonasul din meniu). */
export const PEEK_SVG = svg(
  '0 0 170 130',
  `<svg x="70" y="18" width="96" height="72" viewBox="0 0 200 150">${FISH_SHAPES}</svg>
   <svg x="4" y="6" width="120" height="120" viewBox="0 0 120 120">${CASTLE_SVG}</svg>`,
);

/** Buretele cu cateva bule (pentru cartonasul din meniu). */
export const CLEAN_SVG = svg(
  '0 0 170 130',
  `<svg x="15" y="30" width="140" height="105" viewBox="0 0 120 90">${SPONGE_SVG}</svg>
   <g fill="#e1f5fe" stroke="#4fa3e0" stroke-width="4">
     <circle cx="40" cy="22" r="12"/><circle cx="70" cy="12" r="8"/><circle cx="128" cy="20" r="14"/>
   </g>`,
);
