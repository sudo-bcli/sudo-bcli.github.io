import { readFileSync, statSync } from 'node:fs'

const file = 'src/data/content.json'

function fail(path, message) {
  console.error(`${file} → ${path} ${message}`)
  process.exit(1)
}

function fields(record, path, required, optional = []) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) fail(path, '必须是对象')
  for (const key of [...required, ...optional]) {
    const value = record[key]
    if (optional.includes(key) && (value == null || value === '')) continue
    if (typeof value !== 'string' || !value.trim()) fail(`${path}.${key}`, '请填写非空文本')
    if (['github', 'contact', 'repo', 'docs', 'url', 'code', 'cover', 'image', 'audio', 'audio8bit', 'pdf'].includes(key)) {
      checkLink(value, key, `${path}.${key}`)
    }
  }
}

function checkLink(value, key, path) {
  if (/^https:\/\/[^/\s]+/i.test(value) && URL.canParse(value)) return
  if (key === 'contact' && /^mailto:[^@\s]+@[^@\s]+$/i.test(value)) return
  if (['cover', 'image', 'audio', 'audio8bit', 'pdf'].includes(key)) {
    let local
    try {
      local = decodeURIComponent(value)
    } catch {
      fail(path, '文件路径编码无效')
    }
    if (!local.startsWith('/media/') || /[\\?#:\0]/.test(local) || local.split('/').includes('..')) {
      fail(path, '请使用 /media/ 下的文件或 HTTPS 链接')
    }
    if (!statSync('public' + local, { throwIfNoEntry: false })?.isFile()) {
      fail(path, `找不到文件 public${local}`)
    }
    return
  }
  fail(path, key === 'contact' ? '请使用 HTTPS 或 mailto 链接' : '请使用 HTTPS 链接')
}

let content
try {
  content = JSON.parse(readFileSync(file, 'utf8'))
} catch (error) {
  fail('无法读取 JSON', error.message)
}

fields(content?.profile, 'profile', ['name', 'handle', 'github', 'contact', 'tagline', 'bio'], ['taglineEn', 'bioEn'])
// Pages CMS 保存时可能省略空列表。
const works = content.works ?? []
const papers = content.papers ?? []
if (!Array.isArray(works)) fail('works', '必须是数组')
if (!Array.isArray(papers)) fail('papers', '必须是数组，暂无论文请填写 []')

const ids = new Set()
works.forEach((work, i) => {
  const path = `works[${i}]`
  fields(work, path, ['id', 'type', 'title', 'summary', 'description', 'cover'],
    ['titleEn', 'summaryEn', 'descriptionEn', 'image', 'audio', 'audio8bit', 'artist', 'repo', 'docs', 'url'])
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(work.id)) fail(path + '.id', '请用小写字母、数字和单个连字符，如 cat-street')
  if (ids.has(work.id)) fail(path + '.id', `作品标识 ${work.id} 重复`)
  ids.add(work.id)
  if (!['software', 'game', 'music'].includes(work.type)) fail(path + '.type', '请选择 software、game 或 music')
  if (work.audio8bit && (work.type !== 'music' || !work.audio)) {
    fail(path + '.audio8bit', '请先为音乐作品填写原版试听音频')
  }
  const tags = work.tags ?? []
  if (!Array.isArray(tags) || !tags.every(tag => typeof tag === 'string' && tag.trim())) {
    fail(path + '.tags', '请填写文本数组，暂无标签请填写 []')
  }
})

papers.forEach((paper, i) => {
  fields(paper, `papers[${i}]`, ['title', 'authors', 'venue', 'year', 'url'], ['abstract', 'abstractEn', 'pdf', 'code'])
})
