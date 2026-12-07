import type { SongInput } from '../types'

export default {
  title: 'Pocity',
  artist: 'Tomáš Klus',
  key: 'C',
  notes: `Originál cca 70 BPM, 4/4, hraješ šestnáctiny.
Text zatím chybí – pošli ho a nafituju akordy.`,
  patterns: [
    { name: 'Hlavní (šestnáctiny)', strokes: 'D...D.DU..UDD.DU', note: 'na 2+ (3. ↓) změna akordu' },
    { name: 'Před refrénem – takt Cadd9', strokes: 'DUD.D.DU.UD.DUDU', note: 'poslední čtyři (4. doba) ztlumeně' },
    { name: 'Strumming (osminy)', strokes: 'D...D.DU' },
    {
      name: 'Brnkání (Protínám) – B | g e h g',
      text: `
 1    2   3+   4
 bas  g   e h  g`,
    },
    {
      name: 'Půlový takt',
      text: `
 1+     2   3+     4
 bas g  h   bas g  h   → | G  (změna akordu)`,
    },
  ],
  text: `
Intro:       | G D | Em C |

Sloka:       |: Am | F | Dm | C G |
             | Am | F | Dm | G :|

Předrefrén:  | Cadd9 |
(přidaný takt před refrénem)

Ref:         |: C | G | Am | F |
             | C | G | Am | F :|
             | C | C Em |
(poslední takt na papíře nejasný – ověř)
`,
} satisfies SongInput
