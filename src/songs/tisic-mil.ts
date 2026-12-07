import type { SongInput } from '../types'

export default {
  title: 'Tisíc mil',
  artist: 'Waldemar Matuška',
  key: 'G',
  patterns: [
    {
      name: 'Vybrnkávání',
      text: `
1   +   2   +   3   +   4   +
B | g   h   g   e   g   h   g`,
      note: 'B = basová struna akordu',
    },
  ],
  text: `
   G                     Emi
1. V nohách mám už tisíc mil,
         Ami          C
   stopy déšť a vítr smyl.
         Ami               D       G
   A můj kůň i já jsme cestou znaveni.

    G                          Emi
R1: Těch tisíc mil, těch tisíc mil,
             Ami          C
    má jeden směr a jeden cíl.
          Ami          D         G
    Bílej dům, to malý bílý stavení.

2.  Je tam stráň a příkrej sráz,
    modrá tůň a bobří hráz.
    Táta s mámou, kteří věřej' dětskejm snům.

R2: Těch tisíc mil, těch tisíc mil,
    má jeden směr a jeden cíl.
    Jeden cíl, ten starej známej bílej dům.

3.  V nohách mám už tisíc mil,
    teď mi zbejvá jen pár chvil.
    Cestu znám, a ta se tam k nám nemění.

R1: Těch tisíc mil... bílý stavení.

4.  Kousek dál, a já to vím,
    uvidím už stoupat dým.
        Ami                 D       D7
    Šikmej štít střechy čnít k nebesům.

R2: Těch tisíc mil... bílej dům.
            Ami              D           G
    /: Jeden cíl, ten starej známej bílej dům.:/
`,
} satisfies SongInput
