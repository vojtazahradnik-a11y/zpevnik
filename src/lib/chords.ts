/**
 * Práce s názvy akordů. Používá se česká notace: H = h (B natural), B = b (Bb).
 */

/** Výstupní názvy tónů po transpozici (česká notace, křížky). */
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'B', 'H'] as const

const NOTE_INDEX: Record<string, number> = {
  C: 0, 'B#': 0, 'H#': 0,
  'C#': 1, Db: 1,
  D: 2,
  'D#': 3, Eb: 3,
  E: 4, Fb: 4,
  F: 5, 'E#': 5,
  'F#': 6, Gb: 6,
  G: 7,
  'G#': 8, Ab: 8,
  A: 9,
  'A#': 10, B: 10, Bb: 10, Hb: 10,
  H: 11, Cb: 11,
}

/**
 * Celý akord: základ (+ #/b), přípona (m, mi, maj7, sus4, add9, dim, 7, (9)…), volitelný bas za lomítkem.
 * Záměrně přísný, aby se slova jako „Hej“ nebo „Dal“ nepovažovala za akordy.
 */
export const CHORD_RE =
  /^([A-H])(#|b)?((?:maj|mi|m|dim|aug|sus|add|M|\+|°|ø|[0-9]|[#b+-](?=[0-9])|\([^)]*\))*)(?:\/([A-H])(#|b)?)?$/

export function isChord(token: string): boolean {
  return CHORD_RE.test(token)
}

function shiftNote(note: string, semitones: number): string {
  const index = NOTE_INDEX[note]
  if (index === undefined) return note
  return NOTE_NAMES[(((index + semitones) % 12) + 12) % 12] ?? note
}

/** Transponuje akord o daný počet půltónů; co není akord, vrátí beze změny. */
export function transposeChord(chord: string, semitones: number): string {
  const m = CHORD_RE.exec(chord)
  if (!m || semitones % 12 === 0) return chord
  const [, root = '', accidental = '', suffix = '', bass, bassAccidental = ''] = m
  const head = shiftNote(root + accidental, semitones) + suffix
  return bass ? `${head}/${shiftNote(bass + bassAccidental, semitones)}` : head
}

/**
 * Sjednocený tvar názvu pro vyhledání prstokladu: enharmonické varianty na stejný klíč
 * (Bb → B, A# → B, Db → C#) a „mi“ → „m“.
 */
export function chordKey(chord: string): string {
  const m = CHORD_RE.exec(chord)
  if (!m) return chord
  const [, root = '', accidental = '', suffix = '', bass, bassAccidental = ''] = m
  const head = shiftNote(root + accidental, 0) + suffix.replace(/^mi(?!n)/, 'm')
  return bass ? `${head}/${shiftNote(bass + bassAccidental, 0)}` : head
}
