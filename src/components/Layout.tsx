import { useLayoutEffect, useState } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { ArrowUp, PencilLine } from 'lucide-react'
import Navbar from './Navbar'
import PlaybackProvider from './PlaybackProvider'
import FloatingPlayer from './FloatingPlayer'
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

function initialEnglish() {
  try {
    const choice = localStorage.getItem('preferredLanguage')
    if (choice === 'en' || choice === 'zh-CN') return choice === 'en'
    // The old site saved zh-CN on every first visit. Only en was an explicit choice.
    if (localStorage.getItem('language') === 'en') return true
  } catch { /* Use the browser preference when storage is blocked. */ }
  const language = navigator.languages?.[0] || navigator.language
  return !/^zh(?:-|$)/i.test(language)
}

export default function Layout() {
  const [english, setEnglish] = useState(initialEnglish)
  function toggle() {
    setEnglish(!english)
    try { localStorage.setItem('preferredLanguage', english ? 'zh-CN' : 'en') }
    catch { /* Keep the choice for the current session. */ }
  }

  const { pathname } = useLocation()
  const home = pathname === '/'
  useLayoutEffect(() => {
    document.documentElement.lang = english ? 'en' : 'zh-CN'
    const heading = document.querySelector('h1')?.innerText
    document.title = home ? profile.name + ' · ' + profile.handle : heading + ' · ' + profile.name
  }, [home, pathname, english])

  return (
    <Language.Provider value={{ english, toggle }}>
      <PlaybackProvider>
        <div className={home ? 'site home' : 'site inner'}>
          <Navbar />
          <main className={home ? '' : 'wrap subpage'}><Outlet /></main>
          <Footer />
          <FloatingPlayer />
        </div>
      </PlaybackProvider>
      <ScrollRestoration />
    </Language.Provider>
  )
}
