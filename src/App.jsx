import { useCallback, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { ToastProvider } from './context/ToastContext'
import { PlayerProvider, usePlayer } from './context/PlayerContext'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'
import CreatePlaylistModal from './components/CreatePlaylistModal'
import AddToPlaylistModal from './components/AddToPlaylistModal'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import SearchPage from './pages/SearchPage'
import LibraryPage from './pages/LibraryPage'
import LikedSongsPage from './pages/LikedSongsPage'
import RecentlyPlayedPage from './pages/RecentlyPlayedPage'
import PlaylistDetailPage from './pages/PlaylistDetailPage'
import ArtistDetailPage from './pages/ArtistDetailPage'

function AppShell() {
  const [navState, setNavState] = useState({
    entries: [{ type: 'home' }],
    index: 0,
  })
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef(null)
  const mainScrollRef = useRef(null)

  const currentView = navState.entries[navState.index]

  const navigate = useCallback((nextView) => {
    setNavState((prev) => {
      const current = prev.entries[prev.index]
      if (current?.type === nextView.type && current?.id === nextView.id) {
        return prev
      }
      const nextEntries = [...prev.entries.slice(0, prev.index + 1), nextView]
      return {
        entries: nextEntries,
        index: nextEntries.length - 1,
      }
    })
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const goBack = () => {
    setNavState((prev) =>
      prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev
    )
  }

  const goForward = () => {
    setNavState((prev) =>
      prev.index < prev.entries.length - 1 ? { ...prev, index: prev.index + 1 } : prev
    )
  }

  const handleSearchChange = (val) => {
    setSearchQuery(val)
    if (currentView.type !== 'search') {
      navigate({ type: 'search' })
    }
  }

  const handleSearchFocus = () => {
    if (currentView.type !== 'search') {
      navigate({ type: 'search' })
    }
  }

  const {
    togglePlay,
    playNext,
    playPrev,
    seekDelta,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer()

  useKeyboardShortcuts({
    onTogglePlay: togglePlay,
    onNext: playNext,
    onPrev: playPrev,
    onSeekDelta: seekDelta,
    onToggleMute: toggleMute,
    onToggleShuffle: toggleShuffle,
    onCycleRepeat: cycleRepeat,
    onFocusSearch: () => {
      navigate({ type: 'search' })
      setTimeout(() => searchInputRef.current?.focus(), 60)
    },
  })

  const renderPage = () => {
    switch (currentView.type) {
      case 'home':
        return <HomePage key="home" onNavigate={navigate} />
      case 'explore':
        return <ExplorePage key="explore" onNavigate={navigate} />
      case 'search':
        return (
          <SearchPage
            key="search"
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onNavigate={navigate}
          />
        )
      case 'library':
        return <LibraryPage key="library" onNavigate={navigate} />
      case 'liked':
        return <LikedSongsPage key="liked" onNavigate={navigate} />
      case 'recent':
        return <RecentlyPlayedPage key="recent" onNavigate={navigate} />
      case 'playlist':
        return (
          <PlaylistDetailPage
            key={`playlist-${currentView.id}`}
            playlistId={currentView.id}
            onNavigate={navigate}
          />
        )
      case 'artist':
        return (
          <ArtistDetailPage
            key={`artist-${currentView.id}`}
            artistId={currentView.id}
            onNavigate={navigate}
          />
        )
      default:
        return <HomePage key="home-default" onNavigate={navigate} />
    }
  }

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[var(--mf-bg)] text-[var(--mf-text)]">
      {/* Subtle Ambient Background Gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl dark:bg-violet-600/15" />
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-pink-500/10 blur-3xl dark:bg-pink-500/12" />
      </div>

      {/* Desktop Top Area: Left Sidebar + Main Content */}
      <div className="relative z-10 flex min-h-0 flex-1 overflow-hidden">
        <Sidebar currentView={currentView} onNavigate={navigate} />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Navbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onSearchFocus={handleSearchFocus}
            searchInputRef={searchInputRef}
            canGoBack={navState.index > 0}
            canGoForward={navState.index < navState.entries.length - 1}
            onBack={goBack}
            onForward={goForward}
            onNavigate={navigate}
          />

          <main
            ref={mainScrollRef}
            className="flex-1 overflow-y-auto px-4 pt-6 pb-36 sm:px-6 lg:px-8 lg:pb-8"
          >
            <div className="mx-auto max-w-screen-2xl">
              <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* Persistent Bottom Music Player */}
      <MusicPlayer
        onNavigateArtist={(artistId) => navigate({ type: 'artist', id: artistId })}
      />

      {/* Mobile Bottom Navigation */}
      <MobileNav currentView={currentView} onNavigate={navigate} />

      {/* Global Modals */}
      <CreatePlaylistModal
        onCreated={(playlistId) => navigate({ type: 'playlist', id: playlistId })}
      />
      <AddToPlaylistModal />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <PlayerProvider>
          <AppShell />
        </PlayerProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
