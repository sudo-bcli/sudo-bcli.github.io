import { useEffect, useRef, useState } from 'react'
import { Maximize, Minimize } from 'lucide-react'
import { useText, type Work } from '../data/site'
import Player from './Player'

export default function MusicStage({ track }: { track: Work }) {
  const t = useText()
  const stage = useRef<HTMLDivElement>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [idle, setIdle] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const label = fullscreen ? t('退出全屏', 'Exit fullscreen') : t('全屏欣赏', 'View fullscreen')

  useEffect(() => {
    const sync = () => {
      setFullscreen(document.fullscreenElement === stage.current)
      setIdle(false)
    }
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  useEffect(() => {
    if (!fullscreen) return
    let timeout: number
    function reveal() {
      setIdle(false)
      window.clearTimeout(timeout)
      timeout = window.setTimeout(() => setIdle(true), 2800)
    }
    reveal()
    window.addEventListener('pointermove', reveal)
    window.addEventListener('pointerdown', reveal)
    window.addEventListener('keydown', reveal)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('pointermove', reveal)
      window.removeEventListener('pointerdown', reveal)
      window.removeEventListener('keydown', reveal)
    }
  }, [fullscreen])

  async function toggleFullscreen() {
    setUnavailable(false)
    try {
      if (fullscreen) await document.exitFullscreen()
      else await stage.current?.requestFullscreen()
    } catch {
      setUnavailable(true)
    }
  }

  return (
    <div className={'music-stage' + (idle ? ' idle' : '')} ref={stage}>
      <img className="music-art" src={track.image || track.cover} alt="" fetchPriority="high" />
      {document.fullscreenEnabled && (
        <button className="expand-art" type="button" aria-label={label} title={label} onClick={toggleFullscreen}>
          {fullscreen ? <Minimize size={19} /> : <Maximize size={19} />}
        </button>
      )}
      {unavailable && <span className="fullscreen-error" role="status">
        {t('当前浏览器无法切换全屏', 'Fullscreen is unavailable in this browser.')}
      </span>}
      <div className="music-controls">
        <div className="wrap">
          <div className="music-title">
            <h1>{t(track.title, track.titleEn)}</h1>
            {track.artist && <p>by {track.artist}</p>}
          </div>
          {track.audio && <Player key={track.audio} track={track} showLoop />}
        </div>
      </div>
    </div>
  )
}
