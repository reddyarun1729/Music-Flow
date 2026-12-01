import { motion } from 'framer-motion'
import { Heart, Play, Shuffle } from 'lucide-react'
import { TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import TrackRow from '../components/TrackRow'
import EmptyState from '../components/EmptyState'

export default function LikedSongsPage({ onNavigate }) {
  const { likedIds, playTrackList } = usePlayer()
  const likedTracks = likedIds
    .map((id) => TRACKS.find((t) => t.id === id))
    .filter(Boolean)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-7 pb-8"
    >
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-fuchsia-600 to-pink-600 p-6 text-white shadow-2xl sm:p-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white/15 shadow-xl backdrop-blur-md sm:h-36 sm:w-36">
            <Heart className="h-14 w-14 fill-white text-white" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/80">
              Collection
            </p>
            <h1 className="font-display mt-1 text-3xl font-bold sm:text-5xl">
              Liked Songs
            </h1>
            <p className="mt-2 text-sm text-white/85">
              {likedTracks.length} {likedTracks.length === 1 ? 'song' : 'songs'} you love
            </p>
            {likedTracks.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => playTrackList(likedTracks, 0)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-zinc-900 shadow-lg transition hover:scale-[1.02]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play All
                </button>
                <button
                  type="button"
                  onClick={() => playTrackList(likedTracks, 0, true)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
                >
                  <Shuffle className="h-4 w-4" />
                  Shuffle
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {likedTracks.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No liked songs yet"
          description="Tap the heart icon on any track to save your favorites here for instant access."
          actionLabel="Explore Music"
          onAction={() => onNavigate({ type: 'explore' })}
        />
      ) : (
        <div className="rounded-3xl border border-black/5 bg-white/70 p-2 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
          {likedTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              queue={likedTracks}
              onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
