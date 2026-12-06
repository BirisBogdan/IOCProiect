// Tipuri si functii mici, comune pentru evenimentele pestelui (T34).
// TODO(T22): cand exista registerEvent, tipurile se muta in src/core/.

/** Ce primeste un eveniment de la "gazda" (harta sau ecranul de test). */
export interface EventCtx {
  container: HTMLElement; // div gol in care desenezi mini-jocul
  speak(text: string): void; // instructiune vocala
  finish(stars: number): void; // sfarsitul evenimentului: 1-3 stele
}

export interface FishEvent {
  id: string; // unic, la fel ca numele folderului
  animal: 'peste';
  title: string; // pentru adult / debug, copilul nu citeste
  author: string;
  start(ctx: EventCtx): void;
}

/** Reporneste o animatie CSS: scoate clasa, forteaza recalcularea, o pune la loc. */
export function replay(el: Element, cls: string): void {
  el.classList.remove(cls);
  void el.getBoundingClientRect();
  el.classList.add(cls);
}

export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** Muta pestele (centrul lui) la x, y in procente din acvariu; se intoarce spre directia de mers. */
export function moveFish(fish: HTMLElement, x: number, y: number): void {
  const current = parseFloat(fish.style.left || '50');
  if (Math.abs(x - current) > 1) fish.classList.toggle('peste-flip', x < current);
  fish.style.left = `${x}%`;
  fish.style.top = `${y}%`;
}

/** Zona din apa unde pestele poate inota liber (procente din acvariu). */
export interface SwimArea {
  x1: number;
  x2: number;
  y1: number;
  y2: number;
}

export const OPEN_WATER: SwimArea = { x1: 22, x2: 78, y1: 38, y2: 66 };

/** Pestele inoata singur prin acvariu. Intoarce o functie care il opreste. */
export function wander(fish: HTMLElement, area: SwimArea = OPEN_WATER, every = 2600): () => void {
  const step = (): void => moveFish(fish, rand(area.x1, area.x2), rand(area.y1, area.y2));
  const id = window.setInterval(() => {
    if (!fish.isConnected) window.clearInterval(id);
    else step();
  }, every);
  window.setTimeout(step, 60);
  return () => window.clearInterval(id);
}

/** Puncte de progres (se aprind pe rand), puse in coltul acvariului. */
export function progressHtml(count: number): string {
  return `<div class="peste-progress" aria-hidden="true">${'<span></span>'.repeat(count)}</div>`;
}

export function markProgress(root: HTMLElement, done: number): void {
  root.querySelectorAll('.peste-progress span').forEach((dot, i) => {
    if (i < done && !dot.classList.contains('on')) {
      dot.classList.add('on');
      replay(dot, 'peste-pop');
    }
  });
}
