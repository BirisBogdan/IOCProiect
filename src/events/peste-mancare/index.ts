import '../peste.css';
import { FLAKES_HTML, FOOD_SVG, bowlHtml, fishHtml } from '../peste-svg';
import { markProgress, moveFish, progressHtml, rand, replay, wander, type FishEvent } from '../peste-utils';

// Ii da mancare pestisorului: copilul atinge borcanul de 3 ori,
// fulgii cad in apa si pestele inoata sa-i manance. Putina mancare, nu mult!

const PORTIONS = 3;
const SURFACE_Y = 27; // procente din acvariu: unde e luciul apei

const event: FishEvent = {
  id: 'peste-mancare',
  animal: 'peste',
  title: 'Ii da mancare',
  author: 'VladMcDash',
  start(ctx) {
    ctx.container.innerHTML = `
      <div class="peste-event">
        <div class="peste-top">
          <p class="peste-prompt">Atinge borcanul ca sa ii dai putina mancare pestisorului.</p>
        </div>
        <div class="peste-row">
          ${bowlHtml(fishHtml(50, 52) + progressHtml(PORTIONS))}
          <button class="peste-jar" aria-label="Borcanul cu mancare">${FOOD_SVG}</button>
        </div>
      </div>
    `;
    const bowl = ctx.container.querySelector<HTMLElement>('.peste-bowl')!;
    const fish = ctx.container.querySelector<HTMLElement>('.peste-fish')!;
    const jar = ctx.container.querySelector<HTMLButtonElement>('.peste-jar')!;
    let stopSwim = wander(fish);
    let given = 0;
    let busy = false;
    let lastTap = Date.now();

    ctx.speak('Pestisorul e flamand! Atinge borcanul ca sa ii dai mancare.');

    // Daca nu se intampla nimic cateva secunde, borcanul se clatina ca indiciu.
    const hint = window.setInterval(() => {
      if (!jar.isConnected || given >= PORTIONS) window.clearInterval(hint);
      else if (!busy && Date.now() - lastTap > 6000) replay(jar, 'peste-wiggle');
    }, 6000);

    jar.addEventListener('click', () => {
      if (busy || given >= PORTIONS) return;
      busy = true;
      lastTap = Date.now();
      given++;
      replay(jar, 'peste-tip');
      markProgress(bowl, given);

      // Fulgii apar la suprafata si se scufunda incet.
      const x = rand(34, 66);
      const flakes = document.createElement('div');
      flakes.className = 'peste-flakes';
      flakes.innerHTML = FLAKES_HTML;
      flakes.style.left = `${x}%`;
      flakes.style.top = `${SURFACE_Y}%`;
      bowl.append(flakes);
      requestAnimationFrame(() => requestAnimationFrame(() => (flakes.style.top = '45%')));

      // Pestele inoata spre mancare si o mananca.
      stopSwim();
      // Gura e in fata pestelui: se opreste putin inainte ca sa ajunga cu gura la fulgi.
      const fromLeft = parseFloat(fish.style.left || '50') < x;
      window.setTimeout(() => moveFish(fish, fromLeft ? x - 6 : x + 6, 47), 250);
      window.setTimeout(() => {
        flakes.style.opacity = '0';
        replay(fish, 'peste-chomp');
        window.setTimeout(() => flakes.remove(), 300);

        if (given < PORTIONS) {
          ctx.speak(given === 1 ? 'Bravo! Ii place! Inca putin.' : 'Mmm! Inca o data!');
          busy = false;
          stopSwim = wander(fish);
          return;
        }
        jar.disabled = true;
        replay(fish, 'peste-happy');
        ctx.speak('Ajunge! Pestisorul a mancat. Nu ii dam prea multa mancare.');
        window.setTimeout(() => ctx.finish(3), 3200);
      }, 1700);
    });
  },
};

export default event;
