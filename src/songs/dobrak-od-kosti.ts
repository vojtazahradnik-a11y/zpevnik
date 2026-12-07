import type { SongInput } from '../types'

export default {
  title: 'Dobrák od kosti',
  artist: 'Chinaski',
  key: 'D',
  notes: `4/4. Akordy podle tvého papíru (Asus4, Cadd9), text napasovaný.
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

   D         Asus4             G
1. Má milá, jak Ti je, tak jak Ti je?
   D                    Asus4    G
   Jsem ten, kdo jednou, Tvý tělo zakryje,
   D          Asus4            G
   jsem ten, kdo Tě jednou oddělá,
   D          Asus4              G           Cadd9
   potkala's zkrátka, koho's neměla.

Mezihra: | D | Asus4 | G | % |
(pískání)

   D             Asus4         G
2. Jsi budoucí krev v mojí posteli,
   D                    Asus4         G             Cadd9
   jsem ten, kdo Tě jednou, jistojistě zastřelí.
   D                   Asus4                      G
   Jsem ten, kdo ty Tvoje krásný oči jednou zatlačí,
   D         Asus4              G          Cadd9
   jsi moje všechno a mě to nestačí.

            D
Ref: Je to vážně silná káva,
     Asus4                 G
     pláč a nebo vztek, nic už s tím nenaděláš.
     D
     Nech mě jenom hádat,
             Asus4             G
     jak jsi hebká na dotek, krásná a nedospělá.

   D     Asus4               G
3. Víš, všechno má aspoň malý kaz,
   D                   Asus4  G              Cadd9
   jsem ten, kdo Ti jednou zlomí vaz.
   D         Asus4                 G
   Má milá vždyť mě znáš, jsem dobrák od kosti
   D         Asus4              G                   Cadd9
   a Ty jsi ta co mi to jednou všechno odpustí.

        D
Bridge: Sejde z očí, sejde z mysli,
        Asus4
2x      jenom blázen věří na nesmysly,
        G
        láska je čaroděj a ticho prý léčí,
        ale zákon hovoří jasnou řečí.
(pattern jako ref)

            D
Ref: Je to vážně silná káva,
     A                   G                       Cadd9
2x   pláč a nebo vztek, nic už s tím nenaděláš.
     D
     Nech mě jenom hádat,
             A                 G
     jak jsi hebká na dotek, krásná a nedospělá.
(1. průchod: | G | % | G Cadd9 G | Cadd9 G Cadd9 |, 2. průchod: | G | % | % | % |)

  D       Asus4           G
  Má milá jak Ti je, tak jak Ti je?
  D              Asus4    G
  Jsem ten, kdo jednou Tvý tělo zakryje.
(G nechat doznít)
`,
} satisfies SongInput
