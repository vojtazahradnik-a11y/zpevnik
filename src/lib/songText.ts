import { isChord, transposeChord } from './chords'

/**
 * Text písničky se zapisuje dvěma způsoby (dají se i míchat):
 *   1) akordy na samostatném řádku nad textem, zarovnané mezerami (neproporcionální písmo),
 *   2) akordy přímo v textu v hranatých závorkách: „Nad [C]stádem [G]koní“.
 * Řádek může začínat značkou sloky/refrénu („1.“, „R:“, „Ref:“) – ta se zvýrazní.
 */

export type Part = { type: 'chord' | 'text'; value: string }
export type Segment = { chord: string; text: string }

export type Line =
  | { kind: 'empty' }
  | { kind: 'lyrics'; label: string; text: string }
  | { kind: 'chords'; label: string; parts: Part[] }
  | { kind: 'inline'; label: string; segments: Segment[] }

const LABEL_RE =
  /^\s*(?:(?:R(?:ef)?|Refr[eé]n|P[řr]edref(?:r[eé]n)?|Pre-?chorus|Sloka|Bridge|Forma|Intro|Outro|Mezihra|P[řr]edehra|Dohra|S[oó]lo|Coda|Chorus|Verse)\s*\d*\s*[:.]|\d+\s*[.:)])/i

/** Tokeny, které se smí vyskytovat na řádku s akordy (taktové čáry, opakování…). */
const CHORD_LINE_EXTRA_RE = /^(?:\|+:?|:?\|+|[-–—/%*.]+|\(?(?:x\d+|\d+x)\)?|N\.?C\.?)$/i

const INLINE_CHORD_RE = /\[([^\]]+)\]/

function splitParens(token: string): [string, string, string] {
  const m = /^(\(?)(.*?)(\)?)$/.exec(token)
  return [m?.[1] ?? '', m?.[2] ?? token, m?.[3] ?? '']
}

function isChordLine(text: string): boolean {
  const tokens = text.trim().split(/\s+/).filter(Boolean)
  let chords = 0
  for (const token of tokens) {
    if (isChord(splitParens(token)[1])) chords++
    else if (!CHORD_LINE_EXTRA_RE.test(token)) return false
  }
  return chords > 0
}

function parseChordParts(text: string): Part[] {
  const parts: Part[] = []
  for (const token of text.split(/(\s+)/)) {
    if (!token) continue
    const [open, core, close] = splitParens(token)
    if (!/^\s+$/.test(token) && isChord(core)) {
      if (open) parts.push({ type: 'text', value: open })
      parts.push({ type: 'chord', value: core })
      if (close) parts.push({ type: 'text', value: close })
    } else {
      parts.push({ type: 'text', value: token })
    }
  }
  return parts
}

function parseSegments(text: string): Segment[] {
  // split se zachycující skupinou: [text, akord, text, akord, text, …]
  const pieces = text.split(/\[([^\]]+)\]/)
  const segments: Segment[] = []
  if (pieces[0]) segments.push({ chord: '', text: pieces[0] })
  for (let i = 1; i < pieces.length; i += 2) {
    segments.push({ chord: (pieces[i] ?? '').trim(), text: pieces[i + 1] ?? '' })
  }
  return segments
}

export function parseLine(raw: string): Line {
  const line = raw.replace(/\r$/, '')
  if (!line.trim()) return { kind: 'empty' }

  const label = LABEL_RE.exec(line)?.[0] ?? ''
  const rest = line.slice(label.length)

  const inline = INLINE_CHORD_RE.exec(rest)
  if (inline && isChord((inline[1] ?? '').trim())) {
    return { kind: 'inline', label: label.trim(), segments: parseSegments(rest) }
  }
  if (isChordLine(rest)) return { kind: 'chords', label, parts: parseChordParts(rest) }
  return { kind: 'lyrics', label, text: rest }
}

/** Odstraní prázdné řádky na začátku a konci (odsazení prvního řádku zůstává). */
export function parseSong(text: string): Line[] {
  const lines = text.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n')
  return lines.map(parseLine)
}

/**
 * Transponuje řádek. U řádku s akordy nad textem drží zarovnání:
 * delší akord „ukousne“ mezery za sebou, kratší se doplní mezerami.
 */
export function transposeLine(line: Line, semitones: number): Line {
  if (semitones % 12 === 0) return line
  switch (line.kind) {
    case 'inline':
      return {
        ...line,
        segments: line.segments.map((s) => ({ ...s, chord: transposeChord(s.chord, semitones) })),
      }
    case 'chords': {
      const parts: Part[] = []
      let debt = 0
      for (const part of line.parts) {
        if (part.type === 'chord') {
          const value = transposeChord(part.value, semitones)
          const diff = value.length - part.value.length
          parts.push({ type: 'chord', value })
          if (diff < 0) parts.push({ type: 'text', value: ' '.repeat(-diff) })
          else debt += diff
        } else if (debt > 0 && /^ +$/.test(part.value)) {
          const cut = Math.min(debt, part.value.length - 1)
          debt -= cut
          parts.push({ type: 'text', value: part.value.slice(cut) })
        } else {
          parts.push(part)
        }
      }
      return { ...line, parts }
    }
    default:
      return line
  }
}

/** Akordy v pořadí prvního výskytu (bez duplicit). */
export function chordsInSong(lines: Line[]): string[] {
  const seen = new Set<string>()
  for (const line of lines) {
    if (line.kind === 'chords') {
      for (const p of line.parts) if (p.type === 'chord') seen.add(p.value)
    } else if (line.kind === 'inline') {
      for (const s of line.segments) if (isChord(s.chord)) seen.add(s.chord)
    }
  }
  return [...seen]
}
