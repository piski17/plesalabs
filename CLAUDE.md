# plesalabs – návod pre Claude Code

Repozitár Michalovej značky **Tvorio** („Vibe coding štúdio“, slogan „Nápad. Kód. Hotovo.“) a jeho menších appiek.

- **Hosting:** GitHub Pages z vetvy `main`, koreň repozitára → https://piski17.github.io/plesalabs/ . Push do `main` = nasadenie. Netlify sa už nepoužíva.
- **Majiteľ:** Michal (GitHub `piski17`). Komunikuj **po slovensky**, stručne. Zmeny chce rovno nasadené. Názor často mení, preto drž zmeny malé a vratné.
- Každá appka je jeden priečinok s vlastným `index.html`, `manifest` a `sw.js`. **Pri každej zmene appky zvýš verziu cache v jej `sw.js`.**

## Priečinky

| Priečinok | Čo to je | Cache v sw.js |
|---|---|---|
| `/` (`index.html`) | Web Tvorio: služby, projekty, smery (Tvorio Web/Apps/Games/Lab), ako tvoríme, o nás, FAQ, kontakt | – |
| `fit/` | **Fitio**: tréningový denník, jedlo s kalóriami a skenovaním čiarových kódov, doplnky, jedálniček, plán. Má režim majiteľa (Michalov plán) a režim klienta (sprievodca). | `zkfit-vN` |
| `skok/` | **Flipzy 2.0**: hra, kde ťuknutím prepínaš gravitáciu (canvas). „by Tvorio“. | `flipzy-v2-N` |
| `expenzo/` | **Súkromná** appka iba pre Michala. **Nikde ju neuvádzaj** (nie na webe Tvorio ani v zoznamoch), ostáva `noindex`. | `expenzo-vN` |
| `kvizzo/`, `trivio/` | Iba presmerovania na Quizzy (https://piski17.github.io/quizzy/, repozitár `piski17/quizzy`). `kvizzo/logo-square.png` používa karta na webe. | – |
| `img/` | Obrázky webu (logo Tvorio, TIPRION erb…). | – |

## Web Tvorio

- **Vzhľad:** čierna `#0A0A0B` so zlatým gradientom (`#F6DFA0` / `#E3C27A` / `#C9A24A`), nadpisy písmom Sora, text písmom Figtree. Logo je zlatá zaoblená dlaždica s tmavým „T“, kurzorom a iskrou.
- **Projekty na webe:** TipRadar, TIPRION, Fitio, Flipzy, Quizzy (Tvorio Games). Expenzo tam **nepatrí**.
- Keď Michal schváli návrh, aplikuj **celý** vzhľad návrhu, nie iba jeho časti.
- Kontakt je Michalov e-mail, ktorý sa skladá v JavaScripte (mailto + kopírovať). Inam ho nevypisuj.

## Pravidlá

- Do repozitára **nikdy** nedávaj súkromné údaje: sumy, platby, kontakty klientov, osobné údaje, tokeny ani API kľúče. Kľúče a tokeny (napr. GitHub token pre synchronizáciu Fitia cez gist) zadáva používateľ v appke a ostávajú iba v localStorage zariadenia.
- Dáta appiek sú v localStorage. Kľúče nemeň, inak by používatelia prišli o dáta.
- Nekopíruj existujúce hry, relácie ani značky. Rob vlastné názvy aj vzhľad.
- Commity podpisuj ako Michal: `git -c user.name=Michal -c user.email=96801837+piski17@users.noreply.github.com commit`. Správu píš po slovensky.

## Súvisiace repozitáre

- `piski17/quizzy`: hra Quizzy (vlastný CLAUDE.md)
- `piski17/football-tips-web`: TipRadar a TIPRION (vlastný CLAUDE.md)
