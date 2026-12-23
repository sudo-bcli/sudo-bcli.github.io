import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Music2 } from 'lucide-react'
import { labels, useText, type Category, type Work } from '../data/site'
import { CategoryIcon } from './Icons'

export default function Gallery({ items, category }: { items: Work[]; category: Category | 'all' }) {
  const t = useText()
  const location = useLocation()
  if (!items.length && category === 'music') {
    return (
      <div className="empty" role="status">
        <Music2 size={42} strokeWidth={1.4} aria-hidden />
        <p>{t('音乐作品整理中。', 'I’m putting together a selection of my music.')}</p>
      </div>
    )
  }
  if (!items.length) return <p className="empty">{t('暂时没有公开作品。', 'No public projects yet.')}</p>
  return (
    <div className="gallery">
      {items.map(({ id, type, title, titleEn, summary, summaryEn, cover }, index) => (
        <Link to={'/' + type + '/' + id} key={id} className="card" state={{ origin: location.pathname }}>
          <div className="art">
            <img width="676" height="378" src={cover} loading={index < 3 ? 'eager' : 'lazy'} alt="" />
            <span className={'badge ' + type}><CategoryIcon type={type} />{t(...labels[type])}</span>
          </div>
          <div className="caption">
            <h3>{t(title, titleEn)}<ArrowUpRight size={20} aria-hidden /></h3>
            <p>{t(summary, summaryEn)}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
