import { motion } from 'framer-motion'
import { Heart, History, Library, Plus } from 'lucide-react'
import { ARTISTS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import PlaylistCard from '../components/PlaylistCard'
import ArtistCard from '../components/ArtistCard'

export default function LibraryPage({ onNavigate }) {
  const {
    playlists,
    likedIds,
    recentIds,
    followedArtistIds,
    setIsCreatePlaylistOpen,
  } = usePlayer()

  const followedArtists = ARTISTS.filter((a) => followedArtistIds.includes(a.id))

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-9 pb-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-500">
            <Library className="h-3.5 w-3.5" />
            <span>Personal Collection</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Your Library
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setIsCreatePlaylistOpen(true)}
          className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          New Playlist
        </button>
      </div>

      {/* Quick Collection Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'liked' })}
          className="group flex items-center justify-between rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 p-6 text-left text-white shadow-xl transition hover:scale-[1.01]"
        >
          <div>
            <Heart className="mb-3 h-7 w-7 fill-white/90" />
            <h2 className="font-display text-2xl font-bold">Liked Songs</h2>
            <p className="mt-1 text-sm text-white/85">{likedIds.length} saved tracks</p>
          </div>
          <span className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold backdrop-blur-md">
            Open
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'recent' })}
          className="group flex items-center justify-between rounded-3xl border border-black/10 bg-white/80 p-6 text-left shadow-lg transition hover:scale-[1.01] dark:border-white/10 dark:bg-white/[0.04]"
        >
          <div>
            <History className="mb-3 h-7 w-7 text-violet-500" />
            <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
              Recently Played
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {recentIds.length} tracks in history
            </p>
          </div>
          <span className="rounded-full bg-violet-500/15 px-4 py-1.5 text-xs font-semibold text-violet-500">
            View
          </span>
        </button>
      </div>

      {/* Playlists */}
      <section>
        <h2 className="font-display mb-4 text-xl font-bold text-zinc-900 dark:text-white">
          Your Playlists ({playlists.length})
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {playlists.map((pl) => (
            <PlaylistCard
              key={pl.id}
              playlist={pl}
              onSelect={(id) => onNavigate({ type: 'playlist', id })}
            />
          ))}
        </div>
      </section>

      {/* Followed Artists */}
      <section>
        <h2 className="font-display mb-4 text-xl font-bold text-zinc-900 dark:text-white">
          Followed Artists ({followedArtists.length})
        </h2>
        {followedArtists.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            You haven&apos;t followed any artists yet. Visit an artist page to follow them!
          </p>
        ) : (
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible md:grid-cols-4 lg:grid-cols-6">
            {followedArtists.map((artist) => (
              <ArtistCard
                key={artist.id}
                artist={artist}
                onSelect={(id) => onNavigate({ type: 'artist', id })}
              />
            ))}
          </div>
        )}
      </section>
    </motion.div>
  )
}
