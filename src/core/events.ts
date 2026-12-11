// Registrul de evenimente (mini-jocurile colegilor).
// Varianta minimă pentru T22: tipurile comune și registerEvent.
// Încărcarea automată din src/events/ e în load-events.ts.
// TODO(T22): mod de test din URL (?event=...), ghid în docs/, contractul final în CLAUDE.md.

export type AnimalId = 'caine' | 'pisica' | 'hamster' | 'papagal' | 'peste' | 'iepure';

/** Ce primește un eveniment de la hartă. */
export interface EventCtx {
  container: HTMLElement; // div gol în care evenimentul își desenează mini-jocul
  speak(text: string): void; // instrucțiune vocală
  finish(stars: number): void; // sfârșitul evenimentului: 1–3 stele, niciodată 0
}

export interface GameEvent {
  id: string; // unic, la fel ca numele folderului
  animal: AnimalId;
  title: string; // pentru adult / debug, copilul nu citește
  author: string;
  start(ctx: EventCtx): void;
}

const registry = new Map<string, GameEvent>();

export function registerEvent(event: GameEvent): void {
  if (registry.has(event.id)) {
    console.warn(`Evenimentul „${event.id}” e înregistrat de două ori; îl păstrăm pe primul.`);
    return;
  }
  registry.set(event.id, event);
}

/** Toate evenimentele înregistrate. */
export function getEvents(): GameEvent[] {
  return [...registry.values()];
}
