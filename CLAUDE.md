# Zpěvník

React 19 + Vite + TypeScript, react-router (HashRouter). Komunikace s uživatelem česky.

## Spuštění
- `npm run dev` → http://localhost:5173 · `npm run build` · `npm test` (vitest) · `npm run lint`

## Přidání písničky (uživatel pošle text / obrázek se zpěvníkem)
- Nový soubor `src/songs/<slug-bez-diakritiky>.ts`, `export default {...} satisfies SongInput` – načte se sám (import.meta.glob).
- Pole: `title`, `artist?`, `capo?`, `key?`, `notes?`, `images?`, `patterns?`, `toLearn?`, `inProgress?`, `text`.
- `toLearn: true` → písnička je v seznamu v oddílu „To learn“.
- `patterns`: rytmus pravé ruky `{ name, strokes?, text?, note? }`; `strokes` 8 (osminy) / 16 (šestnáctiny) znaků:
  `D` dolů, `U` nahoru, `X` dušený, `B` bas, `.` nic; víc řádků pod sebou = pole `['D...D.DU', '.UD.D.DU']`. `text` = taby / brnkání (monospace).
- Forma bez textu: řádky `Sloka: |: D | Asus4 | G | % :|` (akordy se obarví a mají prstoklady).
- `text`: akordy NAD textem zarovnané mezerami (monospace) – formát uživatele; nebo inline `[Am]`.
  Značky `1.`, `Ref:`, `R:` na začátku řádku; pokračovací řádky odsazené 3 mezerami.
  V template literalu escapovat `` ` `` a `${`.
- Notace česky: **B = Bb, H = h**.

## Pravidla od uživatele pro vkládání písniček (DODRŽOVAT)
- **Akordy jsou vždy uživatelovy.** Z jeho ručních papírů (forma, akordy, pattern) se bere harmonie;
  ze screenshotů z webu (pisnicky-akordy.cz apod.) se bere **jen text** a akordy uživatele se na něj napasují
  (stejná místa v textu, záměna typu A → Asus4, C → Cadd9 podle jeho papíru).
  Když nejde jednoznačně napasovat (jiná harmonie, jiný počet taktů) → zeptat se, nehádat.
- Pošle-li mapování („D=D7, A=A7, Em=E7, C=Cadd9“) → aplikovat na celou písničku, zapsat do `notes`.
- Pošle-li „chci to v G“ → uložit už transponované a vyplnit `key`.
- Ruční papír: forma → do `text` jako řádky `Sloka: |: D | Asus4 | G | % :|`; pattern pravé ruky →
  `patterns.strokes` (počítání „prv-ní-dru-há…“ = osminy, „prv-ní-do-ba-…“ = šestnáctiny); brnkání („Bass|GHGEGHG“,
  „B|g e h g“) → `patterns.text` s řádkem dob; nejisté čtení rukopisu poznamenat v `notes` a zeptat se.
- **Forma v `notes` vždy po řádcích pod sebou** (Intro 2× / Sloka 4× / Ref 2× …), ne v jednom řádku s „·“.
- Mezihry typu „G, D, Am, C“ → samostatný řádek akordů bez čárek (aby se obarvily).
- „dej do to learn“ → `toLearn: true`; „in progress“ → `inProgress: true` (oddíl nad To learn).
- Zarovnání ze screenshotu: sloupec akordu = (x akordu − x začátku řádku) / šířka znaku (~9,3 px; změřit
  podle délky řádku). Řádky skládat skriptem (akord na sloupec, min. 1 mezera mezi akordy), ne ručně.
- Text **nestahovat z webu sám** (autorská práva, web je veřejný) – texty posílá uživatel. Lidovky lze napsat.
- Po přidání: `npm test`, `npm run lint`, `npm run build`, screenshot kontrola (headless Chrome + `vite preview`),
  kontrola na localhostu. Push/nasazení jen na pokyn uživatele.

## Obrázky (pattern, rytmus…)
- Soubor do `public/images/<slug>-<co>.png`, v písničce `images: ['images/…']`.
- Obrázek vložený do chatu nejde uložit – ať uživatel pošle cestu k souboru (přetažení do terminálu).

## Prstoklady
- Pošle-li uživatel diagram akordu → přidat do `src/data/chordShapes.ts` (nekreslit jako obrázek).
- `frets` od hluboké E: `'x32010'`, `fingers` `'032010'`; víc jedniček na stejném pražci = barré.
- Diagramy se u písničky zobrazí automaticky; akord bez prstokladu se ukáže jako „bez prstokladu“.

## Vzhled
- Výchozí světlý režim, černý text, červené akordy; přepínač ☾/☀ v seznamu (localStorage `theme`).
- Prstoklady a patterny vedle sebe (`.song-aids`), patterny velké. Kytara v pozadí, patička verze + „O mně“ (#/o-mne, `src/data/about.ts`).

## Nasazení (mobil) – GitHub Pages
- URL: https://vojtazahradnik-a11y.github.io/zpevnik/ · repo `vojtazahradnik-a11y/zpevnik` (veřejné).
- **Nasazovat (push) JEN když o to uživatel řekne.** Jinak jen lokálně: běží `npm run dev` (http://localhost:5173),
  uživatel kontroluje tam (Vite se po uložení sám obnoví).
- Nasazení: `npm test && npm run build`, pak commit + `git push` → GitHub Action
  (`.github/workflows/deploy.yml`) otestuje, sestaví a nasadí (~1 min). Stav: `gh run list`.
- Commity s noreply e-mailem (nastaveno v lokálním git configu repa).
