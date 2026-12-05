import type { FishEvent } from '../peste-prototip';

// Curata acvariul: atinge fiecare pata de murdarie pana dispar toate.

// Pozitiile petelor in acvariu (procente), maxim 5 tinte pe ecran.
const SPOTS: { x: number; y: number }[] = [
  { x: 15, y: 25 },
  { x: 70, y: 18 },
  { x: 40, y: 55 },
  { x: 82, y: 65 },
  { x: 20, y: 75 },
];

const event: FishEvent = {
  id: 'peste-acvariu',
  animal: 'peste',
  title: 'Curata acvariul',
  author: 'VladMcDash',
  start(ctx) {
    ctx.container.innerHTML = `
      <p class="fish-text">Atinge petele ca sa cureti acvariul.</p>
      <div class="fish-tank">
        <span class="fish-swimmer">🐟</span>
        ${SPOTS.map(
          (s) => `<button class="fish-target fish-dirt" style="left:${s.x}%;top:${s.y}%" aria-label="Pata">🟫</button>`,
        ).join('')}
      </div>
    `;
    let left = SPOTS.length;

    ctx.speak('Acvariul e murdar! Atinge petele ca sa le stergi.');

    ctx.container.querySelectorAll<HTMLButtonElement>('.fish-dirt').forEach((dirt) => {
      dirt.addEventListener('click', () => {
        dirt.disabled = true;
        dirt.classList.add('fish-cleaned');
        left--;
        if (left > 0) {
          ctx.speak(left === 1 ? 'Mai e o pata!' : 'Bravo!');
          return;
        }
        ctx.speak('Fantastic! Acvariul e curat!');
        setTimeout(() => ctx.finish(3), 2000);
      });
    });
  },
};

export default event;
