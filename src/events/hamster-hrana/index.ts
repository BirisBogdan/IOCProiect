import '../hamster.css';
import {
  APPLE_SVG,
  CARROT_SVG,
  CAR_SVG,
  SEED_SVG,
  SOCK_SVG,
  hamsterPuffySvg,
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

// „Obrăjorii hamsterului” (T32 – hrană potrivită):
// Pe măsuță sunt 5 obiecte mari: 3 bunătăți (semințe, morcov, măr) și 2 obiecte amuzante
// care nu sunt de mâncat (șosetă, mașinuță).
// Copilul poate ATINGE sau TRAGE mâncarea la hamster. La fiecare bunătate, obrăjorii
// hamsterului se umflă tot mai tare!

interface FoodItem {
  id: string;
  label: string;
  svg: string;
  yummy: boolean;
  eatText?: string;
  wrongText?: string;
}

const ITEMS: FoodItem[] = [
  {
    id: 'seed',
    label: 'Semințe de floarea-soarelui',
    svg: SEED_SVG,
    yummy: true,
    eatText: 'Niam-niam! Ce bune sunt semințele! Uite cum se umflă obrăjorii!',
  },
  {
    id: 'carrot',
    label: 'Morcov crocant',
    svg: CARROT_SVG,
    yummy: true,
    eatText: 'Croc-croc! Morcovul e delicios! Mai vrea ceva bun!',
  },
  {
    id: 'apple',
    label: 'Măr roșu',
    svg: APPLE_SVG,
    yummy: true,
    eatText: 'Mmm, ce dulce e mărul! Bravo!',
  },
  {
    id: 'sock',
    label: 'Șosetă dungată',
    svg: SOCK_SVG,
    yummy: false,
    wrongText: 'Hihi, hamsterul nu mănâncă șosete! Alege ceva gustos!',
  },
  {
    id: 'car',
    label: 'Mașinuță de jucărie',
    svg: CAR_SVG,
    yummy: false,
    wrongText: 'Hihi, mașinuța e de joacă, nu de mâncat! Dă-i ceva gustos!',
  },
];

const NEEDED = 3;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const event: HamsterEvent = {
  id: 'hamster-hrana',
  animal: 'hamster',
  title: 'Hrănește hamsterul',
  author: 'Darius',
  start(ctx) {
    const deck = shuffle(ITEMS);

    ctx.container.innerHTML = `
      <div class="hamster-event hamster-feed-game">
        <div class="hamster-progress" aria-label="Bunătăți mâncate">
          ${Array.from({ length: NEEDED }, () => `<span class="hamster-progress-dot">${SEED_SVG}</span>`).join('')}
        </div>

        <div class="hamster-feed-hero" aria-label="Hamsterul flămând">
          ${hamsterPuffySvg()}
        </div>

        <div class="hamster-tray">
          ${deck
            .map(
              (item) => `
              <button class="hamster-food-card" type="button" data-item="${item.id}" aria-label="${item.label}">
                ${item.svg}
              </button>`,
            )
            .join('')}
        </div>
      </div>
    `;

    const hero = ctx.container.querySelector<HTMLElement>('.hamster-feed-hero')!;
    const dots = [...ctx.container.querySelectorAll<HTMLElement>('.hamster-progress-dot')];
    const cards = [...ctx.container.querySelectorAll<HTMLButtonElement>('.hamster-food-card')];
    const itemById = new Map(deck.map((i) => [i.id, i]));

    let eaten = 0;
    let busy = false;
    let finished = false;
    let wrongStreak = 0;

    function clearHints(): void {
      cards.forEach((c) => c.classList.remove('hint-glow'));
    }

    function highlightNextYummy(): void {
      clearHints();
      const remaining = cards.find((c) => {
        const it = itemById.get(c.dataset.item!);
        return it?.yummy && !c.classList.contains('eaten');
      });
      if (remaining) remaining.classList.add('hint-glow');
    }

    function spawnHeart(): void {
      const el = document.createElement('span');
      el.className = 'hamster-spark-burst';
      el.textContent = ['💛', '✨', '😋'][Math.floor(Math.random() * 3)];
      el.style.left = `${30 + Math.random() * 40}%`;
      el.style.top = '18%';
      el.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 80)}px`);
      el.style.setProperty('--dy', '-70px');
      hero.append(el);
      window.setTimeout(() => el.remove(), 760);
    }

    const hint = idleHint(ctx.container, 7500, () => {
      if (busy || finished) return;
      highlightNextYummy();
      ctx.speak('Dă-i hamsterului ceva gustos de mâncat! Atinge mâncarea care strălucește.');
    });

    function feedCard(card: HTMLButtonElement): void {
      if (busy || finished || card.classList.contains('eaten')) return;
      const item = itemById.get(card.dataset.item!);
      if (!item) return;

      hint.poke();
      clearHints();

      if (!item.yummy) {
        wrongStreak++;
        playBoing();
        replay(card, 'shake');
        replay(hero, 'no');
        ctx.speak(item.wrongText ?? 'Hamsterul nu mănâncă asta! Alege ceva gustos!');
        if (wrongStreak >= 2) highlightNextYummy();
        return;
      }

      // Bunătate aleasă corect!
      busy = true;
      wrongStreak = 0;
      eaten++;
      card.classList.add('eaten');
      if (dots[eaten - 1]) dots[eaten - 1].classList.add('on');

      hero.classList.add('eating');
      playMunch();
      spawnHeart();
      window.setTimeout(() => {
        if (!ctx.container.isConnected) return;
        hero.classList.remove('eating');
        hero.classList.add(`cheeks-${eaten}`);
        replay(hero, 'munch');
        spawnHeart();
      }, 240);

      if (eaten >= NEEDED) {
        finished = true;
        hint.stop();
        window.setTimeout(() => {
          if (!ctx.container.isConnected) return;
          hero.classList.add('happy');
          playWinFanfare();
          ctx.speak('Niam-niam! Hamsterul e sătul și are obrăjorii plini! Foarte bine!');
          window.setTimeout(() => {
            if (ctx.container.isConnected) ctx.finish(3);
          }, 2800);
        }, 420);
        return;
      }

      ctx.speak(item.eatText ?? 'Niam-niam! Foarte bine!');
      window.setTimeout(() => {
        busy = false;
      }, 550);
    }

    // Atingi hamsterul → chițăie drăguț
    hero.addEventListener('click', () => {
      if (finished) return;
      playSqueak();
      replay(hero, 'munch');
    });

    // Fiecare card suportă ATÂT atingere (click/tap), CÂT și tragere (drag) la hamster!
    cards.forEach((card) => {
      let startX = 0;
      let startY = 0;
      let dragging = false;
      let moved = false;

      const isOverHero = (clientX: number, clientY: number): boolean => {
        const r = hero.getBoundingClientRect();
        const pad = 55; // zonă de drop foarte generoasă pentru copii de 3 ani
        return (
          clientX >= r.left - pad &&
          clientX <= r.right + pad &&
          clientY >= r.top - pad &&
          clientY <= r.bottom + pad
        );
      };

      card.addEventListener('pointerdown', (e) => {
        if (busy || finished || card.classList.contains('eaten')) return;
        e.preventDefault();
        dragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        card.setPointerCapture(e.pointerId);
        card.classList.add('dragging');
        hint.poke();
      });

      card.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 16) moved = true;
        if (!moved) return;
        card.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
        const hot = isOverHero(e.clientX, e.clientY);
        hero.classList.toggle('drop-hot', hot);
        hero.classList.toggle('eating', hot);
      });

      const finishPointer = (e: PointerEvent, cancelled: boolean) => {
        if (!dragging) return;
        dragging = false;
        card.classList.remove('dragging');
        hero.classList.remove('drop-hot', 'eating');
        card.style.transform = '';
        if (cancelled) return;

        // Dacă a fost tap simplu SAU a tras cardul peste hamster → hrănim hamsterul!
        if (!moved || isOverHero(e.clientX, e.clientY)) {
          feedCard(card);
        }
      };

      card.addEventListener('pointerup', (e) => finishPointer(e, false));
      card.addEventListener('pointercancel', (e) => finishPointer(e, true));
    });

    ctx.speak('Hamsterului îi este foame! Dă-i cele trei bunătăți de pe măsuță.');
  },
};

export default event;
