# Delego Pro

Modern, statikus GitHub Pages prototípus egy céges feladatdelegációs felülethez.

## Első verzió

- Külön tulajdonosi és alkalmazotti nézet.
- A tulajdonos minden feladatot lát.
- Az alkalmazott csak a hozzá rendelt feladatokat látja.
- Egy feladathoz több felelős rendelhető.
- Határidő, prioritás, státusz és leírás kezelése.
- Tulajdonosi prioritási sorrend módosítás.
- Böngészőben mentett demóállapot `localStorage` alapon.
- Többnyelvűségre előkészített szövegkezelés a `locales/` mappában.
- Moduláris JavaScript és CSS szerkezet.

## Szerkezet

- `index.html`: statikus belépési pont.
- `js/`: adat, állapot, szolgáltatás, UI és eseménykezelés.
- `css/`: kisebb, felelősségi kör szerint bontott stílusfájlok.
- `locales/`: fordítási állományok.
- `AGENTS.md`: projektfejlesztési szabályok.

## GitHub Pages publikálás

1. Repository `Settings`.
2. `Pages`.
3. Source: `Deploy from a branch`.
4. Branch: `main`, folder: `/root`.
5. Mentés után a GitHub ad egy publikus URL-t.

## Fontos

Ez kliensoldali prototípus. Valódi belépéshez, több eszköz közötti szinkronhoz és jogosultságkezeléshez később backend vagy szolgáltatás kell, például Supabase, Firebase vagy saját API.
