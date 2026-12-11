import { createSoundButton, speak } from '../core/sound';
import type { GameEvent } from '../core/events';

// Ecranul în care rulează un eveniment pornit de pe hartă.
// Evenimentul primește un container gol; la final arătăm stelele și ne întoarcem pe hartă.
// Deocamdată stelele nu se adună într-un scor total (vine la T25).

/** Cât stau stelele pe ecran înainte de întoarcerea pe hartă (ms). */
const STARS_MS = 2800;

export function showEvent(
  app: HTMLElement,
  event: GameEvent,
  onDone: (stars: number) => void,
  onBack: () => void,
): void {
  // Clasele `<animal>-screen` / `<animal>-play` / `<animal>-stage` sunt cele din ecranele de test ale
  // colegilor (dacă există), ca evenimentul să arate la fel și pe hartă: fundal, spațiu pentru butoane.
  const a = event.animal;
  app.innerHTML = `
    <main class="screen event-screen ${a}-screen ${a}-play" data-event="${event.id}">
      <button class="icon-btn home-btn" aria-label="Înapoi pe hartă">⬅</button>
      <div class="event-stage ${a}-stage"></div>
    </main>
  `;
  app.querySelector<HTMLElement>('.screen')!.prepend(createSoundButton());
  const container = app.querySelector<HTMLElement>('.event-stage')!;
  let finished = false;

  app.querySelector<HTMLButtonElement>('.home-btn')!.addEventListener('click', () => {
    finished = true; // un finish întârziat nu mai are efect după ieșire
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    onBack();
  });

  try {
    event.start({
      container,
      speak,
      finish(stars: number) {
        if (finished) return;
        finished = true;
        const n = Math.min(3, Math.max(1, Math.round(stars) || 1)); // 1–3 stele, niciodată 0
        container.innerHTML = `
          <div class="event-finish">
            <div class="event-stars">${'<span>⭐</span>'.repeat(n)}</div>
          </div>`;
        speak('Foarte bine! Ai primit stele!');
        window.setTimeout(() => {
          if (container.isConnected) onDone(n);
        }, STARS_MS);
      },
    });
  } catch (err) {
    // Un eveniment stricat nu trebuie să blocheze jocul: copilul se întoarce pe hartă.
    console.error(`Evenimentul „${event.id}” a dat eroare la pornire:`, err);
    finished = true;
    onBack();
  }
}
