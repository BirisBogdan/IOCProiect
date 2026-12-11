# Jurnal de decizii

Fiecare decizie importantă se notează aici, cea mai nouă sus.

| Data | Decizie | Motiv | Task |
|---|---|---|---|
| 2026-12-11 | Harta preia automat orice `src/events/*/index.ts` care face `export default` unui eveniment (sau apelează `registerEvent`). Deocamdată fiecare eveniment e de sine stătător: stelele se arată la final, dar nu se adună într-un scor. Butonul temporar „Peste” a fost scos de pe ecranul principal. | colegii au scris deja evenimentele cu `export default`, fără să știe de registru; așa intră pe hartă fără să le modificăm codul | T22, T24 |
| 2026-12-03 | Stack tehnic: **TypeScript + Vite**, HTML/CSS/DOM simplu, fără framework. Poate evolua pe parcurs (Vite permite adăugarea ulterioară a unei librării, de ex. React). | decizia echipei; rulează în browser fără instalare, build static, ușor de învățat; fiecare coleg își poate scrie evenimentele independent | T03 |
| 2026-12-03 | Varianta de joc: **Harta aventurii** – copilul ajută animăluțele de-a lungul unui drum pe hartă. Flow: ecran principal (Start) → hartă cu evenimente randomizate → scor final. Animale: câine, pisică, hamster, papagal, pește, iepure. Fiecare coleg face câteva evenimente; Bogdan face meniul principal și harta. | decizia echipei, pornind de la varianta 2 „Misiune: Salvăm animalele!” | T04 |
| 2026-11 | Jocul rulează în browser, fără backend, fără salvare de progres | cerința din prezentarea inițială | T00 |
