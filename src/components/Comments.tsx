import { lazy, Suspense } from 'react'
import { ArrowUpRight, MessagesSquare } from 'lucide-react'
import { useText } from '../data/site'
import './Comments.css'

const Giscus = lazy(() => import('@giscus/react'))
const repo = 'sudo-bcli/sudo-bcli.github.io'

export default function Comments({ term }: { term: string }) {
  const t = useText()
  const query = encodeURIComponent('in:title "' + term + '"')
  return (
    <section className="comments" aria-labelledby="comments-title" id="comments">
      <div className="comments-heading">
        <h2 id="comments-title"><MessagesSquare size={21} aria-hidden />{t('评论', 'Comments')}</h2>
        <a href={'https://github.com/' + repo + '/discussions?discussions_q=' + query}
          target="_blank" rel="noreferrer">
          {t('在 GitHub 查看讨论', 'View on GitHub')} <ArrowUpRight size={15} aria-hidden />
        </a>
      </div>
      <Suspense fallback={<p>{t('正在加载评论…', 'Loading comments…')}</p>}>
        <Giscus key={term}
          repo={repo} repoId="MDEwOlJlcG9zaXRvcnkzODIyMzY1MTU="
          category="General" categoryId="DIC_kwDOFsh3Y84B_PkS"
          mapping="specific" term={term} strict="1"
          inputPosition="top" reactionsEnabled="1" theme="dark_dimmed"
          lang={t('zh-CN', 'en')} loading="lazy" />
      </Suspense>
    </section>
  )
}
