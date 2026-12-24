import type { LoaderFunctionArgs } from 'react-router-dom'

interface PostMeta {
  slug: string
  date: string
  title: string
  titleEn?: string
  tags: string[]
  summary: string
  summaryEn?: string
}

export interface Heading {
  id: string
  title: string
  level: 2 | 3
}

interface Article {
  html: string
  headings: Heading[]
}

const metadata = import.meta.glob<PostMeta>('../posts/*.md', {
  query: '?post-meta', import: 'default', eager: true,
})
const articles = import.meta.glob<{ zh: Article, en?: Article }>('../posts/*.md', {
  query: '?post-body', import: 'default',
})

export const posts = Object.entries(metadata)
  .map(([path, meta]) => ({ ...meta, load: articles[path] }))
  .sort((a, b) => b.date.localeCompare(a.date))

export async function loadPost({ params }: LoaderFunctionArgs) {
  const post = posts.find(item => item.slug === params.slug)
  if (!post) return null
  return { post, article: await post.load() }
}
