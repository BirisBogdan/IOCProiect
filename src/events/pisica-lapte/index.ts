import '../pisica.css';
import { BOWL_SVG, JUICE_SVG, KETCHUP_SVG, MILK_SVG, ROOM, catSvg } from '../pisica-svg';
import {
    flyTo,
    idleHint,
    makeDraggable,
    purr,
    replay,
    resetPos,
    shuffle,
    starsFor,
    type PisicaEvent,
} from '../pisica-utils';

// „Îi dăm lapte pisicii”: copilul alege sticla cu lapte (nu sucul sau ketchup-ul)
// și o trage peste bol (sau doar o atinge). De 3 ori, până se umple bolul.

const POURS = 3;

const DRINKS = [
    { id: 'lapte', svg: MILK_SVG, label: 'Lapte' },
    { id: 'suc', svg: JUICE_SVG, label: 'Suc de portocale' },
    { id: 'ketchup', svg: KETCHUP_SVG, label: 'Ketchup' },
];

const event: PisicaEvent = {
    id: 'pisica-lapte',
    animal: 'pisica',
    title: 'Îi dăm lapte pisicii',
    author: 'Buruian Bogdan',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="pisica-event pisica-row pisica-lapte">
        ${ROOM}
        <div class="pisica-cat">${catSvg()}</div>
        <div class="pisica-bowl-wrap">
          <div class="pisica-stream"></div>
          <div class="pisica-bowl">${BOWL_SVG}</div>
        </div>
        <div class="pisica-items pisica-col">
          ${shuffle(DRINKS)
              .map((d) => `<div class="pisica-item" data-id="${d.id}" aria-label="${d.label}">${d.svg}</div>`)
              .join('')}
        </div>
      </div>`;

        const cat = ctx.container.querySelector<HTMLElement>('.pisica-cat')!;
        const bowl = ctx.container.querySelector<HTMLElement>('.pisica-bowl')!;
        const stream = ctx.container.querySelector<HTMLElement>('.pisica-stream')!;
        const milk = ctx.container.querySelector<HTMLElement>('[data-id="lapte"]')!;
        let poured = 0;
        let mistakes = 0;
        let busy = false;
        let done = false;

        ctx.speak('Pisicuței îi este sete! Găsește laptele și toarnă-l în bol.');

        const hint = idleHint(ctx.container, 9000, () => {
            replay(milk, 'pisica-pop');
            ctx.speak(poured === 0 ? 'Unde e laptele? Atinge sticla cu lapte!' : 'Mai toarnă lapte în bol!');
        });

        /** Sticla zboară deasupra bolului, se înclină și laptele curge. */
        function pour(): void {
            busy = true;
            flyTo(milk, bowl, 0.8, -bowl.offsetHeight * 1.1);
            window.setTimeout(() => {
                milk.classList.add('pour');
                replay(stream, 'on');
            }, 450);
            window.setTimeout(() => {
                poured++;
                bowl.style.setProperty('--level', String(poured / POURS));
            }, 800);
            window.setTimeout(() => {
                milk.classList.remove('pour');
                resetPos(milk);
                if (poured < POURS) {
                    busy = false;
                    ctx.speak(poured === 1 ? 'Bravo! Mai toarnă puțin!' : 'Foarte bine! Încă o dată!');
                } else {
                    drink();
                }
            }, 1600);
        }

        /** Bolul e plin: pisica bea laptele, apoi e fericită și toarce. */
        function drink(): void {
            done = true;
            hint.stop();
            ctx.speak('Bolul e plin! Uite cum bea pisicuța laptele.');
            // Pisica se apropie de bol și linge laptele, care scade încet.
            const c = cat.getBoundingClientRect();
            const b = bowl.getBoundingClientRect();
            cat.style.transition = 'translate 0.8s';
            cat.style.translate = `${b.left - c.right + c.width * 0.25}px 0`; // „translate” nu se bate cu săritura (transform)
            window.setTimeout(() => cat.classList.add('lapping'), 800);
            [0.66, 0.33, 0.1].forEach((level, i) =>
                window.setTimeout(() => bowl.style.setProperty('--level', String(level)), 1300 + i * 600),
            );
            window.setTimeout(() => {
                cat.classList.remove('lapping');
                cat.classList.add('happy', 'purring');
                purr();
                ctx.speak('Bravo! Pisicuța a băut laptele și toarce de bucurie!');
            }, 3400);
            window.setTimeout(() => ctx.finish(starsFor(mistakes)), 6400);
        }

        ctx.container.querySelectorAll<HTMLElement>('.pisica-item').forEach((item) => {
            makeDraggable(
                item,
                () => bowl,
                () => {
                    hint.poke();
                    if (item === milk) {
                        pour();
                    } else {
                        mistakes++;
                        resetPos(item);
                        replay(item, 'pisica-shake');
                        ctx.speak('Pisicuța nu bea asta. Pisicuța vrea lapte!');
                    }
                },
                () => busy || done,
            );
        });
    },
};

export default event;
