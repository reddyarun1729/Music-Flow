# MusicFlow

A modern, responsive music streaming web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and the **HTML5 Audio API**.

## Features

- **Functional HTML5 Audio Player**: Play/pause, previous/next track, interactive seekable progress bar, volume & mute control, shuffle, repeat (`off` / `all` / `one`), automatic queue advance, and live playback timers.
- **Multi-View Navigation**:
  - **Home**: Time-of-day personalized greeting, featured album banner, Trending Now, Made For You, Popular Artists, Recently Played, and Recommended Albums.
  - **Explore**: 9 interactive genre cards (`Pop`, `Hip-Hop`, `Rock`, `Classical`, `Jazz`, `Electronic`, `Telugu`, `Hindi`, `Tamil`) with inline filtering, mood-based playlists, Top Charts, New Releases, and Featured Artists.
  - **Search**: Real-time debounced search across songs, artists, and albums with category and genre filters plus empty-state handling.
  - **Library, Liked Songs & Recently Played**: Persistent collections backed by `localStorage`.
  - **Playlists & Artist Pages**: Create and delete custom playlists, add/remove tracks, play full playlists or artist catalogs, and follow/unfollow artists.
- **Responsive Design & Polish**:
  - Three-section desktop layout (sidebar, main content, bottom player) that adapts to a mobile bottom navigation bar with horizontally scrollable carousels.
  - Persistent dark/light theme toggle, glassmorphism surfaces, loading skeletons, toast notifications, and keyboard shortcuts.

## Tech Stack

- **Framework**: React 18 + Vite 6 (JavaScript)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Audio**: Native HTML5 Audio API with locally generated `.wav` tracks

## Project Structure

```text
├── public/
│   ├── artists/            # SVG artist portraits
│   ├── audio/              # Local .wav sample tracks
│   └── covers/             # SVG album covers
├── scripts/
│   └── generate-assets.mjs # Script to regenerate local audio & artwork assets
├── src/
│   ├── components/         # Reusable UI, navigation, cards, modals & player controls
│   ├── context/            # PlayerContext, ThemeContext, ToastContext
│   ├── data/               # Sample catalog (musicData.js)
│   ├── hooks/              # useDebounce, useKeyboardShortcuts
│   ├── pages/              # Home, Explore, Search, Library, Liked, Recent, Playlist, Artist
│   ├── utils/              # Formatting & localStorage helpers
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **(Optional) Regenerate local audio and SVG artwork**

   ```bash
   node scripts/generate-assets.mjs
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview the production build**

   ```bash
   npm run preview
   ```

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` | Play / Pause |
| `←` / `→` | Seek backward / forward 5 seconds |
| `Shift + ←` / `Shift + →` | Previous / Next track |
| `S` | Toggle Shuffle |
| `R` | Cycle Repeat mode |
| `M` | Mute / Unmute |
| `/` | Focus Search |
