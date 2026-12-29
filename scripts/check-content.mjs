import { readFileSync, statSync } from 'node:fs'
import { papers, profile, workLists } from '../src/data/content.mjs'

function fail(path, message) {
  const file = path.startsWith('public/') ? path : 'src/data/content/' + path
  console.error(`${file} ${message}`)
  process.exit(1)
}

function fields(record, path, required, optional = []) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) fail(path, '必须是对象')
  for (const key of [...required, ...optional]) {
    const value = record[key]
    if (optional.includes(key) && (value == null || value === '')) continue
    if (typeof value !== 'string' || !value.trim()) fail(`${path}.${key}`, '请填写非空文本')
    if (['github', 'contact', 'repo', 'docs', 'docsEn', 'url', 'windowsZip', 'code', 'cover', 'image', 'texture', 'audio', 'audio8bit', 'pdf'].includes(key)) {
      checkLink(value, key, `${path}.${key}`)
    }
  }
}

function checkLink(value, key, path) {
  if (/^https:\/\/[^/\s]+/i.test(value) && URL.canParse(value)) return
  if (key === 'contact' && /^mailto:[^@\s]+@[^@\s]+$/i.test(value)) return
  if (['cover', 'image', 'texture', 'audio', 'audio8bit', 'pdf'].includes(key)) {
    let local
    try {
      local = decodeURIComponent(value)
    } catch {
      fail(path, '文件路径编码无效')
    }
    if (!local.startsWith('/media/') || /[\\?#:\0]/.test(local) || local.split('/').includes('..')) {
      fail(path, '请使用 /media/ 下的文件或 HTTPS 链接')
    }
    if (key === 'texture' && !/\.(png|jpe?g)$/i.test(local)) fail(path, '输入纹理请使用 PNG 或 JPEG 图片')
    if (!statSync('public' + local, { throwIfNoEntry: false })?.isFile()) {
      fail(path, `找不到文件 public${local}`)
    }
    return
  }
  fail(path, key === 'contact' ? '请使用 HTTPS 或 mailto 链接' : '请使用 HTTPS 链接')
}

function checkTags(tags, path) {
  if (tags != null && (!Array.isArray(tags) || !tags.every(tag => typeof tag === 'string' && tag.trim()))) {
    fail(path + '.tags', '请填写文本数组，暂无标签请填写 []')
  }
}

fields(profile, 'profile.json', ['name', 'handle', 'github', 'contact', 'tagline', 'bio'], ['taglineEn', 'bioEn'])

const ids = new Set()
for (const [type, entries] of Object.entries(workLists)) {
  if (!Array.isArray(entries)) fail(type + '.json', '必须是数组')
  entries.forEach((work, i) => {
    const path = type + '.json[' + i + ']'
    fields(work, path, ['id', 'title', 'summary', 'description', 'cover'],
      ['titleEn', 'summaryEn', 'descriptionEn', 'image', 'audio', 'audio8bit', 'artist', 'repo', 'docs', 'docsEn', 'url', 'windowsZip'])
    if (work.docsEn && !work.docs) fail(path + '.docsEn', '请先填写默认文档链接')
    if (work.windowsZip && !new URL(work.windowsZip).pathname.toLowerCase().endsWith('.zip')) {
      fail(path + '.windowsZip', '请填写 Windows x64 便携版的 ZIP 直链')
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(work.id)) fail(path + '.id', '请用小写字母、数字和单个连字符，如 cat-street')
    if (ids.has(work.id)) fail(path + '.id', '作品标识重复 ' + work.id)
    ids.add(work.id)
    if (work.homeOrder != null && !Number.isFinite(work.homeOrder)) fail(path + '.homeOrder', '请填写数字或留空')
    if (work.audio8bit && (type !== 'music' || !work.audio)) {
      fail(path + '.audio8bit', '请先为音乐作品填写原版试听音频')
    }
    checkTags(work.tags, path)
  })
}

if (!Array.isArray(papers)) fail('papers.json', '必须是数组，暂无论文请填写 []')
papers.forEach((paper, i) => {
  fields(paper, 'papers.json[' + i + ']', ['title', 'authors', 'venue', 'year', 'url'], ['abstract', 'abstractEn', 'pdf', 'code'])
})

const shaderFile = 'public/shaders.json'
const shaders = JSON.parse(readFileSync(shaderFile, 'utf8'))
if (!Array.isArray(shaders)) fail(shaderFile, '必须是数组，暂无 Shader 请填写 []')
const shaderIds = new Set(['silk', 'sunset', 'caustics', 'pixels', 'untitled'])
shaders.forEach((shader, i) => {
  const path = shaderFile + '[' + i + ']'
  fields(shader, path, ['id', 'title'], ['titleEn', 'description', 'descriptionEn', 'cover', 'texture', 'date'])
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(shader.id)) fail(path + '.id', '请用小写字母、数字和单个连字符，如 water-ripple')
  if (shaderIds.has(shader.id)) fail(path + '.id', 'Shader 标识重复或已被保留 ' + shader.id)
  shaderIds.add(shader.id)
  // A paper's code is a URL. Here it contains raw Godot source.
  const code = typeof shader.code === 'string' ? shader.code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, ' ') : ''
  if (!/\bshader_type\s+canvas_item\s*;/.test(code)) fail(path + '.code', '请粘贴完整的 canvas_item 着色器源码')
  if (shader.date && !/^\d{4}-\d{2}-\d{2}$/.test(shader.date)) fail(path + '.date', '请使用 YYYY-MM-DD 格式')
  checkTags(shader.tags, path)
})
