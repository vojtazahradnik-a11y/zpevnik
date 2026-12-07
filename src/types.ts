/** Písnička tak, jak se zapisuje do souboru v src/songs/. */
export interface SongInput {
  title: string
  artist?: string
  /** Kapodastr na pražci… */
  capo?: number
  /** Tónina, jen informativně. */
  key?: string
  /** Volné poznámky (rytmus, struktura, tipy). Víc řádků je OK. */
  notes?: string
  /** Obrázky z public/images/, např. 'images/nad-stadem-koni-pattern.png'. */
  images?: string[]
  /** Text s akordy – nad řádky nebo v [hranatých] závorkách. */
  text: string
}

export interface Song extends SongInput {
  /** Odvozeno z názvu souboru, slouží jako URL. */
  id: string
}

/**
 * Prstoklad akordu na kytaru. Struny se píšou od nejhlubší (E) po nejvyšší (e).
 *   frets:   'x32010'  – číslo pražce, 0 = prázdná struna, x = nehraje
 *   fingers: '032010'  – kterým prstem (1–4), 0 = žádný; víc jedniček na stejném pražci = barré
 * Pro pražce ≥ 10 se hodnoty oddělí mezerou: 'x 10 12 12 12 10'.
 */
export interface ChordShape {
  frets: string
  fingers?: string
}
