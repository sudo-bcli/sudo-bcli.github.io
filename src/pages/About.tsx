import { MessageCircle, ArrowUpRight } from 'lucide-react'
import { profile, useText } from '../data/site'
import { GitHub } from '../components/Icons'

export default function About() {
  const t = useText()
  return (
    <article className="prose">
      <div className="portrait" role="img" aria-label={t('眺望城市的小猫', 'Cat overlooking the city')} />
      <span className="kicker">{t('关于我', 'About me')} / @{profile.handle}</span>
      <h1>{profile.name}</h1>
      <p>{t(profile.bio, profile.bioEn)}</p>
      <div className="actions">
        <a className="button solid" href={profile.contact} target="_blank" rel="noreferrer">
          <MessageCircle size={17} />{t('给我留言', 'Get in touch')}<ArrowUpRight size={16} />
        </a>
        <a className="button" href={profile.github} target="_blank" rel="noreferrer"><GitHub /> GitHub</a>
      </div>
    </article>
  )
}
