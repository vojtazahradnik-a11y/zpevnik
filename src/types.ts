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
  /** true = písnička se teprve učím → v seznamu v oddílu „To learn“. */
  toLearn?: boolean
  /** true = právě se učím → v seznamu v oddílu „In progress“ (nad „To learn“). */
  inProgress?: boolean
  /** Obrázky z public/images/, např. 'images/nad-stadem-koni-pattern.png'. */
  images?: string[]
  /**
   * Rytmus pravé ruky / brnkání. `strokes` = jeden znak na políčko (8 = osminy, 16 = šestnáctiny):
   *   D dolů · U nahoru · X dušený úder · B bas · . nic.  `text` = volný text (taby), monospace.
   */
  patterns?: StrumPattern[]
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

export interface StrumPattern {
  name: string
  /** jeden řádek, nebo víc řádků pod sebou (pod jednou hlavičkou dob) */
  strokes?: string | string[]
  text?: string
  note?: string
}
