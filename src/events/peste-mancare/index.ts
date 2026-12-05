import type { FishEvent } from '../peste-prototip';

// Ii da mancare pestisorului: atinge cutia de 3 ori (putina mancare!).

const PORTIONS = 3;

const event: FishEvent = {
  id: 'peste-mancare',
  animal: 'peste',
  title: 'Ii da mancare',
  author: 'VladMcDash',
  start(ctx) {
    ctx.container.innerHTML = `
      <p class="fish-text">Atinge cutia ca sa ii dai mancare pestisorului (putina!).</p>
      <div class="fish-tank">
        <span class="fish-swimmer">🐟</span>
        <div class="fish-flakes"></div>
      </div>
      <button class="fish-target fish-food-can" aria-label="Cutia cu mancare">🥫</button>
    `;
    const flakes = ctx.container.querySelector<HTMLElement>('.fish-flakes')!;
    const can = ctx.container.querySelector<HTMLButtonElement>('.fish-food-can')!;
    let given = 0;

    ctx.speak('Pestisorul e flamand! Atinge cutia ca sa ii dai mancare.');

    can.addEventListener('click', () => {
      given++;
      flakes.textContent = '🟤'.repeat(given);
      can.classList.remove('pop');
      void can.offsetWidth; // reporneste animatia
      can.classList.add('pop');

      if (given < PORTIONS) {
        ctx.speak(given === 1 ? 'Bravo! Inca putin.' : 'Inca o data!');
        return;
      }
      can.disabled = true;
      ctx.speak('Ajunge! Pestisorul a mancat. Nu ii dam prea multa mancare.');
      setTimeout(() => ctx.finish(3), 2500);
    });
  },
};

export default event;
