import '../hamster.css';
import {
  OBSTACLE_ACORN_SVG,
  OBSTACLE_BALL_SVG,
  OBSTACLE_CAP_SVG,
  SEED_SVG,
  SUNFLOWER_BOWL_SVG,
  WHEEL_DECOR_SVG,
  hamsterSvg,
} from '../hamster-svg';
import {
  idleHint,
  playBoing,
  playMunch,
  playSqueak,
  playWinFanfare,
  replay,
  type HamsterEvent,
} from '../hamster-utils';

// „Tunelul hamsterului” (T32): labirint ușor cu tuburi colorate de hamster, gândit special
// pentru copii de 3–4 ani.
//
// Copilul poate atinge următorul tunel/sămânță SAU poate trage hamsterul spre el.
// La fiecare bifurcație sunt doar 2 variante: un tunel cu firimituri aurii spre sămânță
// și un capăt scurt blocat amuzant (capac / ghindă / ghem). Greșelile nu penalizează:
// obstacolul se clatină, vocea dă un indiciu blând, iar drumul bun strălucește mai tare.

type ObstacleKind = 'cap' | 'acorn' | 'ball';

interface MazeNode {
  id: string;
  x: number;
  y: number;
  kind: 'start' | 'seed' | 'goal' | 'dead';
  step?: number; // 0 = start, 1..3 = semințe intermediare, 4 = bolul final
  obstacle?: ObstacleKind;
  obstacleHint?: string;
}

interface MazeEdge {
  id: string;
  from: string;
  to: string;
  d: string;
  color: string;
  open: boolean; // true = pe drumul principal (are firimituri aurii)
}

interface MazeLayout {
  nodes: MazeNode[];
  edges: MazeEdge[];
  wheelPos: { x: number; y: number };
}

const OBSTACLE_ART: Record<ObstacleKind, string> = {
  cap: OBSTACLE_CAP_SVG,
  acorn: OBSTACLE_ACORN_SVG,
  ball: OBSTACLE_BALL_SVG,
};

const LAYOUTS: MazeLayout[] = [
  {
    wheelPos: { x: 805, y: 405 },
    nodes: [
      { id: 'n0', x: 125, y: 420, kind: 'start', step: 0 },
      { id: 'n1', x: 275, y: 255, kind: 'seed', step: 1 },
      { id: 'd1', x: 195, y: 120, kind: 'dead', obstacle: 'cap', obstacleHint: 'Hopa, tunelul acesta are capac! Hai pe tunelul cu semințe!' },
      { id: 'n2', x: 480, y: 415, kind: 'seed', step: 2 },
      { id: 'd2', x: 675, y: 455, kind: 'dead', obstacle: 'ball', obstacleHint: 'Aici e blocat de un ghem pufos! Încearcă celălalt tunel!' },
      { id: 'n3', x: 615, y: 200, kind: 'seed', step: 3 },
      { id: 'd3', x: 430, y: 135, kind: 'dead', obstacle: 'acorn', obstacleHint: 'Oops, o ghindă mare a blocat tunelul! Hai spre bolul cu semințe!' },
      { id: 'n4', x: 825, y: 275, kind: 'goal', step: 4 },
    ],
    edges: [
      { id: 'e01', from: 'n0', to: 'n1', d: 'M125 420 C125 305 195 255 275 255', color: '#4fc3f7', open: true },
      { id: 'e1d1', from: 'n1', to: 'd1', d: 'M275 255 C250 190 225 155 195 120', color: '#ce93d8', open: false },
      { id: 'e12', from: 'n1', to: 'n2', d: 'M275 255 C365 255 385 415 480 415', color: '#ffd54f', open: true },
      { id: 'e2d2', from: 'n2', to: 'd2', d: 'M480 415 C555 415 615 455 675 455', color: '#f48fb1', open: false },
      { id: 'e23', from: 'n2', to: 'n3', d: 'M480 415 C515 315 545 200 615 200', color: '#81c784', open: true },
      { id: 'e3d3', from: 'n3', to: 'd3', d: 'M615 200 C545 190 490 150 430 135', color: '#ffb74d', open: false },
      { id: 'e34', from: 'n3', to: 'n4', d: 'M615 200 C725 200 735 275 825 275', color: '#ff8a65', open: true },
    ],
  },
  {
    wheelPos: { x: 805, y: 82 },
    nodes: [
      { id: 'n0', x: 125, y: 175, kind: 'start', step: 0 },
      { id: 'n1', x: 275, y: 345, kind: 'seed', step: 1 },
      { id: 'd1', x: 190, y: 465, kind: 'dead', obstacle: 'acorn', obstacleHint: 'Oops, o ghindă mare a blocat tunelul! Hai pe celălalt!' },
      { id: 'n2', x: 480, y: 190, kind: 'seed', step: 2 },
      { id: 'd2', x: 665, y: 135, kind: 'dead', obstacle: 'cap', obstacleHint: 'Hopa, tunelul acesta e închis cu capac! Încearcă celălalt tunel!' },
      { id: 'n3', x: 610, y: 395, kind: 'seed', step: 3 },
      { id: 'd3', x: 425, y: 455, kind: 'dead', obstacle: 'ball', obstacleHint: 'Aici s-a ascuns un ghem roz! Hai spre bolul cu semințe!' },
      { id: 'n4', x: 825, y: 295, kind: 'goal', step: 4 },
    ],
    edges: [
      { id: 'e01', from: 'n0', to: 'n1', d: 'M125 175 C125 290 195 345 275 345', color: '#4fc3f7', open: true },
      { id: 'e1d1', from: 'n1', to: 'd1', d: 'M275 345 C245 405 220 435 190 465', color: '#ffb74d', open: false },
      { id: 'e12', from: 'n1', to: 'n2', d: 'M275 345 C365 345 385 190 480 190', color: '#ffd54f', open: true },
      { id: 'e2d2', from: 'n2', to: 'd2', d: 'M480 190 C550 180 605 145 665 135', color: '#ce93d8', open: false },
      { id: 'e23', from: 'n2', to: 'n3', d: 'M480 190 C515 290 540 395 610 395', color: '#81c784', open: true },
      { id: 'e3d3', from: 'n3', to: 'd3', d: 'M610 395 C540 405 485 440 425 455', color: '#f48fb1', open: false },
      { id: 'e34', from: 'n3', to: 'n4', d: 'M610 395 C725 395 735 295 825 295', color: '#ff8a65', open: true },
    ],
  },
];

