import {
  Compass,
  Heart,
  History,
  Home,
  Library,
  ListMusic,
  Plus,
  Search,
  Waves,
} from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'

const PRIMARY_NAV = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'library', label: 'Your Library', icon: Library },
]

const COLLECTION_NAV = [
  { id: 'liked', label: 'Liked Songs', icon: Heart },
  { id: 'recent', label: 'Recently Played', icon: History },
]

export default function Sidebar({ currentView, onNavigate }) {
  const { playlists, likedIds, recentIds, setIsCreatePlaylistOpen } = usePlayer()

  const isNavActive = (id) => currentView.type === id

  return (
    <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-black/5 bg-white/70 p-4 backdrop-blur-xl lg:flex dark:border-white/[0.06] dark:bg-[#0c0c13]/90">
      {/* MusicFlow Brand Logo */}
      <button
        type="button"
        onClick={() => onNavigate({ type: 'home' })}
        className="mb-6 flex items-center gap-3 rounded-2xl px-2 py-1.5 text-left transition hover:opacity-90"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 text-white shadow-lg shadow-violet-600/30">
          <Waves className="h-5 w-5" />
        </div>
        <div>
          <span className="font-display block text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
            Music<span className="bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">Flow</span>
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
            Hi-Fi Stream
          </span>
        </div>
      </button>

      {/* Primary Navigation */}
      <nav aria-label="Primary" className="space-y-1">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon
          const active = isNavActive(item.id)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate({ type: item.id })}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                active
                  ? 'bg-gradient-to-r from-violet-600/15 to-pink-500/10 text-violet-600 ring-1 ring-violet-500/25 dark:text-white'
                  : 'text-zinc-600 hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-white'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-violet-500' : ''}`} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Library Shortcuts */}
      <div className="mt-6 border-t border-black/5 pt-5 dark:border-white/[0.06]">
        <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
          Collection
        </p>
        <div className="space-y-1">
          {COLLECTION_NAV.map((item) => {
            const Icon = item.icon
            const active = isNavActive(item.id)
            const count = item.id === 'liked' ? likedIds.length : recentIds.length
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate({ type: item.id })}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-gradient-to-r from-violet-600/15 to-pink-500/10 text-violet-600 ring-1 ring-violet-500/25 dark:text-white'
                    : 'text-zinc-600 hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${
                      item.id === 'liked' ? 'text-pink-500' : active ? 'text-violet-500' : ''
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                <span className="rounded-full bg-black/5 px-2 py-0.5 text-[11px] font-semibold text-zinc-500 dark:bg-white/10 dark:text-zinc-400">
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Playlists Header & Create Playlist Button */}
      <div className="mt-6 flex items-center justify-between px-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
          Your Playlists
        </span>
        <button
          type="button"
          onClick={() => setIsCreatePlaylistOpen(true)}
          aria-label="Create Playlist"
          title="Create Playlist"
          className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/15 text-violet-500 transition hover:bg-violet-500 hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setIsCreatePlaylistOpen(true)}
        className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-violet-500/35 bg-violet-500/5 px-3 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-500/15 dark:text-violet-300"
      >
        <Plus className="h-3.5 w-3.5" />
        Create Playlist
      </button>

      {/* Scrollable Playlists List */}
      <div className="mt-3 flex-1 space-y-1 overflow-y-auto pr-1">
        {playlists.map((pl) => {
          const active = currentView.type === 'playlist' && currentView.id === pl.id
          return (
            <button
              key={pl.id}
              type="button"
              onClick={() => onNavigate({ type: 'playlist', id: pl.id })}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition ${
                active
                  ? 'bg-violet-500/15 font-semibold text-violet-600 dark:text-white'
                  : 'text-zinc-600 hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-white'
              }`}
            >
              <img
                src={pl.cover}
                alt={pl.name}
                className="h-8 w-8 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{pl.name}</p>
                <p className="truncate text-[10px] text-zinc-400">
                  {pl.trackIds.length} songs
                </p>
              </div>
              {active && <ListMusic className="h-3.5 w-3.5 shrink-0 text-pink-500" />}
            </button>
          )
        })}
      </div>
    </aside>
  )
}
