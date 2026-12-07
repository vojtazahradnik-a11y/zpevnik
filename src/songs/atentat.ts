import type { SongInput } from '../types'

export default {
  title: 'Atentát',
  artist: 'Kryštof',
  key: 'A',
  notes: `4/4. Akordy z webu, ale A → Asus2; ve sloce D → Dsus2 D (Dsus2 čtvrťová, D tečkovaná půlová).
Refrén: |: Asus2 | E | F#m | Dsus2 :| furt dokola.
Mezihra: | Asus2 | Asus2 | Hm | Hm |
Forma:
  Intro 2 kolečka
  1. sloka 2 kolečka
  Předrefrén
  Ref – jen 1 kolečko zpěv, celé vybrnkávané
  Mezihra 1 kolečko
  2. sloka
  Předrefrén
  Ref 2×
  Outro 1 kolečko`,
  patterns: [
    { name: 'Brnkání', text: `bas | g | e | g | e | g | e | g` },
    { name: 'Strumming – refrén', strokes: 'D...D.DU' },
  ],
  text: `
Asus2 E F#m Dsus2 D
Asus2 E F#m Dsus2 D

   Asus2     E
1. Atentát, v posteli,
   F#m            Dsus2 D
   vše co mám rád rozdělí,
          Asus2            E
   na dva ostrovy, od sebe daleko,
   F#m              Dsus2 D
   všechno v nás už přeteklo.

     Asus2
Ref: Jsme uvězněni v tělech,
         E
     jak hudba v decibelech, húúúhúúú.
         F#m                        Dsus2
     zas budem šťastni, tak prosím, zhasni svět, húúúhúúú.

Mezihra: | Asus2 | Asus2 | Hm | Hm |

   Asus2     E
2. Atentát, v posteli,
   F#m                  Dsus2 D
   už tolikrát jsme umřeli,
            Asus2            E
   ve tmách za slovy, daleko od nebe,
   F#m           Dsus2 D
   míjíš mě a já Tebe.

     Asus2
Ref: Jsme uvězněni v tělech,
     E
     jak kulky v revolverech,
     Asus2 E       F#m                Dsus2            Asus2
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E           F#m                Dsus2            Asus2
     húúúhúúú, zítra budem šťastni, tak prosím, zhasni hned,
         E         F#m                Dsus2            Asus2
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E         F#m     Dsus2   Asus2
     húúúhúúú, húúúhúúú

Mezihra: | Asus2 | Asus2 | Hm | Hm |

     Asus2 E       F#m                Dsus2            Asus2
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E            F#m               Dsus2          Asus2
     húúúhúúú, zítra budem šťastni, tak prosím zhasni hned,
         E         F#m                Dsus2            Asus2
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E      F#m  Dsus2   Asus2
     húúúhúúú
`,
} satisfies SongInput
