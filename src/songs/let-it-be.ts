import type { SongInput } from '../types'

export default {
  title: 'Let It Be',
  toLearn: true,
  artist: 'The Beatles',
  key: 'C',
  notes: `4/4. F Em Dm = po čtvrťových (tercie).
Text zatím chybí – pošli ho a nafituju akordy.`,
  patterns: [{ name: 'Strumming', strokes: 'D...D.DU' }],
  text: `
Sloka: |: C | G | Am | F/C |
       | C | G | F Em Dm | C :|

Ref:   | Am | G | F | C |
       | % | G | F Em Dm | C |
`,
} satisfies SongInput
