import '../caine.css';
import { DOG_FACE, TREE } from '../caine-svg';
import { replay, type CaineEvent } from '../caine-utils';

// „Ajută cățelul să ajungă acasă!”: copilul pune degetul pe cățel
// și îl trage pe drum, până la căsuță.

// Drumul are 3 benzi legate prin 2 coturi: jos spre dreapta, mijloc spre stânga, sus spre casă.
const ROUTE = 'M70 380 H420 C500 380 500 245 420 245 H200 C120 245 120 110 200 110 H620';
const STEPS = 160; // în câte puncte împărțim drumul
const TOLERANCE = 70; // cât de departe de drum poate fi degetul (în unități SVG): foarte generos
const LOOKAHEAD = 12; // cât poate avansa cățelul la o singură mișcare (nu poate tăia drumul)
const HOME_ZONE = 10; // aproape de casă = a ajuns (copilul nu nimerește capătul exact)

const FLOWERS = [
    [40, 330, '#ff7043'], [110, 440, '#ec407a'], [560, 330, '#ffffff'], [690, 400, '#ff7043'],
    [770, 330, '#ec407a'], [60, 40, '#ffffff'], [330, 180, '#ff7043'], [330, 310, '#ffffff'],
];

const event: CaineEvent = {
    id: 'caine-acasa',
    animal: 'caine',
    title: 'Ajută cățelul să ajungă acasă',
    author: 'Numele tău',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="caine-event caine-grass">
        <div class="caine-svg-stage">
          <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
            <g transform="translate(45 165)">${TREE}</g>
            <g transform="translate(620 290)">${TREE}</g>
            <g transform="translate(735 285)">${TREE}</g>
            ${FLOWERS.map(
            ([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffeb3b"/>`,
        ).join('')}
            <path class="caine-road" d="${ROUTE}"/>
            <path class="caine-road-dash" d="${ROUTE}"/>
            <path class="caine-trail-line" d="${ROUTE}"/>
            <g transform="translate(640 60)">
              <g class="caine-inner caine-house">
                <rect x="0" y="50" width="120" height="60" rx="6" fill="#ef9a9a" stroke="#c62828" stroke-width="5"/>
                <path d="M-10 55 L60 0 L130 55 Z" fill="#c62828" stroke="#8e0000" stroke-width="5" stroke-linejoin="round"/>
                <rect x="45" y="68" width="30" height="42" rx="4" fill="#6d4c41"/>
              </g>
            </g>
            <g class="caine-dog-token">
              <g class="caine-inner caine-dog-inner">
                <svg x="-60" y="-60" width="120" height="120" viewBox="0 0 200 200">${DOG_FACE}</svg>
              </g>
            </g>
          </svg>
        </div>
      </div>`;

        const svg = ctx.container.querySelector<SVGSVGElement>('svg')!;
        const road = svg.querySelector<SVGPathElement>('.caine-road')!;
        const trail = svg.querySelector<SVGPathElement>('.caine-trail-line')!;
        const token = svg.querySelector<SVGGElement>('.caine-dog-token')!;
        const dogInner = svg.querySelector('.caine-dog-inner')!;
        const house = svg.querySelector('.caine-house')!;

        // Drumul tăiat în puncte; „at” = al câtelea punct a ajuns cățelul.
        const length = road.getTotalLength();
        const pts = Array.from({ length: STEPS + 1 }, (_, i) => road.getPointAtLength((length * i) / STEPS));
        let at = 0;
        let dragging = false;
        let done = false;
        let hintTimer = 0;

        const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

        /** Degetul, transformat din coordonate de ecran în coordonatele desenului. */
        const toSvg = (e: PointerEvent) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());

        /** Mută cățelul și întinde urma verde până la el. */
        function show(): void {
            token.setAttribute('transform', `translate(${pts[at].x} ${pts[at].y})`);
            trail.style.strokeDasharray = `${(length * at) / STEPS} ${length}`;
        }

        /** Dacă stă prea mult, cățelul se clatină și vocea repetă. */
        function hint(): void {
            clearTimeout(hintTimer);
            hintTimer = window.setTimeout(() => {
                if (done || !ctx.container.isConnected) return;
                replay(dogInner, 'shake');
                ctx.speak('Pune degetul pe cățel și trage-l spre căsuță!');
                hint();
            }, 9000);
        }

        function arrive(): void {
            done = true;
            dragging = false;
            clearTimeout(hintTimer);
            at = STEPS;
            show();
            dogInner.classList.add('happy');
            house.classList.add('happy');
            ctx.speak('Bravo! Cățelul a ajuns acasă!');
            setTimeout(() => ctx.finish(3), 2800);
        }

        svg.addEventListener('pointerdown', (e) => {
            if (done) return;
            if (dist(toSvg(e), pts[at]) < TOLERANCE + 30) {
                dragging = true;
                svg.setPointerCapture(e.pointerId);
                clearTimeout(hintTimer);
            } else {
                replay(dogInner, 'shake'); // a atins în altă parte: cățelul arată unde e
            }
        });

        svg.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const finger = toSvg(e);
            // Cel mai apropiat punct de deget, dar doar puțin înaintea cățelului.
            let best = at;
            for (let i = at; i <= Math.min(STEPS, at + LOOKAHEAD); i++) {
                if (dist(finger, pts[i]) < dist(finger, pts[best])) best = i;
            }
            if (dist(finger, pts[best]) < TOLERANCE) {
                at = best;
                show();
                if (at >= STEPS - HOME_ZONE) arrive();
            }
        });

        const release = () => {
            dragging = false;
            if (!done) hint();
        };
        svg.addEventListener('pointerup', release);
        svg.addEventListener('pointercancel', release);

        show();
        ctx.speak('Ajută cățelul să ajungă acasă! Pune degetul pe cățel și trage-l pe drum până la căsuță.');
        hint();
    },
};

export default event;