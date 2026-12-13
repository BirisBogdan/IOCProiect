// Ilustrații SVG pentru evenimentele hamsterului.
// Forme simple, culori calde și contururi groase – ușor de recunoscut la 3–4 ani.

/** Hamster simpatic cu obrăjori dolofani și urechiușe rotunde (viewBox 0 0 160 160). */
export function hamsterSvg(): string {
  return `
  <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Umbră discretă -->
    <ellipse cx="80" cy="142" rx="46" ry="10" fill="rgba(93,64,55,0.18)" />

    <!-- Urechi -->
    <circle cx="40" cy="40" r="21" fill="#e69a47" stroke="#5d4037" stroke-width="5" />
    <circle cx="40" cy="40" r="11" fill="#f8bbd0" />
    <circle cx="120" cy="40" r="21" fill="#e69a47" stroke="#5d4037" stroke-width="5" />
    <circle cx="120" cy="40" r="11" fill="#f8bbd0" />

    <!-- Corp dolofan -->
    <ellipse cx="80" cy="88" rx="56" ry="52" fill="#f4b165" stroke="#5d4037" stroke-width="5" />

    <!-- Burtică și obrăjori crem -->
    <ellipse cx="80" cy="108" rx="42" ry="30" fill="#fff3e0" />
    <circle cx="46" cy="96" r="18" fill="#fff3e0" />
    <circle cx="114" cy="96" r="18" fill="#fff3e0" />

    <!-- Pata drăgălașă pe frunte -->
    <path d="M64 42 Q80 56 96 42 Q88 36 80 36 Q72 36 64 42 Z" fill="#e69a47" />

    <!-- Obraji roz -->
    <ellipse cx="42" cy="97" rx="11" ry="8" fill="#ff8a80" opacity="0.6" />
    <ellipse cx="118" cy="97" rx="11" ry="8" fill="#ff8a80" opacity="0.6" />

    <!-- Ochi mari lucioși -->
    <circle cx="58" cy="74" r="10.5" fill="#2d1e17" />
    <circle cx="61.5" cy="70.5" r="3.8" fill="#ffffff" />
    <circle cx="55" cy="77" r="1.8" fill="#ffffff" />

    <circle cx="102" cy="74" r="10.5" fill="#2d1e17" />
    <circle cx="105.5" cy="70.5" r="3.8" fill="#ffffff" />
    <circle cx="99" cy="77" r="1.8" fill="#ffffff" />

    <!-- Nas roz și zâmbet -->
    <ellipse cx="80" cy="88" rx="7.5" ry="5.5" fill="#f06292" stroke="#5d4037" stroke-width="2.5" />
    <path d="M70 97 Q75 104 80 98 Q85 104 90 97" fill="none" stroke="#5d4037" stroke-width="3.5" stroke-linecap="round" />

    <!-- Dințișor mic drăguț -->
    <rect x="76.5" y="100" width="7" height="6" rx="2" fill="#ffffff" stroke="#5d4037" stroke-width="2" />

    <!-- Mustăți -->
    <g stroke="#5d4037" stroke-width="2.8" stroke-linecap="round">
      <line x1="22" y1="84" x2="40" y2="87" />
      <line x1="20" y1="95" x2="39" y2="95" />
      <line x1="138" y1="84" x2="120" y2="87" />
      <line x1="140" y1="95" x2="121" y2="95" />
    </g>

    <!-- Lăbuțe mici -->
    <ellipse cx="56" cy="133" rx="11" ry="8" fill="#f8bbd0" stroke="#5d4037" stroke-width="3.5" />
    <ellipse cx="104" cy="133" rx="11" ry="8" fill="#f8bbd0" stroke="#5d4037" stroke-width="3.5" />
  </svg>`;
}

/** Sămânță de floarea-soarelui aurie/dungată (pentru punctele de pe traseu și bara de progres). */
export const SEED_SVG = `
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="40" cy="40" r="34" fill="#fff8e1" stroke="#ffb300" stroke-width="4" />
  <g transform="rotate(-24 40 40)">
    <path d="M40 14 C52 24 56 44 49 58 C45 65 35 65 31 58 C24 44 28 24 40 14 Z"
          fill="#4e342e" stroke="#2d1e17" stroke-width="3.5" />
    <path d="M40 18 C46 28 47 44 43 58" fill="none" stroke="#fff8e1" stroke-width="4" stroke-linecap="round" />
    <path d="M35 28 C32 38 33 48 36 56" fill="none" stroke="#ffe082" stroke-width="3" stroke-linecap="round" />
  </g>
</svg>`;

