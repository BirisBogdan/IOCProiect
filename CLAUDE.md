# CLAUDE.md

Instrucțiuni pentru Claude Code (și ghid rapid pentru colegi) când lucrează în acest repo.

## Despre proiect

**„Am grijă de animăluțul meu – Harta aventurii”** este un joc web educativ pentru copii de 3–4 ani, făcut ca proiect la disciplina IOC (Interacțiune Om–Calculator).

Copilul pornește pe un drum desenat pe o hartă. Pe drum apar animăluțe care au nevoie de ajutor („!” roșu). Copilul atinge animăluțul, rezolvă un mini-joc (un **eveniment**), primește stele și merge mai departe. La capătul drumului primește medalia și scorul.

- **Animale:** câine, pisică, hamster, papagal, pește, iepure.
- **Flow:** ecran principal (buton Start) → hartă cu evenimente alese aleator dintr-un fond comun → ecran final cu scorul.
- **Fără backend**, fără conturi, fără colectare de date despre copil.

Context: [README.md](README.md), [docs/concept.md](docs/concept.md), [docs/decizii.md](docs/decizii.md) (jurnalul de decizii), [docs/alternative-proiectare.md](docs/alternative-proiectare.md).

## Stack și comenzi

**TypeScript + Vite**, HTML/CSS/DOM simplu, **fără framework**. Nu adăuga dependențe sau framework-uri fără o decizie nouă în [docs/decizii.md](docs/decizii.md). Stack-ul poate evolua, dar doar prin decizie a echipei.

```bash
npm install         # instalare dependențe (o dată, sau după ce se schimbă package.json)
npm run dev         # server de dezvoltare: http://localhost:5173 (și adresa „Network” pentru tabletă)
npm run build       # tsc --noEmit + build static în dist/
npm run typecheck   # doar verificarea TypeScript
```

Înainte de orice commit: `npm run build` trebuie să treacă fără erori.

## Structura repo-ului

```
index.html              # pagina jocului, încarcă src/main.ts
src/
  main.ts               # punctul de intrare, navigarea între ecrane
  style.css             # stiluri comune (butoane mari, animații)
  core/                 # sound.ts (voce, sunet), events.ts (registerEvent, tipuri), load-events.ts (încărcare automată)
  screens/              # menu.ts, map.ts, event.ts (rulează un eveniment de pe hartă); (planificat) scor final
  events/               # evenimentele colegilor, câte un folder fiecare (+ fișiere comune <animal>-*.ts/.css)
    <animal>-<nume>/    #   ex. pisica-lapte/  → index.ts + imagini/sunete proprii
docs/                   # documentație de proiectare (în română)
tasks/                  # câte un fișier per task mare; cele gata în tasks/done/
TODO.md                 # tabla de task-uri (sursa de adevăr)
```

Ce e marcat „(planificat)” nu există încă. Când se creează, actualizează această secțiune.

## Cine ce face

| Parte | Responsabil | Unde |
|---|---|---|
| Ecranul principal, harta, ecranul de scor, registrul de evenimente | Bogdan | `src/core/`, `src/screens/`, `src/main.ts` |
| Evenimente pentru animale (câteva de persoană) | fiecare coleg | `src/events/<animal>-<nume>/` |

Numele colegilor și ce evenimente are fiecare se trec în [TODO.md](TODO.md) (câmpul „Responsabil”).

**Regulă de bază:** fiecare lucrează doar în fișierele lui. Un eveniment nu modifică harta, alte evenimente sau `src/core/`. Dacă ai nevoie de ceva nou în `core/` (ex. un sunet comun), cere-l responsabilului sau deschide un task nou.

## Contractul unui eveniment (planificat)

Interfața exactă se stabilește când se face harta. Ideea de la care pornim:

```ts
// src/events/pisica-lapte/index.ts
import { registerEvent } from '../../core/events';

registerEvent({
  id: 'pisica-lapte',          // unic, la fel ca numele folderului
  animal: 'pisica',            // 'caine' | 'pisica' | 'hamster' | 'papagal' | 'peste' | 'iepure'
  title: 'Îi dăm lapte pisicii', // pentru adult / debug, copilul nu citește
  author: 'Nume Coleg',
  start(ctx) {
    // desenezi mini-jocul în ctx.container
    // ctx.speak('Pisica vrea lapte!') pentru instrucțiuni vocale
    // la final: ctx.finish(stele)   // 1–3 stele, niciodată 0
  },
});
```

