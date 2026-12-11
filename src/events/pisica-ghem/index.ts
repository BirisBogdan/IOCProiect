import '../pisica.css';
import { ROOM, YARN_SVG, catSvg } from '../pisica-svg';
import { idleHint, purr, replay, type PisicaEvent } from '../pisica-utils';

// „Ne jucăm cu ghemul”: copilul atinge ghemul de lână, ghemul se rostogolește
// în alt loc și pisica sare după el. La a 4-a atingere pisica prinde ghemul.

// Locurile prin care sare ghemul (procente din scenă), departe unul de altul.
const SPOTS: { x: number; y: number }[] = [
    { x: 72, y: 62 },
    { x: 28, y: 40 },
    { x: 80, y: 32 },
    { x: 40, y: 66 },
    { x: 62, y: 42 },
];
const ROUNDS = 4;

const event: PisicaEvent = {
    id: 'pisica-ghem',
    animal: 'pisica',
    title: 'Ne jucăm cu ghemul de lână',
    author: 'Buruian Bogdan',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="pisica-event pisica-ghem-stage">
        ${ROOM}
        <div class="pisica-cat pisica-ghem-cat" style="left:22%">${catSvg()}</div>
        <button class="pisica-yarn" aria-label="Ghemul de lână"
                style="left:${SPOTS[0].x}%;top:${SPOTS[0].y}%">${YARN_SVG}</button>
        <div class="pisica-progress" style="position:absolute;top:4%;left:50%;translate:-50% 0">
          ${'<span></span>'.repeat(ROUNDS)}
        </div>
      </div>`;

        const cat = ctx.container.querySelector<HTMLElement>('.pisica-ghem-cat')!;
        const yarn = ctx.container.querySelector<HTMLButtonElement>('.pisica-yarn')!;
        const dots = ctx.container.querySelectorAll('.pisica-progress span');
        let catches = 0;
        let spot = 0;
        let busy = false;

        /** Pisica aleargă lângă ghem, cu fața spre el. */
        function chase(x: number): void {
            const from = parseFloat(cat.style.left);
            const to = Math.min(86, Math.max(14, x + (x > from ? -14 : 14)));
            cat.classList.toggle('flip', to < from);
            cat.style.left = `${to}%`;
            replay(cat, 'pounce');
        }

        const hint = idleHint(ctx.container, 7000, () => {
            replay(yarn, 'pisica-pop');
            ctx.speak('Atinge ghemul de lână!');
        });

        yarn.addEventListener('click', () => {
            if (busy || catches >= ROUNDS) return;
            busy = true;
            hint.poke();
            catches++;
            dots[catches - 1].classList.add('on');

            if (catches < ROUNDS) {
                spot = (spot + 1) % SPOTS.length;
                const next = SPOTS[spot];
                yarn.style.left = `${next.x}%`;
                yarn.style.top = `${next.y}%`;
                replay(yarn, 'roll');
                window.setTimeout(() => chase(next.x), 250);
                const praise = ['Hop! Pisicuța aleargă după ghem!', 'Bravo! Încă o dată!', 'Ce repede e pisicuța!'];
                ctx.speak(praise[catches - 1]);
                window.setTimeout(() => (busy = false), 1000);
                return;
            }

            // Ultima atingere: ghemul se oprește lângă pisică și pisica îl prinde.
            hint.stop();
            const catX = parseFloat(cat.style.left);
            const x = catX > 50 ? catX - 12 : catX + 12;
            yarn.style.left = `${x}%`;
            yarn.style.top = '78%';
            replay(yarn, 'roll');
            cat.classList.toggle('flip', x < catX);
            window.setTimeout(() => {
                replay(cat, 'pounce');
                cat.classList.add('happy', 'purring');
                purr();
                ctx.speak('Bravo! Pisicuța a prins ghemul! S-a distrat de minune cu tine!');
            }, 800);
            window.setTimeout(() => ctx.finish(3), 4200);
        });

        ctx.speak('Pisicuța vrea să se joace! Atinge ghemul de lână ca să-l rostogolești.');
    },
};

export default event;
