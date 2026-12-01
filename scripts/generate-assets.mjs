import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const AUDIO_DIR = path.join(ROOT, 'public', 'audio')
const COVERS_DIR = path.join(ROOT, 'public', 'covers')
const ARTISTS_DIR = path.join(ROOT, 'public', 'artists')

fs.mkdirSync(AUDIO_DIR, { recursive: true })
fs.mkdirSync(COVERS_DIR, { recursive: true })
fs.mkdirSync(ARTISTS_DIR, { recursive: true })

// Helper to write 16-bit PCM mono WAV
function writeWav(filePath, sampleRate, samples) {
  const numSamples = samples.length
  const buffer = Buffer.alloc(44 + numSamples * 2)

  buffer.write('RIFF', 0)
  buffer.writeUInt32LE(36 + numSamples * 2, 4)
  buffer.write('WAVE', 8)
  buffer.write('fmt ', 12)
  buffer.writeUInt32LE(16, 16) // PCM chunk size
  buffer.writeUInt16LE(1, 20) // PCM format
  buffer.writeUInt16LE(1, 22) // Mono
  buffer.writeUInt32LE(sampleRate, 24)
  buffer.writeUInt32LE(sampleRate * 2, 28)
  buffer.writeUInt16LE(2, 32)
  buffer.writeUInt16LE(16, 34)
  buffer.write('data', 36)
  buffer.writeUInt32LE(numSamples * 2, 40)

  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2)
  }
  fs.writeFileSync(filePath, buffer)
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

// Track synth specs for distinct musical pieces
const TRACK_SYNTHS = [
  { id: 'track-01', bpm: 118, root: 57, scale: [0, 3, 5, 7, 10], style: 'synthpop', duration: 28 },
  { id: 'track-02', bpm: 94, root: 53, scale: [0, 2, 3, 7, 9], style: 'hiphop', duration: 26 },
  { id: 'track-03', bpm: 126, root: 60, scale: [0, 2, 4, 7, 9], style: 'electronic', duration: 30 },
  { id: 'track-04', bpm: 110, root: 55, scale: [0, 2, 4, 5, 7, 9, 11], style: 'pop', duration: 27 },
  { id: 'track-05', bpm: 132, root: 52, scale: [0, 3, 5, 6, 7, 10], style: 'rock', duration: 29 },
  { id: 'track-06', bpm: 84, root: 62, scale: [0, 2, 4, 5, 7, 9, 11], style: 'classical', duration: 32 },
  { id: 'track-07', bpm: 98, root: 58, scale: [0, 3, 5, 7, 10, 11], style: 'jazz', duration: 30 },
  { id: 'track-08', bpm: 122, root: 61, scale: [0, 1, 4, 5, 7, 8, 11], style: 'telugu', duration: 28 },
  { id: 'track-09', bpm: 104, root: 59, scale: [0, 2, 4, 6, 7, 9, 11], style: 'hindi', duration: 29 },
  { id: 'track-10', bpm: 116, root: 56, scale: [0, 1, 4, 5, 7, 8, 10], style: 'tamil', duration: 27 },
  { id: 'track-11', bpm: 128, root: 64, scale: [0, 3, 5, 7, 10], style: 'electronic', duration: 26 },
  { id: 'track-12', bpm: 90, root: 54, scale: [0, 3, 5, 7, 10], style: 'hiphop', duration: 28 },
  { id: 'track-13', bpm: 112, root: 60, scale: [0, 2, 4, 7, 9], style: 'synthpop', duration: 27 },
  { id: 'track-14', bpm: 136, root: 50, scale: [0, 3, 5, 7, 10], style: 'rock', duration: 25 },
  { id: 'track-15', bpm: 78, root: 65, scale: [0, 2, 4, 5, 7, 9, 11], style: 'classical', duration: 31 },
  { id: 'track-16', bpm: 102, root: 57, scale: [0, 2, 3, 5, 7, 9, 10], style: 'jazz', duration: 28 },
  { id: 'track-17', bpm: 120, root: 63, scale: [0, 2, 4, 7, 9], style: 'telugu', duration: 26 },
  { id: 'track-18', bpm: 108, root: 55, scale: [0, 2, 3, 7, 8], style: 'hindi', duration: 29 },
]

