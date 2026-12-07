import type { ChordShape } from '../types'

/**
 * Knihovna prstokladů. Klíč je název akordu (česky: B = b/Bb, H = h).
 * Pro vyhledání se názvy sjednocují (Bb → B, Ami → Am), viz chordKey().
 */
export const CHORD_SHAPES: Record<string, ChordShape> = {
  C: { frets: 'x32010', fingers: '032010' },
  Dm: { frets: 'xx0231', fingers: '000231' },
  F: { frets: '133211', fingers: '134211' },
  G: { frets: '320003', fingers: '210003' },
  B: { frets: 'x13331', fingers: '012341' },
}
