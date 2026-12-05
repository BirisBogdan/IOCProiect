import { createSoundButton, speak } from '../core/sound';

/** Ecranul principal: titlu, animăluțele și butonul Start. */
export function showMenu(app: HTMLElement, onStart: () => void, onFish?: () => void): void {
  app.innerHTML = `
    <main class="screen main-screen">
      <h1 class="title">Am grijă de animăluțul meu</h1>
      <div class="animals" aria-hidden="true">🐶 🐱 🐹 🦜 🐟 🐰</div>
      <button class="start-btn" aria-label="Start">▶</button>
      <!-- TODO(T34): buton temporar pentru prototipul pestelui, va fi inlocuit cu o poza -->
      <button class="fish-proto-btn">Peste</button>
    </main>
  `;
  const screen = app.querySelector<HTMLElement>('.screen')!;
  screen.prepend(createSoundButton());

  app.querySelector<HTMLButtonElement>('.start-btn')!.addEventListener('click', () => {
    speak('Hai să ajutăm animăluțele!');
    onStart();
  });

  app.querySelector<HTMLButtonElement>('.fish-proto-btn')!.addEventListener('click', () => {
    onFish?.();
  });
}
