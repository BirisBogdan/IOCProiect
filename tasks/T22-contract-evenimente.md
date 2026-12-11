# T22 – Contractul evenimentelor

**Status:** în lucru (varianta minimă e gata: evenimentele colegilor rulează pe hartă)
**Responsabil:** Bogdan
**Depinde de:** T07

## Context

Fiecare coleg face câteva evenimente (mini-jocuri) pentru animăluțe. Harta trebuie să le poată porni fără să știe ce conțin, iar colegii trebuie să lucreze independent, fără să modifice harta sau codul altora.

## Ce trebuie făcut

- [x] Tipurile comune în `src/core/`: animalele (`caine`, `pisica`, `hamster`, `papagal`, `peste`, `iepure`), evenimentul, contextul primit de eveniment
- [x] Funcția `registerEvent({ id, animal, title, author, start(ctx) })`
- [x] Contextul `ctx`: `container` (div gol), `speak(text)`, `finish(stele)` (1–3 stele)
- [x] Încărcare automată a tuturor evenimentelor din `src/events/*/index.ts`, ca nimeni să nu editeze o listă comună (`src/core/load-events.ts`; merge cu `export default` sau cu `registerEvent`)
- [ ] Un eveniment demo simplu, ca exemplu pentru colegi
- [ ] Mod de test: pornirea unui singur eveniment direct din URL (ex. `?event=pisica-lapte`)
- [ ] Ghid scurt pentru colegi în `docs/ghid-evenimente.md`
- [ ] Actualizare secțiunea „Contractul unui eveniment” din CLAUDE.md cu varianta reală

## Criterii de acceptare

- Un coleg poate adăuga un eveniment nou creând doar un folder în `src/events/`, fără să modifice alte fișiere.

## Rezultat

_Parțial (2026-12-11):_ `src/core/events.ts` (tipuri + `registerEvent`), `src/core/load-events.ts` (încărcare automată),
`src/screens/event.ts` (ecranul care rulează un eveniment de pe hartă). Evenimentele existente (câine, pisică, pește)
sunt preluate fără să fie modificate, prin `export default`. Rămân: evenimentul demo, modul de test din URL, ghidul, CLAUDE.md.
