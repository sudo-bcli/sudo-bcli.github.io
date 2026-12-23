import { ArrowUpRight, BookOpenText, FileText } from 'lucide-react'
import { papers, useText } from '../data/site'
import { GitHub, Sparkles } from '../components/Icons'
import { Link } from 'react-router-dom'

export default function Papers() {
  const t = useText()
  return (
    <div className="prose">
      <h1 className="section-title"><Sparkles />{t('论文', 'Papers')}</h1>
      {papers.length === 0 && <div className="empty">
        <BookOpenText size={44} strokeWidth={1.4} />
        <p>{t('这里还没有公开的论文。', 'No papers have been shared here yet.')}</p>
        <Link className="button" to="/#works">{t('浏览作品', 'Explore work')}</Link>
      </div>}
      {papers.map(paper => (
        <article className="row" key={paper.url}>
          <span className="kicker">{paper.year} · {paper.venue}</span>
          <h2><a href={paper.url} target="_blank" rel="noreferrer">{paper.title} <ArrowUpRight size={18} /></a></h2>
          <p>{paper.authors}</p>
          {paper.abstract && <details>
            <summary>{t('摘要', 'Abstract')}</summary>
            <p>{t(paper.abstract, paper.abstractEn)}</p>
          </details>}
          <div className="actions">
            {paper.pdf && <a href={paper.pdf} target="_blank" rel="noreferrer"><FileText size={17} /> PDF</a>}
            {paper.code && <a href={paper.code} target="_blank" rel="noreferrer"><GitHub /> {t('代码', 'Code')}</a>}
          </div>
        </article>
      ))}
    </div>
  )
}
