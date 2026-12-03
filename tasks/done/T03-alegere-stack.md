# T03 – Alegerea stack-ului tehnic

**Status:** gata
**Responsabil:** echipa (Bogdan)
**Depinde de:** T02 (platforma țintă: tabletă / calculator / smart board)

## Context

Jocul rulează în browser, trebuie să meargă pe calculator, tabletă și tablă interactivă (smart board), cu sunet, animații simple și drag & drop tolerant. Nu salvăm deocamdată progresul, deci nu e nevoie de backend.

## Cerințe care influențează alegerea

- Rulează în browser, fără instalare
- Suport bun pentru touch și pointer (mouse + deget + smart board)
- Redare audio fiabilă (instrucțiuni vocale, sunete de animale)
- Animații simple (clătinare, stea, sărbătoare)
- Ecrane mari, scalare pe rezoluții diferite
- Ușor de dezvoltat de echipă în timpul semestrului

## Ce trebuie făcut

- [ ] Listăm 2–3 opțiuni (de ex. HTML/CSS/JS simplu, un framework UI, un motor de joc 2D web)
- [ ] Comparăm pe cerințele de mai sus
- [ ] Facem un mic test: un buton mare + un sunet + un drag pe tabletă
- [x] Notăm decizia în [docs/decizii.md](../../docs/decizii.md)
- [x] Actualizăm „Comenzi” în CLAUDE.md și „Cum rulez proiectul” în README

## Criterii de acceptare

- Decizia e scrisă, cu motivul, în `docs/decizii.md`.

## Rezultat

Echipa a ales **TypeScript + Vite**, cu HTML/CSS/DOM simplu, fără framework (vezi [docs/decizii.md](../../docs/decizii.md)).

- Vite: pornire rapidă (`npm run dev`), reîncărcare live, build static care merge în orice browser și pe smart board.
- Fără framework: fiecare coleg își scrie evenimentele direct în DOM, fără să învețe o librărie nouă.
- Alternative discutate: React + Vite (util doar dacă echipa îl știe deja), Phaser (prea mult pentru ținte mari și atingere).
- Stack-ul poate evolua pe parcurs.
