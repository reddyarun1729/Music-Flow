import { useState } from 'react'
import { ChevronLeft, ChevronRight, Keyboard, Moon, Plus, Sun, Waves } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { usePlayer } from '../context/PlayerContext'
import SearchBar from './SearchBar'

export default function Navbar({
  searchQuery,
  onSearchChange,
  onSearchFocus,
  searchInputRef,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  onNavigate,
}) {
  const { isDark, toggleTheme } = useTheme()
  const { setIsCreatePlaylistOpen } = usePlayer()
  const [showShortcuts, setShowShortcuts] = useState(false)

  return (
    <header className="glass-panel sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-black/5 px-4 py-3 sm:px-6 dark:border-white/[0.06]">
      <div className="flex flex-1 items-center gap-3">
        {/* Mobile Brand */}
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="flex items-center gap-2 lg:hidden"
          aria-label="MusicFlow Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 text-white shadow-md">
            <Waves className="h-4 w-4" />
          </div>
          <span className="font-display hidden text-base font-bold sm:inline dark:text-white">
            MusicFlow
          </span>
        </button>

        {/* History Buttons */}
        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Go back"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/70 text-zinc-700 transition hover:bg-black/5 disabled:opacity-35 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-white/15"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onForward}
            disabled={!canGoForward}
            aria-label="Go forward"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/70 text-zinc-700 transition hover:bg-black/5 disabled:opacity-35 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-white/15"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Global Search Input */}
        <SearchBar
          ref={searchInputRef}
          value={searchQuery}
          onChange={onSearchChange}
          onFocus={onSearchFocus}
          className="w-full max-w-md"
        />
      </div>

      {/* Right Actions */}
      <div className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsCreatePlaylistOpen(true)}
          className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-violet-600/20 transition hover:brightness-110 sm:inline-flex lg:hidden"
        >
          <Plus className="h-3.5 w-3.5" />
          Playlist
        </button>

        <button
          type="button"
          onClick={() => setShowShortcuts((prev) => !prev)}
          aria-label="Keyboard shortcuts"
          title="Keyboard shortcuts"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/70 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-900 md:flex dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/15 dark:hover:text-white"
        >
          <Keyboard className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/70 text-zinc-700 transition hover:bg-black/5 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-white/15"
        >
          {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-violet-600" />}
        </button>

        {showShortcuts && (
          <div className="glass-panel absolute right-0 top-12 z-50 w-64 rounded-2xl p-4 shadow-2xl">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-500">
                Keyboard Shortcuts
              </p>
              <button
                type="button"
                onClick={() => setShowShortcuts(false)}
                className="text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
              >
                Close
              </button>
            </div>
            <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
              <li className="flex justify-between">
                <span>Play / Pause</span>
                <kbd className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/10">Space</kbd>
              </li>
              <li className="flex justify-between">
                <span>Seek ±5s</span>
                <kbd className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/10">← / →</kbd>
              </li>
              <li className="flex justify-between">
                <span>Prev / Next track</span>
                <kbd className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/10">Shift + ← / →</kbd>
              </li>
              <li className="flex justify-between">
                <span>Shuffle / Repeat</span>
                <kbd className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/10">S / R</kbd>
              </li>
              <li className="flex justify-between">
                <span>Mute / Search</span>
                <kbd className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/10">M / /</kbd>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
