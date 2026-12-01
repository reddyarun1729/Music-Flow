import { motion } from 'framer-motion'
import { History, Play, Trash2 } from 'lucide-react'
import { TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import TrackRow from '../components/TrackRow'
import EmptyState from '../components/EmptyState'

export default function RecentlyPlayedPage({ onNavigate }) {
  const { recentIds, playTrackList, clearRecentlyPlayed } = usePlayer()
  const recentTracks = recentIds
    .map((id) => TRACKS.find((t) => t.id === id))
    .filter(Boolean)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-7 pb-8"
    >
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-black/5 bg-gradient-to-br from-violet-950/90 via-slate-900 to-zinc-950 p-6 text-white shadow-2xl sm:flex-row sm:items-end sm:p-8 dark:border-white/10">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-violet-300">
            <History className="h-3.5 w-3.5" />
            <span>Listening History</span>
          </div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Recently Played</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Pick up right where you left off across your latest sessions.
          </p>
        </div>

        {recentTracks.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => playTrackList(recentTracks, 0)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              <Play className="h-4 w-4 fill-current" />
              Play All
            </button>
            <button
              type="button"
              onClick={clearRecentlyPlayed}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:bg-rose-500/20 hover:text-rose-200"
            >
              <Trash2 className="h-4 w-4" />
              Clear History
            </button>
          </div>
        )}
      </div>

      {recentTracks.length === 0 ? (
        <EmptyState
          icon={History}
          title="Your listening history is empty"
          description="Play any song from Home or Explore and it will appear right here."
          actionLabel="Discover Tracks"
          onAction={() => onNavigate({ type: 'home' })}
        />
      ) : (
        <div className="rounded-3xl border border-black/5 bg-white/70 p-2 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
          {recentTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              queue={recentTracks}
              onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
