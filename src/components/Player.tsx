import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Pause, Play, Repeat } from 'lucide-react'
import { useText, type Work } from '../data/site'
import './PlayerNotes.css'

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

function PlayNotes() {
  return (
    <span className="play-notes" aria-hidden="true">
      <svg viewBox="0 0 12 12">
        <path d="M5 1h2v1h2v1h1v3H8V5H7v5H6v1H2v-1H1V8h1V7h3z" />
      </svg>
      <svg viewBox="0 0 12 12">
        <path d="M3 2h4V1h5v8h-1v1H8V9H7V7h1V6h2V4H8v1H5v5H4v1H1v-1H0V8h1V7h2z" />
      </svg>
      <svg viewBox="0 0 12 12">
        <path d="M6 1h2v9H7v1H3v-1H2V8h1V7h3z" />
      </svg>
    </span>
  )
}

type PlayerProps = { track: Work; compact?: boolean; showLoop?: boolean }

export default function Player({ track, compact = false, showLoop = false }: PlayerProps) {
  const t = useText()
  const audio = useRef<HTMLAudioElement>(null)
  const [chip, setChip] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [loop, setLoop] = useState(false)
  const [error, setError] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const title = t(track.title, track.titleEn)
  const credit = track.artist ? 'by ' + track.artist : ''
  const loopLabel = t('单曲循环', 'Loop track')
  const label = (playing ? t('暂停', 'Pause') : t('播放', 'Play')) + ' ' + title + (credit ? ' ' + credit : '')

  useEffect(() => {
    const player = audio.current!
    return () => player.pause()
  }, [])

  function play(player: HTMLAudioElement) {
    document.querySelectorAll<HTMLAudioElement>('.player audio').forEach(other => {
      if (other !== player && !other.paused) other.pause()
    })
    setError(false)
    if (player.error) player.load()
    player.play().catch(e => { if (e.name !== 'AbortError') setError(true) })
  }

  function toggle() {
    const player = audio.current!
    if (player.paused) play(player)
    else player.pause()
  }

  function selectMix(next: boolean) {
    if (next === chip) return
    const player = audio.current!
    const resume = !player.paused
    const position = player.currentTime
    setError(false)
    if (position > 0) player.preload = 'metadata'
    // Update src in the click handler so mobile browsers can resume on the same gesture.
    flushSync(() => setChip(next))
    player.currentTime = position
    if (resume) play(player)
  }

  return (
    <div className={'player' + (compact ? ' mini' : '') + (playing ? ' playing' : '')}>
      <audio src={chip ? track.audio8bit : track.audio} ref={audio} loop={loop} preload={compact ? 'none' : 'metadata'}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
        onTimeUpdate={e => { if (!compact) setElapsed(e.currentTarget.currentTime) }}
        onEnded={e => { e.currentTarget.currentTime = 0; setPlaying(false) }} />
      <button type="button" className="play-toggle" aria-label={label} onClick={toggle}>
        <span className="play-icon">
          {compact && !playing && !error && <PlayNotes />}
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </span>
        {compact && <>
          <span className="track-name">{title}</span>
          {credit && <span className="track-credit">{credit}</span>}
          {!track.audio8bit && track.tags?.[0] && <span className="track-source">{track.tags[0]}</span>}
          <span className="bars" aria-hidden>{[7, 14, 21, 12, 17, 8, 13].map((v, i) =>
            <i key={i} style={{ height: v, animationDelay: -i * 0.23 + 's' }} />)}</span>
        </>}
      </button>
      {!compact && <>
        <span>{clock(elapsed)}</span>
        <input type="range" aria-label={t('播放进度', 'Seek') + ' ' + title} min={0} max={duration} step="0.1"
          aria-valuetext={clock(elapsed) + ' / ' + clock(duration)} value={elapsed} onChange={e => {
            setElapsed(e.target.valueAsNumber)
            audio.current!.currentTime = e.target.valueAsNumber
          }} />
        <span>{clock(duration)}</span>
      </>}
      {track.audio8bit && (
        <div className="mix-switch" role="group" aria-label={title + t('版本', ' version')}>
          <button type="button" aria-pressed={chip} onClick={() => selectMix(true)}>8-bit</button>
          <button type="button" aria-pressed={!chip} onClick={() => selectMix(false)}>{t('钢琴', 'Piano')}</button>
        </div>
      )}
      {!compact && showLoop && (
        <button type="button" className="loop-toggle" title={loopLabel} aria-label={loopLabel}
          aria-pressed={loop} onClick={() => setLoop(value => !value)}>
          <Repeat size={19} aria-hidden />
        </button>
      )}
      {error && <span role="alert">{t('无法播放，点击重试', 'Unable to play. Try again.')}</span>}
    </div>
  )
}
