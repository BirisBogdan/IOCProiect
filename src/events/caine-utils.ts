// Tipuri și funcții mici, comune pentru evenimentele cățelului.
// TODO(T22): când există registerEvent, tipurile se mută în src/core/.

/** Ce primește un eveniment de la „gazdă” (harta sau ecranul de test). */
export interface EventCtx {
    container: HTMLElement; // div gol în care desenezi mini-jocul
    speak(text: string): void; // instrucțiune vocală
    finish(stars: number): void; // sfârșitul evenimentului: 1–3 stele
}

export interface CaineEvent {
    id: string; // unic, la fel ca numele folderului
    animal: 'caine';
    title: string; // pentru adult / debug, copilul nu citește
    author: string;
    start(ctx: EventCtx): void;
}

/** Repornește o animație CSS: scoate clasa, forțează recalcularea, o pune la loc. */
export function replay(el: Element, cls: string): void {
    el.classList.remove(cls);
    void el.getBoundingClientRect();
    el.classList.add(cls);
}

/** Amestecă o listă, ca răspunsul corect să nu fie mereu în același loc. */
export function shuffle<T>(items: T[]): T[] {
    return [...items].sort(() => Math.random() - 0.5);
}

/** Stelele în funcție de greșeli: 0 greșeli = 3, 1 = 2, mai multe = 1 (niciodată 0). */
export function starsFor(mistakes: number): number {
    return Math.max(1, 3 - mistakes);
}