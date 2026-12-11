import { createSoundButton, speak } from '../core/sound';
import { getEvents, type AnimalId, type GameEvent } from '../core/events';
import { showEvent } from './event';

// Ecranul „Harta aventurii” (după schiță).
// Pe drum apar evenimente alese aleator din registru, preferând animale diferite.
// Atingi animăluțul → pornește evenimentul → la final se întoarce aici cu bifă verde.
// Deocamdată fiecare eveniment e de sine stătător: stelele nu se adună într-un scor.
// TODO(T23): locul următor pulsează, o singură țintă activă.
// TODO(T25): medalia duce la ecranul final cu scorul.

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

/** Câte opriri sunt pe drum la un joc (maxim, dacă sunt destule evenimente). */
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

/** O oprire pe drum: animalul, evenimentul lui și dacă a fost deja rezolvat. */
interface Stop {
  place: Place;
  event: GameEvent;
  done: boolean;
}

/**
 * Alege evenimentele pentru drum: întâi câte unul de la animale diferite,
 * apoi, dacă nu ajung animalele, încă unul de la un animal deja ales (alt eveniment).
 */
function pickStops(): Stop[] {
  const byAnimal = new Map<AnimalId, GameEvent[]>();
  for (const e of shuffle(getEvents())) {
    if (!byAnimal.has(e.animal)) byAnimal.set(e.animal, []);
    byAnimal.get(e.animal)!.push(e);
  }
  const animals = shuffle([...byAnimal.keys()]);
  const picked: GameEvent[] = [];
  while (picked.length < STOPS && animals.some((a) => byAnimal.get(a)!.length > 0)) {
    for (const a of animals) {
      const next = byAnimal.get(a)!.shift();
      if (next && picked.length < STOPS) picked.push(next);
    }
  }
  // Animalele de același fel să nu stea una lângă alta, dacă se poate.
  const ordered = shuffle(picked);
  for (let i = 1; i < ordered.length; i++) {
    if (ordered[i].animal !== ordered[i - 1].animal) continue;
    const j = ordered.findIndex((e, k) => k > i && e.animal !== ordered[i].animal);
    if (j > 0) [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
  }
  return ordered.map((event) => ({ place: PLACES.find((p) => p.animal === event.animal)!, event, done: false }));
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function placeSvg(stop: Stop, index: number, pos: { x: number; y: number; above: boolean }): string {
  const { place, done } = stop;
  // Animalul stă deasupra vârfurilor sau sub văi, ca drumul să nu-l acopere.
  const cy = pos.above ? pos.y - 230 : pos.y + 40;
  const labelY = pos.above ? pos.y - 80 : pos.y + 185;
  // Poziția e pe <g>-ul exterior, ca animația de pulsare (pe cel interior) să nu-l mute din loc.
  const badge = `<g transform="translate(${pos.x + 115} ${cy - 40})">${
    done
      ? '<g class="map-check"><circle r="42" /><text y="18">✔</text></g>'
      : '<g class="map-badge"><circle r="42" /><text y="18">!</text></g>'
  }</g>`;
  // Dreptunghiul transparent e zona de atingere: mare, cât animalul cu decorul lui.
  return `
    <g class="map-place${done ? ' done' : ''}" data-stop="${index}" data-animal="${place.animal}"
       role="button" aria-label="${place.label}">
      <rect class="map-hit" x="${pos.x - 180}" y="${cy - 90}" width="360" height="210" rx="40" />
      <text class="map-decor" x="${pos.x - 85}" y="${cy + 70}">${place.decor}</text>
      <text class="map-animal" x="${pos.x + 45}" y="${cy + 90}">${place.emoji}</text>
      ${badge}
      <text class="map-label" x="${pos.x}" y="${labelY}">${place.label}</text>
    </g>`;
}

/** Pornește o călătorie nouă pe hartă (evenimente alese din nou). */
export function showMap(app: HTMLElement, onHome: () => void): void {
  const stops = pickStops();
  renderMap(app, stops, onHome);
  speak('Avem nevoie de ajutorul tău!');
}

function renderMap(app: HTMLElement, stops: Stop[], onHome: () => void): void {
  const points = PATH.map(([x, y]) => `${x},${y}`).join(' ');
  const allDone = stops.length > 0 && stops.every((s) => s.done);

  app.innerHTML = `
    <main class="screen map-screen">
      <header class="map-header">
        <button class="icon-btn home-btn" aria-label="Acasă">🏠</button>
        <h1 class="map-title">Harta aventurii</h1>
      </header>
      <svg class="map" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
        <polyline class="map-road" points="${points}" />
        <polyline class="map-road-dash" points="${points}" />
        ${stops.map((s, i) => placeSvg(s, i, STOP_POS[i])).join('')}
        <text class="map-medal${allDone ? ' won' : ''}" x="${MEDAL.x}" y="${MEDAL.y + 20}">🏅</text>
      </svg>
      <p class="map-legend">„!” = animăluț care așteaptă ajutor · ✔ = misiune făcută</p>
    </main>
  `;

  app.querySelector('.map-header')!.append(createSoundButton());
  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', onHome);

  app.querySelectorAll<SVGGElement>('.map-place').forEach((el) => {
    el.addEventListener('click', () => {
      const stop = stops[Number(el.dataset.stop)];
      if (stop.done) {
        speak('Pe acesta l-ai ajutat deja! Mergi la altul.');
        return;
      }
      showEvent(
        app,
        stop.event,
        () => {
          stop.done = true;
          renderMap(app, stops, onHome);
          if (stops.every((s) => s.done)) speak('Bravo! Ai ajutat toate animăluțele!');
          else speak('Hai la următorul animăluț!');
        },
        () => renderMap(app, stops, onHome),
      );
    });
  });
}
