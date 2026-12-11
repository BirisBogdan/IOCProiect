import '../style.css';
import './pisica.css';
import { createSoundButton, speak } from '../core/sound';
import {
    BASKET_SVG,
    BOWL_SVG,
    BRUSH_SVG,
    HEART_SVG,
    STAR_SVG,
    YARN_SVG,
    catSvg,
} from './pisica-svg';
import type { PisicaEvent } from './pisica-utils';
import { R } from './pisica-replici';
import { afterVoice, meow, say, stopVoice } from './pisica-voce';
import pisicaLapte from './pisica-lapte';
import pisicaPerie from './pisica-perie';
import pisicaGhem from './pisica-ghem';
import pisicaCulcus from './pisica-culcus';
import pisicaToarce from './pisica-toarce';

// Ecran de TEST pentru evenimentele pisicii (T31).
// Se deschide la http://localhost:5173/pisica.html și nu atinge main.ts sau menu.ts.
// TODO(T22): când există registerEvent și modul de test din URL, acest fișier dispare.

const EVENTS: { event: PisicaEvent; art: string }[] = [
    { event: pisicaLapte, art: BOWL_SVG },
    { event: pisicaPerie, art: BRUSH_SVG },
    { event: pisicaGhem, art: YARN_SVG },
    { event: pisicaCulcus, art: BASKET_SVG },
    { event: pisicaToarce, art: HEART_SVG },
];

const app = document.querySelector<HTMLDivElement>('#app')!;

function showList(): void {
    app.innerHTML = `
    <main class="screen pisica-screen">
      <header class="pisica-header">
        <div class="pisica-cat">${catSvg()}</div>
        <h1 class="pisica-title">Pisicuța</h1>
      </header>
      <div class="pisica-cards">
        ${EVENTS.map(
            ({ event, art }) => `
          <button class="pisica-card" data-id="${event.id}">
            <span class="pisica-card-art">${art}</span>
            <span>${event.title}</span>
          </button>`,
        ).join('')}
      </div>
      <p class="pisica-note">Ecran de test – fiecare activitate durează cam jumătate de minut.</p>
    </main>
  `;
    app.querySelector<HTMLElement>('.screen')!.prepend(createSoundButton());
    // Atingi pisica din titlu → mieună.
    const headerCat = app.querySelector<HTMLElement>('.pisica-header .pisica-cat')!;
    headerCat.addEventListener('click', () => void meow('happy'));
    app.querySelectorAll<HTMLButtonElement>('[data-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const found = EVENTS.find((e) => e.event.id === btn.dataset.id)!;
            run(found.event);
        });
    });
}

function run(event: PisicaEvent): void {
    app.innerHTML = `
    <main class="screen pisica-screen pisica-play">
      <button class="icon-btn home-btn" aria-label="Înapoi">⬅</button>
      <div class="pisica-stage"></div>
    </main>
  `;
    const screen = app.querySelector<HTMLElement>('.screen')!;
    screen.prepend(createSoundButton());
    const container = app.querySelector<HTMLElement>('.pisica-stage')!;
    let finished = false;

    app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', () => {
        finished = true; // un finish întârziat nu mai are efect după ieșire
        stopVoice();
        showList();
    });

    const ctx = {
        container,
        speak,
        finish(stars: number) {
            if (finished) return;
            finished = true;
            const n = Math.min(3, Math.max(1, Math.round(stars))); // 1–3 stele, niciodată 0
            const starsHtml = Array.from({ length: n }, (_, i) =>
                STAR_SVG.replace('<svg ', `<svg style="animation-delay:${0.2 + i * 0.35}s" `),
            ).join('');
            container.innerHTML = `
        <div class="pisica-finish">
          <div class="pisica-cat happy purring">${catSvg()}</div>
          <div class="pisica-stars">${starsHtml}</div>
          <p class="pisica-finish-text">Foarte bine!</p>
        </div>`;
            say(ctx, R.stele, 'happy');
            afterVoice(ctx, 3200, showList); // înapoi la listă după ce vocea a terminat
        },
    };
    event.start(ctx);
}

showList();
