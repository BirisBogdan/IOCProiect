import { createSoundButton, speak } from '../core/sound';

// Ecranul „Harta aventurii” (concept, după schiță).
// Animăluțele sunt alese aleator și puse pe drum. Deocamdată nu se întâmplă nimic la atingere.
// TODO(T22): fiecare loc pornește un eveniment înregistrat de colegi.
// TODO(T24): evenimentele alese aleator din registru, nu doar animalele.
// TODO(T25): medalia duce la ecranul final cu scorul.

type AnimalId = 'caine' | 'pisica' | 'hamster' | 'papagal' | 'peste' | 'iepure';

interface Place {
  animal: AnimalId;
  emoji: string;
  decor: string; // obiectul de lângă animal (casă, copac...)
  label: string; // pentru adult; copilul nu citește
}

const PLACES: Place[] = [
  { animal: 'pisica', emoji: '🐱', decor: '🏠', label: 'Casa pisicii' },
  { animal: 'caine', emoji: '🐶', decor: '🦴', label: 'Cușca cățelului' },
  { animal: 'hamster', emoji: '🐹', decor: '🌾', label: 'Câmpul hamsterului' },
  { animal: 'papagal', emoji: '🦜', decor: '🌳', label: 'Copacul papagalului' },
  { animal: 'peste', emoji: '🐟', decor: '🌊', label: 'Lacul peștișorului' },
  { animal: 'iepure', emoji: '🐰', decor: '🥕', label: 'Grădina iepurașului' },
];

/** Câte animăluțe apar pe drum la un joc. */
const STOPS = 4;

// Coordonate într-un viewBox de 1600 x 900 (se scalează pe orice ecran).
const PATH: [number, number][] = [
  [140, 700], [420, 430], [720, 650], [1010, 400], [1280, 640], [1470, 430],
];
// Unde stă fiecare animal: pe vârfuri deasupra drumului, pe văi dedesubt.
const STOP_POS: { x: number; y: number; above: boolean }[] = [
  { x: 420, y: 430, above: true },
  { x: 720, y: 650, above: false },
  { x: 1010, y: 400, above: true },
  { x: 1280, y: 640, above: false },
];
const MEDAL = { x: 1470, y: 430 };

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function placeSvg(place: Place, pos: { x: number; y: number; above: boolean }): string {
  // Animalul stă deasupra vârfurilor sau sub văi, ca drumul să nu-l acopere.
  const cy = pos.above ? pos.y - 230 : pos.y + 40;
  const labelY = pos.above ? pos.y - 80 : pos.y + 185;
  return `
    <g class="map-place" data-animal="${place.animal}">
      <text class="map-decor" x="${pos.x - 85}" y="${cy + 70}">${place.decor}</text>
      <text class="map-animal" x="${pos.x + 45}" y="${cy + 90}">${place.emoji}</text>
      <g class="map-badge" transform="translate(${pos.x + 115} ${cy - 40})">
        <circle r="42" />
        <text y="18">!</text>
      </g>
      <text class="map-label" x="${pos.x}" y="${labelY}">${place.label}</text>
    </g>`;
}

export function showMap(app: HTMLElement, onHome: () => void): void {
  const chosen = shuffle(PLACES).slice(0, STOPS);
  const points = PATH.map(([x, y]) => `${x},${y}`).join(' ');

  app.innerHTML = `
    <main class="screen map-screen">
      <header class="map-header">
        <button class="icon-btn home-btn" aria-label="Acasă">🏠</button>
        <h1 class="map-title">Harta aventurii</h1>
      </header>
      <svg class="map" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <polyline class="map-road" points="${points}" />
        <polyline class="map-road-dash" points="${points}" />
        ${chosen.map((p, i) => placeSvg(p, STOP_POS[i])).join('')}
        <text class="map-medal" x="${MEDAL.x}" y="${MEDAL.y + 20}">🏅</text>
      </svg>
      <p class="map-legend">„!” = animăluț care așteaptă ajutor · ✔ = misiune făcută</p>
    </main>
  `;

  app.querySelector('.map-header')!.append(createSoundButton());
  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', onHome);

  speak('Avem nevoie de ajutorul tău!');
}
