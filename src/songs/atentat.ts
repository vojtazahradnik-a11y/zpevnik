import type { SongInput } from '../types'

export default {
  title: 'Atentát',
  artist: 'Kryštof',
  key: 'A',
  notes: `4/4. Z papíru: A hraješ jako Asus2, D jako Dsus2 → D (Dsus2 čtvrťová, D tečkovaná půlová).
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
A E F#m D
A E F#m D

   A         E
1. Atentát, v posteli,
   F#m            D
   vše co mám rád rozdělí,
          A                E
   na dva ostrovy, od sebe daleko,
   F#m              D
   všechno v nás už přeteklo.

     A
Ref: Jsme uvězněni v tělech,
         D                       C#m7
     jak hudba v decibelech, húúúhúúú.
         F#m                        E      D         C#m7
     zas budem šťastni, tak prosím, zhasni svět, húúúhúúú.

  F#m D

   A         E
2. Atentát, v posteli,
   F#m                  D
   už tolikrát jsme umřeli,
            A                E
   ve tmách za slovy, daleko od nebe,
   F#m          D
   míjíš mě a já Tebe.

     A
Ref: Jsme uvězněni v tělech,
     D
     jak kulky v revolverech,
     A   E         F#m                D                A
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E           F#m                D                A
     húúúhúúú, zítra budem šťastni, tak prosím, zhasni hned,
         E         F#m                D                A
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E         F#m     D   A
     húúúhúúú, húúúhúúú

  H7 D A Em A Em F#m D A E D

     A   E         F#m                D                A
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E            F#m                 D               A
     húúúhúúú, zítra budem šťastni, tak prosím zhasni hned,
         E         F#m                D                A
     húúúhúúú, zas budem šťastni, tak prosím, zhasni svět,
         E      F#m  D  A
     húúúhúúú
`,
} satisfies SongInput
