const STORAGE_KEYS = {
  PLAYLISTS: 'musicflow_playlists_v1',
  LIKED_SONGS: 'musicflow_liked_v1',
  RECENTLY_PLAYED: 'musicflow_recent_v1',
  FOLLOWED_ARTISTS: 'musicflow_followed_v1',
  PLAYER_PREFS: 'musicflow_player_prefs_v1',
  THEME: 'musicflow_theme_v1',
}

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export { STORAGE_KEYS }
