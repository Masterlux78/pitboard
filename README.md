# Pitboard Race Display

Et LED-display i browseren til Formel 1. Det viser nedtælling til næste session, seneste resultat, stillingen for kørere og konstruktører, live timing og race alerts (overhalinger, battles, safety car, VSC, rødt/grønt flag og målflag).

Åbn siden i fuld skærm på en tablet eller en gammel skærm, og brug den som display på hylden.

## Data

- Kalender, resultater og stillinger: [Jolpica F1](https://api.jolpi.ca)
- Live timing: [OpenF1](https://openf1.org). Under sessioner kan OpenF1 kræve en konto, og så viser displayet bare de almindelige skærme.
- Vejr: [Open-Meteo](https://open-meteo.com)

Det er et uofficielt fanprojekt og ikke tilknyttet Formula 1.

## Mine aktier

`aktier/` er en lille app til at følge dine aktier på tværs af depoter (fx SJF Bank og endavu). Den viser samlet værdi i DKK, dagens udvikling, afkast, en fordeling som treemap og en kursgraf for hver aktie.

- Alle kurser og valutakurser hentes live fra Yahoo Finance via en offentlig CORS-proxy og opdateres hvert 30. sekund. Der vises ingen faste eller gamle tal uden tydelig markering.
- Aktier uden børsnotering kan få en manuel kurs.
- Data gemmes kun i browseren. Brug Eksportér/Importér i menuen til backup og til at flytte mellem enheder.
- På iPhone: Del → “Føj til hjemmeskærm”.

### Stabile kurser: egen proxy (gratis, 5 min.)

Yahoo tillader ikke, at en hjemmeside henter kurser direkte. Appen bruger derfor en gratis offentlig proxy (allorigins.win), men den fejler tit. Med din egen lille Cloudflare Worker bliver det stabilt:

1. Opret en gratis konto på [dash.cloudflare.com](https://dash.cloudflare.com).
2. Tryk [Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/Masterlux78/pitboard/tree/main/worker) og følg trinene. Du kan også gå til **Workers & Pages → Create → Hello World**, trykke **Edit code**, indsætte indholdet af `worker/src/index.js` og trykke **Deploy**.
3. Kopiér adressen, fx `https://aktier-proxy.dit-navn.workers.dev`.
4. I appen: tryk **⋯** → **Egen proxy-URL**, indsæt adressen og luk menuen.

Workeren henter kun fra Yahoo Finance og ligger inden for Cloudflares gratis kvote (100.000 kald om dagen).