function generateTrackSamples(spec, sampleRate = 16000) {
  const totalSamples = Math.floor(spec.duration * sampleRate)
  const out = new Float32Array(totalSamples)
  const beatDur = 60 / spec.bpm
  const stepDur = beatDur / 2 // eighth-note grid
  const chords = [
    [0, 2, 4],
    [3, 5, 7],
    [4, 6, 8],
    [2, 4, 6],
  ]

  let seed = spec.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 1)
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  // Deterministic melodic motif of 16 steps
  const motif = Array.from({ length: 16 }, (_, idx) => {
    if (idx % 4 === 3 && rand() > 0.55) return -1 // rest
    const degree = Math.floor(rand() * spec.scale.length)
    return spec.scale[degree] + (rand() > 0.72 ? 12 : 0)
  })

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate
    const stepFloat = t / stepDur
    const stepIdx = Math.floor(stepFloat)
    const stepFrac = stepFloat - stepIdx
    const barIdx = Math.floor(stepIdx / 8)
    const chord = chords[barIdx % chords.length]

    // Warm pad chord
    let pad = 0
    for (let c = 0; c < chord.length; c++) {
      const deg = spec.scale[chord[c] % spec.scale.length] + 12 * Math.floor(chord[c] / spec.scale.length)
      const freq = midiToFreq(spec.root + deg)
      pad += Math.sin(2 * Math.PI * freq * t) * 0.11
      if (spec.style !== 'classical') {
        pad += Math.sin(2 * Math.PI * freq * 1.003 * t) * 0.05
      }
    }

    // Bassline on root of current chord
    const bassNote = spec.root - 12 + spec.scale[chord[0] % spec.scale.length]
    const bassFreq = midiToFreq(bassNote)
    const bassEnv = Math.exp(-stepFrac * (spec.style === 'hiphop' ? 2.2 : 3.5))
    const bass =
      (Math.sin(2 * Math.PI * bassFreq * t) + 0.3 * Math.sin(4 * Math.PI * bassFreq * t)) *
      0.24 *
      bassEnv

    // Melodic pluck / lead
    const melOffset = motif[stepIdx % motif.length]
    let lead = 0
    if (melOffset >= 0) {
      const leadFreq = midiToFreq(spec.root + 12 + melOffset)
      const pluckDecay = spec.style === 'classical' || spec.style === 'jazz' ? 4.2 : 6.0
      const env = Math.min(1, stepFrac * 35) * Math.exp(-stepFrac * pluckDecay)
      const overtone =
        spec.style === 'rock'
          ? Math.tanh(2.2 * Math.sin(2 * Math.PI * leadFreq * t))
          : Math.sin(2 * Math.PI * leadFreq * t) + 0.35 * Math.sin(4 * Math.PI * leadFreq * t)
      lead = overtone * 0.2 * env
    }

    // Percussion (kick + hi-hat) for rhythmic genres
    let drums = 0
    if (spec.style !== 'classical') {
      const beatFrac = (t / beatDur) % 1
      const isKick = stepIdx % 2 === 0 && (stepIdx % 8 === 0 || stepIdx % 8 === 4 || (spec.style === 'electronic' && stepIdx % 2 === 0))
      if (isKick && beatFrac < 0.25) {
        const kickFreq = 45 + 110 * Math.exp(-beatFrac * 28)
        drums += Math.sin(2 * Math.PI * kickFreq * beatFrac * beatDur) * Math.exp(-beatFrac * 18) * 0.35
      }
      // Snare / clap on beats 2 & 4
      if ((stepIdx % 8 === 2 || stepIdx % 8 === 6) && stepFrac < 0.35) {
        const noise = (Math.sin(i * 12.9898) * 43758.5453) % 1
        drums += noise * Math.exp(-stepFrac * 18) * 0.14
      }
      // Subtle hi-hat
      if (stepFrac < 0.12) {
        const hatNoise = (Math.cos(i * 78.233) * 19341.123) % 1
        drums += hatNoise * Math.exp(-stepFrac * 38) * 0.06
      }
    }

    // Master fade-in & fade-out
    const fadeIn = Math.min(1, t / 0.8)
    const fadeOut = Math.min(1, (spec.duration - t) / 1.5)
    out[i] = Math.tanh((pad + bass + lead + drums) * 0.9) * fadeIn * fadeOut
  }

  return out
}

