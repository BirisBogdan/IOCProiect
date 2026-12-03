# CLAUDE.md

Instrucțiuni pentru Claude Code când lucrează în acest repo.

## Despre proiect

**„Am grijă de animăluțul meu”** – joc web educativ pentru copii de 3–4 ani, proiect pentru disciplina IOC (Interacțiune Om–Calculator). Copilul alege un animăluț (pisică, cățel, iepuraș, hamster, papagal, peștișor) și are grijă de el prin mini-sarcini: hrănire, apă, curățenie, joacă.

Context complet: [README.md](README.md), [docs/concept.md](docs/concept.md), [docs/alternative-proiectare.md](docs/alternative-proiectare.md).

## Stadiu actual

- Varianta aleasă: **Harta aventurii** (vezi [docs/decizii.md](docs/decizii.md)).
- Stack: **TypeScript + Vite**, HTML/CSS/DOM simplu, **fără framework**. Nu adăuga dependențe / framework-uri fără o decizie nouă în [docs/decizii.md](docs/decizii.md).
- Codul stă în `src/`.

## Fluxul de lucru cu task-uri (TODO)

1. **Sursa de adevăr pentru task-uri este [TODO.md](TODO.md).** Citește-l la începutul fiecărei sesiuni.
2. Fiecare task are un ID (`T01`, `T02`, …). Task-urile mai mari au fișier propriu în `tasks/` (`tasks/T03-alegere-stack.md`), creat după [tasks/_template.md](tasks/_template.md).
3. Statusuri folosite în TODO.md:
   - `[ ]` de făcut
   - `[~]` în lucru
   - `[x]` gata
   - `[!]` blocat (scrie motivul)
4. Când începi un task: marchează-l `[~]` în TODO.md.
5. Când termini: bifează `[x]`, completează secțiunea „Rezultat” din fișierul task-ului și mută fișierul în `tasks/done/`. Actualizează linkul din TODO.md.
6. Dacă descoperi muncă nouă, **adaugă un task nou** în TODO.md (următorul ID liber), nu o face „pe lângă”.
7. Lucrează la un singur task odată, cu modificări mici și ușor de verificat.
8. În cod (când va exista), folosește comentarii `// TODO(Txx): ...` care trimit la ID-ul task-ului.

## Git

- **Claude nu face commit și nu face push.** Doar scrie/modifică fișiere local; Bogdan face commit și push.
- Poți sugera un mesaj de commit la final, în română, de forma: `T03: alegere stack`.

## Limbă și stil

- Toată documentația și task-urile sunt **în română**, cu diacritice (ă, â, î, ș, ț).
- Numele de fișiere: fără diacritice și fără spații (`alternative-proiectare.md`).
- Când va exista cod: identificatorii pot fi în engleză, textele afișate/rostite copilului în română.

## Principii de design (nu le încălca fără discuție)

Acestea vin din observarea unui copil care se joacă și din cerințele proiectului:

- **Instrucțiuni doar prin voce** – copilul nu citește. Textul de pe ecran e opțional, pentru adult.
- **Puține ținte, foarte mari** – maxim 4–6 elemente interactive pe ecran, ușor de atins cu tot degetul (și pe smart board).
- **Laudă imediată** – „Foarte bine!”, „Fantastic!”, stea, animație.
- **Greșelile nu se penalizează** – obiectul se clatină, vocea dă un indiciu, copilul încearcă din nou.
- **Ritm rapid** – o interacțiune la câteva secunde; sesiunea durează ~6 minute.
- **Atingerea e mai ușoară decât tragerea** la 3 ani – orice drag & drop trebuie să aibă toleranță mare.
- Jocul e și un moment împărțit cu adultul (părinte / educatoare).
- Fără reclame, fără linkuri externe, fără colectare de date despre copil.

## Comenzi

```bash
npm install         # instalare dependențe
npm run dev         # server de dezvoltare (http://localhost:5173)
npm run build       # tsc --noEmit + build în dist/
npm run typecheck   # doar verificarea tipurilor
```

## Materiale de proiectare

Prezentările și schițele (pptx/png) sunt păstrate în afara repo-ului, în fișierele proiectului IOC. Rezumatul lor e în `docs/`.
