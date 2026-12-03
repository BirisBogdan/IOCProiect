# TODO – Am grijă de animăluțul meu

Legendă: `[ ]` de făcut · `[~]` în lucru · `[x]` gata · `[!]` blocat

Reguli: vezi secțiunea „Fluxul de lucru cu task-uri” din [CLAUDE.md](CLAUDE.md).

## Faza 1 – Proiectare și cerințe

- [x] **T00** – Prezentarea ideii de proiect (pptx „Am grijă de animăluțul meu”)
- [x] **T01** – Trei alternative de proiectare + schițe low-fidelity (A / B / C și 1 / 2 / 3)
- [ ] **T02** – Întâlnirea cu clientul: prezentăm alternativele și completăm fișa de feedback → [tasks/T02-feedback-client.md](tasks/T02-feedback-client.md)
- [x] **T03** – Alegerea stack-ului tehnic: TypeScript + Vite → [tasks/done/T03-alegere-stack.md](tasks/done/T03-alegere-stack.md)
- [x] **T04** – Alegem / combinăm varianta finală și o documentăm în `docs/decizii.md` (Harta aventurii)
- [ ] **T05** – Prototip pe hârtie „jucabil” și test cu un copil → [tasks/T05-prototip-hartie.md](tasks/T05-prototip-hartie.md)
- [ ] **T06** – Lista finală de animale și sarcini pentru prima versiune (MVP)

## Faza 2 – Setup tehnic (după T03)

- [x] **T07** – Inițializare proiect în `src/` cu stack-ul ales (TS + Vite, ecran principal simplu)
- [x] **T08** – Comenzi de rulare/build în README și CLAUDE.md
- [ ] **T09** – Structură de foldere pentru resurse (imagini, sunete, voce)

## Faza 3 – Implementare MVP

- [~] **T10** – Ecranul „Joacă” (start): există ecranul cu buton Start; urmează legătura cu harta
- [ ] **T11** – Ecranul de alegere a animăluțului
- [ ] **T12** – Motorul de sarcini (o sarcină = instrucțiune audio + interacțiune + verificare)
- [ ] **T13** – Feedback: laudă la reușită, clătinare + indiciu audio la greșeală
- [ ] **T14** – Recompense: stea, obiecte de colecție
- [ ] **T15** – Sărbătoarea finală
- [ ] **T16** – Sarcinile pentru primul animal (de ales la T06)
- [ ] **T17** – Înregistrări audio / voce pentru instrucțiuni

## Faza 4 – Evaluare și accesibilitate

- [ ] **T18** – Test pe smart board și pe tabletă (ținte mari, drag tolerant)
- [ ] **T19** – Evaluare de uzabilitate cu copii / educatoare
- [ ] **T20** – Verificare accesibilitate (contrast, mărime ținte, sunet pornit/oprit)

## Idei pentru mai târziu

- Salvarea progresului / colecției
- Mai multe animale (pisică 7 sarcini, cățel 7, iepuraș 4, hamster, papagal, peștișor)
- Modul „Detectivii animalelor” (sunete, hrană, unde locuiesc)
