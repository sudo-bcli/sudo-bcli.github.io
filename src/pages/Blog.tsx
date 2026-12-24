import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, RotateCcw } from 'lucide-react'
import { posts } from '../data/posts'
import { useText } from '../data/site'
import './Blog.css'

const tags = [...new Set(posts.flatMap(post => post.tags))]
const years = [...new Set(posts.map(post => post.date.slice(0, 4)))]
const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'))

export default function Blog() {
  const t = useText()
  const [params, setParams] = useSearchParams()
  const tag = params.get('tag') || ''
  const year = params.get('year') || ''
  const month = params.get('month') || ''
  const visible = posts.filter(post =>
    (!tag || post.tags.includes(tag)) &&
    (!year || post.date.slice(0, 4) === year) &&
    (!month || post.date.slice(5, 7) === month))
  const monthName = new Intl.DateTimeFormat(t('zh-CN', 'en'), { month: 'long' })

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { preventScrollReset: true })
  }

  return (
    <div className="blog-index">
      <div className="blog-title">
        <h1>{t('博客', 'Blog')}</h1>
        <span aria-live="polite">{visible.length}{t(' 篇文章', visible.length === 1 ? ' post' : ' posts')}</span>
      </div>
      <section className="blog-filters" aria-label={t('筛选文章', 'Filter posts')}>
        <div className="blog-tags" role="group" aria-label={t('标签', 'Tags')}>
          <button aria-pressed={!tag} onClick={() => filter('tag', '')}>{t('全部', 'All')}</button>
          {tags.map(item => (
            <button key={item} aria-pressed={tag === item}
              onClick={() => filter('tag', tag === item ? '' : item)}>{item}</button>
          ))}
        </div>
        <div className="blog-dates">
          <CalendarDays size={18} aria-hidden />
          <select aria-label={t('年份', 'Year')} value={year} onChange={e => filter('year', e.target.value)}>
            <option value="">{t('全部年份', 'All years')}</option>
            {years.map(y => <option key={y} value={y}>{t(y + ' 年', y)}</option>)}
          </select>
          <select aria-label={t('月份', 'Month')} value={month} onChange={e => filter('month', e.target.value)}>
            <option value="">{t('全部月份', 'All months')}</option>
            {months.map((m, i) => <option key={m} value={m}>{monthName.format(new Date(2000, i, 1))}</option>)}
          </select>
          {(tag || year || month) && <button className="blog-reset" onClick={() => setParams({})}>
            <RotateCcw size={14} aria-hidden />{t('重置', 'Reset')}
          </button>}
        </div>
      </section>
      {visible.map(post => (
        <article key={post.slug} className="blog-entry">
          <time dateTime={post.date}>{post.date}</time>
          <div>
            <h2>
              <Link to={'/blog/' + post.slug} state={{ blogSearch: params.toString() }}>
                {t(post.title, post.titleEn)} <ArrowUpRight size={22} aria-hidden />
              </Link>
            </h2>
            <p>{t(post.summary, post.summaryEn)}</p>
            {post.tags.length > 0 && <div className="entry-tags">
              {post.tags.map(item => <button key={item} onClick={() => filter('tag', item)}>#{item}</button>)}
            </div>}
          </div>
        </article>
      ))}
      {!visible.length && <p className="blog-empty">{posts.length
        ? t('没有符合条件的文章，试试其他标签或日期。', 'No matches. Try a different tag or date.')
        : t('暂无文章。', 'No posts yet.')}</p>}
    </div>
  )
}
