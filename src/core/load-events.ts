// Încarcă automat toate evenimentele din src/events/<animal>-<nume>/index.ts.
// Un eveniment poate fi exportat ca `export default` (cum fac acum colegii)
// sau se poate înregistra singur cu registerEvent(...). Nimeni nu editează o listă comună.
// E separat de events.ts ca să nu apară import circular când un eveniment importă registerEvent.

import { registerEvent, type GameEvent } from './events';

const modules = import.meta.glob<{ default?: GameEvent }>('../events/*/index.ts', { eager: true });

for (const [path, mod] of Object.entries(modules)) {
  const event = mod.default;
  if (!event) continue; // fără export implicit: s-a înregistrat singur cu registerEvent
  if (typeof event.start === 'function') registerEvent(event);
  else console.warn(`${path}: exportul implicit nu arată ca un eveniment (lipsește start).`);
}
