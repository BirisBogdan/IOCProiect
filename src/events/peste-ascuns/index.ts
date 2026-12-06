import '../peste.css';
import { CASTLE_SVG, PLANT_SVG, ROCK_SVG, SHELL_SVG, bowlHtml, fishHtml } from '../peste-svg';
import { markProgress, progressHtml, replay, type FishEvent } from '../peste-utils';

// Gaseste pestisorul ascuns: pestisorul se ascunde dupa unul din 4 obiecte de pe fund.
// Greseala nu se penalizeaza: obiectul se clatina si vocea da un indiciu.
// Daca dureaza, pestele "trage cu ochiul" de dupa ascunzatoare.

const HIDING: { svg: string; name: string; x: number }[] = [
  { svg: ROCK_SVG, name: 'piatra', x: 26 },
  { svg: PLANT_SVG, name: 'alga', x: 42 },
  { svg: SHELL_SVG, name: 'scoica', x: 58 },
  { svg: CASTLE_SVG, name: 'castel', x: 74 },
];

const FLOOR_Y = 88; // baza obiectelor, pe pietris (procente)
const HIDE_Y = 78; // centrul pestelui cand sta ascuns
const ROUNDS = 3;

const event: FishEvent = {
  id: 'peste-ascuns',
  animal: 'peste',
  title: 'Gaseste pestisorul ascuns',
  author: 'VladMcDash',
  start(ctx) {
    ctx.container.innerHTML = `
      <div class="peste-event">
        <div class="peste-top">
          <p class="peste-prompt">Unde s-a ascuns pestisorul? Atinge locul unde crezi ca este.</p>
        </div>
        ${bowlHtml(
          fishHtml(50, HIDE_Y, 'peste-hidden-fish peste-hidden') +
            progressHtml(ROUNDS) +
            HIDING.map(
              (h, i) =>
                `<button class="peste-target peste-hide" data-i="${i}" style="left:${h.x}%;top:${FLOOR_Y}%" aria-label="${h.name}">${h.svg}</button>`,
            ).join(''),
        )}
      </div>
    `;
    const bowl = ctx.container.querySelector<HTMLElement>('.peste-bowl')!;
    const fish = ctx.container.querySelector<HTMLElement>('.peste-fish')!;
    const buttons = [...ctx.container.querySelectorAll<HTMLButtonElement>('.peste-hide')];
    let round = 0;
    let hiddenAt = -1;
    let searching = false;
    let lastFound = Date.now();

    /** Pune pestele (invizibil) in spatele unei ascunzatori noi. */
    function hide(): void {
      let next = hiddenAt;
      while (next === hiddenAt) next = Math.floor(Math.random() * HIDING.length);
      hiddenAt = next;
      fish.style.transition = 'none';
      fish.classList.add('peste-hidden', 'peste-hidden-fish');
      fish.style.left = `${HIDING[hiddenAt].x}%`;
      fish.style.top = `${HIDE_Y}%`;
      void fish.getBoundingClientRect();
      fish.style.transition = '';
      buttons.forEach((b) => (b.disabled = false));
      searching = true;
      lastFound = Date.now();
      ctx.speak(round === 0 ? 'Pestisorul s-a ascuns! Unde este?' : 'S-a ascuns din nou! Unde este acum?');
    }

    // Indiciu: dupa cateva secunde, pestele se ridica putin peste ascunzatoare si se ascunde la loc.
    const hint = window.setInterval(() => {
      if (!fish.isConnected || round >= ROUNDS) return window.clearInterval(hint);
      if (!searching || Date.now() - lastFound < 8000) return;
      fish.classList.remove('peste-hidden');
      fish.style.top = `${HIDE_Y - 17}%`;
      window.setTimeout(() => {
        if (!searching) return;
        fish.style.top = `${HIDE_Y}%`;
        window.setTimeout(() => searching && fish.classList.add('peste-hidden'), 900);
      }, 1300);
    }, 4000);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!searching) return;
        const i = Number(btn.dataset.i);
        if (i !== hiddenAt) {
          replay(btn, 'peste-shake');
          ctx.speak(`Nu e dupa ${HIDING[i].name}. Mai cauta!`);
          return;
        }
        // Gasit! Pestele iese de dupa ascunzatoare.
        searching = false;
        buttons.forEach((b) => (b.disabled = true));
        replay(btn, 'peste-pop');
        fish.classList.remove('peste-hidden', 'peste-hidden-fish');
        fish.style.left = `${HIDING[i].x}%`;
        fish.style.top = '48%';
        round++;
        markProgress(bowl, round);
        if (round < ROUNDS) {
          ctx.speak('L-ai gasit! Foarte bine!');
          window.setTimeout(() => fish.isConnected && hide(), 2400);
        } else {
          fish.classList.add('peste-happy');
          ctx.speak('L-ai gasit de fiecare data! Fantastic!');
          window.setTimeout(() => ctx.finish(3), 2600);
        }
      });
    });

    hide();
  },
};

export default event;
