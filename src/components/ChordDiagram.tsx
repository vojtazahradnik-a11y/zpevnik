import type { ChordShape } from '../types'

const STRINGS = 6
const FRETS_SHOWN = 5
const LEFT = 14
const STRING_GAP = 14
const TOP = 26
const FRET_GAP = 17
const WIDTH = LEFT * 2 + STRING_GAP * (STRINGS - 1)
const HEIGHT = TOP + FRET_GAP * FRETS_SHOWN + 20
const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'E']

type Fret = number | null // null = struna nehraje

function parseValues(s: string): string[] {
  return /[\s,]/.test(s) ? s.trim().split(/[\s,]+/) : [...s]
}

function parseShape(shape: ChordShape) {
  const frets: Fret[] = parseValues(shape.frets).map((v) => (/^x$/i.test(v) ? null : Number(v)))
  const fingers = shape.fingers ? parseValues(shape.fingers).map(Number) : []
  const pressed = frets.filter((f): f is number => f !== null && f > 0)
  const maxFret = Math.max(0, ...pressed)
  const baseFret = maxFret <= FRETS_SHOWN ? 1 : Math.min(...pressed)

  // barré = prst 1 na stejném pražci na víc strunách
  let barre: { fret: number; from: number; to: number } | null = null
  const ones = frets.flatMap((f, i) => (fingers[i] === 1 && f !== null && f > 0 ? [{ f, i }] : []))
  const first = ones[0]
  const last = ones.at(-1)
  if (first && last && ones.length >= 2 && ones.every((o) => o.f === first.f)) {
    barre = { fret: first.f, from: first.i, to: last.i }
  }

  return { frets, fingers, baseFret, barre }
}

const x = (string: number) => LEFT + string * STRING_GAP
const y = (fret: number, baseFret: number) => TOP + (fret - baseFret + 0.5) * FRET_GAP

export function ChordDiagram({ name, shape }: { name: string; shape: ChordShape }) {
  const { frets, fingers, baseFret, barre } = parseShape(shape)

  return (
    <figure className="chord-diagram">
      <figcaption>{name}</figcaption>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width={WIDTH} height={HEIGHT} role="img" aria-label={`Akord ${name}`}>
        {/* × / ○ nad pražcem */}
        {frets.map((f, i) =>
          f === null ? (
            <text key={i} x={x(i)} y={TOP - 8} className="cd-mark">×</text>
          ) : f === 0 ? (
            <circle key={i} cx={x(i)} cy={TOP - 11} r={3.5} className="cd-open" />
          ) : null,
        )}

        {/* pražce + nultý pražec (nebo číslo pražce) */}
        {Array.from({ length: FRETS_SHOWN + 1 }, (_, i) => (
          <line key={i} x1={x(0)} x2={x(STRINGS - 1)} y1={TOP + i * FRET_GAP} y2={TOP + i * FRET_GAP} className="cd-fret" />
        ))}
        {baseFret === 1 ? (
          <rect x={x(0) - 2} y={TOP - 4} width={x(STRINGS - 1) - x(0) + 4} height={5} rx={2} className="cd-nut" />
        ) : (
          <text x={x(0) - 7} y={y(baseFret, baseFret) + 4} className="cd-basefret">{baseFret}</text>
        )}

        {/* struny */}
        {Array.from({ length: STRINGS }, (_, i) => (
          <line key={i} x1={x(i)} x2={x(i)} y1={TOP} y2={TOP + FRETS_SHOWN * FRET_GAP} className="cd-string" />
        ))}

        {barre && (
          <rect
            x={x(barre.from) - 6}
            y={y(barre.fret, baseFret) - 6}
            width={x(barre.to) - x(barre.from) + 12}
            height={12}
            rx={6}
            className="cd-barre"
          />
        )}

        {/* prsty */}
        {frets.map((f, i) => {
          if (f === null || f === 0) return null
          const inBarre = barre && fingers[i] === 1 && i > barre.from && i < barre.to
          if (inBarre) return null
          const finger = fingers[i]
          return (
            <g key={i}>
              <circle cx={x(i)} cy={y(f, baseFret)} r={6} className="cd-dot" />
              {finger ? (
                <text x={x(i)} y={y(f, baseFret) + 3.2} className="cd-finger">{finger}</text>
              ) : null}
            </g>
          )
        })}

        {STRING_NAMES.map((n, i) => (
          <text key={i} x={x(i)} y={HEIGHT - 4} className="cd-name">{n}</text>
        ))}
      </svg>
    </figure>
  )
}
