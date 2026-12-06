import './peste.css';
import { createSoundButton, speak } from '../core/sound';
import { CLEAN_SVG, FISH_SVG, FOOD_SVG, PEEK_SVG, STAR_SVG } from './peste-svg';
import type { FishEvent } from './peste-utils';
import pesteMancare from './peste-mancare';
import pesteAcvariu from './peste-acvariu';
import pesteAscuns from './peste-ascuns';

// Prototip TEMPORAR pentru evenimentele pestelui (T34).
// Pornit din butonul "Peste" de pe ecranul principal, ca sa demonstram ca ideea merge.
// TODO(T22): cand exista registerEvent, evenimentele se inregistreaza acolo,
// iar acest ecran dispare (harta porneste evenimentele).

const EVENTS: { event: FishEvent; art: string }[] = [
  { event: pesteMancare, art: FOOD_SVG },
  { event: pesteAcvariu, art: CLEAN_SVG },
  { event: pesteAscuns, art: PEEK_SVG },
];

/** Ecranul cu cele 3 activitati ale pestelui. */
export function showFishPrototype(app: HTMLElement, onHome: () => void): void {
  app.innerHTML = `
    <main class="screen peste-screen">
      <button class="icon-btn home-btn" aria-label="Acasa">🏠</button>
      <header class="peste-header">
        <div class="peste-header-fish">${FISH_SVG}</div>
        <h1 class="peste-title">Pestisorul</h1>
      </header>
      <p class="peste-subtitle">Alege cum il ajuti pe pestisor</p>
      <div class="peste-cards">
        ${EVENTS.map(
          ({ event, art }) => `
          <button class="peste-card" data-id="${event.id}">
            <span class="peste-card-art">${art}</span>
            <span class="peste-card-label">${event.title}</span>
          </button>`,
        ).join('')}
      </div>
      <p class="peste-note">Prototip – fiecare activitate dureaza cam un minut.</p>
    </main>
  `;
  app.querySelector<HTMLElement>('.screen')!.prepend(createSoundButton());
  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', onHome);

  app.querySelectorAll<HTMLButtonElement>('.peste-card').forEach((btn) => {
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
    <main class="screen peste-screen peste-play">
      <button class="icon-btn home-btn" aria-label="Inapoi">⬅</button>
      <div class="peste-stage"></div>
    </main>
  `;
  app.querySelector<HTMLElement>('.screen')!.prepend(createSoundButton());

  const container = app.querySelector<HTMLElement>('.peste-stage')!;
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
      const starsHtml = Array.from({ length: n }, (_, i) =>
        STAR_SVG.replace('<svg ', `<svg style="animation-delay:${0.2 + i * 0.35}s" `),
      ).join('');
      container.innerHTML = `
        <div class="peste-finish">
          <div class="peste-finish-fish">${FISH_SVG}</div>
          <div class="peste-stars">${starsHtml}</div>
          <p class="peste-finish-text">Foarte bine!</p>
        </div>
      `;
      speak('Foarte bine! Ai primit stele!');
      setTimeout(() => {
        if (container.isConnected) onDone();
      }, 3200);
    },
  });
}