/** Bol mare plin cu vârf cu semințe de floarea-soarelui (ținta finală a labirintului). */
export const SUNFLOWER_BOWL_SVG = `
<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Aură caldă discretă -->
  <circle cx="80" cy="86" r="66" fill="#fff59d" opacity="0.5" />

  <!-- Morman generos de semințe dungate în bol -->
  <g stroke="#2d1e17" stroke-width="3">
    <!-- Rândul din spate -->
    <g transform="translate(80 56) rotate(-10)">
      <path d="M0 -18 C11 -8 13 8 7 18 C3 22 -3 22 -7 18 C-13 8 -11 -8 0 -18 Z" fill="#4e342e" />
      <path d="M0 -14 C5 -5 6 8 3 18" fill="none" stroke="#fff8e1" stroke-width="3.5" stroke-linecap="round" />
    </g>
    <g transform="translate(58 66) rotate(-38)">
      <path d="M0 -17 C10 -7 12 7 6 17 C3 21 -3 21 -6 17 C-12 7 -10 -7 0 -17 Z" fill="#5d4037" />
      <path d="M0 -13 C4 -5 5 7 2 17" fill="none" stroke="#fff8e1" stroke-width="3.5" stroke-linecap="round" />
    </g>
    <g transform="translate(103 67) rotate(36)">
      <path d="M0 -17 C10 -7 12 7 6 17 C3 21 -3 21 -6 17 C-12 7 -10 -7 0 -17 Z" fill="#5d4037" />
      <path d="M0 -13 C4 -5 5 7 2 17" fill="none" stroke="#fff8e1" stroke-width="3.5" stroke-linecap="round" />
    </g>
    <!-- Rândul din față -->
    <g transform="translate(46 82) rotate(-52)">
      <path d="M0 -16 C10 -6 11 7 6 16 C2 20 -2 20 -6 16 C-11 7 -10 -6 0 -16 Z" fill="#4e342e" />
      <path d="M0 -12 C4 -4 5 7 2 15" fill="none" stroke="#ffe082" stroke-width="3.2" stroke-linecap="round" />
    </g>
    <g transform="translate(72 78) rotate(-14)">
      <path d="M0 -17 C10 -7 12 7 6 17 C3 21 -3 21 -6 17 C-12 7 -10 -7 0 -17 Z" fill="#3e2723" />
      <path d="M0 -13 C4 -5 5 7 2 17" fill="none" stroke="#fff8e1" stroke-width="3.5" stroke-linecap="round" />
    </g>
    <g transform="translate(94 80) rotate(22)">
      <path d="M0 -17 C10 -7 12 7 6 17 C3 21 -3 21 -6 17 C-12 7 -10 -7 0 -17 Z" fill="#4e342e" />
      <path d="M0 -13 C4 -5 5 7 2 17" fill="none" stroke="#ffe082" stroke-width="3.5" stroke-linecap="round" />
    </g>
    <g transform="translate(116 84) rotate(54)">
      <path d="M0 -16 C10 -6 11 7 6 16 C2 20 -2 20 -6 16 C-11 7 -10 -6 0 -16 Z" fill="#3e2723" />
      <path d="M0 -12 C4 -4 5 7 2 15" fill="none" stroke="#fff8e1" stroke-width="3.2" stroke-linecap="round" />
    </g>
  </g>

  <!-- Bol vesel portocaliu-teracotă -->
  <path d="M22 92 H138 L124 136 Q120 144 108 144 H52 Q40 144 36 136 Z"
        fill="#ff7043" stroke="#bf360c" stroke-width="5" stroke-linejoin="round" />
  <rect x="18" y="84" width="124" height="16" rx="8" fill="#ff8a65" stroke="#bf360c" stroke-width="4.5" />
  <!-- Luciu pe bol -->
  <path d="M36 108 L42 130" stroke="#ffccbc" stroke-width="5" stroke-linecap="round" opacity="0.7" />
  <!-- Emblemă simpatică de lăbuță pe bol -->
  <g fill="#fff59d">
    <ellipse cx="80" cy="126" rx="10" ry="8" />
    <circle cx="69" cy="115" r="4" />
    <circle cx="80" cy="112" r="4.2" />
    <circle cx="91" cy="115" r="4" />
  </g>
</svg>`;

