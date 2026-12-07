import { CHORD_SHAPES } from '../data/chordShapes'
import { chordKey } from '../lib/chords'
import { ChordDiagram } from './ChordDiagram'

export function ChordList({ chords }: { chords: string[] }) {
  if (chords.length === 0) return null
  return (
    <div className="chord-list">
      {chords.map((name) => {
        const shape = CHORD_SHAPES[chordKey(name)]
        return shape ? (
          <ChordDiagram key={name} name={name} shape={shape} />
        ) : (
          <div key={name} className="chord-missing" title="Prstoklad zatím v knihovně není">
            <span>{name}</span>
            <small>bez prstokladu</small>
          </div>
        )
      })}
    </div>
  )
}
