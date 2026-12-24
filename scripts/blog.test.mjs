import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { compilePost } from './blog.mjs'

const source = `---
id: example
title: 文章
date: 2024-02-29
tags: [' 研究 ', 编程, 研究]
bodyEn: |
  ## Topic

  Hello **world**.
---

## 主题
首段。

### 要点
$x^2$

## 主题

$$
\\frac{a}{b}
$$
`

test('CMS collection points at the Markdown files, including both language fields', () => {
  const config = parse(readFileSync('.pages.yml', 'utf8'))
  const blog = config.content.find(item => item.name === 'blog')
  assert.equal(blog.path, 'src/posts')
  assert.equal(blog.filename, '{id}.md')
  assert.equal(blog.format, 'yaml-frontmatter')
  const fields = Object.fromEntries(blog.fields.map(field => [field.name, field]))
  assert.equal(fields.tags.list, true)
  assert.equal(fields.date.options.format, 'yyyy-MM-dd')
  for (const name of ['body', 'bodyEn']) assert.equal(fields[name].options.format, 'markdown')
})

test('bilingual excerpts, tags, unique heading anchors and inline / block math', () => {
  const { meta, article } = compilePost(source.replaceAll('\n', '\r\n'))
  assert.deepEqual(meta.tags, ['研究', '编程'])
  assert.equal(meta.summary, '首段。')
  assert.equal(meta.summaryEn, 'Hello world.')
  assert.deepEqual(article.zh.headings.map(h => h.level), [2, 3, 2])
  assert.equal(new Set(article.zh.headings.map(h => h.id)).size, 3)
  for (const { id } of article.zh.headings) assert.ok(article.zh.html.includes('id="' + id + '"'))
  assert.equal(article.en.headings[0].title, 'Topic')
  assert.equal(article.zh.html.match(/class="katex"/g)?.length, 2)
  assert.match(article.zh.html, /class="katex-display"/)
  assert.doesNotMatch(article.zh.html, /katex-error/)
})

test('Markdown drops raw HTML and unsafe links and preserves code', () => {
  const { article } = compilePost(source + '\n<script>bad()</script>\n\n[x](javascript:bad)\n\n`$x$`')
  assert.doesNotMatch(article.zh.html, /<script|javascript:/)
  assert.ok(article.zh.html.includes('<code>$x$</code>'))
})

test('invalid IDs, dates and tag formats fail the build', () => {
  assert.throws(() => compilePost(source.replace('id: example', 'id: ../example')), /invalid post id/)
  assert.throws(() => compilePost(source.replace('2024', '2025')), /invalid date/)
  assert.throws(() => compilePost(source.replace(/tags:.+/, 'tags: 研究')), /list of strings/)
})
