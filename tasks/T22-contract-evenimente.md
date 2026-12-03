# T22 – Contractul evenimentelor

**Status:** de făcut
**Responsabil:** Bogdan
**Depinde de:** T07

## Context

Fiecare coleg face câteva evenimente (mini-jocuri) pentru animăluțe. Harta trebuie să le poată porni fără să știe ce conțin, iar colegii trebuie să lucreze independent, fără să modifice harta sau codul altora.

## Ce trebuie făcut

- [ ] Tipurile comune în `src/core/`: animalele (`caine`, `pisica`, `hamster`, `papagal`, `peste`, `iepure`), evenimentul, contextul primit de eveniment
- [ ] Funcția `registerEvent({ id, animal, title, author, start(ctx) })`
- [ ] Contextul `ctx`: `container` (div gol), `speak(text)`, `finish(stele)` (1–3 stele)
- [ ] Încărcare automată a tuturor evenimentelor din `src/events/*/index.ts`, ca nimeni să nu editeze o listă comună
- [ ] Un eveniment demo simplu, ca exemplu pentru colegi
- [ ] Mod de test: pornirea unui singur eveniment direct din URL (ex. `?event=pisica-lapte`)
- [ ] Ghid scurt pentru colegi în `docs/ghid-evenimente.md`
- [ ] Actualizare secțiunea „Contractul unui eveniment” din CLAUDE.md cu varianta reală

## Criterii de acceptare

- Un coleg poate adăuga un eveniment nou creând doar un folder în `src/events/`, fără să modifice alte fișiere.

## Rezultat

_Se completează la final._
