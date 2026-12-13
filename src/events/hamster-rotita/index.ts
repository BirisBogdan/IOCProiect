import '../hamster.css';
import { hamsterRunnerSvg } from '../hamster-svg';
import {
  idleHint,
  playMilestone,
  playWheelTick,
  playWinFanfare,
  type HamsterEvent,
} from '../hamster-utils';

// „Rotița hamsterului” (T32): copilul apasă rapid pe rotiță (sau pe butonul mare cu lăbuță)
// ca să facă hamsterul să alerge tot mai repede!
// Progresul nu scade niciodată înapoi – un copil de 3 ani poate apăsa în ritmul lui și termină mereu,
// dar apăsările rapide pornesc modul „turbo” cu scântei și viteză mare.

const GOAL_PROGRESS = 100;
const BASE_STEP = 6.5; // progres garantat la fiecare apăsare (max ~15 apăsări chiar și lent)
const TURBO_BONUS = 4.5; // bonus când apasă rapid una după alta
const SPARK_EMOJIS = ['✨', '⭐', '💛', '🌟'];

const event: HamsterEvent = {
  id: 'hamster-rotita',
  animal: 'hamster',
  title: 'Rotița hamsterului',
  author: 'Darius',
  start(ctx) {
    ctx.container.innerHTML = `
      <div class="hamster-event hamster-wheel-game">
        <div class="hamster-meter" aria-label="Viteză și progres">
          <div class="hamster-meter-fill"></div>
          <div class="hamster-meter-stars">
            <span class="hamster-meter-star" style="left:33%">⭐</span>
            <span class="hamster-meter-star" style="left:66%">⭐</span>
            <span class="hamster-meter-star" style="left:97%">🌟</span>
          </div>
        </div>

        <div class="hamster-wheel-stage" role="button" aria-label="Rotița hamsterului">
          <svg class="hamster-wheel-svg" viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg">
            <!-- Liniile de vânt la viteză mare (modul turbo) -->
            <g class="hamster-wind" stroke="#29b6f6" stroke-width="6" stroke-linecap="round">
              <line x1="20" y1="115" x2="68" y2="115" />
              <line x1="10" y1="185" x2="56" y2="185" />
              <line x1="26" y1="255" x2="72" y2="255" />
            </g>

            <!-- Suportul rotiței -->
            <path d="M150 322 L92 364 H308 L250 322 Z" fill="#8d6e63" stroke="#5d4037" stroke-width="7" stroke-linejoin="round" />
            <rect x="82" y="352" width="236" height="18" rx="9" fill="#6d4c41" stroke="#4e342e" stroke-width="5" />

            <!-- Partea rotativă a rotiței -->
            <g class="hamster-wheel-rotor">
              <circle cx="200" cy="185" r="146" fill="#fffde7" stroke="#29b6f6" stroke-width="22" />
              <circle cx="200" cy="185" r="130" fill="none" stroke="#ffd54f" stroke-width="8" stroke-dasharray="22 18" />
              <!-- Spițe colorate ca rotația să se vadă foarte clar -->
              <g stroke="#81d4fa" stroke-width="9" stroke-linecap="round">
                <line x1="200" y1="45" x2="200" y2="325" />
                <line x1="60" y1="185" x2="340" y2="185" />
                <line x1="101" y1="86" x2="299" y2="284" />
                <line x1="299" y1="86" x2="101" y2="284" />
              </g>
              <!-- Trepte colorate pe marginea interioară -->
              <g fill="#ff8a65">
                <circle cx="200" cy="52" r="9" />
                <circle cx="294" cy="91" r="9" />
                <circle cx="333" cy="185" r="9" />
                <circle cx="294" cy="279" r="9" />
                <circle cx="200" cy="318" r="9" />
                <circle cx="106" cy="279" r="9" />
                <circle cx="67" cy="185" r="9" />
                <circle cx="106" cy="91" r="9" />
              </g>
              <!-- Ax central -->
              <circle cx="200" cy="185" r="24" fill="#ff7043" stroke="#5d4037" stroke-width="6" />
              <circle cx="200" cy="185" r="9" fill="#fff59d" />
            </g>

            <!-- Hamsterul alergând chiar pe interiorul rotiței -->
            ${hamsterRunnerSvg()}

            <!-- Marginea frontală fină a rotiței, ca hamsterul să pară înăuntru -->
            <circle cx="200" cy="185" r="146" fill="none" stroke="#29b6f6" stroke-width="10" opacity="0.55" />
          </svg>
        </div>

        <button class="hamster-tap-btn" type="button" aria-label="Aleargă mai repede">
          🐾 <span>FUGI!</span>
        </button>
      </div>
    `;

    const root = ctx.container.querySelector<HTMLElement>('.hamster-wheel-game')!;
    const wheelStage = ctx.container.querySelector<HTMLElement>('.hamster-wheel-stage')!;
    const rotor = ctx.container.querySelector<SVGGElement>('.hamster-wheel-rotor')!;
    const runnerGroup = ctx.container.querySelector<SVGGElement>('.hamster-runner-group')!;
    const runnerBody = ctx.container.querySelector<SVGGElement>('.hamster-runner-body')!;
    const pawBL = ctx.container.querySelector<SVGGElement>('.hamster-paw-bl')!;
    const pawFL = ctx.container.querySelector<SVGGElement>('.hamster-paw-fl')!;
    const pawBR = ctx.container.querySelector<SVGGElement>('.hamster-paw-br')!;
    const pawFR = ctx.container.querySelector<SVGGElement>('.hamster-paw-fr')!;
    const meterFill = ctx.container.querySelector<HTMLElement>('.hamster-meter-fill')!;
    const stars = [...ctx.container.querySelectorAll<HTMLElement>('.hamster-meter-star')];
    const tapBtn = ctx.container.querySelector<HTMLButtonElement>('.hamster-tap-btn')!;

    let angle = 0; // grade
    let stride = 0; // radiani pentru ciclul lăbuțelor, sincronizat exact cu viteza rotiței
    let speed = 0; // grade pe secundă
    let progress = 0;
    let milestone = 0;
    let lastTapTime = 0;
    let finished = false;
    let lastFrame = performance.now();

    function spawnSpark(xPct: number, yPct: number): void {
      const el = document.createElement('span');
      el.className = 'hamster-spark-burst';
      el.textContent = SPARK_EMOJIS[Math.floor(Math.random() * SPARK_EMOJIS.length)];
      el.style.left = `${xPct}%`;
      el.style.top = `${yPct}%`;
      const dx = Math.round((Math.random() - 0.5) * 140);
      const dy = Math.round(-50 - Math.random() * 80);
      el.style.setProperty('--dx', `${dx}px`);
      el.style.setProperty('--dy', `${dy}px`);
      wheelStage.append(el);
      window.setTimeout(() => el.remove(), 760);
    }

    const hint = idleHint(ctx.container, 6000, () => {
      if (finished) return;
      tapBtn.classList.add('hint-pulse');
      ctx.speak('Apasă repede pe rotiță ca să alerge hamsterul!');
    });

    function boost(): void {
      if (finished) return;
      const now = performance.now();
      const dtTap = lastTapTime ? now - lastTapTime : 999;
      lastTapTime = now;
      hint.poke();
      tapBtn.classList.remove('hint-pulse');

      // Feedback vizual pe buton chiar dacă copilul apasă oriunde pe rotiță
      tapBtn.classList.add('pressed');
      window.setTimeout(() => tapBtn.classList.remove('pressed'), 95);

      // Cu cât apasă mai rapid, cu atât primește mai multă viteză și bonus de progres
      const fastFactor = dtTap < 360 ? 1 : dtTap < 650 ? 0.5 : 0;
      speed = Math.min(760, speed + 175 + fastFactor * 90);
      progress = Math.min(GOAL_PROGRESS, progress + BASE_STEP + fastFactor * TURBO_BONUS);
      meterFill.style.width = `${progress}%`;

      playWheelTick(progress / GOAL_PROGRESS);
      spawnSpark(25 + Math.random() * 50, 22 + Math.random() * 48);

      // Praguri de încurajare (33%, 66%, 100%)
      if (progress >= 33 && milestone < 1) {
        milestone = 1;
        stars[0].classList.add('on');
        playMilestone();
        ctx.speak('Bravo! Mai repede, mai repede!');
      } else if (progress >= 66 && milestone < 2) {
        milestone = 2;
        stars[1].classList.add('on');
        playMilestone();
        ctx.speak('Uau, ce repede alergi! Încă puțin!');
      }

      if (progress >= GOAL_PROGRESS) {
        finished = true;
        hint.stop();
        stars[2].classList.add('on');
        speed = 680;
        runnerGroup.classList.add('happy');
        for (let i = 0; i < 7; i++) {
          window.setTimeout(() => {
            if (ctx.container.isConnected) {
              spawnSpark(18 + Math.random() * 64, 18 + Math.random() * 55);
            }
          }, i * 110);
        }
        playWinFanfare();
        ctx.speak('Ura! Hamsterul a alergat super repede în rotiță! Foarte bine!');
        window.setTimeout(() => {
          if (ctx.container.isConnected) ctx.finish(3);
        }, 2700);
      }
    }

    /** Poziționează o lăbuță într-un ciclu oval natural de alergare (fără oscilații bruște). */
    function setPaw(el: SVGGElement, phase: number, amp: number): void {
      const dx = Math.cos(phase) * 11 * amp;
      const lift = Math.sin(phase);
      const dy = (lift < 0 ? lift * 9 : lift * 2.5) * amp;
      el.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
    }

    // Buclă lină de rotație + alergare sincronizată 1:1 cu viteza rotiței
    function tick(now: number): void {
      if (!ctx.container.isConnected) return;
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;

      // Rotița se învârte în sens opus alergării hamsterului (hamsterul privește spre dreapta)
      angle = (angle - speed * dt) % 360;
      rotor.setAttribute('transform', `rotate(${angle.toFixed(1)})`);

      // Încetinire naturală când copilul face pauză (progresul rămâne păstrat!)
      const friction = finished ? 0.965 : 0.975;
      speed *= Math.pow(friction, dt * 60);
      if (speed < 4) speed = 0;

      // Ciclul lăbuțelor și balansul corpului cresc lin odată cu viteza
      const intensity = Math.min(1, speed / 420);
      stride += (speed * 0.055) * dt;
      setPaw(pawBR, stride, intensity);
      setPaw(pawBL, stride + Math.PI, intensity);
      setPaw(pawFR, stride + Math.PI * 0.85, intensity);
      setPaw(pawFL, stride + Math.PI * 1.85, intensity);

      const bobY = -Math.abs(Math.sin(stride)) * 6.5 * intensity;
      const tilt = (-4.5 * intensity) + Math.sin(stride) * 2.2 * intensity;
      runnerBody.setAttribute(
        'transform',
        `translate(0 ${bobY.toFixed(1)}) rotate(${tilt.toFixed(1)} 200 272)`,
      );

      if (!finished) {
        wheelStage.classList.toggle('turbo', speed > 360);
      }

      window.requestAnimationFrame(tick);
    }

    // Apăsare oriunde în scenă (rotiță sau buton) – zero șanse să rateze ținta
    root.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      boost();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (!ctx.container.isConnected || finished) {
        window.removeEventListener('keydown', onKeyDown);
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        boost();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    window.requestAnimationFrame(tick);
    ctx.speak('Hai să alergăm! Apasă repede pe rotiță ca să alerge hamsterul mai tare!');
  },
};

export default event;
