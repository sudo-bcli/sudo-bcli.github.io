import { useEffect, useState } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { ArrowUp, PencilLine } from 'lucide-react'
import Navbar from './Navbar'
import { Language, profile, useText } from '../data/site'

function Footer() {
  const t = useText()
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <Link to="/blog">{t('博客', 'Blog')}</Link>
        <a href={profile.contact} target="_blank" rel="noreferrer">{t('联系我', 'Contact')}</a>
        <Link to="/edit"><PencilLine size={14} />{t('编辑本站', 'Edit site')}</Link>
        <button onClick={() => window.scrollTo({ top: 0 })} aria-label={t('回到顶部', 'Back to top')}><ArrowUp size={18} /></button>
      </div>
    </footer>
  )
}

export default function Layout() {
  const [english, setEnglish] = useState(() => {
    try { return localStorage.getItem('language') === 'en' }
    catch { return false }
  })
  const { pathname } = useLocation()
  const home = pathname === '/'
  useEffect(() => {
    const lang = english ? 'en' : 'zh-CN'
    document.documentElement.lang = lang
    try { localStorage.setItem('language', lang) }
    catch { /* Language switching still works when storage is blocked. */ }
  }, [english])
  useEffect(() => {
    const heading = document.querySelector('h1')?.innerText
    document.title = home ? profile.name + ' · ' + profile.handle : heading + ' · ' + profile.name
  }, [home, pathname, english])

  return (
    <Language.Provider value={{ english, toggle: () => setEnglish(!english) }}>
      <div className={home ? 'site home' : 'site inner'}>
        <Navbar />
        <main className={home ? '' : 'wrap subpage'}><Outlet /></main>
        <Footer />
      </div>
      <ScrollRestoration />
    </Language.Provider>
  )
}