for (const spec of TRACK_SYNTHS) {
  const wavPath = path.join(AUDIO_DIR, `${spec.id}.wav`)
  if (!fs.existsSync(wavPath)) {
    const samples = generateTrackSamples(spec)
    writeWav(wavPath, 16000, samples)
  }
}

// Bespoke artistic SVG album cover generator
const COVER_PALETTES = [
  ['#1e1b4b', '#7c3aed', '#ec4899', '#38bdf8'],
  ['#090d16', '#9333ea', '#f43f5e', '#fb923c'],
  ['#0f172a', '#6366f1', '#ec4899', '#22d3ee'],
  ['#18181b', '#a855f7', '#fb7185', '#fde047'],
  ['#1a0b2e', '#c026d3', '#f472b6', '#818cf8'],
  ['#0b132b', '#5b21b6', '#06b6d4', '#f43f5e'],
  ['#1f1209', '#d97706', '#ec4899', '#8b5cf6'],
  ['#071e22', '#10b981', '#8b5cf6', '#ec4899'],
  ['#1e0521', '#db2777', '#7c3aed', '#fbbf24'],
  ['#0c0a1d', '#4f46e5', '#e11d48', '#a855f7'],
  ['#0a192f', '#00f5d4', '#8b5cf6', '#f72585'],
  ['#1b1026', '#9d4edd', '#ff006e', '#ffbe0b'],
  ['#0d1b2a', '#3a86ff', '#8338ec', '#ff006e'],
  ['#240046', '#7b2cbf', '#e0aaff', '#ff4d6d'],
  ['#111827', '#6d28d9', '#f43f5e', '#34d399'],
  ['#141115', '#c77dff', '#ff758f', '#4cc9f0'],
  ['#190933', '#b5179e', '#7209b7', '#4895ef'],
  ['#0f0e17', '#ff8906', '#f25f4c', '#a7a9be'],
]

