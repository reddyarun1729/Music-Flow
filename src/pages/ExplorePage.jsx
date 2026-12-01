import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Flame, Play, Sparkles, Trophy } from 'lucide-react'
import { ALBUMS, ARTISTS, GENRES, MOOD_PLAYLISTS, TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import MusicCard from '../components/MusicCard'
import ArtistCard from '../components/ArtistCard'
import TrackRow from '../components/TrackRow'

export default function ExplorePage({ onNavigate, initialGenre = null }) {
  const { playTrackList } = usePlayer()
  const [selectedGenre, setSelectedGenre] = useState(initialGenre)

  const trendingTracks = TRACKS.filter((t) => t.trending)
  const topCharts = TRACKS.filter((t) => t.chartRank !== null).sort(
    (a, b) => a.chartRank - b.chartRank
  )
  const newReleaseAlbums = ALBUMS.filter((a) => a.isNewRelease)
  const genreTracks = selectedGenre
    ? TRACKS.filter((t) => t.genre.toLowerCase() === selectedGenre.toLowerCase())
    : []

  const handlePlayAlbum = (album) => {
    const albumTracks = TRACKS.filter((t) => t.albumId === album.id)
    if (albumTracks.length) playTrackList(albumTracks, 0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-10 pb-8"
    >
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-pink-500/25 bg-pink-500/10 px-3 py-1 text-xs font-semibold text-pink-500">
            <Compass className="h-3.5 w-3.5" />
            <span>Global Sounds &amp; Moods</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Explore Music
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Browse trending hits, regional favorites, top charts, and curated mood playlists.
          </p>
        </div>
      </section>

      {/* Popular Genres */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
            Popular Genres
          </h2>
          {selectedGenre && (
            <button
              type="button"
              onClick={() => setSelectedGenre(null)}
              className="text-xs font-semibold text-violet-500 hover:underline"
            >
              Clear filter ({selectedGenre})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {GENRES.map((genre) => {
            const isSelected = selectedGenre?.toLowerCase() === genre.name.toLowerCase()
            const count = TRACKS.filter(
              (t) => t.genre.toLowerCase() === genre.name.toLowerCase()
            ).length
            return (
              <motion.button
                key={genre.id}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() =>
                  setSelectedGenre((prev) =>
                    prev?.toLowerCase() === genre.name.toLowerCase() ? null : genre.name
                  )
                }
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${genre.gradient} p-4 text-left text-white shadow-lg transition ${
                  isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-[#07070b]' : ''
                }`}
              >
                <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-white/15 blur-xl transition group-hover:scale-125" />
                <p className="font-display relative text-lg font-bold">{genre.name}</p>
                <p className="relative mt-0.5 line-clamp-1 text-[11px] text-white/80">
                  {genre.tagline}
                </p>
                <span className="relative mt-3 inline-block rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] font-semibold">
                  {count} tracks
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* Genre Filtered Tracks Drawer */}
        {selectedGenre && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-3xl border border-violet-500/25 bg-white/80 p-4 shadow-lg sm:p-5 dark:bg-white/[0.03]"
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                  {selectedGenre} Essentials
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {genreTracks.length} tracks in {selectedGenre}
                </p>
              </div>
              {genreTracks.length > 0 && (
                <button
                  type="button"
                  onClick={() => playTrackList(genreTracks, 0)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white shadow"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Play {selectedGenre}
                </button>
              )}
            </div>
            <div className="space-y-1">
              {genreTracks.map((track, idx) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  index={idx}
                  queue={genreTracks}
                  onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
                />
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {/* Mood-Based Playlists */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-violet-500" />
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
            Mood-Based Playlists
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MOOD_PLAYLISTS.map((mood) => {
            const moodTracks = mood.trackIds
              .map((id) => TRACKS.find((t) => t.id === id))
              .filter(Boolean)
            return (
              <motion.div
                key={mood.id}
                whileHover={{ y: -4 }}
                onClick={() => playTrackList(moodTracks, 0)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${mood.gradient} p-5 text-white shadow-xl`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold">{mood.name}</h3>
                    <p className="text-xs text-white/80">{mood.subtitle}</p>
                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-white/75">
                      {moodTracks.length} songs
                    </p>
                  </div>
                  <img
                    src={mood.cover}
                    alt={mood.name}
                    className="h-16 w-16 rounded-xl object-cover shadow-lg ring-1 ring-white/25 transition group-hover:scale-105"
                  />
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md transition group-hover:bg-white/30">
                  <Play className="h-3 w-3 fill-current" /> Play Mood
                </span>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Top Charts + New Releases Split */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <section className="xl:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" />
              <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                Top Charts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => playTrackList(topCharts, 0)}
              className="text-xs font-semibold text-violet-500 hover:underline"
            >
              Play Top 10
            </button>
          </div>
          <div className="rounded-3xl border border-black/5 bg-white/70 p-2 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
            {topCharts.map((track, idx) => (
              <TrackRow
                key={track.id}
                track={track}
                index={idx}
                queue={topCharts}
                onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
              />
            ))}
          </div>
        </section>

        <section className="xl:col-span-5">
          <div className="mb-4 flex items-center gap-2">
            <Flame className="h-5 w-5 text-pink-500" />
            <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
              New Releases
            </h2>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible">
            {newReleaseAlbums.map((album) => (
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
      </div>

      {/* Trending Music */}
      <section>
        <h2 className="font-display mb-4 text-xl font-bold text-zinc-900 dark:text-white">
          Trending Music
        </h2>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {trendingTracks.map((track) => (
            <MusicCard
              key={track.id}
              item={track}
              type="track"
              queue={trendingTracks}
              onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
            />
          ))}
        </div>
      </section>

      {/* Featured Artists */}
      <section>
        <h2 className="font-display mb-4 text-xl font-bold text-zinc-900 dark:text-white">
          Featured Artists
        </h2>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible md:grid-cols-4 lg:grid-cols-6">
          {ARTISTS.map((artist) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              onSelect={(id) => onNavigate({ type: 'artist', id })}
            />
          ))}
        </div>
      </section>
    </motion.div>
  )
}
