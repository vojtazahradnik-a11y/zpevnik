import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { songs } from '../data/songs'
import type { Song } from '../types'
import { useTheme } from '../hooks/useTheme'
import { AboutFooter } from './AboutFooter'

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function Sidebar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  const q = normalize(query.trim())
  const matching = q ? songs.filter((s) => normalize(`${s.title} ${s.artist ?? ''}`).includes(q)) : songs
  // pořadí jako v seznamu, ať Enter otevře první zobrazenou
  const known = matching.filter((s) => !s.toLearn && !s.inProgress)
  const inProgress = matching.filter((s) => s.inProgress)
  const toLearn = matching.filter((s) => s.toLearn && !s.inProgress)
  const visible = [...known, ...inProgress, ...toLearn]

  return (
    <aside className="sidebar">
      <div className="side-head">
        <div className="side-title">
          <h1>Zpěvník</h1>
          <button
            className="btn icon"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Tmavý režim' : 'Světlý režim'}
            aria-label="Přepnout světlý / tmavý režim"
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>
        </div>
        <input
          type="search"
          placeholder="Hledat…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            const first = visible[0]
            if (e.key === 'Enter' && first) navigate(`/${first.id}`)
            if (e.key === 'Escape') setQuery('')
          }}
        />
      </div>
      <nav>
        {visible.length === 0 && <p className="none">Nic nenalezeno</p>}
        <SongGroup songs={known} />
        {inProgress.length > 0 && (
          <>
            <h2 className="group-title">In progress</h2>
            <SongGroup songs={inProgress} />
          </>
        )}
        {toLearn.length > 0 && (
          <>
            <h2 className="group-title">To learn</h2>
            <SongGroup songs={toLearn} />
          </>
        )}
      </nav>
      <AboutFooter />
    </aside>
  )
}

function SongGroup({ songs }: { songs: Song[] }) {
  if (songs.length === 0) return null
  return (
    <ul className="song-list">
      {songs.map((song) => (
        <li key={song.id}>
          <NavLink to={`/${song.id}`}>
            {song.title}
            {song.artist && <span className="artist">{song.artist}</span>}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}
