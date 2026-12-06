import '../peste.css';
import { ALGAE_SVG, SPONGE_SVG, bowlHtml, fishHtml } from '../peste-svg';
import { markProgress, progressHtml, wander, type FishEvent } from '../peste-utils';

// Curata acvariul: copilul atinge fiecare pata de pe sticla,
// buretele o sterge, iar apa devine tot mai limpede.

// Pozitiile petelor (procente din acvariu), toate in apa. Maxim 5 tinte pe ecran.
const SPOTS: { x: number; y: number }[] = [
  { x: 24, y: 44 },
  { x: 70, y: 38 },
  { x: 47, y: 62 },
  { x: 79, y: 64 },
  { x: 20, y: 72 },
];

const MURK = 0.45; // cat de tulbure e apa la inceput

const event: FishEvent = {
  id: 'peste-acvariu',
  animal: 'peste',
  title: 'Curata acvariul',
  author: 'VladMcDash',
  start(ctx) {
    ctx.container.innerHTML = `
      <div class="peste-event">
        <div class="peste-top">
          <p class="peste-prompt">Atinge petele de pe sticla ca sa cureti acvariul.</p>
        </div>
        ${bowlHtml(
          fishHtml(50, 50) +
            progressHtml(SPOTS.length) +
            SPOTS.map(
              (s) =>
                `<button class="peste-target peste-dirt" style="left:${s.x}%;top:${s.y}%" aria-label="Pata">${ALGAE_SVG}</button>`,
            ).join(''),
        )}
      </div>
    `;
    const bowl = ctx.container.querySelector<HTMLElement>('.peste-bowl')!;
    const murk = ctx.container.querySelector<SVGRectElement>('.peste-murk')!;
    murk.setAttribute('opacity', String(MURK));
    wander(ctx.container.querySelector<HTMLElement>('.peste-fish')!);
    let left = SPOTS.length;

    ctx.speak('Acvariul e murdar! Atinge petele ca sa le stergi.');

    ctx.container.querySelectorAll<HTMLButtonElement>('.peste-dirt').forEach((dirt) => {
      dirt.addEventListener('click', () => {
        dirt.disabled = true;

        // Buretele apare peste pata si o sterge.
        const sponge = document.createElement('div');
        sponge.className = 'peste-sponge';
        sponge.innerHTML = SPONGE_SVG;
        sponge.style.left = dirt.style.left;
        sponge.style.top = dirt.style.top;
        bowl.append(sponge);
        window.setTimeout(() => sponge.remove(), 800);
        dirt.classList.add('peste-gone');

        left--;
        murk.setAttribute('opacity', String((MURK * left) / SPOTS.length));
        markProgress(bowl, SPOTS.length - left);

        if (left > 0) {
          ctx.speak(left === 1 ? 'Mai e o pata!' : 'Bravo!');
          return;
        }
        ctx.speak('Fantastic! Acvariul e curat!');
        window.setTimeout(() => ctx.finish(3), 2400);
      });
    });
  },
};

export default event;
