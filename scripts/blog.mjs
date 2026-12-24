import { readFileSync, readdirSync } from 'node:fs'
import { parse } from 'yaml'
import GithubSlugger from 'github-slugger'
import { toString } from 'hast-util-to-string'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkRehype from 'remark-rehype'
import rehypeSanitize from 'rehype-sanitize'
import rehypeKatex from 'rehype-katex'
import rehypeStringify from 'rehype-stringify'

// Collect the outline before KaTeX expands each formula into visual and accessible markup.
function outline() {
  return (tree, file) => {
    const slugger = new GithubSlugger()
    file.data.headings = []
    for (const node of tree.children) {
      if (node.tagName === 'p' && !file.data.excerpt) {
        const text = toString(node).replace(/\s+/g, ' ').trim()
        file.data.excerpt = text.length > 150 ? text.slice(0, 150) + '…' : text
      }
      if (node.tagName === 'h1') node.tagName = 'h2'
      if (node.tagName !== 'h2' && node.tagName !== 'h3') continue
      const title = toString(node).trim()
      if (!title) continue
      const id = 'section-' + slugger.slug(title)
      node.properties.id = id
      file.data.headings.push({ id, title, level: Number(node.tagName[1]) })
    }
  }
}

// Raw HTML is disabled. Sanitize links and Markdown before generating trusted KaTeX markup.
const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkMath)
  .use(remarkRehype).use(rehypeSanitize).use(outline)
  .use(rehypeKatex, { trust: false }).use(rehypeStringify)

function render(source) {
  const file = markdown.processSync(source)
  return { html: String(file), headings: file.data.headings, excerpt: file.data.excerpt }
}

export function compilePost(source, path = 'post.md') {
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const front = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*\n/.exec(normalized)
  if (!front) throw new Error(path + ' needs YAML front matter')
  const data = parse(front[1])
  const field = key => {
    const value = data?.[key] ?? ''
    if (typeof value !== 'string') throw new Error(path + ': expected text in ' + key)
    return value.trim()
  }
  const slug = field('id')
  const date = field('date')
  const title = field('title')
  const body = normalized.slice(front[0].length).trim()
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(path + ': invalid post id')
  if (!title || !body) throw new Error(path + ': title and body are required')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date) throw new Error(path + ': invalid date')
  const tags = data.tags ?? []
  if (!Array.isArray(tags) || tags.some(tag => typeof tag !== 'string')) {
    throw new Error(path + ': tags must be a list of strings')
  }
  const english = field('bodyEn')
  const { excerpt, ...zh } = render(body)
  const { excerpt: excerptEn, ...en } = english ? render(english) : {}
  return {
    meta: {
      slug, date, title, titleEn: field('titleEn'),
      tags: [...new Set(tags.map(tag => tag.trim()).filter(Boolean))],
      summary: field('summary') || excerpt || '',
      summaryEn: field('summaryEn') || excerptEn,
    },
    article: { zh, en: english ? en : undefined },
  }
}

function readPost(path) {
  return compilePost(readFileSync(path, 'utf8'), path)
}

export function listPosts() {
  const ids = new Set()
  return readdirSync('src/posts').filter(name => name.endsWith('.md')).map(name => {
    const { meta } = readPost('src/posts/' + name)
    if (ids.has(meta.slug)) throw new Error('Duplicate post id: ' + meta.slug)
    ids.add(meta.slug)
    return meta
  })
}

// The index imports metadata eagerly. Only open articles load HTML and math fonts.
/** @returns {import('vite').Plugin} */
export function blogPlugin() {
  const cache = new Map()
  return {
    name: 'blog-markdown',
    enforce: 'pre',
    load: {
      filter: { id: /\.md\?post-(meta|body)\b/ },
      handler(id) {
        const [path, query] = id.split('?')
        this.addWatchFile(path)
        if (!cache.has(path)) cache.set(path, readPost(path))
        const { meta, article } = cache.get(path)
        if (query.startsWith('post-meta')) return 'export default ' + JSON.stringify(meta)
        const math = article.zh.html.includes('class="katex') || article.en?.html.includes('class="katex')
        const styles = math ? "import 'katex/dist/katex.min.css';\n" : ''
        return styles + 'export default ' + JSON.stringify(article)
      },
    },
    watchChange(path) {
      cache.delete(path)
    },
  }
}
