import { Volume1, Volume2, VolumeX } from 'lucide-react'

export default function VolumeControl({ volume, isMuted, onVolumeChange, onToggleMute }) {
  const effectiveVolume = isMuted ? 0 : volume
  const pct = Math.round(effectiveVolume * 100)

  const VolumeIcon = effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
        title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
        className="rounded-full p-1.5 text-zinc-500 transition hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
      >
        <VolumeIcon className="h-4 w-4" />
      </button>
      <div className="group relative flex w-24 items-center py-1.5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={effectiveVolume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="Volume"
          className="mf-range absolute inset-0 h-full w-full opacity-0 group-hover:opacity-100"
        />
      </div>
    </div>
  )
}
