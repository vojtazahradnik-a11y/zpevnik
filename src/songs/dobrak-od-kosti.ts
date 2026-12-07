import type { SongInput } from '../types'

export default {
  title: 'Dobrák od kosti',
  artist: 'Chinaski',
  key: 'D',
  notes: `4/4. Text zatím chybí – pošli ho a nafituju akordy.
G Cadd9 na konci sloky = dvě půlové.`,
  patterns: [
    { name: 'Sloka – takt A (3×)', strokes: 'B...D.DU', note: 'první úder basem' },
    { name: 'Sloka – takt B (1×)', strokes: 'UD..D.DU' },
    { name: 'Ref + Bridge (A, B, A, B…)', strokes: 'D...D.DU' },
    { name: '…takt B', strokes: 'UD..D.DU' },
    { name: 'Ref 2 – G Cadd9 G (7. takt)', strokes: 'D.DU..UD', note: 'G na 1, Cadd9 na 2, G na 4+' },
    { name: 'Ref 2 – Cadd9 G Cadd9 (8. takt)', strokes: 'DU.UD.D.', note: 'Cadd9 na 1, G na 2+, Cadd9 na 4' },
  ],
  text: `
Intro:   | D | Asus4 | G | % |

Sloka 1: | D | Asus4 | G | % |
         |: D | Asus4 | G | G Cadd9 :|

Mezihra: | D | Asus4 | G | % |
(pískání)

Sloka 2: |: D | Asus4 | G | % :|
         | D | Asus4 | G | G Cadd9 |

Ref:     |: D | % | Asus4 | % |
         | G | % | % | % :|

Sloka 3: |: D | Asus4 | G | % :|
         | D | Asus4 | G | G Cadd9 |

Bridge:  |: D | % | Asus4 | % |
         | G | % | % | % :|
(pattern jako ref)

Ref 2:   | D | % | A | % |
         | G | % | G Cadd9 G | Cadd9 G Cadd9 |
         |: D | % | A | % |
         | G | % | % | % :|

Ref 3:   | D | % | A | % |
         | G | % | G Cadd9 G | Cadd9 G Cadd9 |
         | D | % | A | % |
         | G | % | % | % |

Outro:   | D | Asus4 | G | % |
         | D | Asus4 | G |
(„pokládaný kila“, G nechat doznít)
`,
} satisfies SongInput
