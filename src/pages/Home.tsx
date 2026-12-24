import { Link, useSearchParams } from 'react-router-dom'
import { ArrowDown, UserRound } from 'lucide-react'
import { CategoryIcon, Sparkles } from '../components/Icons'
import Gallery from '../components/Gallery'
import Player from '../components/Player'
import { categories, homeWorks, labels, profile, useText, works } from '../data/site'

export default function Home() {
  const t = useText()
  const [params, setParams] = useSearchParams()
  const filter = categories.find(c => c === params.get('type')) ?? 'all'
  const featuredTrack = works.find(project => project.type === 'music' && project.audio)
  const items = filter === 'all' ? homeWorks : works.filter(project => project.type === filter)

  return (
    <>
      <section className="hero">
        <div className="meteors" aria-hidden="true">
          <i className="meteor" />
          <i className="meteor" />
          <i className="meteor" />
          <i className="meteor" />
        </div>
        <div className="wrap">
          <div className="intro">
            <p className="hello"><span aria-hidden>&gt;_</span> {t('你好，我是', 'Hello, I’m')}</p>
            <h1>{profile.name}<span className="cursor" aria-hidden /></h1>
            <p className="tagline">{t(profile.tagline, profile.taglineEn)}</p>
            <div className="actions">
              <a className="button solid" href="#works" onClick={e => {
                e.preventDefault()
                document.getElementById('works')?.scrollIntoView({
                  behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                })
              }}>{t('浏览作品', 'Explore work')}<ArrowDown size={18} /></a>
              <Link className="button" to="/about"><UserRound size={17} />{t('关于我', 'About me')}</Link>
            </div>
          </div>
          {featuredTrack && <Player track={featuredTrack} compact />}
        </div>
      </section>

      <section id="works" className="wrap collection">
        <div className="collection-bar">
          <h2><Sparkles />{t('精选作品', 'Selected work')}</h2>
          <div className="filters" role="group" aria-label={t('筛选作品', 'Filter work')}>
            {(['all', ...categories] as const).map(type => (
              <button key={type} type="button" aria-pressed={filter === type}
                onClick={() => setParams(type === 'all' ? {} : { type }, { preventScrollReset: true, replace: true })}>
                {type !== 'all' && <CategoryIcon type={type} />}{t(...labels[type])}
              </button>
            ))}
          </div>
        </div>
        <Gallery items={items} category={filter} />
      </section>
    </>
  )
}
