import type { ChordShape } from '../types'

/**
 * Knihovna prstokladů. Klíč je název akordu (česky: B = b/Bb, H = h).
 * Pro vyhledání se názvy sjednocují (Bb → B, Eb → D#, Ami → Am), viz chordKey().
 */
export const CHORD_SHAPES: Record<string, ChordShape> = {
  // ---- základní otevřené ----
  C: { frets: 'x32010', fingers: '032010' },
  D: { frets: 'xx0232', fingers: '000132' },
  E: { frets: '022100', fingers: '023100' },
  F: { frets: '133211', fingers: '134211' },
  G: { frets: '320003', fingers: '210003' },
  A: { frets: 'x02220', fingers: '001230' },
  B: { frets: 'x13331', fingers: '012341' },
  Dm: { frets: 'xx0231', fingers: '000231' },
  Em: { frets: '022000', fingers: '023000' },
  Am: { frets: 'x02210', fingers: '002310' },
  'F#m': { frets: '244222', fingers: '134111' },
  Hm: { frets: 'x24432', fingers: '013421' },

  // ---- septakordy / maj7 ----
  A7: { frets: 'x02020', fingers: '002030' },
  C7: { frets: 'x32310', fingers: '032410' },
  D7: { frets: 'xx0212', fingers: '000213' },
  E7: { frets: '020100', fingers: '020100' },
  G7: { frets: '320001', fingers: '320001' },
  H7: { frets: 'x21202', fingers: '021304' },
  Fmaj7: { frets: 'xx3210', fingers: '003210' },
  Bmaj7: { frets: 'x13231', fingers: '013241' },
  Gm: { frets: '310033', fingers: '210034' },

  // ---- sus / add ----
  Asus2: { frets: 'x02200', fingers: '001200' },
  Asus4: { frets: 'x02230', fingers: '001230' },
  Csus2: { frets: 'x30033', fingers: '010034' },
  Cadd9: { frets: 'x32033', fingers: '021034' },
  Dsus2: { frets: 'xx0230', fingers: '000130' },

  // ---- z tvých papírů ----
  Hsus4: { frets: 'x24422', fingers: '013411' }, // Aneta Langerová (v originále „Bsus4“)
  'C#m': { frets: 'x46654', fingers: '013421' },
  'D#': { frets: 'x6534x', fingers: '043120' }, // = Eb (Es), Wanastowi Vjecy
  'F/C': { frets: 'x3321x', fingers: '034210' }, // Let It Be
}
