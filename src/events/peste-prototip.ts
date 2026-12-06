import './peste-prototip.css';
import { createSoundButton, speak } from '../core/sound';
import pesteMancare from './peste-mancare';
import pesteAcvariu from './peste-acvariu';
import pesteAscuns from './peste-ascuns';

// Prototip TEMPORAR pentru evenimentele pestelui (T34).
// Pornit din butonul "Peste" de pe ecranul principal, ca sa demonstram ca ideea merge.
// TODO(T22): cand exista registerEvent, evenimentele se inregistreaza acolo,
// iar acest ecran si tipurile de mai jos dispar (harta porneste evenimentele).

/** Contextul primit de un eveniment (forma planificata in CLAUDE.md). */
export interface EventCtx {
  container: HTMLElement;
  speak(text: string): void;
  finish(stars: number): void;
}

export interface FishEvent {
  id: string;
  animal: 'peste';
  title: string; // pentru adult; copilul nu citeste
  author: string;
  start(ctx: EventCtx): void;
}

const EVENTS: { event: FishEvent; icon: string }[] = [
  { event: pesteMancare, icon: '🍽️' },
  { event: pesteAcvariu, icon: '🧽' },
  { event: pesteAscuns, icon: '🔍' },
];

/** Ecranul cu cele 3 activitati ale pestelui. */
export function showFishPrototype(app: HTMLElement, onHome: () => void): void {
  app.innerHTML = `
    <main class="screen fish-screen">
      <button class="icon-btn home-btn" aria-label="Acasa">🏠</button>
      <h1 class="title">Pestisorul 🐟</h1>
      <div class="fish-choices">
        ${EVENTS.map(
          ({ event, icon }) => `
          <button class="fish-choice" data-id="${event.id}">
            <span class="fish-choice-icon">${icon}</span>
            <span class="fish-choice-label">${event.title}</span>
          </button>`,
        ).join('')}
      </div>
      <p class="fish-note">Prototip: alege o activitate pentru pestisor.</p>
    </main>
  `;
  const screen = app.querySelector<HTMLElement>('.screen')!;
  screen.prepend(createSoundButton());
  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', onHome);

  app.querySelectorAll<HTMLButtonElement>('.fish-choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = EVENTS.find((e) => e.event.id === btn.dataset.id)!;
      runEvent(app, found.event, () => showFishPrototype(app, onHome));
    });
  });

  speak('Pestisorul are nevoie de ajutorul tau!');
}

/** Porneste un eveniment intr-un container gol si arata stelele la final. */
function runEvent(app: HTMLElement, event: FishEvent, onDone: () => void): void {
  app.innerHTML = `
    <main class="screen fish-screen">
      <button class="icon-btn home-btn" aria-label="Inapoi">⬅</button>
      <div class="fish-event"></div>
    </main>
  `;
  const screen = app.querySelector<HTMLElement>('.screen')!;
  screen.prepend(createSoundButton());
  const container = app.querySelector<HTMLElement>('.fish-event')!;
  let finished = false;

  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', () => {
    finished = true; // un finish intarziat nu mai are efect dupa iesire
    onDone();
  });

  event.start({
    container,
    speak,
    finish(stars: number) {
      if (finished) return;
      finished = true;
      const n = Math.min(3, Math.max(1, Math.round(stars))); // 1-3 stele, niciodata 0
      container.innerHTML = `
        <div class="fish-stars">${'⭐'.repeat(n)}</div>
        <p class="fish-text">Foarte bine!</p>
      `;
      speak('Foarte bine! Ai primit stele!');
      setTimeout(onDone, 2500);
    },
  });
}