const TOTAL_STEPS = 4;

const PRAISE_BY_STEP = [
  '',
  'Bravo! Ai găsit prima sămânță! Mergem mai departe!',
  'Foarte bine! Încă puțin prin tunel!',
  'Super! Aproape ai ajuns la bolul cu semințe!',
];

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

const event: HamsterEvent = {
  id: 'hamster-labirint',
  animal: 'hamster',
  title: 'Tunelul hamsterului',
  author: 'Darius',
  start(ctx) {
    const layout = LAYOUTS[Math.floor(Math.random() * LAYOUTS.length)];
    const nodeById = new Map(layout.nodes.map((n) => [n.id, n]));
    const startNode = nodeById.get('n0')!;

    const renderTube = (e: MazeEdge) => `
      <g class="hamster-tube" data-edge="${e.id}">
        <path class="hamster-tube-shadow" d="${e.d}" transform="translate(0 7)" />
        <path class="hamster-tube-outer" d="${e.d}" stroke="${e.color}" />
        <path class="hamster-tube-inner" d="${e.d}" />
        <path class="hamster-tube-gloss" d="${e.d}" />
        ${e.open ? `<path class="hamster-tube-crumbs" d="${e.d}" />` : ''}
        <path class="hamster-tube-visited" data-visited="${e.id}" d="${e.d}" style="opacity:0" />
        <path class="hamster-tube-hit" data-hit-edge="${e.id}" d="${e.d}" />
      </g>`;

    const renderNode = (n: MazeNode) => {
      if (n.kind === 'start') {
        return `
          <g transform="translate(${n.x} ${n.y})">
            <circle r="48" fill="#e1f5fe" stroke="#0288d1" stroke-width="6" />
            <circle r="35" fill="#b3e5fc" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 8" />
          </g>`;
      }
      if (n.kind === 'seed') {
        return `
          <g class="hamster-node-group locked" data-node="${n.id}" transform="translate(${n.x} ${n.y})" role="button" aria-label="Sămânță în tunel">
            <circle class="hamster-node-halo" r="56" />
            <g class="hamster-node-body">
              <circle r="40" fill="#fffde7" stroke="#ffb300" stroke-width="5" />
              <g class="hamster-seed-art">
                <svg x="-34" y="-34" width="68" height="68" viewBox="0 0 80 80">${SEED_SVG}</svg>
              </g>
            </g>
            <circle class="hamster-node-hit" r="66" />
          </g>`;
      }
      if (n.kind === 'goal') {
        return `
          <g class="hamster-node-group locked" data-node="${n.id}" transform="translate(${n.x} ${n.y})" role="button" aria-label="Bolul cu semințe">
            <circle class="hamster-node-halo" r="78" />
            <g class="hamster-node-body">
              <svg x="-74" y="-76" width="148" height="148" viewBox="0 0 160 160">${SUNFLOWER_BOWL_SVG}</svg>
            </g>
            <circle class="hamster-node-hit" r="82" />
          </g>`;
      }
      // Capăt blocat amuzant
      const art = OBSTACLE_ART[n.obstacle ?? 'cap'];
      return `
        <g class="hamster-node-group locked" data-node="${n.id}" transform="translate(${n.x} ${n.y})" role="button" aria-label="Tunel blocat">
          <g class="hamster-node-body">
            <svg x="-48" y="-48" width="96" height="96" viewBox="0 0 110 110">${art}</svg>
          </g>
          <circle class="hamster-node-hit" r="60" />
        </g>`;
    };

    ctx.container.innerHTML = `
      <div class="hamster-event">
        <div class="hamster-progress" aria-label="Progres semințe">
          ${Array.from({ length: TOTAL_STEPS }, () => `<span class="hamster-progress-dot">${SEED_SVG}</span>`).join('')}
        </div>
        <div class="hamster-maze-wrap">
          <svg class="hamster-maze-svg" viewBox="0 0 960 560" xmlns="http://www.w3.org/2000/svg">
            <!-- Decor discret: rotița hamsterului și fire de iarbă -->
            <g transform="translate(${layout.wheelPos.x} ${layout.wheelPos.y})">${WHEEL_DECOR_SVG}</g>
            <g opacity="0.45" stroke="#8bc34a" stroke-width="5" stroke-linecap="round" fill="none">
              <path d="M58 505 Q64 480 56 465 M72 505 Q78 484 86 472" />
              <path d="M878 510 Q882 486 872 470 M892 510 Q900 490 908 476" />
              <path d="M350 515 Q354 495 346 482 M364 515 Q372 496 380 486" />
            </g>

            <!-- Tuneluri -->
            ${layout.edges.map(renderTube).join('')}

            <!-- Noduri (start, semințe, obstacole, bol final) -->
            ${layout.nodes.map(renderNode).join('')}

            <!-- Hamsterul -->
            <g class="hamster-token" transform="translate(${startNode.x} ${startNode.y})">
              <g class="hamster-token-inner">
                <svg x="-56" y="-58" width="112" height="112" viewBox="0 0 160 160">${hamsterSvg()}</svg>
              </g>
            </g>
          </svg>
        </div>
      </div>
    `;

    const svg = ctx.container.querySelector<SVGSVGElement>('.hamster-maze-svg')!;
    const token = svg.querySelector<SVGGElement>('.hamster-token')!;
    const tokenInner = svg.querySelector<SVGGElement>('.hamster-token-inner')!;
    const progressDots = [...ctx.container.querySelectorAll<HTMLElement>('.hamster-progress-dot')];

    let currentNodeId = 'n0';
    let currentStep = 0;
    let busy = false;
    let finished = false;
    let dragging = false;

    const toSvgPoint = (e: PointerEvent) =>
      new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());

    /** Muchiile accesibile din poziția curentă a hamsterului. */
    function outgoingEdges(): MazeEdge[] {
      return layout.edges.filter((e) => e.from === currentNodeId);
    }

    /** Următoarea muchie bună de pe drumul principal. */
    function nextOpenEdge(): MazeEdge | undefined {
      return outgoingEdges().find((e) => e.open);
    }

    function setHamsterPos(x: number, y: number): void {
      token.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    }

    /** Actualizează ce noduri/tuburi pulsează și pot fi atinse acum. */
    function refreshInteractive(strongHint = false): void {
      const outs = outgoingEdges();
      const reachableIds = new Set(outs.map((e) => e.to));
      const openEdge = nextOpenEdge();

      svg.querySelectorAll<SVGGElement>('.hamster-node-group').forEach((el) => {
        const id = el.dataset.node!;
        const isReachable = reachableIds.has(id);
        const isOpenNext = openEdge?.to === id;
        el.classList.toggle('locked', !isReachable);
        el.classList.toggle('reachable', isOpenNext);
        el.classList.toggle('hint-strong', strongHint && isOpenNext);
      });

      svg.querySelectorAll<SVGPathElement>('.hamster-tube-hit').forEach((hit) => {
        const edgeId = hit.dataset.hitEdge!;
        const isOut = outs.some((e) => e.id === edgeId);
        hit.classList.toggle('disabled', !isOut);
      });
    }

    /** Animează hamsterul lin de-a lungul unei muchii SVG între fractiile `fromT` și `toT`. */
    function animateAlongEdge(
      edge: MazeEdge,
      fromT: number,
      toT: number,
      durationMs: number,
      onComplete: () => void,
    ): void {
      const pathEl = svg.querySelector<SVGPathElement>(`[data-edge="${edge.id}"] .hamster-tube-outer`)!;
      const total = pathEl.getTotalLength();
      const startTime = performance.now();
      tokenInner.classList.add('scurry');

      function frame(now: number): void {
        if (!ctx.container.isConnected) return;
        const raw = Math.min(1, (now - startTime) / durationMs);
        const eased = easeInOutQuad(raw);
        const t = fromT + (toT - fromT) * eased;
        const pt = pathEl.getPointAtLength(total * t);
        setHamsterPos(pt.x, pt.y);
        if (raw < 1) {
          window.requestAnimationFrame(frame);
        } else {
          tokenInner.classList.remove('scurry');
          onComplete();
        }
      }

      window.requestAnimationFrame(frame);
    }

    const hint = idleHint(ctx.container, 7500, () => {
      if (busy || finished) return;
      refreshInteractive(true);
      const next = nextOpenEdge();
      if (next && nodeById.get(next.to)?.kind === 'goal') {
        ctx.speak('Atinge bolul cu semințe ca să ajungă hamsterul!');
      } else {
        ctx.speak('Atinge sămânța care strălucește ca să meargă hamsterul prin tunel!');
      }
    });

    /** Hamsterul avansează pe o muchie deschisă spre următoarea sămânță sau bolul final. */
    function moveAlongOpen(edge: MazeEdge): void {
      if (busy || finished) return;
      busy = true;
      dragging = false;
      token.classList.remove('dragging');
      hint.poke();

      animateAlongEdge(edge, 0, 1, 560, () => {
        if (!ctx.container.isConnected) return;
        const dest = nodeById.get(edge.to)!;
        currentNodeId = dest.id;
        currentStep = dest.step ?? currentStep + 1;

        // Marcăm tubul parcurs cu verde vesel
        const visitedPath = svg.querySelector<SVGPathElement>(`[data-visited="${edge.id}"]`);
        if (visitedPath) visitedPath.style.opacity = '1';

        // Marcăm sămânța colectată și bara de progres
        const destEl = svg.querySelector<SVGGElement>(`[data-node="${dest.id}"]`);
        if (dest.kind === 'seed' && destEl) {
          destEl.classList.add('collected');
          replay(destEl, 'pop');
        }
        if (progressDots[currentStep - 1]) {
          progressDots[currentStep - 1].classList.add('on');
        }

        if (dest.kind === 'goal') {
          finished = true;
          hint.stop();
          refreshInteractive(false);
          if (destEl) replay(destEl, 'pop');
          tokenInner.classList.add('happy');
          playWinFanfare();
          ctx.speak('Ura! Hamsterul a ajuns la bolul cu semințe! Foarte bine!');
          window.setTimeout(() => {
            if (ctx.container.isConnected) ctx.finish(3);
          }, 2700);
          return;
        }

        playMunch();
        replay(tokenInner, 'munch');
        busy = false;
        refreshInteractive(false);
        const msg = PRAISE_BY_STEP[currentStep] ?? 'Foarte bine! Mai departe!';
        ctx.speak(msg);
        hint.poke();
      });
    }

    /** Hamsterul intră puțin pe un tunel blocat, face „boing” și se întoarce zâmbitor. */
    function bonkDeadEnd(edge: MazeEdge): void {
      if (busy || finished) return;
      busy = true;
      dragging = false;
      token.classList.remove('dragging');
      hint.poke();

      const deadNode = nodeById.get(edge.to)!;
      const deadEl = svg.querySelector<SVGGElement>(`[data-node="${deadNode.id}"]`);

      animateAlongEdge(edge, 0, 0.58, 300, () => {
        if (!ctx.container.isConnected) return;
        playBoing();
        replay(tokenInner, 'bonk');
        if (deadEl) replay(deadEl, 'shake');
        ctx.speak(deadNode.obstacleHint ?? 'Aici e blocat! Încearcă celălalt tunel!');

        window.setTimeout(() => {
          if (!ctx.container.isConnected) return;
          animateAlongEdge(edge, 0.58, 0, 320, () => {
            if (!ctx.container.isConnected) return;
            busy = false;
            refreshInteractive(true); // evidențiem mai clar tunelul deschis!
            hint.poke();
          });
        }, 280);
      });
    }

    function handleChoice(targetNodeId: string): void {
      if (busy || finished) return;
      const edge = outgoingEdges().find((e) => e.to === targetNodeId);
      if (!edge) {
        // A atins un nod prea departe: încurajăm blând și aprindem indiciul
        playSqueak();
        replay(tokenInner, 'munch');
        refreshInteractive(true);
        return;
      }
      if (edge.open) moveAlongOpen(edge);
      else bonkDeadEnd(edge);
    }

    // 1) Atingere pe noduri (semințe, bol, capete blocate)
    svg.querySelectorAll<SVGGElement>('.hamster-node-group').forEach((el) => {
      el.addEventListener('click', () => handleChoice(el.dataset.node!));
    });

    // 2) Atingere oriunde de-a lungul tubului următor (super tolerant pentru degețele mici)
    svg.querySelectorAll<SVGPathElement>('.hamster-tube-hit').forEach((hit) => {
      hit.addEventListener('click', () => {
        const edge = layout.edges.find((e) => e.id === hit.dataset.hitEdge);
        if (edge) handleChoice(edge.to);
      });
    });

    // 3) Suport și pentru tragere (drag) de pe hamster spre tunelul dorit
    token.addEventListener('pointerdown', (e) => {
      if (busy || finished) return;
      dragging = true;
      token.classList.add('dragging');
      token.setPointerCapture(e.pointerId);
      playSqueak();
      replay(tokenInner, 'munch');
      hint.poke();
    });

    token.addEventListener('pointermove', (e) => {
      if (!dragging || busy || finished) return;
      const pt = toSvgPoint(e);
      const cur = nodeById.get(currentNodeId)!;
      const movedFromCur = Math.hypot(pt.x - cur.x, pt.y - cur.y);
      if (movedFromCur < 46) return;

      // Verificăm spre care capăt vecin trage copilul
      let bestEdge: MazeEdge | null = null;
      let bestDist = Infinity;
      for (const edge of outgoingEdges()) {
        const target = nodeById.get(edge.to)!;
        const d = Math.hypot(pt.x - target.x, pt.y - target.y);
        // Verificăm și distanța față de mijlocul tubului, ca să reacționeze repede
        const midX = (cur.x + target.x) / 2;
        const midY = (cur.y + target.y) / 2;
        const dMid = Math.hypot(pt.x - midX, pt.y - midY);
        const eff = Math.min(d, dMid);
        if (eff < 95 && eff < bestDist) {
          bestDist = eff;
          bestEdge = edge;
        }
      }

      if (bestEdge) {
        if (bestEdge.open) moveAlongOpen(bestEdge);
        else bonkDeadEnd(bestEdge);
      }
    });

    const endDrag = () => {
      dragging = false;
      token.classList.remove('dragging');
    };
    token.addEventListener('pointerup', endDrag);
    token.addEventListener('pointercancel', endDrag);

    // Pornire
    refreshInteractive(false);
    ctx.speak('Ajută hamsterul să treacă prin tunel până la semințe! Atinge sămânța care strălucește.');
  },
};

export default event;