/** Obstacol amuzant 1: capac mov închis pe capătul tunelului. */
export const OBSTACLE_CAP_SVG = `
<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="55" cy="55" r="44" fill="#ce93d8" stroke="#6a1b9a" stroke-width="6" />
  <circle cx="55" cy="55" r="32" fill="#e1bee7" stroke="#8e24aa" stroke-width="3" stroke-dasharray="10 8" />
  <path d="M39 39 L71 71 M71 39 L39 71" stroke="#6a1b9a" stroke-width="9" stroke-linecap="round" />
</svg>`;

/** Obstacol amuzant 2: ghindă mare care blochează tunelul. */
export const OBSTACLE_ACORN_SVG = `
<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="55" cy="55" r="45" fill="#ffe0b2" stroke="#e65100" stroke-width="5" />
  <!-- Corpul ghindei -->
  <path d="M30 48 H80 C80 78 68 92 55 94 C42 92 30 78 30 48 Z"
        fill="#d79a5b" stroke="#5d4037" stroke-width="4.5" />
  <!-- Pălăria ghindei -->
  <path d="M24 50 C24 30 86 30 86 50 Z" fill="#795548" stroke="#4e342e" stroke-width="4.5" />
  <path d="M55 32 Q58 20 66 18" fill="none" stroke="#4e342e" stroke-width="5" stroke-linecap="round" />
  <!-- Ochi somnoroși pe ghindă -->
  <path d="M41 64 Q46 69 51 64" fill="none" stroke="#4e342e" stroke-width="3.5" stroke-linecap="round" />
  <path d="M59 64 Q64 69 69 64" fill="none" stroke="#4e342e" stroke-width="3.5" stroke-linecap="round" />
</svg>`;

/** Obstacol amuzant 3: ghem pufos roz care astupă tunelul. */
export const OBSTACLE_BALL_SVG = `
<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="55" cy="55" r="44" fill="#f48fb1" stroke="#ad1457" stroke-width="6" />
  <path d="M22 42 Q55 24 88 42" fill="none" stroke="#ad1457" stroke-width="4.5" stroke-linecap="round" />
  <path d="M18 60 Q55 44 92 60" fill="none" stroke="#ad1457" stroke-width="4.5" stroke-linecap="round" />
  <path d="M26 77 Q55 64 84 77" fill="none" stroke="#ad1457" stroke-width="4.5" stroke-linecap="round" />
  <path d="M40 16 Q60 55 36 92" fill="none" stroke="#fce4ec" stroke-width="4" stroke-linecap="round" />
</svg>`;

/** Rotiță decorativă de hamster care se învârte încet în fundal. */
export const WHEEL_DECOR_SVG = `
<g opacity="0.55">
  <path d="M52 104 L26 126 H94 L68 104" fill="#8d6e63" stroke="#5d4037" stroke-width="4" stroke-linejoin="round" />
  <g class="hamster-wheel-spin">
    <circle cx="60" cy="60" r="46" fill="#fffde7" stroke="#ffb74d" stroke-width="10" />
    <line x1="60" y1="16" x2="60" y2="104" stroke="#ffcc80" stroke-width="5" />
    <line x1="16" y1="60" x2="104" y2="60" stroke="#ffcc80" stroke-width="5" />
    <line x1="29" y1="29" x2="91" y2="91" stroke="#ffcc80" stroke-width="5" />
    <line x1="91" y1="29" x2="29" y2="91" stroke="#ffcc80" stroke-width="5" />
    <circle cx="60" cy="60" r="10" fill="#ff8a65" stroke="#5d4037" stroke-width="3" />
  </g>
</g>`;