function generateCoverSvg(idx, palette) {
  const [bg, c1, c2, c3] = palette
  const variant = idx % 6
  let artwork = ''

  if (variant === 0) {
    artwork = `
      <circle cx="280" cy="240" r="170" fill="url(#g1)" opacity="0.9"/>
      <circle cx="280" cy="240" r="115" fill="none" stroke="${c3}" stroke-width="2.5" opacity="0.7" stroke-dasharray="10 8"/>
      <circle cx="280" cy="240" r="56" fill="${bg}" stroke="${c2}" stroke-width="4"/>
      <path d="M40 420 Q160 320 280 390 T520 350 L520 520 L0 520 Z" fill="url(#g2)" opacity="0.65"/>
    `
  } else if (variant === 1) {
    artwork = `
      <rect x="90" y="90" width="340" height="340" rx="48" transform="rotate(14 260 260)" fill="url(#g1)" opacity="0.85"/>
      <rect x="135" y="135" width="250" height="250" rx="36" transform="rotate(-10 260 260)" fill="url(#g2)" opacity="0.75"/>
      <circle cx="260" cy="260" r="68" fill="${bg}" stroke="${c3}" stroke-width="3"/>
    `
  } else if (variant === 2) {
    const bars = Array.from({ length: 14 }, (_, b) => {
      const h = 70 + ((b * 47 + idx * 31) % 210)
      const x = 68 + b * 28
      const y = 260 - h / 2
      return `<rect x="${x}" y="${y}" width="16" height="${h}" rx="8" fill="${b % 2 === 0 ? c2 : c3}" opacity="0.88"/>`
    }).join('')
    artwork = `
      <circle cx="260" cy="260" r="210" fill="url(#g1)" opacity="0.35"/>
      ${bars}
    `
  } else if (variant === 3) {
    artwork = `
      <polygon points="260,65 445,400 75,400" fill="url(#g1)" opacity="0.85"/>
      <polygon points="260,145 385,375 135,375" fill="none" stroke="${c3}" stroke-width="4" opacity="0.9"/>
      <circle cx="260" cy="295" r="52" fill="${c2}" opacity="0.85"/>
    `
  } else if (variant === 4) {
    const rings = [210, 170, 130, 90, 50]
      .map((r, ri) => `<circle cx="260" cy="260" r="${r}" fill="none" stroke="${ri % 2 === 0 ? c1 : c2}" stroke-width="${12 - ri * 1.5}" opacity="0.8"/>`)
      .join('')
    artwork = `
      <circle cx="380" cy="140" r="140" fill="${c3}" opacity="0.22"/>
      ${rings}
      <circle cx="260" cy="260" r="22" fill="${c3}"/>
    `
  } else {
    artwork = `
      <path d="M0 320 C130 220 210 420 340 270 C420 180 470 250 520 200 L520 520 L0 520 Z" fill="url(#g1)" opacity="0.85"/>
      <path d="M0 390 C150 310 240 460 390 340 C450 290 490 320 520 290 L520 520 L0 520 Z" fill="url(#g2)" opacity="0.8"/>
      <circle cx="170" cy="150" r="72" fill="${c3}" opacity="0.85"/>
    `
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="#05050a"/>
    </linearGradient>
    <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <linearGradient id="g2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c3}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${c1}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="520" height="520" fill="url(#bg)"/>
  <rect width="520" height="520" fill="url(#glow)"/>
  ${artwork}
</svg>`
}

for (let i = 0; i < COVER_PALETTES.length; i++) {
  const num = String(i + 1).padStart(2, '0')
  fs.writeFileSync(
    path.join(COVERS_DIR, `cover-${num}.svg`),
    generateCoverSvg(i, COVER_PALETTES[i])
  )
}

// Bespoke stylized artist portrait SVGs
const ARTIST_PALETTES = [
  ['#1e1b4b', '#8b5cf6', '#ec4899'],
  ['#18181b', '#ec4899', '#f59e0b'],
  ['#0f172a', '#06b6d4', '#8b5cf6'],
  ['#1f0c2e', '#d946ef', '#38bdf8'],
  ['#0c1a1a', '#10b981', '#a855f7'],
  ['#240e18', '#f43f5e', '#fb923c'],
  ['#111827', '#6366f1', '#f472b6'],
  ['#1a120b', '#eab308', '#ec4899'],
]

function generateArtistSvg(idx, [bg, c1, c2]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="abg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="#06060b"/>
    </linearGradient>
    <linearGradient id="ag" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#abg)"/>
  <circle cx="${120 + (idx * 37) % 160}" cy="110" r="145" fill="url(#ag)" opacity="0.32"/>
  <circle cx="200" cy="155" r="64" fill="url(#ag)" opacity="0.92"/>
  <path d="M85 370 C85 275 135 245 200 245 C265 245 315 275 315 370 Z" fill="url(#ag)" opacity="0.88"/>
  <circle cx="200" cy="200" r="182" fill="none" stroke="${c2}" stroke-width="2" opacity="0.35"/>
</svg>`
}

for (let i = 0; i < ARTIST_PALETTES.length; i++) {
  const num = String(i + 1).padStart(2, '0')
  fs.writeFileSync(
    path.join(ARTISTS_DIR, `artist-${num}.svg`),
    generateArtistSvg(i, ARTIST_PALETTES[i])
  )
}

console.log('Generated 18 audio WAV tracks, 18 album covers, and 8 artist portraits.')
