// Tipuri și funcții mici, comune pentru evenimentele pisicii (T31).
// TODO(T22): când există registerEvent, tipurile se mută în src/core/.

import { isSoundOn } from '../core/sound';
import { HEART_SVG } from './pisica-svg';

/** Ce primește un eveniment de la „gazdă” (harta sau ecranul de test). */
export interface EventCtx {
    container: HTMLElement; // div gol în care desenezi mini-jocul
    speak(text: string): void; // instrucțiune vocală
    finish(stars: number): void; // sfârșitul evenimentului: 1–3 stele
}

export interface PisicaEvent {
    id: string; // unic, la fel ca numele folderului
    animal: 'pisica';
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
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/** Stelele în funcție de greșeli: 0 greșeli = 3, 1 = 2, mai multe = 1 (niciodată 0). */
export function starsFor(mistakes: number): number {
    return Math.max(1, 3 - mistakes);
}

/** Pornește un indiciu dacă copilul nu face nimic câteva secunde. `poke()` amână indiciul. */
export function idleHint(root: HTMLElement, every: number, onIdle: () => void): { poke(): void; stop(): void } {
    let last = Date.now();
    const id = window.setInterval(() => {
        if (!root.isConnected) window.clearInterval(id);
        else if (Date.now() - last >= every) {
            last = Date.now();
            onIdle();
        }
    }, 500);
    return {
        poke: () => (last = Date.now()),
        stop: () => window.clearInterval(id),
    };
}

// ---------- Mutarea obiectelor (tras cu degetul sau doar atins) ----------

const offsets = new WeakMap<HTMLElement, { x: number; y: number }>();

/** Mută un element cu (x, y) pixeli față de locul lui. */
export function moveBy(el: HTMLElement, x: number, y: number, scale = 1): void {
    offsets.set(el, { x, y });
    el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}

/** Elementul se întoarce la locul lui. */
export function resetPos(el: HTMLElement): void {
    offsets.set(el, { x: 0, y: 0 });
    el.style.transform = '';
}

/** Elementul zboară peste țintă (cu `dy` pixeli mai sus/jos față de centrul ei). */
export function flyTo(el: HTMLElement, target: Element, scale = 0.6, dy = 0): void {
    const o = offsets.get(el) ?? { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    moveBy(
        el,
        o.x + t.left + t.width / 2 - (a.left + a.width / 2),
        o.y + t.top + t.height / 2 + dy - (a.top + a.height / 2),
        scale,
    );
}

/** Centrul elementului e aproape de țintă (toleranță mare, pentru degete mici). */
export function isOver(el: Element, target: Element, margin = 60): boolean {
    const a = el.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const x = a.left + a.width / 2;
    const y = a.top + a.height / 2;
    return x > t.left - margin && x < t.right + margin && y > t.top - margin && y < t.bottom + margin;
}

/**
 * Un obiect care se poate trage până la țintă sau doar atinge (atingerea e mai ușoară la 3 ani).
 * Atingere simplă sau lăsat lângă țintă → `onGive(item)`. Lăsat în altă parte → se întoarce.
 */
export function makeDraggable(
    item: HTMLElement,
    target: () => Element,
    onGive: (item: HTMLElement) => void,
    locked: () => boolean,
): void {
    let startX = 0;
    let startY = 0;
    let held = false;
    let moved = false;

    item.addEventListener('pointerdown', (e) => {
        if (locked()) return;
        held = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        item.setPointerCapture(e.pointerId);
        item.classList.add('drag');
    });

    item.addEventListener('pointermove', (e) => {
        if (!held) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 12) moved = true;
        moveBy(item, dx, dy, 1.1);
    });

    item.addEventListener('pointerup', () => {
        if (!held) return;
        held = false;
        item.classList.remove('drag');
        if (!moved || isOver(item, target())) onGive(item);
        else resetPos(item);
    });

    item.addEventListener('pointercancel', () => {
        held = false;
        item.classList.remove('drag');
        resetPos(item);
    });
}

// ---------- Inimioare și tors ----------

/** O inimioară care urcă și dispare, la (x, y) pixeli în interiorul lui `root`. */
export function spawnHeart(root: HTMLElement, x: number, y: number): void {
    const heart = document.createElement('div');
    heart.className = 'pisica-heart';
    heart.innerHTML = HEART_SVG;
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty('--drift', `${Math.round(Math.random() * 80 - 40)}px`);
    root.append(heart);
    window.setTimeout(() => heart.remove(), 1600);
}

let audio: AudioContext | null = null;

/**
 * Sunetul de tors: zgomot grav care „vibrează” de ~25 de ori pe secundă.
 * Generat din browser, fără fișiere audio. Respectă butonul de sunet.
 * TODO(T17): poate fi înlocuit cu o înregistrare reală.
 */
export function purr(seconds = 2.4): void {
    if (!isSoundOn() || !('AudioContext' in window)) return;
    audio ??= new AudioContext();
    const ac = audio;
    void ac.resume();

    const length = Math.floor(ac.sampleRate * seconds);
    const buffer = ac.createBuffer(1, length, ac.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; // zgomot „maro” (grav)
        data[i] = last * 3.5;
    }

    const src = ac.createBufferSource();
    src.buffer = buffer;
    const lowpass = ac.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 400;

    // Vibrația torsului: volumul urcă și coboară repede.
    const rumble = ac.createGain();
    rumble.gain.value = 0.5;
    const lfo = ac.createOscillator();
    lfo.frequency.value = 25;
    const lfoDepth = ac.createGain();
    lfoDepth.gain.value = 0.5;
    lfo.connect(lfoDepth).connect(rumble.gain);

    // Intră și iese ușor, ca o respirație.
    const t = ac.currentTime;
    const env = ac.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.9, t + 0.3);
    env.gain.setValueAtTime(0.9, t + seconds - 0.5);
    env.gain.linearRampToValueAtTime(0, t + seconds);

    src.connect(lowpass).connect(rumble).connect(env).connect(ac.destination);
    lfo.start(t);
    src.start(t);
    lfo.stop(t + seconds);
    src.stop(t + seconds);
}
