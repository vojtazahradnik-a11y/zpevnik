import type { Line } from '../lib/songText'

function Label({ text }: { text: string }) {
  if (!text) return null
  // zachová odsazení před značkou, aby seděly akordy nad textem
  const indent = text.match(/^\s*/)?.[0] ?? ''
  return (
    <>
      {indent}
      <span className="label">{text.slice(indent.length)}</span>
    </>
  )
}

function SongLine({ line }: { line: Line }) {
  switch (line.kind) {
    case 'empty':
      return <div className="line" />
    case 'lyrics':
      return (
        <div className="line">
          <Label text={line.label} />
          {line.text}
        </div>
      )
    case 'chords':
      return (
        <div className="line">
          <Label text={line.label} />
          {line.parts.map((p, i) =>
            p.type === 'chord' ? (
              <span key={i} className="chord">{p.value}</span>
            ) : (
              p.value
            ),
          )}
        </div>
      )
    case 'inline':
      return (
        <div className="line inline">
          {line.label && (
            <span className="seg">
              <span className="c" />
              <span className="l label">{line.label} </span>
            </span>
          )}
          {line.segments.map((s, i) => (
            <span key={i} className="seg">
              <span className="c">{s.chord}</span>
              <span className="l">{s.text}</span>
            </span>
          ))}
        </div>
      )
  }
}

export function SongBody({ lines }: { lines: Line[] }) {
  return (
    <div className="song-body">
      {lines.map((line, i) => (
        <SongLine key={i} line={line} />
      ))}
    </div>
  )
}
