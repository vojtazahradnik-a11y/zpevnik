import { describe, expect, it } from 'vitest'
import { chordKey, isChord, transposeChord } from './chords'
import { chordsInSong, parseLine, parseSong, transposeLine, type Line } from './songText'

const render = (line: Line): string => {
  switch (line.kind) {
    case 'empty':
      return ''
    case 'lyrics':
      return line.label + line.text
    case 'chords':
      return line.label + line.parts.map((p) => p.value).join('')
    case 'inline':
      return line.label + line.segments.map((s) => `[${s.chord}]${s.text}`).join('')
  }
}

describe('isChord', () => {
  it.each(['C', 'Dm', 'Ami', 'F#m7', 'Bb', 'Hm7', 'Asus4', 'Cmaj7', 'C/G', 'Em(add9)', 'G7/H'])(
    'rozpozná %s',
    (c) => expect(isChord(c)).toBe(true),
  )
  it.each(['Hej', 'Dal', 'Ahoj', 'Byl', 'já', 'Nad', 'Dim'])('nepovažuje %s za akord', (w) =>
    expect(isChord(w)).toBe(false),
  )
})

describe('transposeChord', () => {
  it('posouvá základ i bas v české notaci', () => {
    expect(transposeChord('C', 2)).toBe('D')
    expect(transposeChord('A', 1)).toBe('B') // B = Bb
    expect(transposeChord('A', 2)).toBe('H')
    expect(transposeChord('Dm7', -2)).toBe('Cm7')
    expect(transposeChord('C/G', 5)).toBe('F/C')
    expect(transposeChord('Bb', 1)).toBe('H')
  })
  it('nemění nic při 0 nebo 12', () => {
    expect(transposeChord('Ami', 0)).toBe('Ami')
    expect(transposeChord('Ami', 12)).toBe('Ami')
  })
})

describe('chordKey', () => {
  it('sjednocuje enharmonické názvy a mi → m', () => {
    expect(chordKey('Bb')).toBe('B')
    expect(chordKey('A#')).toBe('B')
    expect(chordKey('Ami')).toBe('Am')
    expect(chordKey('Db7')).toBe('C#7')
  })
})

describe('parseLine', () => {
  it('rozpozná řádek s akordy nad textem', () => {
    expect(parseLine('   C          G       Dm').kind).toBe('chords')
    expect(parseLine('| Am | G | (F) |').kind).toBe('chords')
  })
  it('rozpozná text se značkou sloky', () => {
    const line = parseLine('1. Nad stádem koní')
    expect(line).toEqual({ kind: 'lyrics', label: '1.', text: ' Nad stádem koní' })
    expect(parseLine('Ref: No tak có')).toMatchObject({ kind: 'lyrics', label: 'Ref:' })
  })
  it('text začínající slovem jako akord zůstane textem', () => {
    expect(parseLine('A já volám').kind).toBe('lyrics')
  })
  it('rozpozná akordy v hranatých závorkách', () => {
    expect(parseLine('Nad [C]stádem [G]koní')).toEqual({
      kind: 'inline',
      label: '',
      segments: [
        { chord: '', text: 'Nad ' },
        { chord: 'C', text: 'stádem ' },
        { chord: 'G', text: 'koní' },
      ],
    })
  })
})

describe('transposeLine', () => {
  it('drží zarovnání řádku s akordy', () => {
    const line = parseLine('   C     G   Dm')
    expect(render(transposeLine(line, 1))).toBe('   C#    G#  D#m')
    expect(render(transposeLine(parseLine('C#   G#'), -1)).trimEnd()).toBe('C    G')
  })
})

describe('parseSong + chordsInSong', () => {
  it('vrátí akordy v pořadí výskytu', () => {
    const lines = parseSong('\n   C   G\n1. text\n\n[Dm]a [C]b\n')
    expect(chordsInSong(lines)).toEqual(['C', 'G', 'Dm'])
  })
})
