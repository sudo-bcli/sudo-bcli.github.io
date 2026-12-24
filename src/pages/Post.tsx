import { useContext, useEffect, useState } from 'react'
import { Link, useLoaderData, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { Heading, loadPost } from '../data/posts'
import { Language, useText } from '../data/site'
import Comments from '../components/Comments'
import { NotFound } from './Projects'
import './Blog.css'

function Outline({ headings }: { headings: Heading[] }) {
  const t = useText()
  const [active, setActive] = useState(headings[0]?.id)

  useEffect(() => {
    const targets = headings.map(item => document.getElementById(item.id))
    function update() {
      const current = targets.findLast(node => node && node.getBoundingClientRect().top <= 90)
      setActive(current?.id ?? headings[0]?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [headings])

  return (
    <aside className="post-outline" aria-label={t('本文目录', 'On this page')}>
      <details open>
        <summary>{t('本文目录', 'On this page')}</summary>
        <ol>
          {headings.map(({ id, title, level }) => (
            <li key={id} className={level === 3 ? 'subheading' : ''}>
              <a href={'#' + encodeURIComponent(id)} aria-current={active === id ? 'location' : undefined}>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </aside>
  )
}

export default function Post() {
  const data = useLoaderData<typeof loadPost>()
  const { state } = useLocation()
  const { english } = useContext(Language)
  const t = useText()
  if (!data) return <NotFound />
  const { post, article } = data
  const version = english && article.en ? article.en : article.zh

  return (
    <article className="blog-post">
      <div className="post-lead">
        <Link to={{ pathname: '/blog', search: state?.blogSearch || '' }} className="back">
          <ArrowLeft size={16} />{t('博客', 'Blog')}
        </Link>
        <h1>{t(post.title, post.titleEn)}</h1>
        <div className="post-meta">
          <time dateTime={post.date}>{post.date}</time>
          {post.tags.map(tag => <Link key={tag} to={'/blog?tag=' + encodeURIComponent(tag)}>#{tag}</Link>)}
        </div>
      </div>
      <div className="post-layout">
        {version.headings.length > 0 && <Outline headings={version.headings} />}
        <div className="post-column">
          {/* Only the sanitized output from scripts/blog.mjs reaches this container. */}
          <div className="post-content" lang={english && article.en ? 'en' : 'zh-CN'}
            dangerouslySetInnerHTML={{ __html: version.html }} />
          <Comments term={'post:' + post.slug} />
        </div>
      </div>
    </article>
  )
}
