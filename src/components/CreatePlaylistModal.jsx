import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Disc3, X } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'

const COVER_OPTIONS = [
  '/covers/cover-01.svg',
  '/covers/cover-03.svg',
  '/covers/cover-08.svg',
  '/covers/cover-10.svg',
  '/covers/cover-12.svg',
  '/covers/cover-16.svg',
]

export default function CreatePlaylistModal({ onCreated }) {
  const { isCreatePlaylistOpen, setIsCreatePlaylistOpen, createPlaylist } = usePlayer()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [selectedCover, setSelectedCover] = useState(COVER_OPTIONS[0])

  const handleClose = () => {
    setIsCreatePlaylistOpen(false)
    setName('')
    setDescription('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    const created = createPlaylist({
      name,
      description,
      cover: selectedCover,
    })
    handleClose()
    if (created && onCreated) {
      onCreated(created.id)
    }
  }

  return (
    <AnimatePresence>
      {isCreatePlaylistOpen && (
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
            aria-labelledby="create-playlist-title"
            className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12121c]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 text-white">
                  <Disc3 className="h-5 w-5" />
                </div>
                <h2
                  id="create-playlist-title"
                  className="font-display text-lg font-bold text-zinc-900 dark:text-white"
                >
                  Create New Playlist
                </h2>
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

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Playlist Name
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Late Night Synths"
                  className="w-full rounded-xl border border-black/10 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the vibe or mood..."
                  className="w-full resize-none rounded-xl border border-black/10 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Choose Artwork
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {COVER_OPTIONS.map((cover) => (
                    <button
                      key={cover}
                      type="button"
                      onClick={() => setSelectedCover(cover)}
                      className={`overflow-hidden rounded-xl border-2 transition ${
                        selectedCover === cover
                          ? 'scale-105 border-violet-500 ring-2 ring-violet-500/30'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={cover} alt="Cover option" className="aspect-square w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-500 transition hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 active:scale-95"
                >
                  Create Playlist
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
