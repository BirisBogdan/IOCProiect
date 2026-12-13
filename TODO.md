# TODO – Am grijă de animăluțul meu: Harta aventurii

Legendă: `[ ]` de făcut · `[~]` în lucru · `[x]` gata · `[!]` blocat

Reguli: vezi secțiunea „Fluxul de lucru cu task-uri” din [CLAUDE.md](CLAUDE.md). Când iei un task, trece-ți numele în dreptul lui.

**Flow-ul jocului:** ecran principal (Start) → harta aventurii cu evenimente alese aleator → ecran final cu scorul.

## Faza 1 – Proiectare

- [x] **T00** – Prezentarea ideii de proiect (pptx „Am grijă de animăluțul meu”)
- [x] **T01** – Trei alternative de proiectare + schițe low-fidelity (A / B / C și 1 / 2 / 3)
- [ ] **T02** – Întâlnirea cu clientul: prezentăm alternativele și varianta aleasă, completăm fișa de feedback → [tasks/T02-feedback-client.md](tasks/T02-feedback-client.md)
- [x] **T03** – Alegerea stack-ului tehnic: TypeScript + Vite → [tasks/done/T03-alegere-stack.md](tasks/done/T03-alegere-stack.md)
- [x] **T04** – Varianta finală: Harta aventurii (notată în [docs/decizii.md](docs/decizii.md))
- [ ] **T05** – Prototip pe hârtie „jucabil” al hărții și test cu un copil → [tasks/T05-prototip-hartie.md](tasks/T05-prototip-hartie.md)

## Faza 2 – Setup tehnic

- [x] **T07** – Inițializare proiect TypeScript + Vite
- [x] **T08** – Comenzi de rulare/build în README și CLAUDE.md

## Faza 3 – Meniu, hartă și scor (Bogdan)

- [x] **T10** – Ecranul principal: titlu, cele 6 animăluțe, buton Start mare cu voce („Hai să ajutăm animăluțele!”), buton sunet pornit/oprit — Bogdan
- [~] **T21** – Navigare între ecrane (principal → hartă → scor) și buton „Acasă” — Bogdan
- [~] **T22** – Contractul evenimentelor: `registerEvent`, tipuri comune, încărcare automată din `src/events/`, ghid pentru colegi în `docs/` → [tasks/T22-contract-evenimente.md](tasks/T22-contract-evenimente.md) — Bogdan
- [~] **T23** – Ecranul „Harta aventurii”: drumul, locurile animalelor, „!” / bifă, medalia la final → [tasks/T23-harta-aventurii.md](tasks/T23-harta-aventurii.md) — Bogdan
- [~] **T24** – Alegerea aleatoare a evenimentelor pe hartă (animale diferite, fără repetări) — Bogdan (prima variantă în `map.ts`)
- [ ] **T25** – Ecranul final: stelele adunate, medalia „Mic salvator”, buton „Mai joc o dată” — Bogdan
- [ ] **T26** – Utilitare comune pentru evenimente: voce, laudă („Foarte bine!”), clătinare la greșeală, stea — Bogdan

## Faza 4 – Evenimentele colegilor (după T22)

Fiecare coleg ia unul sau mai multe animale și face **câteva evenimente** (mini-jocuri de ~30–60 s) în `src/events/<animal>-<nume>/`. Ideile de mai jos sunt doar sugestii, din [docs/concept.md](docs/concept.md).

- [ ] **T30** – Evenimente câine — Responsabil: Morar Luciana 
    task-uri: ajuta catelul sa ajunga acasa, gaseste mingea catelului,alege mancarea potrivita, urmeaza labutele.
  - idei: alege hrana potrivită (boabe sau os), umple bolul cu apă, aruncă mingea, îl spală, îi pregătește cușca
- [~] **T31** – Evenimente pisică — Responsabil: Buruian Bogdan (prototip funcțional pe branch-ul `T31-Pisica`, ecran de test la `/pisica.html`: lapte în bol, periat blana, ghemul de lână, culcuș moale, recunoaște când toarce)
  - idei: lapte în bol, o perie, ghemul de lână, culcuș moale, recunoaște când toarce
- [~] **T32** – Evenimente hamster — Responsabil: Darius (prototip funcțional pe branch-ul `darius/T32-hamster`, ecran de test la `/hamster.html`: tunelul hamsterului, rotița hamsterului, hrănește hamsterul)
  - idei: hrană potrivită, apă, curăță cușca, culcuș, rotița și tunelurile
- [ ] **T33** – Evenimente papagal — Responsabil: _
  - idei: semințe și fructe potrivite, schimbă apa, curăță colivia, jucării, recunoaște sunetul papagalului
- [~] **T34** – Evenimente pește — Responsabil: VladMcDash (prototip funcțional pe branch-ul `Peste`: mâncare, curățenie acvariu, peștișorul ascuns)
  - idei: îi dă mâncare (puțină!), curăță acvariul, pune plante și pietricele, găsește peștișorul ascuns
- [ ] **T35** – Evenimente iepure — Responsabil: _
  - idei: îi dă morcov, sortează jucăriile după culoare, labirint până la mingiuță, îl curăță cu buretele

## Faza 5 – Sunet, testare și accesibilitate

- [ ] **T17** – Înregistrări audio / voce pentru instrucțiuni (înlocuiesc vocea sintetică)
- [ ] **T18** – Test pe smart board și pe tabletă (ținte mari, drag tolerant)
- [ ] **T19** – Evaluare de uzabilitate cu copii / educatoare
- [ ] **T20** – Verificare accesibilitate (contrast, mărime ținte, sunet pornit/oprit)
