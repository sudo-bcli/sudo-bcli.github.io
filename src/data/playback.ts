import { createContext, useContext } from 'react'
import type { Work } from './site'

export const initialTrack = {
  chip: false,
  loop: true,
  playing: false,
  error: false,
  elapsed: 0,
  duration: 0,
}
export type TrackState = typeof initialTrack

export const Playback = createContext<{
  active?: Work
  tracks: Record<string, TrackState>
  prepare: (id: string) => void
  toggle: (track: Work) => void
  seek: (id: string, time: number) => void
  selectMix: (track: Work, chip: boolean) => void
  setLoop: (id: string, loop: boolean) => void
  close: () => void
} | null>(null)

export function usePlayback() {
  const playback = useContext(Playback)
  if (!playback) throw new Error('Player requires a PlaybackProvider')
  return playback
}

// Corresponding seconds at each tempo change, the final chord and the end.
// Sunset's piano stays at 70 BPM while the original 8-bit arrangement slows down.
const sunsetCues = [
  [0, 0], [57.429, 61.846], [83.143, 87.933], [86.571, 91.683],
  [88.286, 93.683], [89.143, 94.794], [90, 96.019], [94.13, 101.467],
]

export function mixPosition(id: string, seconds: number, toChip: boolean) {
  if (id !== 'sunset') return seconds
  const from = toChip ? 0 : 1
  const to = 1 - from
  for (let i = 1; i < sunsetCues.length; i++) {
    const start = sunsetCues[i - 1]
    const end = sunsetCues[i]
    if (seconds <= end[from]) {
      const fraction = (seconds - start[from]) / (end[from] - start[from])
      return start[to] + fraction * (end[to] - start[to])
    }
  }
  return sunsetCues[sunsetCues.length - 1][to]
}
