import type { SongInput } from '../types'

export default {
  title: 'Mezi horami',
  toLearn: true,
  artist: 'Čechomor',
  key: 'Dm',
  notes: `4/4. Brnkání: B | g h g (bas, g, h, g).`,
  patterns: [{ name: 'Brnkání', text: `bas – g – h – g` }],
  text: `
Intro: |: Dm | Dm | C Dm :|

1.     |: Dm (C) | Dm | Dm Csus2 Dm :|
       |: F | C Dm | Dm Csus2 Dm :|
`,
} satisfies SongInput