/** Icon mare de rotiță (pentru cardul din ecranul de test). */
export const WHEEL_ICON_SVG = `
<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M56 106 L30 128 H110 L84 106" fill="#8d6e63" stroke="#5d4037" stroke-width="5" stroke-linejoin="round" />
  <circle cx="70" cy="66" r="50" fill="#fffde7" stroke="#29b6f6" stroke-width="12" />
  <circle cx="70" cy="66" r="38" fill="none" stroke="#ffd54f" stroke-width="5" stroke-dasharray="14 10" />
  <line x1="70" y1="20" x2="70" y2="112" stroke="#81d4fa" stroke-width="5" />
  <line x1="24" y1="66" x2="116" y2="66" stroke="#81d4fa" stroke-width="5" />
  <line x1="37" y1="33" x2="103" y2="99" stroke="#81d4fa" stroke-width="5" />
  <line x1="103" y1="33" x2="37" y2="99" stroke="#81d4fa" stroke-width="5" />
  <circle cx="70" cy="66" r="12" fill="#ff7043" stroke="#5d4037" stroke-width="4" />
</svg>`;

/** Hamster dolofan din profil alergând în interiorul rotiței (grup SVG centrat pe fundul rotiței). */
export function hamsterRunnerSvg(): string {
  return `
  <g class="hamster-runner-group">
    <!-- Lăbuțele mai îndepărtate (spate-stânga și față-stânga) -->
    <g class="hamster-paw hamster-paw-bl">
      <ellipse cx="164" cy="306" rx="12" ry="7.5" fill="#f48fb1" stroke="#5d4037" stroke-width="3.5" />
    </g>
    <g class="hamster-paw hamster-paw-fl">
      <ellipse cx="222" cy="306" rx="11.5" ry="7.5" fill="#f48fb1" stroke="#5d4037" stroke-width="3.5" />
    </g>

    <!-- Corpul și capul unite într-o siluetă dolofană naturală -->
    <g class="hamster-runner-body">
      <!-- Codiță mică pufoasă -->
      <circle cx="141" cy="276" r="10" fill="#fff3e0" stroke="#5d4037" stroke-width="4.5" />

      <!-- Urechea îndepărtată -->
      <circle cx="226" cy="227" r="12" fill="#d98a38" stroke="#5d4037" stroke-width="4.5" />

      <!-- Siluetă unitară corp + cap (fără linie tăiată la gât) -->
      <path d="M144 276
               C144 242 174 230 202 232
               C216 226 238 228 249 242
               C260 254 261 272 250 286
               C238 300 218 304 195 304
               C164 304 144 294 144 276 Z"
            fill="#f4b165" stroke="#5d4037" stroke-width="5" stroke-linejoin="round" />

      <!-- Pata caldă pe spate -->
      <path d="M164 238 Q186 248 202 236 Q184 232 164 238 Z" fill="#e69a47" />

      <!-- Burtică și obrăjor crem -->
      <path d="M156 286 C168 302 222 303 244 286 C236 274 224 274 212 282 C194 288 172 288 156 286 Z"
            fill="#fff3e0" />
      <ellipse cx="235" cy="272" rx="15" ry="12" fill="#fff3e0" />

      <!-- Urechea din față -->
      <circle cx="212" cy="231" r="14" fill="#e69a47" stroke="#5d4037" stroke-width="4.5" />
      <circle cx="212" cy="231" r="7.5" fill="#f8bbd0" />

      <!-- Obrăjor roz -->
      <ellipse cx="233" cy="272" rx="9" ry="6.5" fill="#ff8a80" opacity="0.65" />

      <!-- Ochi mare și vesel -->
      <circle cx="236" cy="254" r="7.5" fill="#2d1e17" />
      <circle cx="238.5" cy="251.5" r="2.8" fill="#ffffff" />

      <!-- Nas roz + zâmbet -->
      <ellipse cx="256" cy="262" rx="5.5" ry="4.5" fill="#f06292" stroke="#5d4037" stroke-width="2.5" />
      <path d="M244 273 Q251 278 256 271" fill="none" stroke="#5d4037" stroke-width="3" stroke-linecap="round" />

      <!-- Mustăți -->
      <g stroke="#5d4037" stroke-width="2.5" stroke-linecap="round">
        <line x1="252" y1="268" x2="269" y2="265" />
        <line x1="252" y1="273" x2="268" y2="276" />
      </g>
    </g>

    <!-- Lăbuțele din față (spate-dreapta și față-dreapta) -->
    <g class="hamster-paw hamster-paw-br">
      <ellipse cx="174" cy="308" rx="12.5" ry="8" fill="#f8bbd0" stroke="#5d4037" stroke-width="3.5" />
    </g>
    <g class="hamster-paw hamster-paw-fr">
      <ellipse cx="230" cy="306" rx="12" ry="8" fill="#f8bbd0" stroke="#5d4037" stroke-width="3.5" />
    </g>
  </g>`;
}

