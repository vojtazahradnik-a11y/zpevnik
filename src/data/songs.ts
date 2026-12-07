import type { Song, SongInput } from '../types'

// Každý soubor v src/songs/ = jedna písnička. Stačí ho přidat, seznam se načte sám.
const modules = import.meta.glob<{ default: SongInput }>('../songs/*.ts', { eager: true })

export const songs: Song[] = Object.entries(modules)
  .map(([path, mod]) => ({ ...mod.default, id: path.replace(/^.*\/|\.ts$/g, '') }))
  .sort((a, b) => a.title.localeCompare(b.title, 'cs'))

const byId = new Map(songs.map((song) => [song.id, song]))

export function findSong(id: string | undefined): Song | undefined {
  return id ? byId.get(id) : undefined
}
