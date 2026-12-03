// Vocea și starea sunetului, comune pentru toate ecranele.
// TODO(T17): înlocuim sinteza vocală cu înregistrări audio.

let soundOn = true;

export function isSoundOn(): boolean {
  return soundOn;
}

export function toggleSound(): boolean {
  soundOn = !soundOn;
  if (!soundOn && 'speechSynthesis' in window) speechSynthesis.cancel();
  return soundOn;
}

/** Instrucțiunile se dau prin voce (copilul nu citește). */
export function speak(text: string): void {
  if (!soundOn || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ro-RO';
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

/** Butonul mare de sunet (dreapta sus), același pe toate ecranele. */
export function createSoundButton(): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.className = 'icon-btn sound-btn';
  btn.setAttribute('aria-label', 'Sunet pornit/oprit');
  btn.textContent = soundOn ? '🔊' : '🔇';
  btn.addEventListener('click', () => {
    btn.textContent = toggleSound() ? '🔊' : '🔇';
  });
  return btn;
}
