import { motion } from 'framer-motion'
import { ListMusic, Pause, Play } from 'lucide-react'
import { TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'

export default function PlaylistCard({ playlist, onSelect }) {
  const { currentTrack, isPlaying, playTrackList, togglePlay } = usePlayer()
  const playlistTracks = playlist.trackIds
    .map((id) => TRACKS.find((t) => t.id === id))
    .filter(Boolean)

  const isPlaylistPlaying =
    isPlaying && playlistTracks.some((t) => t.id === currentTrack?.id)

  const handlePlay = (e) => {
    e.stopPropagation()
    if (isPlaylistPlaying) {
      togglePlay()
    } else if (playlistTracks.length > 0) {
      playTrackList(playlistTracks, 0)
    } else {
      onSelect(playlist.id)
    }
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelect(playlist.id)}
      className="group flex w-48 shrink-0 cursor-pointer flex-col rounded-2xl border border-black/5 bg-white/80 p-3.5 shadow-sm transition-colors hover:border-violet-500/30 hover:bg-white sm:w-auto dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-900 shadow-md">
        <img
          src={playlist.cover}
          alt={playlist.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
          <ListMusic className="h-3 w-3 text-pink-400" />
          <span>{playlistTracks.length} tracks</span>
        </div>
        <button
          type="button"
          onClick={handlePlay}
          aria-label={isPlaylistPlaying ? `Pause ${playlist.name}` : `Play ${playlist.name}`}
          className={`absolute bottom-2.5 right-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-lg transition-all duration-200 hover:scale-105 ${
            isPlaylistPlaying
              ? 'translate-y-0 opacity-100'
              : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          {isPlaylistPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>
      </div>

      <h3 className="mt-3 truncate text-sm font-bold text-zinc-900 dark:text-white">
        {playlist.name}
      </h3>
      <p className="mt-0.5 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
        {playlist.description}
      </p>
    </motion.div>
  )
}
