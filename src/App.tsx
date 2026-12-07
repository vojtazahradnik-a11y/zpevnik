import { Route, Routes, useMatch, useParams } from 'react-router'
import { AboutPage } from './components/AboutPage'
import { Sidebar } from './components/Sidebar'
import { SongView } from './components/SongView'
import { findSong } from './data/songs'

function SongPage() {
  const { songId } = useParams()
  const song = findSong(songId)
  if (!song) return <p className="empty">Tahle písnička tu není.</p>
  return <SongView key={song.id} song={song} />
}

export default function App() {
  const onSong = useMatch('/:songId') !== null

  return (
    <div className={`layout${onSong ? ' on-song' : ''}`}>
      <Sidebar />
      <main className="main">
        <Routes>
          <Route index element={<p className="empty">Vyber písničku vlevo.</p>} />
          <Route path="o-mne" element={<AboutPage />} />
          <Route path=":songId" element={<SongPage />} />
        </Routes>
      </main>
    </div>
  )
}
