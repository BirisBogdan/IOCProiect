import type { FishEvent } from '../peste-prototip';

// Gaseste pestisorul ascuns: pestisorul se ascunde dupa unul din 4 obiecte.
// Greseala nu se penalizeaza: obiectul se clatina si vocea da un indiciu.

const HIDING: { icon: string; name: string }[] = [
  { icon: '🪨', name: 'piatra' },
  { icon: '🌿', name: 'alga' },
  { icon: '🐚', name: 'scoica' },
  { icon: '🏰', name: 'castel' },
];

const ROUNDS = 3;

const event: FishEvent = {
  id: 'peste-ascuns',
  animal: 'peste',
  title: 'Gaseste pestisorul ascuns',
  author: 'VladMcDash',
  start(ctx) {
    let round = 0;

    function playRound(): void {
      const hiddenAt = Math.floor(Math.random() * HIDING.length);
      ctx.container.innerHTML = `
        <p class="fish-text">Unde s-a ascuns pestisorul? (runda ${round + 1} din ${ROUNDS})</p>
        <div class="fish-tank fish-hide-row">
          ${HIDING.map(
            (h, i) => `<button class="fish-target fish-hide" data-i="${i}" aria-label="${h.name}">${h.icon}</button>`,
          ).join('')}
        </div>
      `;
      ctx.speak(round === 0 ? 'Pestisorul s-a ascuns! Unde este?' : 'S-a ascuns din nou! Unde este?');

      const buttons = ctx.container.querySelectorAll<HTMLButtonElement>('.fish-hide');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.i);
          if (i !== hiddenAt) {
            btn.classList.remove('fish-shake');
            void btn.offsetWidth; // reporneste animatia
            btn.classList.add('fish-shake');
            ctx.speak(`Nu e dupa ${HIDING[i].name}. Mai cauta!`);
            return;
          }
          buttons.forEach((b) => (b.disabled = true));
          btn.textContent = '🐠';
          btn.classList.add('pop');
          round++;
          if (round < ROUNDS) {
            ctx.speak('L-ai gasit! Foarte bine!');
            setTimeout(playRound, 1800);
          } else {
            ctx.speak('L-ai gasit de fiecare data! Fantastic!');
            setTimeout(() => ctx.finish(3), 2000);
          }
        });
      });
    }

    playRound();
  },
};

export default event;
