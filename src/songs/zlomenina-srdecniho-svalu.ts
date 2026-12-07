import type { SongInput } from '../types'

export default {
  title: 'Zlomenina srdečního svalu',
  artist: 'Wanastowi Vjecy',
  key: 'G',
  notes: `4/4. Eb = Es (na displeji po transpozici D#).
Pattern byl na papíře pod touhle písničkou – kdyby patřil k Mezi horami, řekni.
Text zatím chybí – pošli ho a nafituju akordy.`,
  patterns: [{ name: 'Pattern (šestnáctiny)', strokes: 'D.DUD..U.UD.D.DU' }],
  text: `
Sloka: |: G | D | Am | C Eb :|

Ref:   | G | D | Am C | F D |
       | G | D | Am C | F D |
`,
} satisfies SongInput
