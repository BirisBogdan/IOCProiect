import '../pisica.css';
import { R } from '../pisica-replici';
import { afterVoice, idleHint, say } from '../pisica-voce';
import { BASKET_SVG, BLANKET_SVG, CACTUS_SVG, PILLOW_SVG, ROCK_SVG, ROOM, catSvg } from '../pisica-svg';
import {
    flyTo,
    makeDraggable,
    purr,
    replay,
    resetPos,
    shuffle,
    starsFor,
    type PisicaEvent,
} from '../pisica-utils';

// „Pregătim un culcuș moale”: copilul pune în coș lucrurile moi (perna și pătura),
// nu piatra sau cactusul. La final pisica se culcă în coș și toarce.

interface Thing {
    id: string;
    svg: string;
    label: string;
    soft: boolean;
    hint: string; // ce spune vocea când e ales greșit
}

const THINGS: Thing[] = [
    { id: 'perna', svg: PILLOW_SVG, label: 'Pernă', soft: true, hint: '' },
    { id: 'patura', svg: BLANKET_SVG, label: 'Pătură', soft: true, hint: '' },
    { id: 'piatra', svg: ROCK_SVG, label: 'Piatră', soft: false, hint: R.culcusPiatra },
    { id: 'cactus', svg: CACTUS_SVG, label: 'Cactus', soft: false, hint: R.culcusCactus },
];
const SOFT = THINGS.filter((t) => t.soft).length;

const event: PisicaEvent = {
    id: 'pisica-culcus',
    animal: 'pisica',
    title: 'Pregătim un culcuș moale',
    author: 'Buruian Bogdan',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="pisica-event pisica-row pisica-culcus">
        ${ROOM}
        <div class="pisica-cat">${catSvg()}</div>
        <div class="pisica-basket">${BASKET_SVG}</div>
        <div class="pisica-items">
          ${shuffle(THINGS)
              .map((t) => `<div class="pisica-item" data-id="${t.id}" aria-label="${t.label}">${t.svg}</div>`)
              .join('')}
        </div>
      </div>`;

        const cat = ctx.container.querySelector<HTMLElement>('.pisica-cat')!;
        const basket = ctx.container.querySelector<HTMLElement>('.pisica-basket')!;
        let placed = 0;
        let mistakes = 0;
        let busy = false;
        let done = false;

        say(ctx, R.culcusStart, 'sad');

        const hint = idleHint(ctx.container, 9000, () => {
            const next = THINGS.find(
                (t) => t.soft && !ctx.container.querySelector(`[data-id="${t.id}"]`)!.classList.contains('used'),
            );
            if (next) replay(ctx.container.querySelector(`[data-id="${next.id}"]`)!, 'pisica-pop');
            say(ctx, R.culcusIndiciu);
        });

        /** Pisica intră în coș, se culcă și toarce. */
        function sleep(): void {
            done = true;
            hint.stop();
            say(ctx, R.culcusGata, 'happy');
            window.setTimeout(() => {
                const c = cat.getBoundingClientRect();
                const b = basket.getBoundingClientRect();
                cat.style.transform = `translate(${b.left + b.width / 2 - (c.left + c.width / 2)}px, ${
                    b.top - c.top
                }px) scale(0.5)`;
                cat.style.opacity = '0';
            }, 1800);
            afterVoice(ctx, 2800, () => {
                basket.classList.add('has-cat');
                basket.insertAdjacentHTML(
                    'beforeend',
                    '<span class="pisica-zzz">z</span><span class="pisica-zzz two">Z</span>',
                );
                purr(3);
                say(ctx, R.culcusToarce);
                afterVoice(ctx, 3500, () => ctx.finish(starsFor(mistakes)));
            });
        }

        ctx.container.querySelectorAll<HTMLElement>('.pisica-item').forEach((item) => {
            const thing = THINGS.find((t) => t.id === item.dataset.id)!;
            makeDraggable(
                item,
                () => basket,
                () => {
                    hint.poke();
                    if (!thing.soft) {
                        mistakes++;
                        resetPos(item);
                        replay(item, 'pisica-shake');
                        say(ctx, thing.hint);
                        return;
                    }
                    busy = true;
                    flyTo(item, basket, 0.4);
                    window.setTimeout(() => {
                        item.classList.add('used');
                        basket.classList.add(`has-${thing.id}`);
                        replay(basket, 'pisica-pop');
                        placed++;
                        busy = false;
                        if (placed < SOFT) say(ctx, R.culcusMoale);
                        else sleep();
                    }, 500);
                },
                () => busy || done || item.classList.contains('used'),
            );
        });
    },
};

export default event;
