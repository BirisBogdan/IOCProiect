import './style.css';

// Ecranul principal („Joacă”). Deocamdată doar butonul Start.
// TODO(T10): Start duce la harta aventurii.

const app = document.querySelector<HTMLDivElement>('#app')!;

let soundOn = true;

/** Instrucțiunile se dau prin voce (copilul nu citește). */
function speak(text: string): void {
  if (!soundOn || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ro-RO';
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

app.innerHTML = `
  <main class="screen main-screen">
    <button class="icon-btn sound-btn" aria-label="Sunet pornit/oprit">🔊</button>
    <h1 class="title">Am grijă de animăluțul meu</h1>
    <div class="animals" aria-hidden="true">🐶 🐱 🐹 🦜 🐟 🐰</div>
    <button class="start-btn" aria-label="Start">▶</button>
  </main>
`;

const startBtn = app.querySelector<HTMLButtonElement>('.start-btn')!;
const soundBtn = app.querySelector<HTMLButtonElement>('.sound-btn')!;

startBtn.addEventListener('click', () => {
  speak('Hai să ajutăm animăluțele!');
  startBtn.classList.remove('pop');
  void startBtn.offsetWidth; // repornește animația
  startBtn.classList.add('pop');
});

soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? '🔊' : '🔇';
  if (!soundOn) speechSynthesis?.cancel();
});
