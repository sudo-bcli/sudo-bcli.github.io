import { useCallback, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { Playback, initialTrack, mixPosition, type TrackState } from '../data/playback'
import { works, type Work } from '../data/site'

const recordings = works.filter(track => track.audio)

export default function PlaybackProvider({ children }: { children: ReactNode }) {
  const media = useRef(new Map<string, HTMLAudioElement>())
  const [active, setActive] = useState<Work>()
  const [tracks, setTracks] = useState<Record<string, TrackState>>({})

  function update(id: string, patch: Partial<TrackState>) {
    setTracks(previous => ({
      ...previous,
      [id]: { ...(previous[id] ?? initialTrack), ...patch },
    }))
  }

  // Only request durations for players with a visible timeline.
  const prepare = useCallback((id: string) => {
    const audio = media.current.get(id)
    if (audio?.preload === 'none') audio.preload = 'metadata'
  }, [])

  function play(track: Work, audio: HTMLAudioElement) {
    for (const other of media.current.values()) {
      if (other !== audio && !other.paused) other.pause()
    }
    setActive(track)
    update(track.id, { error: false })
    if (audio.error) audio.load()
    audio.play().catch(error => {
      if (error.name !== 'AbortError') update(track.id, { error: true })
    })
  }

  function toggle(track: Work) {
    const audio = media.current.get(track.id)!
    if (audio.paused) play(track, audio)
    else audio.pause()
  }

  function seek(id: string, time: number) {
    media.current.get(id)!.currentTime = time
    update(id, { elapsed: time })
  }

  function selectMix(track: Work, chip: boolean) {
    const { id } = track
    if ((tracks[id] ?? initialTrack).chip === chip) return
    const audio = media.current.get(id)!
    const resume = !audio.paused
    const position = mixPosition(id, audio.currentTime, chip)
    // Update the source within the click so mobile browsers can resume on the same gesture.
    flushSync(() => update(id, { chip, error: false }))
    if (position > 0) {
      prepare(id)
      seek(id, position)
    }
    if (resume) play(track, audio)
  }

  function close() {
    if (!active) return
    media.current.get(active.id)?.pause()
    seek(active.id, 0)
    setActive(undefined)
  }

  return (
    <Playback.Provider value={{ active, tracks, prepare, toggle, seek, selectMix, close,
      setLoop: (id, loop) => update(id, { loop }) }}>
      {recordings.map(({ id, audio, audio8bit }) => {
        const state = tracks[id] ?? initialTrack
        return <audio key={id} data-track={id} ref={element => {
          if (element) media.current.set(id, element)
          else media.current.delete(id)
        }}
          src={state.chip ? audio8bit : audio} loop={state.loop} preload="none"
          onPlay={() => update(id, { playing: true, error: false })}
          onPause={() => update(id, { playing: false })}
          onLoadedMetadata={e => update(id, { duration: e.currentTarget.duration })}
          onTimeUpdate={e => update(id, { elapsed: e.currentTarget.currentTime })}
          onEnded={() => {
            seek(id, 0)
            update(id, { playing: false })
            setActive(current => current?.id === id ? undefined : current)
          }} />
      })}
      {children}
    </Playback.Provider>
  )
}