/** Hamster frontal ai cărui obrăjori se umflă pe măsură ce mănâncă (clase cheeks-1 / 2 / 3). */
export function hamsterPuffySvg(): string {
  return `
  <svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Umbră -->
    <ellipse cx="100" cy="162" rx="58" ry="12" fill="rgba(93,64,55,0.18)" />

    <!-- Urechi -->
    <circle cx="54" cy="44" r="22" fill="#e69a47" stroke="#5d4037" stroke-width="5" />
    <circle cx="54" cy="44" r="11" fill="#f8bbd0" />
    <circle cx="146" cy="44" r="22" fill="#e69a47" stroke="#5d4037" stroke-width="5" />
    <circle cx="146" cy="44" r="11" fill="#f8bbd0" />

    <!-- Corp dolofan -->
    <ellipse cx="100" cy="98" rx="60" ry="56" fill="#f4b165" stroke="#5d4037" stroke-width="5" />

    <!-- Obrăjori care se umflă dinamic -->
    <g class="hamster-cheek-l">
      <circle cx="54" cy="108" r="24" fill="#f4b165" stroke="#5d4037" stroke-width="5" />
      <circle cx="56" cy="109" r="18" fill="#fff3e0" />
      <ellipse cx="52" cy="108" rx="11" ry="8" fill="#ff8a80" opacity="0.65" />
    </g>
    <g class="hamster-cheek-r">
      <circle cx="146" cy="108" r="24" fill="#f4b165" stroke="#5d4037" stroke-width="5" />
      <circle cx="144" cy="109" r="18" fill="#fff3e0" />
      <ellipse cx="148" cy="108" rx="11" ry="8" fill="#ff8a80" opacity="0.65" />
    </g>

    <!-- Burtică și zonă botic -->
    <ellipse cx="100" cy="122" rx="44" ry="30" fill="#fff3e0" />
    <path d="M84 48 Q100 62 116 48 Q108 42 100 42 Q92 42 84 48 Z" fill="#e69a47" />

    <!-- Ochi mari lucioși -->
    <circle cx="77" cy="82" r="11" fill="#2d1e17" />
    <circle cx="80.5" cy="78.5" r="4" fill="#ffffff" />
    <circle cx="123" cy="82" r="11" fill="#2d1e17" />
    <circle cx="126.5" cy="78.5" r="4" fill="#ffffff" />

    <!-- Nas + guriță -->
    <ellipse cx="100" cy="96" rx="8" ry="6" fill="#f06292" stroke="#5d4037" stroke-width="2.5" />
    <path class="hamster-mouth-closed" d="M89 106 Q95 113 100 107 Q105 113 111 106" fill="none" stroke="#5d4037" stroke-width="3.5" stroke-linecap="round" />
    <ellipse class="hamster-mouth-open" cx="100" cy="112" rx="12" ry="10" fill="#ef5350" stroke="#5d4037" stroke-width="3" />

    <!-- Dințișor -->
    <rect x="96.5" y="109" width="7" height="6" rx="2" fill="#ffffff" stroke="#5d4037" stroke-width="2" />

    <!-- Mustăți -->
    <g stroke="#5d4037" stroke-width="2.8" stroke-linecap="round">
      <line x1="30" y1="95" x2="48" y2="98" />
      <line x1="28" y1="107" x2="46" y2="107" />
      <line x1="170" y1="95" x2="152" y2="98" />
      <line x1="172" y1="107" x2="154" y2="107" />
    </g>

    <!-- Lăbuțe -->
    <ellipse cx="76" cy="147" rx="12" ry="9" fill="#f8bbd0" stroke="#5d4037" stroke-width="3.5" />
    <ellipse cx="124" cy="147" rx="12" ry="9" fill="#f8bbd0" stroke="#5d4037" stroke-width="3.5" />
  </svg>`;
}

