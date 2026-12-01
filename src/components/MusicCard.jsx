import { motion } from 'framer-motion'
import { Heart, ListPlus, Pause, Play } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import EqualizerBars from './EqualizerBars'

export default function MusicCard({
  item,
  type = 'track', // 'track' | 'album'
  queue,
  onNavigateArtist,
  onPlayAlbum,
}) {
  const {
    currentTrack,
    isPlaying,
    playTrack,
    isLiked,
    toggleLike,
    setTrackForPlaylistModal,
  } = usePlayer()

  const isTrack = type === 'track'
  const isActive = isTrack
    ? currentTrack?.id === item.id
    : currentTrack?.albumId === item.id
  const isCurrentlyPlaying = isActive && isPlaying

  const handlePlayClick = (e) => {
    e.stopPropagation()
    if (isTrack) {
      playTrack(item, queue)
    } else if (onPlayAlbum) {
      onPlayAlbum(item)
    }
  }

  const cover = item.cover
  const title = item.title
  const subtitle = item.artistName
  const liked = isTrack ? isLiked(item.id) : false

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={handlePlayClick}
      className="group relative flex w-44 shrink-0 cursor-pointer flex-col rounded-2xl border border-black/5 bg-white/80 p-3 shadow-sm transition-colors hover:border-violet-500/30 hover:bg-white sm:w-auto dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-900 shadow-md">
        <img
          src={cover}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity duration-200 ${
            isCurrentlyPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        />

        {isCurrentlyPlaying && (
          <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 backdrop-blur-md">
            <EqualizerBars className="h-3" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-white">
              Playing
            </span>
          </div>
        )}

        {!isTrack && item.isNewRelease && !isCurrentlyPlaying && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
            New
          </span>
        )}

        <button
          type="button"
          onClick={handlePlayClick}
          aria-label={isCurrentlyPlaying ? `Pause ${title}` : `Play ${title}`}
          className={`absolute bottom-2.5 right-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-lg shadow-violet-600/40 transition-all duration-200 hover:scale-105 active:scale-95 ${
            isCurrentlyPlaying
              ? 'translate-y-0 opacity-100'
              : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          {isCurrentlyPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3
            className={`truncate text-sm font-bold ${
              isActive
                ? 'text-violet-600 dark:text-violet-400'
                : 'text-zinc-900 dark:text-white'
            }`}
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              if (item.artistId && onNavigateArtist) {
                onNavigateArtist(item.artistId)
              }
            }}
            className="mt-0.5 block max-w-full truncate text-left text-xs font-medium text-zinc-500 transition hover:text-violet-500 hover:underline dark:text-zinc-400 dark:hover:text-violet-300"
          >
            {subtitle}
          </button>
        </div>

        {isTrack && (
          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleLike(item.id)
              }}
              aria-label={liked ? `Unlike ${title}` : `Like ${title}`}
              className={`rounded-full p-1.5 transition ${
                liked
                  ? 'text-pink-500'
                  : 'text-zinc-400 opacity-70 hover:bg-black/5 hover:text-pink-500 group-hover:opacity-100 dark:hover:bg-white/10'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setTrackForPlaylistModal(item)
              }}
              aria-label={`Add ${title} to playlist`}
              className="rounded-full p-1.5 text-zinc-400 opacity-70 transition hover:bg-black/5 hover:text-violet-500 group-hover:opacity-100 dark:hover:bg-white/10"
            >
              <ListPlus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
