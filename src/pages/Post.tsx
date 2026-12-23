import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { posts } from '../data/posts'
import { useText } from '../data/site'
import { NotFound } from './Projects'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  const t = useText()
  if (!post) return <NotFound />
  return (
    <article className="prose">
      <Link to="/blog" className="back"><ArrowLeft size={16} />{t('博客', 'Blog')}</Link>
      <h1>{post.title}</h1>
      <time className="kicker">{post.date}</time>
      <p>{post.summary}</p>
    </article>
  )
}