/** Morcov crocant (hrană potrivită). */
export const CARROT_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g transform="rotate(-32 60 60)">
    <!-- Frunze verzi -->
    <path d="M58 26 C46 8 36 14 48 30" fill="#66bb6a" stroke="#2e7d32" stroke-width="4" stroke-linejoin="round" />
    <path d="M62 26 C62 4 74 6 66 28" fill="#43a047" stroke="#2e7d32" stroke-width="4" stroke-linejoin="round" />
    <path d="M65 28 C78 12 88 22 70 33" fill="#66bb6a" stroke="#2e7d32" stroke-width="4" stroke-linejoin="round" />
    <!-- Morcov -->
    <path d="M40 34 Q60 22 80 34 L65 104 Q60 112 55 104 Z" fill="#ff7043" stroke="#bf360c" stroke-width="5" stroke-linejoin="round" />
    <line x1="49" y1="48" x2="62" y2="48" stroke="#ffcc80" stroke-width="4" stroke-linecap="round" />
    <line x1="56" y1="66" x2="70" y2="66" stroke="#ffcc80" stroke-width="4" stroke-linecap="round" />
    <line x1="53" y1="84" x2="64" y2="84" stroke="#ffcc80" stroke-width="4" stroke-linecap="round" />
  </g>
</svg>`;

/** Măr roșu proaspăt (hrană potrivită). */
export const APPLE_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M60 32 Q62 16 72 14" fill="none" stroke="#5d4037" stroke-width="5" stroke-linecap="round" />
  <path d="M64 26 Q84 14 88 30 Q72 36 64 26 Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="3.5" />
  <path d="M60 36 C40 24 18 42 22 68 C26 94 46 106 60 98 C74 106 94 94 98 68 C102 42 80 24 60 36 Z"
        fill="#ef5350" stroke="#b71c1c" stroke-width="5" />
  <ellipse cx="42" cy="54" rx="8" ry="14" transform="rotate(-18 42 54)" fill="#ffcdd2" opacity="0.65" />
</svg>`;

/** Șosetă dungată amuzantă (NU e de mâncat!). */
export const SOCK_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M44 18 H78 V66 L94 80 C104 90 96 106 82 104 L52 96 C42 92 40 82 44 72 Z"
        fill="#ab47bc" stroke="#4a148c" stroke-width="5" stroke-linejoin="round" />
  <rect x="44" y="18" width="34" height="14" rx="4" fill="#fff59d" stroke="#4a148c" stroke-width="4" />
  <line x1="46" y1="45" x2="76" y2="45" stroke="#f48fb1" stroke-width="7" />
  <line x1="46" y1="60" x2="76" y2="60" stroke="#80deea" stroke-width="7" />
  <path d="M84 74 C96 82 94 98 82 100" fill="none" stroke="#fff59d" stroke-width="7" stroke-linecap="round" />
</svg>`;

/** Mașinuță de jucărie (NU e de mâncat!). */
export const CAR_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M22 68 L34 42 H76 L92 68 Z" fill="#42a5f5" stroke="#0d47a1" stroke-width="5" stroke-linejoin="round" />
  <path d="M38 48 H56 V64 H32 Z" fill="#e1f5fe" stroke="#0d47a1" stroke-width="3" />
  <path d="M62 48 H74 L84 64 H62 Z" fill="#e1f5fe" stroke="#0d47a1" stroke-width="3" />
  <rect x="14" y="64" width="92" height="24" rx="10" fill="#1e88e5" stroke="#0d47a1" stroke-width="5" />
  <circle cx="98" cy="74" r="5" fill="#fff59d" />
  <circle cx="36" cy="90" r="13" fill="#455a64" stroke="#263238" stroke-width="4" />
  <circle cx="36" cy="90" r="5" fill="#cfd8dc" />
  <circle cx="84" cy="90" r="13" fill="#455a64" stroke="#263238" stroke-width="4" />
  <circle cx="84" cy="90" r="5" fill="#cfd8dc" />
</svg>`;
