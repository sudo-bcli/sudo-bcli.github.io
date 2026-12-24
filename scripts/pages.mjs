import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { listPosts } from './blog.mjs'

// GitHub Pages serves real directories on refresh, before React Router starts.
const { works = [], profile } = JSON.parse(readFileSync('src/data/content.json', 'utf8'))
const template = readFileSync('dist/index.html', 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function page(path, title, description) {
  const directory = 'dist/' + path
  mkdirSync(directory, { recursive: true })
  writeFileSync(directory + '/index.html', template
    .replace(/<title>.*?<\/title>/, () => '<title>' + escape(title) + '</title>')
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, () =>
      '<meta name="description" content="' + escape(description) + '" />'))
}

page('', profile.name + ' · ' + profile.handle, profile.tagline)
for (const [path, label] of Object.entries({
  software: '软件', music: '音乐', game: '游戏', papers: '论文', about: '关于我', edit: '编辑本站',
  blog: '博客',
})) page(path, label + ' · ' + profile.name, profile.tagline)

for (const post of listPosts()) page('blog/' + post.slug, post.title + ' · ' + profile.name, post.summary)
for (const work of works ?? []) page(work.type + '/' + work.id, work.title + ' · ' + profile.name, work.summary)
copyFileSync('dist/index.html', 'dist/404.html')
