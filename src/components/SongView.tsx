import { useMemo } from 'react'
import { Link } from 'react-router'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { chordsInSong, parseSong, transposeLine } from '../lib/songText'
import type { Song } from '../types'
import { ChordList } from './ChordList'
import { SongBody } from './SongBody'
import { StrumPatterns } from './StrumPatterns'

const FONT_MIN = 11
const FONT_MAX = 28

function formatShift(n: number) {
  return n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'
}

/** Pozn.: rodič ji renderuje s key={song.id}, takže se stav (transpozice) načte pro každou písničku zvlášť. */
export function SongView({ song }: { song: Song }) {
  const [shift, setShift] = useLocalStorage(`transpose:${song.id}`, 0)
  const [fontSize, setFontSize] = useLocalStorage('fontSize', 16)
  const [showChords, setShowChords] = useLocalStorage('showChordDiagrams', true)

  const parsed = useMemo(() => parseSong(song.text), [song.text])
  const lines = useMemo(() => parsed.map((l) => transposeLine(l, shift)), [parsed, shift])
  const chords = useMemo(() => chordsInSong(lines), [lines])

  // ±12 je zase původní tónina → vrátí se na 0
  const transpose = (delta: number) => setShift((s) => (Math.abs(s + delta) >= 12 ? 0 : s + delta))
  const meta = [song.artist, song.capo ? `capo ${song.capo}` : '', song.key ? `tónina ${song.key}` : '']
    .filter(Boolean)
    .join(' · ')

  return (
    <article className="song">
      <header className="song-head">
        <Link to="/" className="btn back" aria-label="Zpět na seznam">←</Link>
        <div className="titles">
          <h2>{song.title}</h2>
          {meta && <div className="meta">{meta}</div>}
        </div>
        <div className="tools">
          <span className="group" title="Transpozice">
            <button onClick={() => transpose(-1)} aria-label="Transponovat dolů">−</button>
            <button className="value" onClick={() => setShift(0)} title="Zpět na původní tóninu">
              {formatShift(shift)}
            </button>
            <button onClick={() => transpose(1)} aria-label="Transponovat nahoru">+</button>
          </span>
          <span className="group" title="Velikost písma">
            <button onClick={() => setFontSize((f) => Math.max(FONT_MIN, f - 1))}>A−</button>
            <button onClick={() => setFontSize((f) => Math.min(FONT_MAX, f + 1))}>A+</button>
          </span>
          <button
            className={`btn${showChords ? ' on' : ''}`}
            onClick={() => setShowChords((v) => !v)}
            title="Zobrazit / skrýt prstoklady"
          >
            Akordy
          </button>
        </div>
      </header>

      {song.notes && <div className="notes">{song.notes.trim()}</div>}

      {song.images && song.images.length > 0 && (
        <div className="images">
          {song.images.map((src) => (
            <a key={src} href={src} target="_blank" rel="noreferrer">
              <img src={src} alt="" loading="lazy" />
            </a>
          ))}
        </div>
      )}

      <div className="song-aids">
        {showChords && <ChordList chords={chords} />}
        {song.patterns && song.patterns.length > 0 && <StrumPatterns patterns={song.patterns} />}
      </div>

      <div style={{ fontSize }}>
        <SongBody lines={lines} />
      </div>
    </article>
  )
}
