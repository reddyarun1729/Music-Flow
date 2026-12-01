import { useRef } from 'react'
import { formatTime } from '../utils/formatTime'

export default function ProgressBar({ currentTime, duration, onSeek, compact = false }) {
  const barRef = useRef(null)
  const safeDuration = duration > 0 ? duration : 1
  const pct = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100))

  const handleSeekClick = (e) => {
    const rect = barRef.current?.getBoundingClientRect()
    if (!rect || !rect.width) return
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    onSeek(ratio * safeDuration)
  }

  if (compact) {
    return (
      <div
        ref={barRef}
        onClick={handleSeekClick}
        role="slider"
        aria-label="Song progress"
        aria-valuemin={0}
        aria-valuemax={Math.round(safeDuration)}
        aria-valuenow={Math.round(currentTime)}
        className="group relative h-1 w-full cursor-pointer overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500 transition-[width] duration-100"
          style={{ width: `${pct}%` }}
        />
      </div>
    )
  }

  return (
    <div className="flex w-full items-center gap-2.5">
      <span className="w-10 text-right text-[11px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
        {formatTime(currentTime)}
      </span>
      <div className="group relative flex flex-1 items-center py-1.5">
        <div
          ref={barRef}
          onClick={handleSeekClick}
          className="relative h-1.5 w-full cursor-pointer rounded-full bg-black/10 dark:bg-white/15"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={safeDuration}
          step={0.1}
          value={Math.min(currentTime, safeDuration)}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Seek playback position"
          className="mf-range absolute inset-0 h-full w-full opacity-0 group-hover:opacity-100"
        />
      </div>
      <span className="w-10 text-[11px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
        {formatTime(duration)}
      </span>
    </div>
  )
}
