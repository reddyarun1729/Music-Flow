import { motion } from 'framer-motion'
import { BadgeCheck, Check, Pause, Play, UserPlus } from 'lucide-react'
import { ALBUMS, ARTISTS, TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import TrackRow from '../components/TrackRow'
import MusicCard from '../components/MusicCard'
import EmptyState from '../components/EmptyState'

export default function ArtistDetailPage({ artistId, onNavigate }) {
  const {
    currentTrack,
    isPlaying,
    playTrackList,
    togglePlay,
    isFollowingArtist,
    toggleFollowArtist,
  } = usePlayer()

  const artist = ARTISTS.find((a) => a.id === artistId)

  if (!artist) {
    return (
      <EmptyState
        icon={UserPlus}
        title="Artist not found"
        description="We couldn't find that artist profile."
        actionLabel="Explore Artists"
        onAction={() => onNavigate({ type: 'explore' })}
      />
    )
  }

  const artistTracks = TRACKS.filter((t) => t.artistId === artist.id)
  const artistAlbums = ALBUMS.filter((al) => al.artistId === artist.id)
  const following = isFollowingArtist(artist.id)
  const isArtistPlaying =
    isPlaying && artistTracks.some((t) => t.id === currentTrack?.id)

  const handlePlayAll = () => {
    if (isArtistPlaying) {
      togglePlay()
    } else if (artistTracks.length > 0) {
      playTrackList(artistTracks, 0)
    }
  }

  const handlePlayAlbum = (album) => {
    const albumTracks = TRACKS.filter((t) => t.albumId === album.id)
    if (albumTracks.length) playTrackList(albumTracks, 0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-9 pb-8"
    >
      {/* Artist Hero Header */}
      <section
        className={`relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br ${artist.bannerGradient} p-6 text-white shadow-2xl sm:p-9 dark:border-white/10`}
      >
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <img
            src={artist.image}
            alt={artist.name}
            className="h-32 w-32 shrink-0 rounded-full object-cover shadow-2xl ring-4 ring-white/20 sm:h-40 sm:w-40"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              {artist.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/25 px-3 py-1 text-xs font-semibold text-violet-200 backdrop-blur-md">
                  <BadgeCheck className="h-4 w-4 text-sky-400" />
                  Verified Artist
                </span>
              )}
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-zinc-200">
                {artist.genre}
              </span>
            </div>

            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              {artist.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-300">{artist.bio}</p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-300">
              <span>{artist.monthlyListeners} monthly listeners</span>
              <span>•</span>
              <span>
                {artistTracks.length} {artistTracks.length === 1 ? 'track' : 'tracks'}
              </span>
              <span>•</span>
              <span>
                {artistAlbums.length} {artistAlbums.length === 1 ? 'album' : 'albums'}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlayAll}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg transition hover:scale-[1.02] hover:brightness-110"
              >
                {isArtistPlaying ? (
                  <>
                    <Pause className="h-4 w-4 fill-current" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    Play Artist
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleFollowArtist(artist.id, artist.name)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  following
                    ? 'border-pink-400/50 bg-pink-500/20 text-pink-200'
                    : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {following ? (
                  <>
                    <Check className="h-4 w-4" />
                    Following
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    Follow
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Songs */}
      <section>
        <h2 className="font-display mb-4 text-xl font-bold text-zinc-900 dark:text-white">
          Popular Songs ({artistTracks.length})
        </h2>
        <div className="rounded-3xl border border-black/5 bg-white/70 p-2 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
          {artistTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              queue={artistTracks}
              onNavigateArtist={(id) => onNavigate({ type: 'artist', id })}
            />
          ))}
        </div>
      </section>

      {/* Albums */}
      {artistAlbums.length > 0 && (
        <section>
          <h2 className="font-display mb-4 text-xl font-bold text-zinc-900 dark:text-white">
            Albums ({artistAlbums.length})
          </h2>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4">
            {artistAlbums.map((album) => (
              <MusicCard
                key={album.id}
                item={album}
                type="album"
                onPlayAlbum={handlePlayAlbum}
                onNavigateArtist={(id) => onNavigate({ type: 'artist', id })}
              />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  )
}
