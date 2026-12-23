import { useEffect } from 'react'
import { initialTrack, usePlayback } from '../data/playback'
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

type PlayerProps = { track: Work; compact?: boolean }

export default function Player({ track, compact = false }: PlayerProps) {
  const t = useText()
  const { active, tracks, prepare, toggle, seek, selectMix, setLoop } = usePlayback()
  const { id } = track
  const { chip, playing, loop, error, elapsed, duration } = tracks[id] ?? initialTrack
  useEffect(() => {
    if (!compact) prepare(id)
  }, [compact, id, prepare])

  const title = t(track.title, track.titleEn)
  const credit = track.artist ? 'by ' + track.artist : ''
  const loopLabel = t('单曲循环', 'Loop track')
  const label = (playing ? t('暂停', 'Pause') : t('播放', 'Play')) + ' ' + title + (credit ? ' ' + credit : '')

  return (
    <div data-player={id} className={'player' + (compact ? ' mini' : '') + (playing ? ' playing' : '')}>
      <button type="button" className="play-toggle" aria-label={label} onClick={() => toggle(track)}>
        <span className="play-icon">
          {compact && !playing && !error && (!active || active.id === id) && <PlayNotes />}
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
          aria-valuetext={clock(elapsed) + ' / ' + clock(duration)} value={elapsed} onChange={e => seek(id, e.target.valueAsNumber)} />
        <span>{clock(duration)}</span>
      </>}
      {track.audio8bit && (
        <div className="mix-switch" role="group" aria-label={title + t('版本', ' version')}>
          <button type="button" aria-pressed={chip} onClick={() => selectMix(track, true)}>8-bit</button>
          <button type="button" aria-pressed={!chip} onClick={() => selectMix(track, false)}>{t('钢琴', 'Piano')}</button>
        </div>
      )}
      <button type="button" className="loop-toggle" title={loopLabel} aria-label={loopLabel}
        aria-pressed={loop} onClick={() => setLoop(id, !loop)}>
        <Repeat size={compact ? 16 : 19} aria-hidden />
      </button>
      {error && <span role="alert">{t('无法播放，点击重试', 'Unable to play. Try again.')}</span>}
    </div>
  )
}
