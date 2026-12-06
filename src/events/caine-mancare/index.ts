import '../caine.css';
import { DOG_SVG, BONE_SVG, CARROT_SVG, FISH_SVG, SCENE } from '../caine-svg';
import { replay, shuffle, starsFor, type CaineEvent } from '../caine-utils';

// „Alege mâncarea potrivită!”: copilul ascultă și alege dintre 3 imagini.

const FOODS = [
    { id: 'os', svg: BONE_SVG, label: 'Os' },
    { id: 'morcov', svg: CARROT_SVG, label: 'Morcov' },
    { id: 'peste', svg: FISH_SVG, label: 'Pește' },
];

const event: CaineEvent = {
    id: 'caine-mancare',
    animal: 'caine',
    title: 'Alege mâncarea potrivită',
    author: 'Numele tău',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="caine-event">
        ${SCENE}
        <div class="caine-dog">${DOG_SVG}</div>
        <div class="caine-options">
          ${shuffle(FOODS)
            .map((f) => `<button class="caine-option" data-id="${f.id}" aria-label="${f.label}">${f.svg}</button>`)
            .join('')}
        </div>
      </div>`;

        const dog = ctx.container.querySelector('.caine-dog')!;
        let mistakes = 0;
        let done = false;

        ctx.speak('Cățelului îi este foame! Alege mâncarea potrivită.');

        ctx.container.querySelectorAll<HTMLButtonElement>('.caine-option').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (done) return;
                if (btn.dataset.id === 'os') {
                    done = true;
                    btn.classList.add('correct');
                    dog.classList.add('happy');
                    ctx.speak('Bravo! Cățelului îi plac oasele!');
                    setTimeout(() => ctx.finish(starsFor(mistakes)), 2800);
                } else {
                    mistakes++;
                    replay(btn, 'shake');
                    ctx.speak('Hmm, cățelul nu mănâncă asta. Mai încearcă!');
                }
            });
        });
    },
};

export default event;