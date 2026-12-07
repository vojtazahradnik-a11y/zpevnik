import type { SongInput } from '../types'

export default {
  title: 'Pocity',
  artist: 'Tomáš Klus',
  capo: 2,
  key: 'G',
  notes: `Originál cca 70 BPM, 4/4, hraješ šestnáctiny. Text s akordy z webu (capo 2).
Z papíru: intro | G D | Em C |, sloka |: Am | F | Dm | C G | Am | F | Dm | G :|,
refrén |: C | G | Am | F :| … | C | C Em |, před refrénem takt | Cadd9 |.`,
  patterns: [
    { name: 'Hlavní (šestnáctiny)', strokes: 'D...D.DU..UDD.DU', note: 'na 2+ (3. ↓) změna akordu' },
    { name: 'Před refrénem – takt Cadd9', strokes: 'DUD.D.DU.UD.DUDU', note: 'poslední čtyři (4. doba) ztlumeně' },
  ],
  text: `
G                 D Emi                    C
Z posledních pocitů poskládám ještě jednou úžasnou chvíli
G                 D   Emi           C
Je to tím, že jsi tu, možná tím, že kdysi jsme byli Ty a
G              D              Emi         C
Já my dva, dvě nahý těla, tak neříkej, že jinak si to chtěla,
    G        D        Emi        C
tak neříkej, neříkej, neříkej mi nic.

G               D  Emi              C
Stala ses do noci z ničeho nic moje platonická láska
G                 D  Emi         C
unaven, bezmocný, usínám vedle Tebe, něco ve mně praská.
G              D                Emi                   C
A ranní probuzení a slova o štěstí, neboj se to nic není
G               D                     Emi         C
Pohled a okouzlení, a prázdný náměstí na znamení.

Cadd9

            G        D         Emi          C
R: Jenže ty neslyšíš, jenže ty neposloucháš,
            G       D          Emi          C
   snad ani nevidíš, nebo spíš nechceš vidět
             G       D         Emi             C
   a druhejm závidíš a v očích kapky slaný vody
               G      D    Emi             C
   zkus změnu, uvidíš. Pak vítej do svobody

G               D   Emi                     C
Jsi anděl, netušíš. Anděl, co ze strachu mu utrhali křídla.
G           D    Emi                  C
A až to ucítíš, zkus kašlat na pravidla.
G                  D      Emi         C
Říkej si o mně, co chceš. Já jsem byl odjakživa blázen.
G               D       Emi             C
Nevím, co nechápeš, ale vrať se na zem.

Cadd9

R: Jenže ty neslyšíš...

Z posledních pocitů...
`,
} satisfies SongInput
