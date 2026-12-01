import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Disc3, Music2, Search, SearchX, UserCheck } from 'lucide-react'
import { ALBUMS, ARTISTS, GENRES, TRACKS } from '../data/musicData'
import { useDebounce } from '../hooks/useDebounce'
import { usePlayer } from '../context/PlayerContext'
import TrackRow from '../components/TrackRow'
import ArtistCard from '../components/ArtistCard'
import MusicCard from '../components/MusicCard'
import EmptyState from '../components/EmptyState'

const FILTERS = ['All', 'Songs', 'Artists', 'Albums']

export default function SearchPage({ query, onQueryChange, onNavigate }) {
  const { playTrackList } = usePlayer()
  const [activeFilter, setActiveFilter] = useState('All')
  const [genreFilter, setGenreFilter] = useState('All')

  const debouncedQuery = useDebounce(query, 120).trim().toLowerCase()

  const results = useMemo(() => {
    const matchGenre = (itemGenre) =>
      genreFilter === 'All' || itemGenre?.toLowerCase() === genreFilter.toLowerCase()

    const songs = TRACKS.filter((t) => {
      if (!matchGenre(t.genre)) return false
      if (!debouncedQuery) return true
      return (
        t.title.toLowerCase().includes(debouncedQuery) ||
        t.artistName.toLowerCase().includes(debouncedQuery) ||
        t.albumTitle.toLowerCase().includes(debouncedQuery) ||
        t.genre.toLowerCase().includes(debouncedQuery)
      )
    })

    const artists = ARTISTS.filter((a) => {
      if (!matchGenre(a.genre)) return false
      if (!debouncedQuery) return true
      return (
        a.name.toLowerCase().includes(debouncedQuery) ||
        a.genre.toLowerCase().includes(debouncedQuery) ||
        a.bio.toLowerCase().includes(debouncedQuery)
      )
    })

    const albums = ALBUMS.filter((al) => {
      if (!matchGenre(al.genre)) return false
      if (!debouncedQuery) return true
      return (
        al.title.toLowerCase().includes(debouncedQuery) ||
        al.artistName.toLowerCase().includes(debouncedQuery) ||
        al.genre.toLowerCase().includes(debouncedQuery)
      )
    })

    return { songs, artists, albums }
  }, [debouncedQuery, genreFilter])

  const hasSongs =
    (activeFilter === 'All' || activeFilter === 'Songs') && results.songs.length > 0
  const hasArtists =
    (activeFilter === 'All' || activeFilter === 'Artists') && results.artists.length > 0
  const hasAlbums =
    (activeFilter === 'All' || activeFilter === 'Albums') && results.albums.length > 0

  const nothingFound = !hasSongs && !hasArtists && !hasAlbums

  const handlePlayAlbum = (album) => {
    const albumTracks = TRACKS.filter((t) => t.albumId === album.id)
    if (albumTracks.length) playTrackList(albumTracks, 0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-7 pb-8"
    >
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Search
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {debouncedQuery
            ? `Showing results for "${query}"`
            : 'Type in the search bar above or filter by category and genre.'}
        </p>
      </div>

      {/* Category & Genre Filters */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md shadow-violet-600/20'
                  : 'border border-black/10 bg-white/70 text-zinc-600 hover:bg-black/5 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setGenreFilter('All')}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
              genreFilter === 'All'
                ? 'bg-violet-500/20 text-violet-600 ring-1 ring-violet-500/40 dark:text-violet-300'
                : 'bg-black/5 text-zinc-500 hover:text-zinc-800 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            All Genres
          </button>
          {GENRES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGenreFilter(g.name)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                genreFilter === g.name
                  ? 'bg-violet-500/20 text-violet-600 ring-1 ring-violet-500/40 dark:text-violet-300'
                  : 'bg-black/5 text-zinc-500 hover:text-zinc-800 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {nothingFound ? (
        <EmptyState
          icon={debouncedQuery ? SearchX : Search}
          title={debouncedQuery ? `No results found for "${query}"` : 'No matches for this filter'}
          description="Try checking your spelling, searching a different artist or song title, or resetting the genre filter."
          actionLabel="Reset Search & Filters"
          onAction={() => {
            onQueryChange('')
            setActiveFilter('All')
            setGenreFilter('All')
          }}
        />
      ) : (
        <div className="space-y-9">
          {/* Songs */}
          {hasSongs && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Music2 className="h-4 w-4 text-violet-500" />
                <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                  Songs ({results.songs.length})
                </h2>
              </div>
              <div className="rounded-3xl border border-black/5 bg-white/70 p-2 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                {results.songs.map((track, idx) => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    index={idx}
                    queue={results.songs}
                    onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Artists */}
          {hasArtists && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-pink-500" />
                <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                  Artists ({results.artists.length})
                </h2>
              </div>
              <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible md:grid-cols-4 lg:grid-cols-6">
                {results.artists.map((artist) => (
                  <ArtistCard
                    key={artist.id}
                    artist={artist}
                    onSelect={(id) => onNavigate({ type: 'artist', id })}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Albums */}
          {hasAlbums && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Disc3 className="h-4 w-4 text-violet-500" />
                <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                  Albums ({results.albums.length})
                </h2>
              </div>
              <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {results.albums.map((album) => (
                  <MusicCard
                    key={album.id}
                    item={album}
                    type="album"
                    onPlayAlbum={handlePlayAlbum}
                    onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </motion.div>
  )
}
