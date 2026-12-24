import { useContext, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react'
import { Language, categories, labels, profile, useText } from '../data/site'
import { GitHub } from './Icons'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { toggle } = useContext(Language)
  const t = useText()
  const close = () => setOpen(false)
  return (
    <header className={open ? 'menu-open' : ''} onKeyDown={e => {
      if (open && e.key === 'Escape') {
        close()
        document.getElementById('menu-toggle')?.focus()
      }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close() }}>
      <div className="wrap bar">
        <Link to="/" className="brand" onClick={close}>
          <img src="/favicon.svg?v=xiaobai" alt="" width="34" height="32" />{profile.handle}
        </Link>
        <nav id="navigation" aria-label={t('主导航', 'Main navigation')} onClick={close}>
          <NavLink to="/" end>{t('首页', 'Home')}</NavLink>
          {categories.map(c => <NavLink key={c} to={'/' + c}>{t(...labels[c])}</NavLink>)}
          <NavLink to="/blog">{t('博客', 'Blog')}</NavLink>
          <NavLink to="/papers">{t('论文', 'Papers')}</NavLink>
          <NavLink to="/about">{t('关于我', 'About')}</NavLink>
        </nav>
        <div className="utilities">
          <button onClick={toggle} aria-label={t('Switch to English', '切换到中文')} className="locale">
            <Globe size={17} aria-hidden />{t('EN', '中文')}
          </button>
          <span className="bar-rule" />
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="social">
            <GitHub /><span>GitHub</span><ArrowUpRight size={15} aria-hidden />
          </a>
          <button id="menu-toggle" aria-controls="navigation" aria-expanded={open}
            aria-label={t('导航菜单', 'Navigation menu')} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
