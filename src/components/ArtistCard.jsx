import { motion } from 'framer-motion'
import { BadgeCheck, Pause, Play } from 'lucide-react'
import { TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'

export default function ArtistCard({ artist, onSelect }) {
  const { currentTrack, isPlaying, playTrackList, togglePlay } = usePlayer()
  const artistTracks = TRACKS.filter((t) => t.artistId === artist.id)
  const isArtistPlaying =
    isPlaying && artistTracks.some((t) => t.id === currentTrack?.id)

  const handlePlayArtist = (e) => {
    e.stopPropagation()
    if (isArtistPlaying) {
      togglePlay()
    } else if (artistTracks.length > 0) {
      playTrackList(artistTracks, 0)
    }
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelect(artist.id)}
      className="group flex w-40 shrink-0 cursor-pointer flex-col items-center rounded-2xl border border-black/5 bg-white/80 p-4 text-center shadow-sm transition-colors hover:border-violet-500/30 hover:bg-white sm:w-auto dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
    >
      <div className="relative aspect-square w-full max-w-[144px] overflow-hidden rounded-full ring-2 ring-violet-500/20 transition group-hover:ring-violet-500/60">
        <img
          src={artist.image}
          alt={artist.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={handlePlayArtist}
          aria-label={isArtistPlaying ? `Pause ${artist.name}` : `Play ${artist.name}`}
          className={`absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-lg transition-all duration-200 hover:scale-105 ${
            isArtistPlaying
              ? 'translate-y-0 opacity-100'
              : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          {isArtistPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1">
        <h3 className="truncate text-sm font-bold text-zinc-900 dark:text-white">
          {artist.name}
        </h3>
        {artist.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-violet-500" />}
      </div>
      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
        {artist.monthlyListeners} listeners
      </p>
    </motion.div>
  )
}
