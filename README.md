# Am grijă de animăluțul meu

Joc web educativ pentru copii de **3–4 ani** (grădiniță), realizat ca proiect la disciplina **IOC** (Interacțiune Om–Calculator), anul universitar 2026–2027.

Copilul își alege un animăluț de companie și are grijă de el: îl hrănește, îl spală și se joacă cu el. Jocul este complet vizual și ghidat prin voce, așa că micuțul nu trebuie să știe să citească. Se joacă doar prin atingere / click sau trăgând cu degetul.

## Pe scurt

| | |
|---|---|
| Public țintă | copii de 3–4 ani, acasă sau la grădiniță |
| Durata unei sesiuni | ~6 minute |
| Platformă | browser (calculator, tabletă, smart board) |
| Instrucțiuni | audio, fără text obligatoriu |
| Greșeli | nu se penalizează: obiectul se clatină și vocea dă un indiciu |
| Recompense | stea mare pentru fiecare reușită, obiecte de colecție, sărbătoare finală |
| Salvare progres | nu, deocamdată |

## Stadiul proiectului

🟡 **Faza de proiectare.** Avem trei alternative de proiectare schițate și urmează discuția cu clientul. Stack-ul tehnic **nu este încă ales**, deci în repo nu există încă cod.

Detalii:
- [docs/concept.md](docs/concept.md) – ideea jocului, animalele și sarcinile lor
- [docs/alternative-proiectare.md](docs/alternative-proiectare.md) – variantele de design și întrebările pentru client
- [docs/decizii.md](docs/decizii.md) – jurnal de decizii (stack, varianta aleasă etc.)
- [TODO.md](TODO.md) – lista de task-uri a proiectului
- [CLAUDE.md](CLAUDE.md) – reguli de lucru pentru Claude Code în acest repo

## Structura repo-ului

```
IOCProiect/
├── CLAUDE.md                 # instrucțiuni pentru Claude Code
├── README.md                 # acest fișier
├── TODO.md                   # tabla de task-uri (index)
├── tasks/                    # câte un fișier per task mai mare
│   ├── _template.md
│   ├── T01-...md
│   └── done/                 # task-urile terminate se mută aici
├── docs/                     # documentație de proiectare
└── src/                      # codul jocului (gol până alegem stack-ul)
```

## Cum rulez proiectul

_Va fi completat după alegerea stack-ului (vezi [T03](tasks/T03-alegere-stack.md))._

## Echipa

- Bogdan Biriș
- _(de completat)_
