import type { SongInput } from '../types'

export default {
  title: 'Bůh a nebe',
  toLearn: true,
  artist: 'UDG',
  key: 'C',
  notes: `4/4. Forma:
  Intro 2×
  Sloka 4×
  Ref 2×
  Sloka 8×
  Ref 2×
  Outro
Pattern sloky je na papíře hustý – ověř. Outro (tab v C) zatím nepřepsané.
Text zatím chybí – pošli ho a nafituju akordy.`,
  patterns: [
    { name: 'Sloka (šestnáctiny)', strokes: 'D.UDD.D..UDUD.DU' },
    { name: 'Ref (šestnáctiny)', strokes: 'D..U..UD.UD.D.DU' },
  ],
  text: `
Intro: |: Asus4 | Cadd9 :|

Sloka: |: Asus4 Cadd9 | G Cadd9 :|

Ref:   |: F | G | C | Am :|
`,
} satisfies SongInput
