// Desenele evenimentelor pisicii. Fiecare constantă e text (un <svg>),
// ca să o putem pune direct în innerHTML.

/** Decor pentru cameră: fereastra cu cer și o ramă cu un peștișor. */
export const ROOM = `
  <div class="pisica-window"><span></span></div>
  <div class="pisica-frame">🐟</div>`;

export type CatMood = 'calm' | 'grumpy';

/**
 * Pisica întreagă, așezată, cu zgardă.
 * Calmă: ochii deschiși. Cu clasa „happy” pe părinte: ochii închiși, obrajii roz (toarce).
 * Supărată („grumpy”): sprâncene încruntate, gura în jos, blana zbârlită.
 */
export function catSvg(mood: CatMood = 'calm'): string {
    const grumpy = mood === 'grumpy';
    const tail = grumpy
        ? `<path d="M182 220 Q212 170 204 104" fill="none" stroke="#f5a04a" stroke-width="26" stroke-linecap="round"/>
       <path d="M190 200 l14 -4 M196 178 l14 -2 M200 156 l14 0 M202 132 l14 2 M178 196 l-12 -6 M184 172 l-13 -5 M188 148 l-13 -3"
             stroke="#d9822b" stroke-width="5" stroke-linecap="round"/>`
        : `<path d="M182 225 Q242 220 234 160 Q230 132 212 122" fill="none" stroke="#f5a04a"
             stroke-width="18" stroke-linecap="round"/>
       <path d="M228 150 q8 -2 10 -10" stroke="#d9822b" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const fur = grumpy
        ? `<path d="M78 172 l-8 -12 l14 4 l-2 -14 l12 8 l2 -14 l10 10" fill="none" stroke="#d9822b" stroke-width="5"
             stroke-linejoin="round" stroke-linecap="round"/>
       <path d="M182 172 l8 -12 l-14 4 l2 -14 l-12 8 l-2 -14 l-10 10" fill="none" stroke="#d9822b" stroke-width="5"
             stroke-linejoin="round" stroke-linecap="round"/>`
        : '';
    const face = grumpy
        ? `<g>
         <ellipse cx="106" cy="100" rx="11" ry="9" fill="#7cb342"/>
         <ellipse cx="106" cy="101" rx="4" ry="7" fill="#222"/>
         <ellipse cx="154" cy="100" rx="11" ry="9" fill="#7cb342"/>
         <ellipse cx="154" cy="101" rx="4" ry="7" fill="#222"/>
         <path d="M90 80 l30 12 M170 80 l-30 12" stroke="#5d3a1a" stroke-width="7" stroke-linecap="round"/>
       </g>
       <path d="M114 138 q16 -12 32 0" stroke="#5d3a1a" stroke-width="5" fill="none" stroke-linecap="round"/>`
        : `<g class="pisica-eyes-open">
         <ellipse cx="106" cy="98" rx="11" ry="14" fill="#7cb342"/>
         <ellipse cx="106" cy="99" rx="4" ry="11" fill="#222"/>
         <circle cx="110" cy="92" r="3.5" fill="#fff"/>
         <ellipse cx="154" cy="98" rx="11" ry="14" fill="#7cb342"/>
         <ellipse cx="154" cy="99" rx="4" ry="11" fill="#222"/>
         <circle cx="158" cy="92" r="3.5" fill="#fff"/>
       </g>
       <g class="pisica-eyes-closed">
         <path d="M94 102 q12 -12 24 0 M142 102 q12 -12 24 0" stroke="#5d3a1a" stroke-width="6"
               fill="none" stroke-linecap="round"/>
       </g>
       <g class="pisica-blush">
         <ellipse cx="90" cy="124" rx="11" ry="7" fill="#ff8a80" opacity="0.7"/>
         <ellipse cx="170" cy="124" rx="11" ry="7" fill="#ff8a80" opacity="0.7"/>
       </g>
       <path class="pisica-tongue" d="M123 133 q7 18 14 0 z" fill="#ef6f8a"/>
       <path d="M130 124 v5 M130 129 q-8 9 -16 2 M130 129 q8 9 16 2" stroke="#5d3a1a" stroke-width="4"
             fill="none" stroke-linecap="round"/>`;

    return `
<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g class="pisica-tail">${tail}</g>
  <ellipse cx="130" cy="200" rx="60" ry="52" fill="#f5a04a"/>
  ${fur}
  <ellipse cx="130" cy="212" rx="34" ry="38" fill="#fde3c2"/>
  <path d="M74 192 q12 4 18 -6 M76 216 q12 4 18 -6 M186 192 q-12 4 -18 -6 M184 216 q-12 4 -18 -6"
        stroke="#d9822b" stroke-width="6" fill="none" stroke-linecap="round"/>
  <ellipse cx="104" cy="248" rx="21" ry="11" fill="#f5a04a"/>
  <ellipse cx="156" cy="248" rx="21" ry="11" fill="#f5a04a"/>
  <path d="M98 244 v8 M110 244 v8 M150 244 v8 M162 244 v8" stroke="#d9822b" stroke-width="3" stroke-linecap="round"/>
  <path d="M80 82 L72 22 L122 58 Z" fill="#f5a04a" stroke="#d9822b" stroke-width="4" stroke-linejoin="round"/>
  <path d="M87 70 L82 38 L110 60 Z" fill="#f8bbd0"/>
  <path d="M180 82 L188 22 L138 58 Z" fill="#f5a04a" stroke="#d9822b" stroke-width="4" stroke-linejoin="round"/>
  <path d="M173 70 L178 38 L150 60 Z" fill="#f8bbd0"/>
  <circle cx="130" cy="105" r="60" fill="#f5a04a"/>
  <path d="M130 48 v16 M113 52 l4 14 M147 52 l-4 14" stroke="#d9822b" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="118" cy="127" rx="18" ry="13" fill="#fde3c2"/>
  <ellipse cx="142" cy="127" rx="18" ry="13" fill="#fde3c2"/>
  ${face}
  <path d="M122 114 h16 l-8 9 z" fill="#ec7a9c" stroke="#c2185b" stroke-width="2" stroke-linejoin="round"/>
  <path d="M102 126 l-40 -7 M102 132 l-40 4 M158 126 l40 -7 M158 132 l40 4"
        stroke="#5d3a1a" stroke-width="3" stroke-linecap="round"/>
  <path d="M90 160 Q130 176 170 160" fill="none" stroke="#1e88e5" stroke-width="10" stroke-linecap="round"/>
  <circle cx="130" cy="172" r="8" fill="#ffc107" stroke="#f57f17" stroke-width="2"/>
</svg>`;
}

export const HEART_SVG = `
<svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M50 86 L10 46 Q-6 22 18 8 Q38 -2 50 20 Q62 -2 82 8 Q106 22 90 46 Z" fill="#ef5350"
        stroke="#c62828" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="28" cy="26" rx="8" ry="5" fill="#fff" opacity="0.6" transform="rotate(-30 28 26)"/>
</svg>`;

export const STAR_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z" fill="#ffd54f"
        stroke="#f9a825" stroke-width="5" stroke-linejoin="round"/>
</svg>`;

// ---------- Laptele ----------

/** Bolul pisicii. Laptele („pisica-milk”) crește din CSS, cu --level de la 0 la 1. */
export const BOWL_SVG = `
<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="110" cy="40" rx="92" ry="22" fill="#b71c1c"/>
  <ellipse cx="110" cy="42" rx="80" ry="16" fill="#7f1313"/>
  <ellipse class="pisica-milk" cx="110" cy="44" rx="78" ry="14" fill="#fffdf5"/>
  <path d="M18 40 Q22 106 110 108 Q198 106 202 40 Q190 64 110 64 Q30 64 18 40 Z" fill="#e53935"
        stroke="#b71c1c" stroke-width="5" stroke-linejoin="round"/>
  <g fill="#ffcdd2" transform="translate(110 86)">
    <ellipse cx="0" cy="4" rx="9" ry="7"/>
    <circle cx="-10" cy="-6" r="4"/><circle cx="-3" cy="-11" r="4"/>
    <circle cx="4" cy="-11" r="4"/><circle cx="11" cy="-6" r="4"/>
  </g>
</svg>`;

export const MILK_SVG = `
<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="44" y="6" width="32" height="20" rx="5" fill="#1e88e5" stroke="#0d47a1" stroke-width="4"/>
  <path d="M48 26 h24 v16 l20 24 v84 q0 12 -12 12 h-40 q-12 0 -12 -12 v-84 l20 -24 z" fill="#fff"
        stroke="#90a4ae" stroke-width="5" stroke-linejoin="round"/>
  <rect x="28" y="88" width="64" height="40" rx="8" fill="#42a5f5"/>
  <path d="M60 96 q-12 16 0 24 q12 -8 0 -24 z" fill="#fff"/>
</svg>`;

export const JUICE_SVG = `
<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="44" y="6" width="32" height="20" rx="5" fill="#43a047" stroke="#1b5e20" stroke-width="4"/>
  <path d="M48 26 h24 v16 l20 24 v84 q0 12 -12 12 h-40 q-12 0 -12 -12 v-84 l20 -24 z" fill="#ffb74d"
        stroke="#e65100" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="60" cy="108" r="20" fill="#ff9800" stroke="#e65100" stroke-width="4"/>
  <path d="M60 88 v40 M40 108 h40 M46 94 l28 28 M74 94 l-28 28" stroke="#ffe0b2" stroke-width="3"/>
</svg>`;

export const KETCHUP_SVG = `
<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M52 6 h16 l4 22 h-24 z" fill="#fff" stroke="#9e9e9e" stroke-width="4" stroke-linejoin="round"/>
  <path d="M44 28 h32 q18 20 18 46 v76 q0 14 -14 14 h-40 q-14 0 -14 -14 v-76 q0 -26 18 -46 z" fill="#e53935"
        stroke="#b71c1c" stroke-width="5" stroke-linejoin="round"/>
  <rect x="34" y="90" width="52" height="40" rx="8" fill="#fff"/>
  <circle cx="60" cy="110" r="12" fill="#e53935"/>
  <path d="M60 98 q4 -6 10 -4" stroke="#43a047" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;

// ---------- Peria ----------

export const BRUSH_SVG = `
<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="90" y="48" width="66" height="22" rx="11" fill="#8d6e63" stroke="#4e342e" stroke-width="4"/>
  <rect x="8" y="30" width="90" height="46" rx="16" fill="#ab47bc" stroke="#6a1b9a" stroke-width="5"/>
  <path d="M18 78 v26 M30 78 v28 M42 78 v28 M54 78 v28 M66 78 v28 M78 78 v28 M88 78 v26"
        stroke="#ffe082" stroke-width="6" stroke-linecap="round"/>
</svg>`;

/** Un nod în blană (fire încâlcite). */
export const KNOT_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="50" cy="50" r="40" fill="#c46f1f" opacity="0.9"/>
  <path d="M22 52 q10 -30 30 -10 q18 18 -6 22 q-22 4 -10 -22 q12 -24 34 -4 q16 16 -4 28 q-20 8 -30 -10
           M30 30 q20 -14 40 4 M28 72 q22 10 44 -6" fill="none" stroke="#7a3f0c" stroke-width="5" stroke-linecap="round"/>
  <circle cx="72" cy="28" r="7" fill="#8d6e63"/>
  <path d="M68 22 l8 12 M66 30 l12 -4" stroke="#5d4037" stroke-width="3"/>
</svg>`;

export const SPARKLE_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M50 4 Q56 44 96 50 Q56 56 50 96 Q44 56 4 50 Q44 44 50 4 Z" fill="#fff59d" stroke="#fbc02d" stroke-width="3"/>
</svg>`;

// ---------- Ghemul ----------

export const YARN_SVG = `
<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M100 96 Q124 110 136 92" fill="none" stroke="#ec407a" stroke-width="6" stroke-linecap="round"/>
  <circle cx="60" cy="60" r="50" fill="#f06292" stroke="#ad1457" stroke-width="5"/>
  <g fill="none" stroke="#ad1457" stroke-width="4" stroke-linecap="round">
    <path d="M22 40 Q60 20 98 44"/>
    <path d="M14 62 Q60 38 106 66"/>
    <path d="M22 86 Q60 60 98 88"/>
    <path d="M40 16 Q22 60 42 104"/>
    <path d="M72 12 Q96 60 76 108"/>
  </g>
</svg>`;

// ---------- Culcușul ----------

export const PILLOW_SVG = `
<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M16 30 Q70 14 124 30 Q134 60 124 90 Q70 106 16 90 Q6 60 16 30 Z" fill="#ce93d8"
        stroke="#8e24aa" stroke-width="5" stroke-linejoin="round"/>
  <path d="M40 46 q30 -8 60 0 M40 74 q30 8 60 0" stroke="#f3e5f5" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="70" cy="60" r="7" fill="#8e24aa"/>
</svg>`;

export const BLANKET_SVG = `
<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="14" y="22" width="112" height="76" rx="14" fill="#64b5f6" stroke="#1565c0" stroke-width="5"/>
  <path d="M14 46 h112 M14 72 h112 M46 22 v76 M80 22 v76" stroke="#e3f2fd" stroke-width="7"/>
  <path d="M22 98 v10 M38 98 v10 M54 98 v10 M70 98 v10 M86 98 v10 M102 98 v10 M118 98 v10"
        stroke="#1565c0" stroke-width="4" stroke-linecap="round"/>
</svg>`;

export const ROCK_SVG = `
<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M18 92 Q8 60 34 40 Q52 18 86 24 Q122 30 128 66 Q132 96 100 102 H38 Q22 102 18 92 Z" fill="#9e9e9e"
        stroke="#424242" stroke-width="5" stroke-linejoin="round"/>
  <path d="M46 48 q12 -8 26 -4 M88 70 q10 4 14 14 M40 80 l10 -4" stroke="#616161" stroke-width="5"
        fill="none" stroke-linecap="round"/>
</svg>`;

export const CACTUS_SVG = `
<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M58 100 V30 Q58 14 70 14 Q82 14 82 30 V100 Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="5"/>
  <path d="M58 72 H42 Q32 72 32 62 V46 Q32 38 39 38 Q46 38 46 46 V58 H58" fill="#66bb6a" stroke="#2e7d32"
        stroke-width="5" stroke-linejoin="round"/>
  <path d="M82 62 H96 Q106 62 106 52 V40 Q106 32 99 32 Q92 32 92 40 V50 H82" fill="#66bb6a" stroke="#2e7d32"
        stroke-width="5" stroke-linejoin="round"/>
  <path d="M64 32 l-8 -4 M76 44 l8 -4 M64 60 l-8 -4 M76 76 l8 -4 M64 88 l-8 -4 M36 50 l-8 -2 M102 44 l8 -2"
        stroke="#1b5e20" stroke-width="3" stroke-linecap="round"/>
  <path d="M36 100 H104 L96 134 H44 Z" fill="#d84315" stroke="#8d2b0b" stroke-width="5" stroke-linejoin="round"/>
  <rect x="30" y="96" width="80" height="12" rx="4" fill="#ff7043" stroke="#8d2b0b" stroke-width="4"/>
</svg>`;

/**
 * Coșul pentru culcuș. Perna, pătura și pisica adormită sunt ascunse
 * și apar din CSS (clasele „has-perna”, „has-patura”, „has-cat” pe părinte).
 */
export const BASKET_SVG = `
<svg viewBox="0 0 260 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="130" cy="72" rx="112" ry="34" fill="#8d5524" stroke="#5d3a1a" stroke-width="5"/>
  <ellipse cx="130" cy="76" rx="98" ry="26" fill="#5d3a1a"/>
  <g class="pisica-in-perna">
    <ellipse cx="130" cy="82" rx="86" ry="22" fill="#ce93d8" stroke="#8e24aa" stroke-width="4"/>
  </g>
  <g class="pisica-in-cat">
    <path d="M190 84 Q206 112 150 108" fill="none" stroke="#f5a04a" stroke-width="16" stroke-linecap="round"/>
    <ellipse cx="140" cy="74" rx="56" ry="26" fill="#f5a04a"/>
    <path d="M120 54 q6 10 0 20 M140 50 q6 12 0 24 M160 54 q6 10 0 20" stroke="#d9822b" stroke-width="6"
          fill="none" stroke-linecap="round"/>
    <path d="M68 50 L66 22 L88 40 Z M104 44 L114 18 L118 46 Z" fill="#f5a04a" stroke="#d9822b"
          stroke-width="3" stroke-linejoin="round"/>
    <circle cx="92" cy="66" r="28" fill="#f5a04a"/>
    <path d="M76 66 q7 6 14 0 M98 66 q7 6 14 0" stroke="#5d3a1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M90 76 h6 l-3 4 z" fill="#ec7a9c"/>
    <ellipse cx="74" cy="76" rx="6" ry="4" fill="#ff8a80" opacity="0.7"/>
    <ellipse cx="110" cy="76" rx="6" ry="4" fill="#ff8a80" opacity="0.7"/>
  </g>
  <g class="pisica-in-patura">
    <path d="M150 64 Q210 58 224 86 Q200 108 140 104 Q128 84 150 64 Z" fill="#64b5f6" stroke="#1565c0"
          stroke-width="4" stroke-linejoin="round"/>
    <path d="M160 66 Q150 86 158 104 M190 64 Q182 86 192 104 M146 84 Q190 78 222 90" stroke="#e3f2fd"
          stroke-width="5" fill="none"/>
  </g>
  <path d="M18 72 Q24 160 130 162 Q236 160 242 72 Q226 102 130 102 Q34 102 18 72 Z" fill="#b5793d"
        stroke="#5d3a1a" stroke-width="5" stroke-linejoin="round"/>
  <path d="M30 108 Q130 140 230 108 M40 132 Q130 158 220 132" stroke="#8d5524" stroke-width="6" fill="none"/>
  <path d="M62 104 v50 M98 108 v52 M130 110 v52 M162 108 v52 M198 104 v50" stroke="#8d5524" stroke-width="5"/>
</svg>`;