- Harta alege aleator câteva evenimente din toate cele înregistrate, preferând animale diferite.
- Evenimentul primește un container gol, desenează ce vrea în el și anunță finalul cu `finish`. Harta se ocupă de rest (stele, întoarcere pe hartă, scor).
- Resursele (imagini, sunete) stau în folderul evenimentului.
- Când contractul e implementat, înlocuiește această secțiune cu cel real și adaugă un ghid în `docs/`.

## Reguli de design (pentru orice ecran sau eveniment)

Vin din observarea unui copil care se joacă și din cerințele proiectului. Nu le încălca fără discuție în echipă:

- **Instrucțiuni doar prin voce.** Copilul nu citește, textul de pe ecran e doar pentru adult.
- **Puține ținte, foarte mari:** maxim 4–6 elemente interactive pe ecran, ușor de atins cu tot degetul (și pe smart board).
- **Laudă imediată:** „Foarte bine!”, „Fantastic!”, stea, animație.
- **Greșelile nu se penalizează:** obiectul se clatină, vocea dă un indiciu, copilul încearcă din nou.
- **Ritm rapid:** o interacțiune la câteva secunde. Un eveniment durează ~30–60 de secunde, toată sesiunea ~6 minute.
- **Atingerea e mai ușoară decât tragerea** la 3 ani. Orice drag & drop are toleranță mare.
- Jocul e un moment împărțit cu adultul (părinte / educatoare).
- Fără reclame, fără linkuri externe, fără colectare de date.

## Fluxul de lucru cu task-uri

1. **Sursa de adevăr pentru task-uri este [TODO.md](TODO.md).** Citește-l la începutul fiecărei sesiuni.
2. Fiecare task are un ID (`T01`, `T02`, …). Task-urile mai mari au fișier propriu în `tasks/`, creat după [tasks/_template.md](tasks/_template.md).
3. Statusuri: `[ ]` de făcut · `[~]` în lucru · `[x]` gata · `[!]` blocat (scrie motivul).
4. Când începi un task: marchează-l `[~]` și trece-ți numele la „Responsabil”.
5. Când termini: bifează `[x]`, completează „Rezultat” în fișierul task-ului, mută-l în `tasks/done/` și actualizează linkul din TODO.md.
6. Muncă nouă descoperită → **task nou** în TODO.md (următorul ID liber), nu se face „pe lângă”.
7. Un singur task odată, modificări mici și ușor de verificat.
8. În cod, comentariile `// TODO(Txx): ...` trimit la ID-ul task-ului.
9. Deciziile importante (stack, dependențe noi, schimbări de flow) se notează în [docs/decizii.md](docs/decizii.md).

## Git în echipă

- Fiecare lucrează pe un branch propriu: `nume/Txx-descriere-scurta` (ex. `ana/T31-pisica-lapte`).
- Se face merge în `main` prin pull request, după ce `npm run build` trece și jocul pornește.
- Mesaje de commit în română, cu ID-ul task-ului: `T03: alegere stack`.
- Nu se fac commit-uri cu `node_modules/` sau `dist/` (sunt în `.gitignore`).

### Pentru Claude

- **Claude nu face commit și nu face push.** Doar scrie/modifică fișiere local. Commit-ul și push-ul le face omul.
- La final, Claude sugerează un mesaj de commit de forma de mai sus.
- Claude lucrează doar în partea omului cu care vorbește (ex. în evenimentele lui) și nu modifică evenimentele altor colegi sau `src/core/` fără să ceară.

## Limbă și stil

- Documentația și task-urile sunt **în română**, cu diacritice (ă, â, î, ș, ț).
- Textele afișate sau rostite copilului sunt în română. Identificatorii din cod pot fi în engleză.
- Numele de fișiere și foldere: fără diacritice și fără spații (`pisica-lapte`, `alternative-proiectare.md`).

## Materiale de proiectare

Prezentările și schițele (pptx/png) sunt păstrate în afara repo-ului, în fișierele proiectului IOC. Rezumatul lor e în `docs/`.
