import type { StrumPattern } from '../types'

const COUNTS: Record<number, string[]> = {
  8: ['1', '+', '2', '+', '3', '+', '4', '+'],
  16: ['1', 'e', '+', 'a', '2', 'e', '+', 'a', '3', 'e', '+', 'a', '4', 'e', '+', 'a'],
}
const SYMBOL: Record<string, string> = { D: '↓', U: '↑', X: '✕', B: 'B' }

function Grid({ strokes }: { strokes: string | string[] }) {
  const rows = (Array.isArray(strokes) ? strokes : [strokes]).map((r) => [...r.toUpperCase()])
  const len = Math.max(...rows.map((r) => r.length))
  const counts = COUNTS[len] ?? Array.from({ length: len }, (_, i) => String(i + 1))
  return (
    <div className="strum-grid" style={{ gridTemplateColumns: `repeat(${len}, ${len > 8 ? 1.5 : 2.2}em)` }}>
      {counts.map((c, i) => (
        <span key={`c${i}`} className={`count${c.match(/\d/) ? ' beat' : ''}`}>{c}</span>
      ))}
      {rows.flatMap((chars, r) =>
        Array.from({ length: len }, (_, i) => {
          const ch = chars[i] ?? '.'
          return <span key={`s${r}-${i}`} className={`stroke s-${ch}`}>{SYMBOL[ch] ?? ''}</span>
        }),
      )}
    </div>
  )
}

export function StrumPatterns({ patterns }: { patterns: StrumPattern[] }) {
  return (
    <div className="patterns">
      {patterns.map((p, i) => (
        <section key={i} className="pattern">
          <h4>{p.name}</h4>
          {p.strokes && <Grid strokes={p.strokes} />}
          {p.text && <pre>{p.text.replace(/^\n/, '').replace(/\s+$/, '')}</pre>}
          {p.note && <small>{p.note}</small>}
        </section>
      ))}
    </div>
  )
}
