import '../style.css';
import './hamster.css';
import { createSoundButton, speak } from '../core/sound';
import { CARROT_SVG, SUNFLOWER_BOWL_SVG, WHEEL_ICON_SVG, hamsterSvg } from './hamster-svg';
import { playSqueak, type HamsterEvent } from './hamster-utils';
import hamsterLabirint from './hamster-labirint';
import hamsterRotita from './hamster-rotita';
import hamsterHrana from './hamster-hrana';

// Ecran de TEST pentru evenimentele hamsterului (T32).
// Se deschide la http://localhost:5173/hamster.html și nu atinge main.ts sau menu.ts.

const EVENTS: { event: HamsterEvent; art: string }[] = [
  { event: hamsterLabirint, art: SUNFLOWER_BOWL_SVG },
  { event: hamsterRotita, art: WHEEL_ICON_SVG },
  { event: hamsterHrana, art: CARROT_SVG },
];

const app = document.querySelector<HTMLDivElement>('#app')!;

function showList(): void {
  app.innerHTML = `
    <main class="screen hamster-screen">
      <header class="hamster-header">
        <div class="hamster-header-avatar">${hamsterSvg()}</div>
        <h1 class="hamster-title">Hamsterul</h1>
      </header>
      <div class="hamster-cards">
        ${EVENTS.map(
          ({ event, art }) => `
            <button class="hamster-card" data-id="${event.id}">
              <span class="hamster-card-art">${art}</span>
              <span>${event.title}</span>
            </button>`,
        ).join('')}
      </div>
      <p class="hamster-note">Ecran de test – apasă pe card pentru a porni mini-jocul.</p>
    </main>
  `;
  app.querySelector<HTMLElement>('.screen')!.prepend(createSoundButton());
  app.querySelector<HTMLElement>('.hamster-header-avatar')!.addEventListener('click', () => {
    playSqueak();
  });
  app.querySelectorAll<HTMLButtonElement>('[data-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = EVENTS.find((e) => e.event.id === btn.dataset.id);
      if (found) run(found.event);
    });
  });
}

function run(event: HamsterEvent): void {
  app.innerHTML = `
    <main class="screen hamster-screen hamster-play">
      <button class="icon-btn home-btn" aria-label="Înapoi">⬅</button>
      <div class="hamster-stage"></div>
    </main>
  `;
  const screen = app.querySelector<HTMLElement>('.screen')!;
  screen.prepend(createSoundButton());
  const container = app.querySelector<HTMLElement>('.hamster-stage')!;
  let finished = false;

  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', () => {
    finished = true;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    showList();
  });

  event.start({
    container,
    speak,
    finish(stars: number) {
      if (finished) return;
      finished = true;
      const n = Math.min(3, Math.max(1, Math.round(stars) || 1));
      container.innerHTML = `
        <div class="hamster-finish">
          <div class="hamster-header-avatar">${hamsterSvg()}</div>
          <div class="hamster-finish-stars">${'<span>⭐</span>'.repeat(n)}</div>
        </div>`;
      speak('Foarte bine! Ai primit stele!');
      window.setTimeout(() => {
        if (container.isConnected) showList();
      }, 2800);
    },
  });
}

showList();
