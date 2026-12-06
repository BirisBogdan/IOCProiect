import '../caine.css';
import { DOG_SVG, BALL_SVG, BOOT_SVG, CUP_SVG, BLOCK_SVG, CARROT_SVG, SCENE } from '../caine-svg';
import { replay, shuffle, starsFor, type CaineEvent } from '../caine-utils';

// „Găsește mingea cățelului!”: copilul găsește mingea printre obiecte
// și o duce la cățel (trăgând-o cu degetul sau doar atingând-o).

const ITEMS = [
    { id: 'minge', svg: BALL_SVG, label: 'Minge' },
    { id: 'ghete', svg: BOOT_SVG, label: 'Ghetuță' },
    { id: 'cana', svg: CUP_SVG, label: 'Cană' },
    { id: 'cub', svg: BLOCK_SVG, label: 'Cub' },
    { id: 'morcov', svg: CARROT_SVG, label: 'Morcov' },
];

const event: CaineEvent = {
    id: 'caine-minge',
    animal: 'caine',
    title: 'Găsește mingea cățelului',
    author: 'Numele tău',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="caine-event caine-row">
        ${SCENE}
        <div class="caine-dog">${DOG_SVG}</div>
        <div class="caine-items">
          ${shuffle(ITEMS)
            .map((i) => `<div class="caine-item" data-id="${i.id}" aria-label="${i.label}">${i.svg}</div>`)
            .join('')}
        </div>
      </div>`;

        const dog = ctx.container.querySelector<HTMLElement>('.caine-dog')!;
        const ball = ctx.container.querySelector<HTMLElement>('[data-id="minge"]')!;
        let mistakes = 0;
        let done = false;

        /** Obiectul e „peste” cățel dacă centrul lui e aproape de cățel (toleranță mare). */
        function overDog(item: HTMLElement): boolean {
            const a = item.getBoundingClientRect();
            const d = dog.getBoundingClientRect();
            const x = a.left + a.width / 2;
            const y = a.top + a.height / 2;
            return x > d.left - 40 && x < d.right + 40 && y > d.top - 40 && y < d.bottom + 40;
        }

        ctx.speak('Cățelul și-a pierdut mingea! Găsește mingea și du-o la cățel.');

        // Dacă nu se întâmplă nimic, mingea „sare” ca să fie găsită.
        const hint = setInterval(() => {
            if (done || !ctx.container.isConnected) clearInterval(hint);
            else replay(ball, 'pop');
        }, 9000);

        ctx.container.querySelectorAll<HTMLElement>('.caine-item').forEach((item) => {
            let startX = 0;
            let startY = 0;
            let dx = 0; // cât s-a mutat obiectul față de locul lui
            let dy = 0;
            let held = false;
            let moved = false;

            const goBack = () => {
                dx = dy = 0;
                item.style.transform = '';
            };

            /** Obiectul zboară la cățel și se micșorează. */
            const flyToDog = () => {
                const a = item.getBoundingClientRect();
                const d = dog.getBoundingClientRect();
                dx += d.left + d.width / 2 - (a.left + a.width / 2);
                dy += d.top + d.height / 2 - (a.top + a.height / 2);
                item.style.transform = `translate(${dx}px, ${dy}px) scale(0.5)`;
            };

            /** Cățelul primește obiectul: mingea îl face fericit, restul nu. */
            const giveToDog = () => {
                if (item === ball) {
                    done = true;
                    flyToDog();
                    dog.classList.add('happy'); // dă din coadă și sare
                    ctx.speak('Bravo! Cățelul și-a găsit mingea!');
                    setTimeout(() => ctx.finish(starsFor(mistakes)), 2800);
                } else {
                    mistakes++;
                    replay(item, 'shake');
                    goBack();
                    ctx.speak('Asta nu e mingea. Caută mingea!');
                }
            };

            item.addEventListener('pointerdown', (e) => {
                if (done) return;
                held = true;
                moved = false;
                startX = e.clientX;
                startY = e.clientY;
                item.setPointerCapture(e.pointerId);
                item.classList.add('drag');
            });

            item.addEventListener('pointermove', (e) => {
                if (!held) return;
                dx = e.clientX - startX;
                dy = e.clientY - startY;
                if (Math.hypot(dx, dy) > 12) moved = true;
                item.style.transform = `translate(${dx}px, ${dy}px) scale(1.1)`;
            });

            item.addEventListener('pointerup', () => {
                if (!held) return;
                held = false;
                item.classList.remove('drag');
                // Atingere simplă sau tras până la cățel = îl dăm cățelului. Altfel se întoarce.
                if (!moved || overDog(item)) giveToDog();
                else goBack();
            });

            item.addEventListener('pointercancel', () => {
                held = false;
                item.classList.remove('drag');
                goBack();
            });
        });
    },
};

export default event;