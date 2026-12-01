import { motion } from 'framer-motion'
import { ListMusic, Play, Plus, Shuffle, Trash2 } from 'lucide-react'
import { TRACKS } from '../data/musicData'
import { usePlayer } from '../context/PlayerContext'
import { formatTime } from '../utils/formatTime'
import TrackRow from '../components/TrackRow'
import EmptyState from '../components/EmptyState'

export default function PlaylistDetailPage({ playlistId, onNavigate }) {
  const {
    playlists,
    playTrackList,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    deletePlaylist,
  } = usePlayer()

  const playlist = playlists.find((p) => p.id === playlistId)

  if (!playlist) {
    return (
      <EmptyState
        icon={ListMusic}
        title="Playlist not found"
        description="This playlist may have been deleted or moved."
        actionLabel="Back to Library"
        onAction={() => onNavigate({ type: 'library' })}
      />
    )
  }

  const tracks = playlist.trackIds
    .map((id) => TRACKS.find((t) => t.id === id))
    .filter(Boolean)

  const totalDuration = tracks.reduce((sum, t) => sum + (t.duration || 0), 0)
  const suggestedTracks = TRACKS.filter((t) => !playlist.trackIds.includes(t.id)).slice(0, 5)

  const handleDelete = () => {
    deletePlaylist(playlist.id)
    onNavigate({ type: 'library' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-8 pb-8"
    >
      {/* Playlist Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-[#231247] via-[#151126] to-[#0a0a11] p-6 text-white shadow-2xl sm:p-8 dark:border-white/10">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end">
          <img
            src={playlist.cover}
            alt={playlist.name}
            className="h-36 w-36 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/20 sm:h-44 sm:w-44"
          />
          <div className="flex-1">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-pink-300">
              {playlist.isEditorial ? 'Curated Playlist' : 'Custom Playlist'}
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              {playlist.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-300">{playlist.description}</p>
            <p className="mt-2 text-xs font-semibold text-zinc-400">
              {tracks.length} {tracks.length === 1 ? 'track' : 'tracks'} • Total {formatTime(totalDuration)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {tracks.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => playTrackList(tracks, 0)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Play Playlist
                  </button>
                  <button
                    type="button"
                    onClick={() => playTrackList(tracks, 0, true)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <Shuffle className="h-4 w-4" />
                    Shuffle
                  </button>
                </>
              )}
              {!playlist.isEditorial && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/15 px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/30"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Playlist
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Tracks */}
      {tracks.length === 0 ? (
        <EmptyState
          icon={ListMusic}
          title="This playlist is empty"
          description="Add tracks below or click the + icon on any song across MusicFlow to build this playlist."
        />
      ) : (
        <div className="rounded-3xl border border-black/5 bg-white/70 p-2 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
          {tracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              queue={tracks}
              onNavigateArtist={(artistId) => onNavigate({ type: 'artist', id: artistId })}
              onRemoveFromPlaylist={(trackId) => removeTrackFromPlaylist(playlist.id, trackId)}
            />
          ))}
        </div>
      )}

      {/* Recommended Songs to Add */}
      {suggestedTracks.length > 0 && (
        <section>
          <h2 className="font-display mb-3 text-lg font-bold text-zinc-900 dark:text-white">
            Recommended Additions
          </h2>
          <div className="space-y-2 rounded-3xl border border-black/5 bg-white/60 p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
            {suggestedTracks.map((track) => (
              <div
                key={track.id}
                className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition hover:bg-black/5 dark:hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {track.artistName} • {track.genre}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addTrackToPlaylist(playlist.id, track.id)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold text-violet-600 transition hover:bg-violet-500 hover:text-white dark:text-violet-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  )
}
