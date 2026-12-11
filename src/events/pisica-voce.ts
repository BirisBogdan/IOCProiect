// Vocea blândă a evenimentelor pisicii (T31).
// Fiecare replică din pisica-replici.ts are o înregistrare cu o voce naturală (pisica-audio/*.mp3).
// Dacă înregistrarea lipsește sau nu poate fi redată, cade pe vocea gazdei (ctx.speak).
//
// Replicile se spun LA RÂND: una nouă așteaptă până se termină cea de acum (plus o mică pauză),
// ca vocea să nu se suprapună și copilul să audă fiecare propoziție până la capăt.
// TODO(T17): dacă echipa alege înregistrările pentru tot jocul, asta se poate muta în src/core/.

import { isSoundOn } from '../core/sound';
import { R } from './pisica-replici';
import type { EventCtx } from './pisica-utils';

type VoiceCtx = Pick<EventCtx, 'container' | 'speak'>;

const FILES = import.meta.glob('./pisica-audio/*.mp3', {
    eager: true,
    query: '?url',
    import: 'default',
}) as Record<string, string>;

/** Textul replicii → adresa înregistrării. */
const URLS = new Map<string, string>(
    Object.entries(R)
        .filter(([key]) => FILES[`./pisica-audio/${key}.mp3`])
        .map(([key, text]) => [text, FILES[`./pisica-audio/${key}.mp3`]]),
);

/**
 * Mieunaturi reale (pisica-audio/mieunat-*.mp3): unul lung și unul scurt.
 * Trist (are nevoie de ajutor) → cel lung; scurt (indicii, greșeli) → cel scurt;
 * fericit → oricare din ele, la întâmplare. Sursele: pisica-audio/CREDITE.md.
 */
export type MeowKind = 'happy' | 'sad' | 'short';

const MEOW_FILES = import.meta.glob('./pisica-audio/mieunat-*.mp3', {
    eager: true,
    query: '?url',
    import: 'default',
}) as Record<string, string>;

const MEOW_NAMES: Record<MeowKind, string[]> = { happy: ['lung', 'scurt'], sad: ['lung'], short: ['scurt'] };

let meowClip: HTMLAudioElement | null = null;

/** Pisica mieună. Promisiunea se împlinește când s-a terminat mieunatul (imediat dacă sunetul e oprit). */
export function meow(kind: MeowKind = 'happy'): Promise<void> {
    const urls = Object.entries(MEOW_FILES)
        .filter(([path]) => MEOW_NAMES[kind].some((name) => path.endsWith(`mieunat-${name}.mp3`)))
        .map(([, url]) => url);
    if (!isSoundOn() || urls.length === 0) return Promise.resolve();
    meowClip?.pause();
    const clip = new Audio(urls[Math.floor(Math.random() * urls.length)]);
    meowClip = clip;
    return new Promise((resolve) => {
        const end = () => {
            window.clearTimeout(safety);
            resolve();
        };
        const safety = window.setTimeout(end, 3000); // dacă nu primim „ended”, nu blocăm vocea
        clip.onended = clip.onerror = clip.onpause = end;
        clip.play().catch(end);
    });
}

const GAP = 450; // pauza dintre două replici (ms)
const MAX_WAITING = 2; // câte replici pot aștepta la rând; dacă sunt mai multe, cea mai veche cade

interface Line {
    ctx: VoiceCtx;
    text: string;
    withMeow?: MeowKind;
}

const queue: Line[] = [];
let talking = false;
let clip: HTMLAudioElement | null = null;
let timer = 0;
let generation = 0; // crește la fiecare stopVoice, ca replicile vechi să nu mai pornească

/** Vocea vorbește acum sau mai are replici la rând? */
export function isTalking(): boolean {
    return talking || queue.length > 0;
}

/** Oprește tot: replica de acum și cele care așteaptă (ex. la ieșirea din eveniment). */
export function stopVoice(): void {
    generation++;
    queue.length = 0;
    meowClip?.pause();
    meowClip = null;
    window.clearTimeout(timer);
    if (clip) {
        clip.onended = clip.onerror = null;
        clip.pause();
    }
    clip = null;
    talking = false;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// Butonul de sunet (din src/core) oprește doar vocea browserului; oprim și înregistrările.
document.addEventListener('click', (e) => {
    if ((e.target as Element | null)?.closest?.('.sound-btn') && !isSoundOn()) stopVoice();
});

/**
 * Spune o replică cu vocea blândă, după ce se termină cele de dinainte.
 * Cu `withMeow`, pisica mieună întâi și vocea vine după.
 * Folosește-o în locul lui ctx.speak în evenimentele pisicii.
 */
export function say(ctx: VoiceCtx, text: string, withMeow?: MeowKind): void {
    if (!isSoundOn()) return;
    if (queue.some((l) => l.text === text)) return; // aceeași replică deja la rând
    queue.push({ ctx, text, withMeow });
    while (queue.length > MAX_WAITING) queue.shift();
    if (!talking) next();
}

function next(): void {
    const line = queue.shift();
    if (!line) {
        talking = false;
        return;
    }
    if (!line.ctx.container.isConnected || !isSoundOn()) return next(); // am ieșit din eveniment

    talking = true;
    const done = () => {
        clip = null;
        timer = window.setTimeout(next, GAP);
    };
    const gen = generation;
    const speakLine = () => {
        if (gen !== generation) return; // între timp s-a oprit vocea
        const url = URLS.get(line.text);
        const fallback = () => {
            // Vocea browserului nu ne spune când termină: estimăm după lungimea textului.
            line.ctx.speak(line.text);
            timer = window.setTimeout(done, 900 + line.text.length * 75);
        };
        if (!url) return fallback();
        clip = new Audio(url);
        clip.onended = done;
        clip.onerror = () => {
            clip = null;
            fallback();
        };
        clip.play().catch(() => {
            if (clip) {
                clip.onended = clip.onerror = null;
                clip = null;
                fallback();
            }
        });
    };

    // Întâi mieunatul (dacă e cazul), apoi, după o clipă, vocea.
    if (line.withMeow) void meow(line.withMeow).then(() => (timer = window.setTimeout(speakLine, 200)));
    else speakLine();
}

/**
 * Rulează `then` după cel puțin `minMs` și abia după ce vocea a terminat de vorbit,
 * ca jocul să nu treacă mai departe în mijlocul unei propoziții.
 */
export function afterVoice(ctx: VoiceCtx, minMs: number, then: () => void): void {
    const start = Date.now();
    const id = window.setInterval(() => {
        if (!ctx.container.isConnected) return window.clearInterval(id);
        if (Date.now() - start >= minMs && !isTalking()) {
            window.clearInterval(id);
            then();
        }
    }, 150);
}

/**
 * Indiciu dacă copilul nu face nimic `every` ms. Cât timp vorbește vocea nu se pune la socoteală.
 * `poke()` amână indiciul (copilul a făcut ceva).
 */
export function idleHint(root: HTMLElement, every: number, onIdle: () => void): { poke(): void; stop(): void } {
    let last = Date.now();
    const id = window.setInterval(() => {
        if (!root.isConnected) window.clearInterval(id);
        else if (isTalking()) last = Date.now();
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
