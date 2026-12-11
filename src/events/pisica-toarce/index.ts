import '../pisica.css';
import { ROOM, catSvg } from '../pisica-svg';
import { idleHint, purr, replay, shuffle, spawnHeart, starsFor, type PisicaEvent } from '../pisica-utils';

// „Pisica toarce”: întâi copilul mângâie pisica (plimbă degetul pe ea sau o atinge)
// până când toarce. Apoi recunoaște pisica fericită, care toarce, lângă una supărată (de 2 ori).

const PET_NEEDED = 1200; // cât trebuie „mângâiată” (pixeli de mișcare; o atingere = 250)
const ROUNDS = 2;

const event: PisicaEvent = {
    id: 'pisica-toarce',
    animal: 'pisica',
    title: 'O mângâiem și recunoaștem când toarce',
    author: 'Buruian Bogdan',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="pisica-event">
        ${ROOM}
        <div class="pisica-pet-area">
          <div class="pisica-cat">${catSvg()}</div>
        </div>
      </div>`;

        const stage = ctx.container.querySelector<HTMLElement>('.pisica-event')!;
        let mistakes = 0;

        // ---------- Partea 1: mângâiem pisica ----------

        const area = ctx.container.querySelector<HTMLElement>('.pisica-pet-area')!;
        const cat = area.querySelector<HTMLElement>('.pisica-cat')!;
        let petted = 0;
        let sinceHeart = 0;
        let held = false;
        let lastX = 0;
        let lastY = 0;
        let purring = false;

        const heartAt = (e: PointerEvent) => {
            const s = stage.getBoundingClientRect();
            spawnHeart(stage, e.clientX - s.left, e.clientY - s.top);
        };

        function pet(amount: number, e: PointerEvent): void {
            petted += amount;
            sinceHeart += amount;
            hint.poke();
            if (sinceHeart >= 150) {
                sinceHeart = 0;
                heartAt(e);
            }
            if (petted >= PET_NEEDED / 2 && !cat.classList.contains('happy')) {
                cat.classList.add('happy'); // închide ochii de plăcere
                ctx.speak('Îi place! Mai mângâi-o!');
            }
            if (petted >= PET_NEEDED) startPurr();
        }

        function startPurr(): void {
            purring = true;
            held = false;
            cat.classList.add('purring');
            purr(3);
            ctx.speak('Auzi? Pisicuța toarce! Când toarce, înseamnă că e fericită.');
            window.setTimeout(() => {
                if (ctx.container.isConnected) recognize(1);
            }, 5000);
        }

        const hint = idleHint(ctx.container, 8000, () => {
            if (purring) return;
            replay(cat, 'pisica-pop');
            ctx.speak('Plimbă degetul pe blana pisicuței, ca s-o mângâi!');
        });

        area.addEventListener('pointerdown', (e) => {
            if (purring) return;
            held = true;
            lastX = e.clientX;
            lastY = e.clientY;
            area.setPointerCapture(e.pointerId);
            heartAt(e);
            pet(250, e);
        });
        area.addEventListener('pointermove', (e) => {
            if (!held || purring) return;
            const d = Math.hypot(e.clientX - lastX, e.clientY - lastY);
            lastX = e.clientX;
            lastY = e.clientY;
            pet(Math.min(d, 60), e);
        });
        const release = () => (held = false);
        area.addEventListener('pointerup', release);
        area.addEventListener('pointercancel', release);

        ctx.speak('Pisicuța vrea să fie mângâiată. Plimbă degetul pe blana ei!');

        // ---------- Partea 2: care pisică toarce? ----------

        function recognize(round: number): void {
            hint.stop();
            const choices = shuffle([
                { happy: true, html: `<div class="pisica-cat happy purring">${catSvg()}</div>` },
                { happy: false, html: `<div class="pisica-cat">${catSvg('grumpy')}</div>` },
            ]);
            stage.innerHTML = `
        ${ROOM}
        <div class="pisica-items">
          ${choices
              .map(
                  (c, i) =>
                      `<button class="pisica-choice" data-i="${i}" aria-label="${c.happy ? 'Pisica fericită' : 'Pisica supărată'}">${c.html}</button>`,
              )
              .join('')}
        </div>`;
            // Pisica fericită nu mai sare, doar toarce.
            stage.querySelectorAll<HTMLElement>('.pisica-cat.happy').forEach((c) => (c.style.animation = 'none'));

            let answered = false;
            ctx.speak(
                round === 1
                    ? 'Uite două pisicuțe. Care pisicuță toarce și e fericită? Atinge-o!'
                    : 'Încă o dată! Care pisicuță e fericită?',
            );
            const roundHint = idleHint(ctx.container, 9000, () => {
                if (answered) return;
                purr(1.5);
                ctx.speak('Pisicuța fericită are ochii închiși și zâmbește.');
            });

            stage.querySelectorAll<HTMLButtonElement>('.pisica-choice').forEach((btn) => {
                btn.addEventListener('click', () => {
                    if (answered) return;
                    const choice = choices[Number(btn.dataset.i)];
                    roundHint.poke();
                    if (!choice.happy) {
                        mistakes++;
                        replay(btn, 'pisica-shake');
                        ctx.speak('Pisicuța asta e supărată. Caută pisicuța care toarce!');
                        return;
                    }
                    answered = true;
                    roundHint.stop();
                    btn.classList.add('correct');
                    replay(btn, 'pisica-pop');
                    purr(2);
                    const r = btn.getBoundingClientRect();
                    const s = stage.getBoundingClientRect();
                    for (let i = 0; i < 4; i++) {
                        window.setTimeout(
                            () =>
                                spawnHeart(
                                    stage,
                                    r.left - s.left + r.width * (0.2 + Math.random() * 0.6),
                                    r.top - s.top + r.height * 0.3,
                                ),
                            i * 180,
                        );
                    }
                    if (round < ROUNDS) {
                        ctx.speak('Bravo! Asta e pisicuța fericită!');
                        window.setTimeout(() => {
                            if (ctx.container.isConnected) recognize(round + 1);
                        }, 2500);
                    } else {
                        ctx.speak('Bravo! Știi când pisicuța e fericită: atunci când toarce!');
                        window.setTimeout(() => ctx.finish(starsFor(mistakes)), 3200);
                    }
                });
            });
        }
    },
};

export default event;
