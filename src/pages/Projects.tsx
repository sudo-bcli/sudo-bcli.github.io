import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BookOpen, Gamepad2 } from 'lucide-react'
import Comments from '../components/Comments'
import Gallery from '../components/Gallery'
import WindowsDownload from '../components/WindowsDownload'
import { CategoryIcon, GitHub, Sparkles } from '../components/Icons'
import Player from '../components/Player'
import MusicStage from '../components/MusicStage'
import { labels, useText, works, type Category, type Work } from '../data/site'

export function NotFound() {
  const t = useText()
  return <div className="prose"><h1>404</h1>
    <p>{t('没有找到这个页面。', 'This page could not be found.')}</p>
    <Link className="button" to="/">{t('返回首页', 'Go home')}</Link></div>
}

function Project({ work }: { work: Work }) {
  const t = useText()
  const title = t(work.title, work.titleEn)
  const { type, description, descriptionEn, cover, image, repo, docs, url, windowsZip } = work
  const music = type === 'music'
  const tags = work.audio8bit ? work.tags?.filter(tag => tag !== 'Piano' && tag !== '8-bit') : work.tags
  return (
    <article className={music ? 'project music-detail' : 'project'}>
      {music && <MusicStage key={work.id} track={work} />}
      <div className={music ? 'wrap music-description' : undefined}>
        {!music && <>
          <span className="kicker"><CategoryIcon type={type} />{t(...labels[type])}</span>
          <h1>{title}</h1>
          {work.artist && <p className="artist">by {work.artist}</p>}
        </>}
        {!!tags?.length && <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        <p>{t(description, descriptionEn)}</p>
        {!music && work.audio && <Player key={work.audio} track={work} />}
        <div className="actions">
          {windowsZip && <WindowsDownload href={windowsZip} title={title} />}
          {url && <a className={'button' + (!windowsZip ? ' solid' : '')} href={url} target="_blank" rel="noreferrer">
            {type === 'game' && <Gamepad2 size={18} />}
            {type === 'game' ? t('在线试玩', 'Play online')
              : type === 'music' ? t('在线收听', 'Listen online')
              : url.endsWith('-Windows.zip') ? t('下载 Windows ZIP', 'Download Windows ZIP')
              : windowsZip && url.endsWith('/releases') ? t('其他平台和版本', 'Other platforms and releases')
              : url.endsWith('/releases') ? t('下载版本', 'Releases') : t('访问项目', 'Visit site')}
            <ArrowUpRight size={17} /></a>}
          {docs && <a className={'button' + (!windowsZip && !url ? ' solid' : '')} href={t(docs, work.docsEn)} target="_blank" rel="noreferrer">
            <BookOpen size={17} />{t('项目文档', 'Docs')}<ArrowUpRight size={17} /></a>}
          {repo && <a className={'button' + (!windowsZip && !url && !docs ? ' solid' : '')} href={repo} target="_blank" rel="noreferrer">
            <GitHub />{t('查看源码', 'View source')}<ArrowUpRight size={17} /></a>}
        </div>
      </div>
      {!music && <img className="feature-image" src={image || cover} alt={image ? title + t(' 截图', ' screenshot') : ''} />}
    </article>
  )
}

function TrackList({ items }: { items: Work[] }) {
  const t = useText()
  const { pathname } = useLocation()
  return (
    <ul className="track-list">
      {items.map(track => (
        <li key={track.id}>
          <Link to={'/music/' + track.id} state={{ origin: pathname }}>
            <img width="192" height="108" src={track.cover} alt="" />
            <div>
              <h2>{t(track.title, track.titleEn)}{track.artist && <small className="track-credit">by {track.artist}</small>}<ArrowUpRight size={18} aria-hidden /></h2>
              <p>{t(track.summary, track.summaryEn)}</p>
            </div>
          </Link>
          {track.audio && <Player track={track} />}
        </li>
      ))}
    </ul>
  )
}

export default function Projects({ type }: { type: Category }) {
  const t = useText()
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const items = works.filter(item => item.type === type)
  const work = id ? items.find(item => item.id === id) : items.length === 1 ? items[0] : undefined
  if (id && !work) return <NotFound />
  const fromList = id && state?.origin?.replace(/\/$/, '') === '/' + type
  return (
    <>
      <Link className="back" to={fromList ? '/' + type : '/#works'} onClick={e => {
        if (id && state?.origin && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
          e.preventDefault()
          navigate(-1)
        }
      }}><ArrowLeft size={16} />{fromList ? t(...labels[type]) : t('返回作品集', 'Back to work')}</Link>
      {work ? <>
        <Project work={work} />
        <Comments term={'work:' + work.type + '/' + work.id} />
      </> : <>
        <h1 className="section-title"><Sparkles />{t(...labels[type])}</h1>
        {type === 'music' && items.length ? <TrackList items={items} /> : <Gallery items={items} category={type} />}
      </>}
    </>
  )
}
