# Zpěvník

React 19 + Vite + TypeScript, react-router (HashRouter). Komunikace s uživatelem česky.

## Spuštění
- `npm run dev` → http://localhost:5173 · `npm run build` · `npm test` (vitest) · `npm run lint`

## Přidání písničky (uživatel pošle text / obrázek se zpěvníkem)
- Nový soubor `src/songs/<slug-bez-diakritiky>.ts`, `export default {...} satisfies SongInput` – načte se sám (import.meta.glob).
- Pole: `title`, `artist?`, `capo?`, `key?`, `notes?`, `images?`, `patterns?`, `toLearn?`, `text`.
- `toLearn: true` → písnička je v seznamu v oddílu „To learn“.
- `patterns`: rytmus pravé ruky `{ name, strokes?, text?, note? }`; `strokes` 8 (osminy) / 16 (šestnáctiny) znaků:
  `D` dolů, `U` nahoru, `X` dušený, `B` bas, `.` nic. `text` = taby / brnkání (monospace).
- Forma bez textu: řádky `Sloka: |: D | Asus4 | G | % :|` (akordy se obarví a mají prstoklady).
- `text`: akordy NAD textem zarovnané mezerami (monospace) – formát uživatele; nebo inline `[Am]`.
  Značky `1.`, `Ref:`, `R:` na začátku řádku; pokračovací řádky odsazené 3 mezerami.
  V template literalu escapovat `` ` `` a `${`.
- Notace česky: **B = Bb, H = h**.

## Obrázky (pattern, rytmus…)
- Soubor do `public/images/<slug>-<co>.png`, v písničce `images: ['images/…']`.
- Obrázek vložený do chatu nejde uložit – ať uživatel pošle cestu k souboru (přetažení do terminálu).

## Prstoklady
- Pošle-li uživatel diagram akordu → přidat do `src/data/chordShapes.ts` (nekreslit jako obrázek).
- `frets` od hluboké E: `'x32010'`, `fingers` `'032010'`; víc jedniček na stejném pražci = barré.
- Diagramy se u písničky zobrazí automaticky; akord bez prstokladu se ukáže jako „bez prstokladu“.

## Vzhled
- Výchozí světlý režim, černý text, červené akordy; přepínač ☾/☀ v seznamu (localStorage `theme`).

## Nasazení (mobil) – GitHub Pages
- URL: https://vojtazahradnik-a11y.github.io/zpevnik/ · repo `vojtazahradnik-a11y/zpevnik` (veřejné).
- Po každé změně: `npm test && npm run build` lokálně, pak commit + `git push` → GitHub Action
  (`.github/workflows/deploy.yml`) otestuje, sestaví a nasadí (~1 min). Stav: `gh run list`.
- Commity s noreply e-mailem (nastaveno v lokálním git configu repa).
