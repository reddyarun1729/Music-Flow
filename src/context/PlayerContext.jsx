import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { DEFAULT_PLAYLISTS, TRACKS } from '../data/musicData'
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage'
import { useToast } from './ToastContext'

const PlayerContext = createContext(null)

const DEFAULT_PREFS = {
  volume: 0.78,
  isMuted: false,
  shuffle: false,
  repeat: 'off', // 'off' | 'all' | 'one'
  lastTrackId: TRACKS[0].id,
}

export function PlayerProvider({ children }) {
  const { showToast } = useToast()

  const savedPrefs = useMemo(
    () => ({ ...DEFAULT_PREFS, ...readStorage(STORAGE_KEYS.PLAYER_PREFS, {}) }),
    []
  )

  const [queue, setQueue] = useState(() => TRACKS)
  const [currentTrack, setCurrentTrack] = useState(() => {
    return TRACKS.find((t) => t.id === savedPrefs.lastTrackId) || TRACKS[0]
  })
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(currentTrack?.duration || 0)
  const [volume, setVolumeState] = useState(savedPrefs.volume)
  const [isMuted, setIsMuted] = useState(savedPrefs.isMuted)
  const [shuffle, setShuffle] = useState(savedPrefs.shuffle)
  const [repeat, setRepeat] = useState(savedPrefs.repeat)

  const [playlists, setPlaylists] = useState(() =>
    readStorage(STORAGE_KEYS.PLAYLISTS, DEFAULT_PLAYLISTS)
  )
  const [likedIds, setLikedIds] = useState(() =>
    readStorage(STORAGE_KEYS.LIKED_SONGS, ['track-01', 'track-03', 'track-08'])
  )
  const [recentIds, setRecentIds] = useState(() =>
    readStorage(STORAGE_KEYS.RECENTLY_PLAYED, ['track-01', 'track-02', 'track-08', 'track-09'])
  )
  const [followedArtistIds, setFollowedArtistIds] = useState(() =>
    readStorage(STORAGE_KEYS.FOLLOWED_ARTISTS, ['artist-aria-nova'])
  )

  // Modal states accessible anywhere
  const [isCreatePlaylistOpen, setIsCreatePlaylistOpen] = useState(false)
  const [trackForPlaylistModal, setTrackForPlaylistModal] = useState(null)

  const audioRef = useRef(null)
  const stateRef = useRef({
    queue,
    currentTrack,
    shuffle,
    repeat,
    isPlaying,
  })

  useEffect(() => {
    stateRef.current = { queue, currentTrack, shuffle, repeat, isPlaying }
  }, [queue, currentTrack, shuffle, repeat, isPlaying])

  // Persist user library and prefs
  useEffect(() => {
    writeStorage(STORAGE_KEYS.PLAYLISTS, playlists)
  }, [playlists])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.LIKED_SONGS, likedIds)
  }, [likedIds])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.RECENTLY_PLAYED, recentIds)
  }, [recentIds])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.FOLLOWED_ARTISTS, followedArtistIds)
  }, [followedArtistIds])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PLAYER_PREFS, {
      volume,
      isMuted,
      shuffle,
      repeat,
      lastTrackId: currentTrack?.id,
    })
  }, [volume, isMuted, shuffle, repeat, currentTrack?.id])

  const recordRecentlyPlayed = useCallback((trackId) => {
    setRecentIds((prev) => [trackId, ...prev.filter((id) => id !== trackId)].slice(0, 18))
  }, [])

  const getNextTrack = useCallback((fromAutoEnd = false) => {
    const { queue: q, currentTrack: cur, shuffle: shuf, repeat: rep } = stateRef.current
    if (!q.length) return null

    if (fromAutoEnd && rep === 'one') {
      return cur
    }

    const idx = q.findIndex((t) => t.id === cur?.id)
    if (shuf && q.length > 1) {
      const candidates = q.filter((t) => t.id !== cur?.id)
      return candidates[Math.floor(Math.random() * candidates.length)]
    }

    if (idx === -1) return q[0]
    if (idx + 1 < q.length) return q[idx + 1]
    if (rep === 'all' || !fromAutoEnd) return q[0]
    return null
  }, [])

  const loadAndPlay = useCallback(
    (track, shouldPlay = true) => {
      const audio = audioRef.current
      if (!audio || !track) return

      const isSameTrack = audio.getAttribute('data-track-id') === track.id
      if (!isSameTrack) {
        audio.src = track.audioUrl
        audio.setAttribute('data-track-id', track.id)
        audio.load()
        setCurrentTime(0)
        setDuration(track.duration || 0)
      }

      setCurrentTrack(track)

      if (shouldPlay) {
        recordRecentlyPlayed(track.id)
        const playPromise = audio.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => {
              // Autoplay or transient interrupt
              setIsPlaying(false)
            })
        } else {
          setIsPlaying(true)
        }
      }
    },
    [recordRecentlyPlayed]
  )

  // Initialize HTML5 Audio element once
  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'metadata'
    audio.volume = isMuted ? 0 : volume
    audioRef.current = audio

    // Preload initial track metadata without auto-playing
    if (currentTrack) {
      audio.src = currentTrack.audioUrl
      audio.setAttribute('data-track-id', currentTrack.id)
    }

    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration)
      }
    }

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0)
    }

    const onEnded = () => {
      const { repeat: rep } = stateRef.current
      if (rep === 'one') {
        audio.currentTime = 0
        audio.play().catch(() => {})
        return
      }
      const next = getNextTrack(true)
      if (next) {
        loadAndPlay(next, true)
      } else {
        setIsPlaying(false)
        setCurrentTime(0)
      }
    }

    const onPause = () => {
      if (audio.ended) return
      setIsPlaying(false)
    }

    const onPlay = () => {
      setIsPlaying(true)
    }

    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('play', onPlay)

    return () => {
      audio.pause()
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('play', onPlay)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sync volume & mute to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume
    }
  }, [volume, isMuted])

  const playTrack = useCallback(
    (track, customQueue = null) => {
      if (!track) return
      if (Array.isArray(customQueue) && customQueue.length > 0) {
        setQueue(customQueue)
      }
      if (currentTrack?.id === track.id && audioRef.current?.getAttribute('data-track-id') === track.id) {
        if (isPlaying) {
          audioRef.current.pause()
        } else {
          recordRecentlyPlayed(track.id)
          audioRef.current.play().catch(() => {})
        }
        return
      }
      loadAndPlay(track, true)
    },
    [currentTrack?.id, isPlaying, loadAndPlay, recordRecentlyPlayed]
  )

  const playTrackList = useCallback(
    (tracksList, startIndex = 0, shuffleStart = false) => {
      if (!tracksList || tracksList.length === 0) return
      setQueue(tracksList)
      if (shuffleStart) {
        setShuffle(true)
        const randomIdx = Math.floor(Math.random() * tracksList.length)
        loadAndPlay(tracksList[randomIdx], true)
      } else {
        const target = tracksList[startIndex] || tracksList[0]
        loadAndPlay(target, true)
      }
    },
    [loadAndPlay]
  )

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !currentTrack) return
    if (audio.paused) {
      if (audio.getAttribute('data-track-id') !== currentTrack.id) {
        loadAndPlay(currentTrack, true)
      } else {
        recordRecentlyPlayed(currentTrack.id)
        audio.play().catch(() => {})
      }
    } else {
      audio.pause()
    }
  }, [currentTrack, loadAndPlay, recordRecentlyPlayed])

  const playNext = useCallback(() => {
    const next = getNextTrack(false)
    if (next) {
      loadAndPlay(next, true)
    }
  }, [getNextTrack, loadAndPlay])

  const playPrev = useCallback(() => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }
    const { queue: q, currentTrack: cur, shuffle: shuf } = stateRef.current
    if (!q.length) return
    if (shuf && q.length > 1) {
      const candidates = q.filter((t) => t.id !== cur?.id)
      loadAndPlay(candidates[Math.floor(Math.random() * candidates.length)], true)
      return
    }
    const idx = q.findIndex((t) => t.id === cur?.id)
    const prevIdx = idx <= 0 ? q.length - 1 : idx - 1
    loadAndPlay(q[prevIdx], true)
  }, [loadAndPlay])

  const seekTo = useCallback((seconds) => {
    const audio = audioRef.current
    if (!audio) return
    const clamped = Math.max(0, Math.min(seconds, audio.duration || duration || 0))
    audio.currentTime = clamped
    setCurrentTime(clamped)
  }, [duration])

  const seekDelta = useCallback(
    (delta) => {
      const audio = audioRef.current
      if (!audio) return
      seekTo((audio.currentTime || 0) + delta)
    },
    [seekTo]
  )

  const setVolume = useCallback((val) => {
    const clamped = Math.max(0, Math.min(1, val))
    setVolumeState(clamped)
    if (clamped > 0) setIsMuted(false)
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
  }, [])

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => {
      const next = !prev
      showToast(next ? 'Shuffle enabled' : 'Shuffle off', 'info')
      return next
    })
  }, [showToast])

  const cycleRepeat = useCallback(() => {
    setRepeat((prev) => {
      const next = prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'
      const labels = {
        off: 'Repeat off',
        all: 'Repeat queue',
        one: 'Repeat current track',
      }
      showToast(labels[next], 'info')
      return next
    })
  }, [showToast])

  // Library & Playlist Actions
  const toggleLike = useCallback(
    (trackId) => {
      const track = TRACKS.find((t) => t.id === trackId)
      setLikedIds((prev) => {
        const exists = prev.includes(trackId)
        if (exists) {
          showToast(`Removed "${track?.title || 'song'}" from Liked Songs`, 'info')
          return prev.filter((id) => id !== trackId)
        }
        showToast(`Added "${track?.title || 'song'}" to Liked Songs`, 'accent')
        return [trackId, ...prev]
      })
    },
    [showToast]
  )

  const isLiked = useCallback((trackId) => likedIds.includes(trackId), [likedIds])

  const createPlaylist = useCallback(
    ({ name, description = '', cover = '/covers/cover-10.svg', initialTrackId = null }) => {
      const trimmed = name.trim()
      if (!trimmed) return null
      const newPlaylist = {
        id: `pl-${Date.now()}`,
        name: trimmed,
        description: description.trim() || 'Custom MusicFlow playlist',
        cover,
        trackIds: initialTrackId ? [initialTrackId] : [],
        isEditorial: false,
        createdAt: Date.now(),
      }
      setPlaylists((prev) => [newPlaylist, ...prev])
      showToast(`Created playlist "${trimmed}"`, 'success')
      return newPlaylist
    },
    [showToast]
  )

  const deletePlaylist = useCallback(
    (playlistId) => {
      const target = playlists.find((p) => p.id === playlistId)
      setPlaylists((prev) => prev.filter((p) => p.id !== playlistId))
      showToast(`Deleted "${target?.name || 'playlist'}"`, 'info')
    },
    [playlists, showToast]
  )

  const addTrackToPlaylist = useCallback(
    (playlistId, trackId) => {
      const target = playlists.find((p) => p.id === playlistId)
      const track = TRACKS.find((t) => t.id === trackId)
      if (!target || !track) return
      if (target.trackIds.includes(trackId)) {
        showToast(`"${track.title}" is already in ${target.name}`, 'info')
        return
      }
      setPlaylists((prev) =>
        prev.map((pl) =>
          pl.id === playlistId ? { ...pl, trackIds: [...pl.trackIds, trackId] } : pl
        )
      )
      showToast(`Added "${track.title}" to ${target.name}`, 'success')
    },
    [playlists, showToast]
  )

  const removeTrackFromPlaylist = useCallback(
    (playlistId, trackId) => {
      const target = playlists.find((p) => p.id === playlistId)
      const track = TRACKS.find((t) => t.id === trackId)
      setPlaylists((prev) =>
        prev.map((pl) =>
          pl.id === playlistId
            ? { ...pl, trackIds: pl.trackIds.filter((id) => id !== trackId) }
            : pl
        )
      )
      showToast(`Removed "${track?.title || 'track'}" from ${target?.name || 'playlist'}`, 'info')
    },
    [playlists, showToast]
  )

  const toggleFollowArtist = useCallback(
    (artistId, artistName) => {
      setFollowedArtistIds((prev) => {
        const exists = prev.includes(artistId)
        if (exists) {
          showToast(`Unfollowed ${artistName}`, 'info')
          return prev.filter((id) => id !== artistId)
        }
        showToast(`Following ${artistName}`, 'accent')
        return [...prev, artistId]
      })
    },
    [showToast]
  )

  const isFollowingArtist = useCallback(
    (artistId) => followedArtistIds.includes(artistId),
    [followedArtistIds]
  )

  const clearRecentlyPlayed = useCallback(() => {
    setRecentIds([])
    showToast('Cleared recently played history', 'info')
  }, [showToast])

  const value = {
    currentTrack,
    queue,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffle,
    repeat,
    playlists,
    likedIds,
    recentIds,
    followedArtistIds,
    isCreatePlaylistOpen,
    setIsCreatePlaylistOpen,
    trackForPlaylistModal,
    setTrackForPlaylistModal,
    playTrack,
    playTrackList,
    togglePlay,
    playNext,
    playPrev,
    seekTo,
    seekDelta,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    toggleLike,
    isLiked,
    createPlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    toggleFollowArtist,
    isFollowingArtist,
    clearRecentlyPlayed,
  }

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider')
  return ctx
}
