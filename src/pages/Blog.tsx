import { Link } from 'react-router-dom'
import { posts } from '../data/posts'
import { useText } from '../data/site'

export default function Blog() {
  const t = useText()
  return (
    <div className="prose">
      <h1>{t('博客', 'Blog')}</h1>
      {posts.map(post => (
        <article key={post.slug} className="row">
          <time className="kicker">{post.date}</time>
          <h2><Link to={'/blog/' + post.slug}>{post.title}</Link></h2>
          <p>{post.summary}</p>
        </article>
      ))}
    </div>
  )
}
