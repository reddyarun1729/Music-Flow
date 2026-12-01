import {
  Heart,
  ListPlus,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import { formatTime } from '../utils/formatTime'
import ProgressBar from './ProgressBar'
import VolumeControl from './VolumeControl'
import EqualizerBars from './EqualizerBars'

export default function MusicPlayer({ onNavigateArtist }) {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffle,
    repeat,
    togglePlay,
    playNext,
    playPrev,
    seekTo,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    isLiked,
    toggleLike,
    setTrackForPlaylistModal,
  } = usePlayer()

  if (!currentTrack) return null

  const liked = isLiked(currentTrack.id)
  const RepeatIcon = repeat === 'one' ? Repeat1 : Repeat

  return (
    <footer
      aria-label="Music Player"
      className="glass-panel fixed bottom-16 left-0 right-0 z-30 border-t border-black/10 px-3 py-2.5 shadow-2xl lg:static lg:bottom-auto lg:px-6 lg:py-3 dark:border-white/10"
    >
      {/* Mobile Compact Progress Strip + Times & Shuffle/Repeat */}
      <div className="mb-2 space-y-1.5 lg:hidden">
        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          onSeek={seekTo}
          compact
        />
        <div className="flex items-center justify-between text-[10px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
          <span>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={toggleShuffle}
              aria-label="Toggle shuffle"
              className={`rounded-full px-1.5 py-0.5 transition ${
                shuffle ? 'bg-violet-500/20 text-violet-500' : 'text-zinc-400'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={cycleRepeat}
              aria-label={`Repeat mode: ${repeat}`}
              className={`rounded-full px-1.5 py-0.5 transition ${
                repeat !== 'off' ? 'bg-pink-500/20 text-pink-500' : 'text-zinc-400'
              }`}
            >
              <RepeatIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-3">
        {/* Left: Track Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3 lg:flex-initial lg:w-72">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-md lg:h-13 lg:w-13">
            <img
              src={currentTrack.cover}
              alt={currentTrack.title}
              className={`h-full w-full object-cover transition duration-500 ${
                isPlaying ? 'scale-105' : ''
              }`}
            />
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                <EqualizerBars className="h-3.5" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
              {currentTrack.title}
            </p>
            <button
              type="button"
              onClick={() => onNavigateArtist?.(currentTrack.artistId)}
              className="block max-w-full truncate text-left text-xs font-medium text-zinc-500 transition hover:text-violet-500 hover:underline dark:text-zinc-400"
            >
              {currentTrack.artistName}
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleLike(currentTrack.id)}
            aria-label={liked ? 'Unlike current track' : 'Like current track'}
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
            onClick={() => setTrackForPlaylistModal(currentTrack)}
            aria-label="Add current track to playlist"
            title="Add to playlist"
            className="hidden rounded-full p-1.5 text-zinc-400 transition hover:bg-black/5 hover:text-violet-500 sm:inline-flex dark:hover:bg-white/10"
          >
            <ListPlus className="h-4 w-4" />
          </button>
        </div>

        {/* Center: Playback Controls + Progress Bar */}
        <div className="flex flex-col items-center gap-1.5 lg:flex-1 lg:max-w-xl">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={toggleShuffle}
              aria-label="Toggle shuffle"
              title="Shuffle (S)"
              className={`hidden rounded-full p-1.5 transition sm:inline-flex ${
                shuffle
                  ? 'bg-violet-500/15 text-violet-500'
                  : 'text-zinc-400 hover:text-zinc-800 dark:hover:text-white'
              }`}
            >
              <Shuffle className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={playPrev}
              aria-label="Previous track"
              title="Previous (Shift + Left)"
              className="rounded-full p-1.5 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <SkipBack className="h-5 w-5 fill-current" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 text-white shadow-lg shadow-violet-600/35 transition hover:scale-105 active:scale-95 lg:h-11 lg:w-11"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={playNext}
              aria-label="Next track"
              title="Next (Shift + Right)"
              className="rounded-full p-1.5 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <SkipForward className="h-5 w-5 fill-current" />
            </button>

            <button
              type="button"
              onClick={cycleRepeat}
              aria-label={`Repeat mode: ${repeat}`}
              title={`Repeat: ${repeat} (R)`}
              className={`hidden rounded-full p-1.5 transition sm:inline-flex ${
                repeat !== 'off'
                  ? 'bg-pink-500/15 text-pink-500'
                  : 'text-zinc-400 hover:text-zinc-800 dark:hover:text-white'
              }`}
            >
              <RepeatIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="hidden w-full lg:block">
            <ProgressBar
              currentTime={currentTime}
              duration={duration}
              onSeek={seekTo}
            />
          </div>
        </div>

        {/* Right: Volume Control */}
        <div className="hidden items-center justify-end gap-3 lg:flex lg:w-72">
          <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:border-white/10">
            {currentTrack.genre}
          </span>
          <VolumeControl
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={setVolume}
            onToggleMute={toggleMute}
          />
        </div>
      </div>
    </footer>
  )
}
