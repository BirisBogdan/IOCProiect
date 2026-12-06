import '../style.css';
import { createSoundButton, speak } from '../core/sound';
import type { CaineEvent } from './caine-utils';
import caineAcasa from './caine-acasa';
import caineMinge from './caine-minge';
import caineMancare from './caine-mancare';
import caineLabute from './caine-labute';

// Ecran de TEST pentru evenimentele cățelului (T30).
// Se deschide la http://localhost:5173/caine.html și nu atinge main.ts sau menu.ts.
// TODO(T22): când există registerEvent și modul de test din URL, acest fișier dispare.

const EVENTS: { event: CaineEvent; icon: string }[] = [
    { event: caineAcasa, icon: '🏠' },
    { event: caineMinge, icon: '🎾' },
    { event: caineMancare, icon: '🦴' },
    { event: caineLabute, icon: '🐾' },
];

const app = document.querySelector<HTMLDivElement>('#app')!;

function showList(): void {
    app.innerHTML = `
    <main class="screen">
      <h1 class="title">Cățelul 🐶</h1>
      <div style="display:flex;flex-wrap:wrap;gap:2vw;justify-content:center">
        ${EVENTS.map(
        ({ event, icon }) =>
            `<button class="icon-btn" style="position:static;width:auto;height:auto;padding:1rem 2rem;font-size:1.6rem"
                     data-id="${event.id}">${icon} ${event.title}</button>`,
    ).join('')}
      </div>
    </main>
  `;
    app.querySelector<HTMLElement>('.screen')!.prepend(createSoundButton());
    app.querySelectorAll<HTMLButtonElement>('[data-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const found = EVENTS.find((e) => e.event.id === btn.dataset.id)!;
            run(found.event);
        });
    });
}

function run(event: CaineEvent): void {
    app.innerHTML = `
    <main class="screen">
      <button class="icon-btn home-btn" aria-label="Înapoi">⬅</button>
      <div class="caine-stage" style="width:100%;flex:1;min-height:0"></div>
    </main>
  `;
    const screen = app.querySelector<HTMLElement>('.screen')!;
    screen.prepend(createSoundButton());
    // Butoanele „înapoi” și „sunet” rămân deasupra decorului evenimentului.
    screen.querySelectorAll<HTMLElement>('.icon-btn').forEach((b) => (b.style.zIndex = '10'));
    const container = app.querySelector<HTMLElement>('.caine-stage')!;
    let finished = false;

    app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', () => {
        finished = true; // un finish întârziat nu mai are efect după ieșire
        showList();
    });

    event.start({
        container,
        speak,
        finish(stars) {
            if (finished) return;
            finished = true;
            const n = Math.min(3, Math.max(1, Math.round(stars))); // 1–3 stele, niciodată 0
            container.innerHTML = `<div style="font-size:8rem;text-align:center">${'⭐'.repeat(n)}</div>`;
            speak('Foarte bine! Ai primit stele!');
            setTimeout(showList, 2500);
        },
    });
}

showList();