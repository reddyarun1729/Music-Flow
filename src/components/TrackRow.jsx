import { Heart, ListPlus, Pause, Play, Trash2 } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import { formatTime } from '../utils/formatTime'
import EqualizerBars from './EqualizerBars'

export default function TrackRow({
  track,
  index,
  queue,
  onNavigateArtist,
  onRemoveFromPlaylist,
}) {
  const {
    currentTrack,
    isPlaying,
    playTrack,
    isLiked,
    toggleLike,
    setTrackForPlaylistModal,
  } = usePlayer()

  const isActive = currentTrack?.id === track.id
  const isCurrentPlaying = isActive && isPlaying
  const liked = isLiked(track.id)

  return (
    <div
      onClick={() => playTrack(track, queue)}
      className={`group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition ${
        isActive
          ? 'bg-violet-500/12 ring-1 ring-violet-500/30 dark:bg-violet-500/15'
          : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
      }`}
    >
      <div className="flex w-7 shrink-0 items-center justify-center">
        {isCurrentPlaying ? (
          <>
            <EqualizerBars className="h-3.5 group-hover:hidden" />
            <span className="hidden text-violet-500 group-hover:inline-flex">
              <Pause className="h-4 w-4 fill-current" />
            </span>
          </>
        ) : (
          <>
            <span
              className={`text-xs font-semibold tabular-nums group-hover:hidden ${
                isActive ? 'text-violet-500' : 'text-zinc-400'
              }`}
            >
              {index + 1}
            </span>
            <span className="hidden text-violet-500 group-hover:inline-flex">
              <Play className="h-4 w-4 fill-current" />
            </span>
          </>
        )}
      </div>

      <img
        src={track.cover}
        alt={track.title}
        className="h-11 w-11 shrink-0 rounded-lg object-cover shadow-sm"
      />

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm font-semibold ${
            isActive ? 'text-violet-600 dark:text-violet-400' : 'text-zinc-900 dark:text-white'
          }`}
        >
          {track.title}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNavigateArtist?.(track.artistId)
            }}
            className="truncate hover:text-violet-500 hover:underline"
          >
            {track.artistName}
          </button>
          <span className="hidden sm:inline">•</span>
          <span className="hidden truncate sm:inline">{track.albumTitle}</span>
        </div>
      </div>

      <span className="hidden rounded-full border border-black/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 md:inline-block dark:border-white/10 dark:text-zinc-400">
        {track.genre}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            toggleLike(track.id)
          }}
          aria-label={liked ? `Unlike ${track.title}` : `Like ${track.title}`}
          className={`rounded-full p-1.5 transition ${
            liked
              ? 'text-pink-500'
              : 'text-zinc-400 hover:bg-black/5 hover:text-pink-500 dark:hover:bg-white/10'
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setTrackForPlaylistModal(track)
          }}
          aria-label={`Add ${track.title} to playlist`}
          title="Add to playlist"
          className="rounded-full p-1.5 text-zinc-400 transition hover:bg-black/5 hover:text-violet-500 dark:hover:bg-white/10"
        >
          <ListPlus className="h-4 w-4" />
        </button>

        {onRemoveFromPlaylist && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onRemoveFromPlaylist(track.id)
            }}
            aria-label={`Remove ${track.title} from playlist`}
            title="Remove from playlist"
            className="rounded-full p-1.5 text-zinc-400 transition hover:bg-rose-500/10 hover:text-rose-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <span className="w-10 text-right text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
        {formatTime(track.duration)}
      </span>
    </div>
  )
}
