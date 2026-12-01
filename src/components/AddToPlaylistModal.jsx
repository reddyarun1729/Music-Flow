import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ListMusic, Plus, X } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'

export default function AddToPlaylistModal() {
  const {
    trackForPlaylistModal,
    setTrackForPlaylistModal,
    playlists,
    addTrackToPlaylist,
    createPlaylist,
  } = usePlayer()
  const [quickName, setQuickName] = useState('')

  const handleClose = () => {
    setTrackForPlaylistModal(null)
    setQuickName('')
  }

  const handleQuickCreate = (e) => {
    e.preventDefault()
    if (!quickName.trim() || !trackForPlaylistModal) return
    createPlaylist({
      name: quickName,
      cover: trackForPlaylistModal.cover,
      initialTrackId: trackForPlaylistModal.id,
    })
    handleClose()
  }

  return (
    <AnimatePresence>
      {trackForPlaylistModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-to-playlist-title"
            className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12121c]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={trackForPlaylistModal.cover}
                  alt={trackForPlaylistModal.title}
                  className="h-11 w-11 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <h2
                    id="add-to-playlist-title"
                    className="font-display truncate text-base font-bold text-zinc-900 dark:text-white"
                  >
                    Add to Playlist
                  </h2>
                  <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {trackForPlaylistModal.title} • {trackForPlaylistModal.artistName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-zinc-400 transition hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {playlists.map((pl) => {
                const alreadyIn = pl.trackIds.includes(trackForPlaylistModal.id)
                return (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => {
                      addTrackToPlaylist(pl.id, trackForPlaylistModal.id)
                      handleClose()
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-black/5 bg-zinc-50/70 px-3 py-2.5 text-left transition hover:border-violet-500/40 hover:bg-violet-500/5 dark:border-white/5 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={pl.cover}
                        alt={pl.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                          {pl.name}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {pl.trackIds.length} songs
                        </p>
                      </div>
                    </div>
                    {alreadyIn ? (
                      <span className="flex items-center gap-1 rounded-full bg-violet-500/15 px-2.5 py-1 text-[11px] font-semibold text-violet-500">
                        <Check className="h-3.5 w-3.5" /> Added
                      </span>
                    ) : (
                      <ListMusic className="h-4 w-4 text-zinc-400" />
                    )}
                  </button>
                )
              })}
            </div>

            <form onSubmit={handleQuickCreate} className="mt-4 flex gap-2 border-t border-black/10 pt-4 dark:border-white/10">
              <input
                type="text"
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
                placeholder="Or create new playlist..."
                className="flex-1 rounded-full border border-black/10 bg-zinc-50 px-3.5 py-2 text-xs text-zinc-900 outline-none focus:border-violet-500 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
              />
              <button
                type="submit"
                disabled={!quickName.trim()}
                className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
                Create
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
