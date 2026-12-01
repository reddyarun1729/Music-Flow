import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Disc3, Play, Sparkles, TrendingUp } from 'lucide-react'
import { ALBUMS, ARTISTS, TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import { getGreeting } from '../utils/formatTime'
import MusicCard from '../components/MusicCard'
import ArtistCard from '../components/ArtistCard'
import PlaylistCard from '../components/PlaylistCard'
import { SkeletonCard } from '../components/SkeletonCard'

export default function HomePage({ onNavigate }) {
  const {
    playlists,
    recentIds,
    playTrackList,
  } = usePlayer()

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 220)
    return () => clearTimeout(timer)
  }, [])

  const featuredAlbum = ALBUMS.find((a) => a.featured) || ALBUMS[0]
  const featuredAlbumTracks = TRACKS.filter((t) => t.albumId === featuredAlbum.id)
  const trendingTracks = TRACKS.filter((t) => t.trending)
  const madeForYouPlaylists = playlists.slice(0, 4)
  const recentTracks = recentIds
    .map((id) => TRACKS.find((t) => t.id === id))
    .filter(Boolean)
    .slice(0, 6)
  const recommendedAlbums = ALBUMS.slice(0, 6)

  const handlePlayAlbum = (album) => {
    const albumTracks = TRACKS.filter((t) => t.albumId === album.id)
    if (albumTracks.length > 0) {
      playTrackList(albumTracks, 0)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-10 pb-8"
    >
      {/* Greeting & Quick Action */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5 text-pink-500" />
            <span>Curated for your acoustic mood</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {getGreeting()}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Discover fresh releases, lossless-style grooves, and your personal rotation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => playTrackList(TRACKS, 0, true)}
          className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:scale-[1.02] hover:brightness-110 active:scale-95"
        >
          <Play className="h-4 w-4 fill-current" />
          Shuffle My Mix
        </button>
      </section>

      {/* Featured Album Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-[#1b1035] via-[#170f2b] to-[#0a0a12] p-6 text-white shadow-2xl sm:p-8 dark:border-white/10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-pink-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />

        <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center">
          <img
            src={featuredAlbum.cover}
            alt={featuredAlbum.title}
            className="h-36 w-36 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/20 sm:h-44 sm:w-44"
          />
          <div className="flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-pink-300 backdrop-blur-md">
              <Disc3 className="h-3.5 w-3.5" />
              Featured Album • {featuredAlbum.year}
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {featuredAlbum.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-violet-200">
              {featuredAlbum.artistName} • {featuredAlbum.genre} • {featuredAlbumTracks.length} tracks
            </p>
            <p className="mt-2.5 max-w-xl text-sm text-zinc-300">
              {featuredAlbum.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handlePlayAlbum(featuredAlbum)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-pink-500/25 transition hover:scale-[1.02] hover:brightness-110 active:scale-95"
              >
                <Play className="h-4 w-4 fill-current" />
                Play Album
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'artist', id: featuredAlbum.artistId })}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                View Artist
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-pink-500" />
            <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
              Trending Now
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'explore' })}
            className="text-xs font-semibold text-violet-500 hover:underline"
          >
            See charts
          </button>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, idx) => <SkeletonCard key={idx} />)
            : trendingTracks.slice(0, 6).map((track) => (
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

      {/* Made For You */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
            Made For You
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'library' })}
            className="text-xs font-semibold text-violet-500 hover:underline"
          >
            Your Library
          </button>
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
          {madeForYouPlaylists.map((pl) => (
            <PlaylistCard
              key={pl.id}
              playlist={pl}
              onSelect={(id) => onNavigate({ type: 'playlist', id })}
            />
          ))}
        </div>
      </section>

      {/* Popular Artists */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
            Popular Artists
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'explore' })}
            className="text-xs font-semibold text-violet-500 hover:underline"
          >
            Explore all
          </button>
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible md:grid-cols-4 lg:grid-cols-6">
          {ARTISTS.slice(0, 6).map((artist) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              onSelect={(id) => onNavigate({ type: 'artist', id })}
            />
          ))}
        </div>
      </section>

      {/* Recently Played */}
      {recentTracks.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
              Recently Played
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'recent' })}
              className="text-xs font-semibold text-violet-500 hover:underline"
            >
              View history
            </button>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {recentTracks.map((track) => (
              <MusicCard
                key={track.id}
                item={track}
                type="track"
                queue={recentTracks}
                onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recommended Albums */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
            Recommended Albums
          </h2>
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {recommendedAlbums.map((album) => (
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
    </motion.div>
  )
}
