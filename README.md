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
