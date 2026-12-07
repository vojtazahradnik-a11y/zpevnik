import type { SongInput } from '../types'

export default {
  title: 'Atentát',
  artist: 'Kryštof',
  key: 'A',
  notes: `4/4. Dsus2 → D: Dsus2 čtvrťová, D tečkovaná půlová.
Forma: Intro 2 kolečka · 1. sloka 2 kolečka · Předrefrén · Ref – jen 1 kolečko zpěv, celé vybrnkávané ·
Mezihra 1 kolečko · 2. sloka · Předrefrén · Ref 2× · Outro 1 kolečko.
Text zatím chybí – pošli ho a nafituju akordy.`,
  patterns: [
    { name: 'Brnkání', text: `bas | g | e | g | e | g | e | g` },
    { name: 'Strumming – refrén', strokes: 'D...D.DU' },
  ],
  text: `
Sloka:      |: Asus2 | E | F#m | Dsus2 D :|

Předrefrén: | Asus2 | % | Hm | % |

Ref:        |: Asus2 | E | F#m | Dsus2 :|
`,
} satisfies SongInput
