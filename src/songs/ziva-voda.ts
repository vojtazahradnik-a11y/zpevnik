import type { SongInput } from '../types'

export default {
  title: 'Živá voda',
  inProgress: true,
  artist: 'Aneta Langerová',
  capo: 1,
  key: 'E',
  notes: `Akordy jsou zapsané bez kapodastru (hmatové). Hsus4 = v originále „Bsus4“ (B anglicky = H).
Intro brnkat. Druhá sloka je bez posledních dvou taktů (| E | % |).
Text zatím chybí – pošli ho a nafituju akordy.`,
  patterns: [
    {
      name: 'Sloka – vybrnkávání (E)',
      text: `
e |---0-------0-----|
h |---0-------0-----|
g |-1---1---1---1---|
D |-----------------|
A |-----------------|
E |0-------0--------|
   1 + 2 + 3 + 4 +`,
    },
    { name: 'Strumming', strokes: 'D.DU.UD.' },
  ],
  text: `
Intro: |: E | % | Hsus4 | % :|
(brnkat)

1.     |: E | % | Hsus4 | % :|
       | F#m | % | Asus2 | Hsus4 |
       | E | % |

2.     |: E | % | Hsus4 | % :|
       | F#m | % | Asus2 | Hsus4 |

Ref:   |: E | % | Hsus4 | % |
       | C#m | % | Asus2 | Asus2 Hsus4 :|
(Asus2 v posledním taktu půlová)
`,
} satisfies SongInput
