# Projekt szabályok

Mindig magyarul válaszolj, ha magyarul kérdezek.

## Kódminőség

- Kerülni kell a nagy fájlokat. Ami önálló felelősség, külön fájlba kerüljön.
- A cél jövőbiztos, rendszerezett, könnyen bővíthető kód.
- A fájlok felelősség szerint legyenek bontva: adat, állapotkezelés, szolgáltatás, renderelés, eseménykezelés, stílus és lokalizáció.
- Ne legyen hardcoded felhasználói szöveg JavaScriptben vagy HTML-ben, ha fordítási kulccsal megoldható.
- Az alapértelmezett fejlesztési irány a többnyelvűség.
- Új UI szöveg először a `locales/` fordítási fájlokba kerüljön.
- CSS-ben a közös tokenek és újrafelhasználható osztályok legyenek az elsődlegesek.
- Ne növeld vakon a fájlokat. 250-300 sor körül felelősségi review szükséges.
- A projekt statikus GitHub Pages oldalként fusson backend nélkül is.

## Publikálás

- A `main` branch legyen GitHub Pages-kompatibilis.
- A publikus belépéshez később valódi auth/backend szükséges; a jelenlegi login demó-szerepkörváltás.
