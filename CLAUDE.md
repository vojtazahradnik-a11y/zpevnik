# Zpěvník

React 19 + Vite + TypeScript, react-router (HashRouter). Komunikace s uživatelem česky.

## Spuštění
- `npm run dev` → http://localhost:5173 · `npm run build` · `npm test` (vitest) · `npm run lint`

## Přidání písničky (uživatel pošle text / obrázek se zpěvníkem)
- Nový soubor `src/songs/<slug-bez-diakritiky>.ts`, `export default {...} satisfies SongInput` – načte se sám (import.meta.glob).
- Pole: `title`, `artist?`, `capo?`, `key?`, `notes?`, `images?`, `text`.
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

## Nasazení (mobil) – Claude artifact
- Artifact `573d6d4f-…` byl 2026-12-07 smazán / není dostupný → při dalším nasazení vytvořit nový (bez slug) a slug sem zapsat.
- Po každé změně: `npm run build` → `publish_files` se všemi soubory z `dist/` (index.html, assets/*, images/*),
  `mode: "replace"` (názvy assets mají hash, staré se tak smažou), `base_version` z get_artifact.
