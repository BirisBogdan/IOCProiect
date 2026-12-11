import '../pisica.css';
import { BRUSH_SVG, KNOT_SVG, ROOM, SPARKLE_SVG, catSvg } from '../pisica-svg';
import { idleHint, purr, replay, type PisicaEvent } from '../pisica-utils';

// „Periem pisica”: blana are noduri. Copilul pune degetul pe pisică și o „perie”
// (peria vine după deget). Fiecare nod atins dispare. Merge și doar cu atingeri.

// Unde sunt nodurile, în procente din desenul pisicii (pe cap, pe corp, pe lăbuțe).
const KNOTS: { x: number; y: number }[] = [
    { x: 36, y: 33 },
    { x: 66, y: 30 },
    { x: 33, y: 74 },
    { x: 68, y: 76 },
    { x: 50, y: 90 },
];

const event: PisicaEvent = {
    id: 'pisica-perie',
    animal: 'pisica',
    title: 'Periem blana pisicii',
    author: 'Buruian Bogdan',
    start(ctx) {
        ctx.container.innerHTML = `
      <div class="pisica-event pisica-perie">
        ${ROOM}
        <div class="pisica-brush-area">
          <div class="pisica-cat">${catSvg()}</div>
          ${KNOTS.map((k) => `<div class="pisica-knot" style="left:${k.x}%;top:${k.y}%">${KNOT_SVG}</div>`).join('')}
        </div>
        <div class="pisica-brush">${BRUSH_SVG}</div>
      </div>`;

        const stage = ctx.container.querySelector<HTMLElement>('.pisica-event')!;
        const area = ctx.container.querySelector<HTMLElement>('.pisica-brush-area')!;
        const cat = ctx.container.querySelector<HTMLElement>('.pisica-cat')!;
        const brush = ctx.container.querySelector<HTMLElement>('.pisica-brush')!;
        const knots = [...ctx.container.querySelectorAll<HTMLElement>('.pisica-knot')];
        let left = knots.length;
        let held = false;
        let done = false;

        /** Peria stă în dreapta, lângă pisică, cât nu o folosim. */
        function brushRest(): void {
            const s = stage.getBoundingClientRect();
            const a = area.getBoundingClientRect();
            brush.style.left = `${a.right - s.left + 20}px`;
            brush.style.top = `${a.bottom - s.top - a.height * 0.25}px`;
        }

        function brushAt(e: PointerEvent): void {
            const s = stage.getBoundingClientRect();
            brush.style.left = `${e.clientX - s.left}px`;
            brush.style.top = `${e.clientY - s.top}px`;
        }

        /** O steluță care sclipește acolo unde a fost nodul. */
        function sparkle(knot: HTMLElement): void {
            const s = document.createElement('div');
            s.className = 'pisica-sparkle';
            s.innerHTML = SPARKLE_SVG;
            s.style.left = knot.style.left;
            s.style.top = knot.style.top;
            area.append(s);
            window.setTimeout(() => s.remove(), 1000);
        }

        /** Nodurile aproape de deget dispar (toleranță mare). */
        function brushNear(e: PointerEvent): void {
            for (const knot of knots) {
                if (knot.classList.contains('gone')) continue;
                const r = knot.getBoundingClientRect();
                const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
                if (d < r.width * 0.9) clean(knot);
            }
        }

        function clean(knot: HTMLElement): void {
            knot.classList.add('gone');
            sparkle(knot);
            left--;
            hint.poke();
            if (left > 0) {
                const praise = ['Bravo!', 'Foarte bine!', 'Ce frumos!', 'Încă unul!'];
                ctx.speak(praise[(knots.length - left - 1) % praise.length]);
                return;
            }
            done = true;
            held = false;
            hint.stop();
            brush.classList.remove('held');
            brushRest();
            cat.classList.add('happy', 'purring');
            for (let i = 0; i < 6; i++) {
                window.setTimeout(() => {
                    const s = document.createElement('div');
                    s.className = 'pisica-sparkle';
                    s.innerHTML = SPARKLE_SVG;
                    s.style.left = `${15 + Math.random() * 70}%`;
                    s.style.top = `${15 + Math.random() * 75}%`;
                    area.append(s);
                    window.setTimeout(() => s.remove(), 1000);
                }, i * 220);
            }
            purr();
            ctx.speak('Bravo! Pisicuța are blana frumoasă și lucioasă! Uite cum toarce.');
            window.setTimeout(() => ctx.finish(3), 3800);
        }

        const hint = idleHint(ctx.container, 9000, () => {
            const next = knots.find((k) => !k.classList.contains('gone'));
            if (next) replay(next, 'pisica-pop');
            replay(brush, 'pisica-pop');
            ctx.speak('Pune degetul pe blana pisicuței și periaz-o!');
        });

        stage.addEventListener('pointerdown', (e) => {
            if (done) return;
            held = true;
            stage.setPointerCapture(e.pointerId);
            brush.classList.add('held');
            brushAt(e);
            brushNear(e);
            hint.poke();
        });

        stage.addEventListener('pointermove', (e) => {
            if (!held || done) return;
            brushAt(e);
            brushNear(e);
        });

        const release = () => {
            if (!held) return;
            held = false;
            brush.classList.remove('held');
            brushRest();
        };
        stage.addEventListener('pointerup', release);
        stage.addEventListener('pointercancel', release);

        // Așteptăm desenarea ca să știm unde e pisica pe ecran.
        requestAnimationFrame(brushRest);
        ctx.speak('Blana pisicuței s-a încâlcit! Pune degetul pe pisică și periaz-o, până dispar toate nodurile.');
    },
};

export default event;
