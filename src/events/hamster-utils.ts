import type { GameEvent } from '../core/events';
import { isSoundOn } from '../core/sound';

export type HamsterEvent = GameEvent;

/** Repornește o animație CSS de fiecare dată când o declanșăm. */
export function replay(el: Element, cls: string): void {
  el.classList.remove(cls);
  void (el as HTMLElement).getBoundingClientRect();
  el.classList.add(cls);
}

let audioCtx: AudioContext | null = null;

function getAudio(): AudioContext | null {
  if (!isSoundOn()) return null;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

/** Sunet vesel când hamsterul adună o sămânță. */
export function playMunch(): void {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.065);
    gain.gain.setValueAtTime(0.001, now + i * 0.065);
    gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.065 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + i * 0.065);
    osc.stop(now + i * 0.065 + 0.15);
  });
}

/** Chițăit scurt și drăguț la atingerea hamsterului. */
export function playSqueak(): void {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(720, now);
  osc.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(860, now + 0.16);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

/** Sunet amuzant „boing” când copilul atinge un tunel blocat (fără penalizare). */
export function playBoing(): void {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(290, now + 0.24);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.27);
}

/** Sunet vesel care urcă în înălțime pe măsură ce rotița se învârte mai repede. */
export function playWheelTick(progress01: number): void {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freq = 380 + Math.min(1, Math.max(0, progress01)) * 460;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.08);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.13, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

/** Clinchet scurt la atingerea unui prag (stea intermediară). */
export function playMilestone(): void {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  [659.25, 880].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = now + i * 0.08;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.23);
  });
}

/** Melodie scurtă de victorie când hamsterul ajunge la bolul cu semințe. */
export function playWinFanfare(): void {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const start = now + i * 0.11;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.34);
  });
}

/**
 * Timer de indiciu pentru inactivitate: dacă copilul nu atinge nimic `ms` milisecunde,
 * apelează `onIdle()`. Se oprește singur dacă containerul a fost scos din pagină.
 */
export function idleHint(container: HTMLElement, ms: number, onIdle: () => void): { poke(): void; stop(): void } {
  let timer = 0;
  let stopped = false;

  function schedule(): void {
    window.clearTimeout(timer);
    if (stopped) return;
    timer = window.setTimeout(() => {
      if (stopped || !container.isConnected) return;
      onIdle();
      schedule();
    }, ms);
  }

  schedule();
  return {
    poke: schedule,
    stop() {
      stopped = true;
      window.clearTimeout(timer);
    },
  };
}
