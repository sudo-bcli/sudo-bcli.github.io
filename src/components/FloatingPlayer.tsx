import { useLayoutEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { usePlayback } from '../data/playback'
import { useText } from '../data/site'
import Player from './Player'
import './FloatingPlayer.css'

export default function FloatingPlayer() {
  const { active, close } = usePlayback()
  const t = useText()
  const { pathname } = useLocation()
  const [inlineVisible, setInlineVisible] = useState(false)

  // Keep a single set of visible controls for the track, even when scrolling.
  useLayoutEffect(() => {
    if (!active) return
    const inline = document.querySelector(`main [data-player="${active.id}"]`)
    const observer = new IntersectionObserver(([entry]) => {
      setInlineVisible(entry.intersectionRatio >= 0.5)
    }, { threshold: 0.5 })
    if (inline) observer.observe(inline)
    return () => {
      observer.disconnect()
      setInlineVisible(false)
    }
  }, [active, pathname])

  if (!active || inlineVisible) return null
  const title = t(active.title, active.titleEn)
  const stop = t('停止并关闭播放器', 'Stop and close player')
  return (
    <aside className="floating-player" aria-label={t('随身播放器', 'Music player')}>
      <div className="floating-heading">
        <Link to={'/' + active.type + '/' + active.id}>
          <img src={active.cover} alt="" />
          <strong>{title}</strong>
          {active.artist && <span>by {active.artist}</span>}
        </Link>
        <button type="button" title={stop} aria-label={stop} onClick={close}><X size={18} /></button>
      </div>
      <Player track={active} />
    </aside>
  )
}
