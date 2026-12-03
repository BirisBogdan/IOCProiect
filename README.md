# Am grijă de animăluțul meu – Harta aventurii

Joc web educativ pentru copii de **3–4 ani** (grădiniță), realizat ca proiect la disciplina **IOC** (Interacțiune Om–Calculator), anul universitar 2026–2027.

Copilul pornește pe un drum desenat pe o hartă. Pe drum îl așteaptă animăluțe care au nevoie de ajutor: un cățel flămând, o pisică murdară, un papagal care vrea apă. Copilul atinge animăluțul, îl ajută printr-un mini-joc scurt, primește stele și merge mai departe. La capătul drumului primește medalia și vede câte stele a adunat.

Jocul e ghidat prin voce, deci copilul nu trebuie să știe să citească. Se joacă prin atingere sau click.

## Pe scurt

| | |
|---|---|
| Public țintă | copii de 3–4 ani, acasă sau la grădiniță, singuri sau cu un adult |
| Animăluțe | câine, pisică, hamster, papagal, pește, iepure |
| Flow | ecran principal (Start) → harta aventurii → ecran final cu scorul |
| Evenimente | mini-jocuri de ~30–60 s, alese aleator la fiecare joc |
| Durata unei sesiuni | ~6 minute |
| Platformă | browser: calculator, tabletă, smart board |
| Instrucțiuni | prin voce, fără text obligatoriu |
| Greșeli | nu se penalizează: obiectul se clatină și vocea dă un indiciu |
| Date | fără backend, fără conturi, fără colectare de date |

## Stadiul proiectului

| Parte | Stare |
|---|---|
| Ecranul principal (titlu, animăluțe, buton Start cu voce, sunet pornit/oprit) | ✅ gata |
| Harta aventurii, navigare, ecranul de scor | ⏳ în lucru |
| Contractul pentru evenimente (cum își adaugă colegii mini-jocurile) | ⏳ urmează |
| Evenimentele pentru fiecare animal | ⏳ după contract |

Lista completă de task-uri e în [TODO.md](TODO.md).

## Cum rulez proiectul

Ai nevoie de [Node.js](https://nodejs.org) 20.19+ sau 22+.

```bash
npm install       # o singură dată (sau după ce se schimbă package.json)
npm run dev       # pornește jocul la http://localhost:5173
```

| Comandă | Ce face |
|---|---|
| `npm run dev` | server de dezvoltare cu reîncărcare automată |
| `npm run build` | verifică tipurile TypeScript și face build-ul final în `dist/` |
| `npm run preview` | servește build-ul din `dist/` ca să-l verifici |
| `npm run typecheck` | doar verificarea TypeScript |

Cu `npm run dev` jocul se poate deschide și de pe tabletă sau smart board din aceeași rețea, la adresa „Network” afișată în terminal.

## Stack

- **TypeScript** pentru tot codul jocului
- **Vite** pentru serverul de dezvoltare și build
- **HTML / CSS / DOM simplu**, fără framework
- Vocea, deocamdată, prin sinteza vocală a browserului (`speechSynthesis`, ro-RO). Mai târziu, înregistrări audio.

Motivul alegerii e notat în [docs/decizii.md](docs/decizii.md).

## Structura repo-ului

```
IOCProiect/
├── index.html          # pagina jocului, încarcă src/main.ts
├── package.json        # dependențe și comenzi npm
├── tsconfig.json       # setări TypeScript
├── vite.config.ts      # setări Vite
├── src/
│   ├── main.ts         # punctul de intrare (acum: ecranul principal)
│   └── style.css       # stiluri comune: butoane mari, animații
├── docs/               # documentație de proiectare
├── tasks/              # câte un fișier per task mare; cele terminate în tasks/done/
├── TODO.md             # tabla de task-uri
└── CLAUDE.md           # reguli de lucru pentru echipă și pentru Claude Code
```

Pe măsură ce se construiește harta, vor apărea `src/core/` (navigare, voce, registrul de evenimente), `src/screens/` (hartă, scor) și `src/events/` (mini-jocurile colegilor, câte un folder fiecare).

## Cum lucrăm în echipă

- Fiecare ia un task din [TODO.md](TODO.md) și își trece numele în dreptul lui.
- Fiecare lucrează pe branch-ul lui (`nume/Txx-descriere`) și face merge în `main` prin pull request.
- Înainte de commit, `npm run build` trebuie să treacă.
- Fiecare modifică doar fișierele lui: harta nu știe ce e într-un eveniment, iar un eveniment nu modifică harta.

Detalii și regulile de design pentru copii: [CLAUDE.md](CLAUDE.md).

| Cine | Ce face |
|---|---|
| Bogdan Biriș | ecranul principal, harta aventurii, ecranul de scor |
| colegii din echipă | evenimentele pentru animăluțe (vezi T30–T35 în [TODO.md](TODO.md)) |

## Documentație

- [docs/concept.md](docs/concept.md) – ideea jocului și sarcinile pentru fiecare animal
- [docs/decizii.md](docs/decizii.md) – jurnalul de decizii (stack, varianta aleasă)
- [docs/alternative-proiectare.md](docs/alternative-proiectare.md) – variantele de design analizate înainte de alegere
