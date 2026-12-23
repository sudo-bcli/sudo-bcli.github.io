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
