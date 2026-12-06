import '../caine.css';
import { DOG_SVG, DOG_PAW, BIRD_PAW, RABBIT_PAW, DUCK_PAW, SCENE } from '../caine-svg';
import { replay, shuffle, starsFor, type CaineEvent } from '../caine-utils';

// „Urmează lăbuțele!”: pe ecran sunt urme de la mai multe animale.
// Copilul le găsește pe cele 3 ale cățelului.

const DOG_PAWS = 3;

interface Paw {
    svg: string;
    dog: boolean; // e lăbuța cățelului?
}

const PAWS: Paw[] = [
    { svg: DOG_PAW, dog: true },
    { svg: DOG_PAW, dog: true },
    { svg: DOG_PAW, dog: true },
    { svg: BIRD_PAW, dog: false },
    { svg: BIRD_PAW, dog: false },
    { svg: RABBIT_PAW, dog: false },
    { svg: RABBIT_PAW, dog: false },
    { svg: DUCK_PAW, dog: false },
];

const event: CaineEvent = {
    id: 'caine-labute',
    animal: 'caine',
    title: 'Urmează lăbuțele',
    author: 'Numele tău',
    start(ctx) {
        const paws = shuffle(PAWS);

        ctx.container.innerHTML = `
      <div class="caine-event caine-paws">
        ${SCENE}
        <div class="caine-dog">${DOG_SVG}</div>
        <div class="caine-slots">
          ${PAWS.filter((p) => p.dog).map(() => `<span class="caine-slot">${DOG_PAW}</span>`).join('')}
        </div>
        <div class="caine-options">
          ${paws.map((p, i) => `<button class="caine-option" data-i="${i}" aria-label="Lăbuță">${p.svg}</button>`).join('')}
        </div>
      </div>`;

        const dog = ctx.container.querySelector('.caine-dog')!;
        const slots = ctx.container.querySelectorAll('.caine-slot');
        let found = 0;
        let mistakes = 0;

        ctx.speak('Uite lăbuțe! Găsește lăbuțele cățelului.');

        ctx.container.querySelectorAll<HTMLButtonElement>('.caine-option').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('correct')) return; // deja găsită
                if (found === DOG_PAWS) return; // gata
                const paw = paws[Number(btn.dataset.i)];

                if (paw.dog) {
                    btn.classList.add('correct');
                    slots[found].classList.add('found');
                    found++;
                    if (found < DOG_PAWS) {
                        ctx.speak(found === 1 ? 'Bravo! Asta e lăbuța cățelului! Mai caută.' : 'Foarte bine! Încă una!');
                    } else {
                        dog.classList.add('happy');
                        ctx.speak('Bravo! Ai găsit toate lăbuțele cățelului!');
                        setTimeout(() => ctx.finish(starsFor(mistakes)), 2800);
                    }
                } else {
                    mistakes++;
                    replay(btn, 'shake');
                    ctx.speak('Asta nu e lăbuța cățelului. Mai caută!');
                }
            });
        });
    },
};

export default event;