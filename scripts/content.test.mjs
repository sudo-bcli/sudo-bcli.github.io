import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { collectWorks, orderForHome, papers, profile, workLists } from '../src/data/content.mjs'

const config = parse(readFileSync('.pages.yml', 'utf8'))
const sections = Object.fromEntries(config.content.map(section => [section.name, section]))

function field(section, name) {
  const item = sections[section].fields.find(entry => entry.name === name)
  assert.ok(item, section + '.' + name)
  return { ...config.components[item.component], ...item }
}

test('CMS entries edit separate files and cover the stored fields', () => {
  const files = { portfolio: profile, ...workLists, papers }
  const paths = new Set()
  for (const [name, data] of Object.entries(files)) {
    const section = sections[name]
    assert.equal(section.type, 'file')
    assert.equal(Boolean(section.list), Array.isArray(data))
    assert.deepEqual(JSON.parse(readFileSync(section.path, 'utf8')), data)
    paths.add(section.path)
  }
  assert.equal(paths.size, Object.keys(files).length)
  for (const type of Object.keys(workLists)) {
    assert.ok(!sections[type].fields.some(item => item.name === 'type'))
    for (const key of ['id', 'title', 'summary', 'description', 'cover', 'homeOrder']) field(type, key)
    assert.equal(field(type, 'homeOrder').type, 'number')
    assert.equal(sections[type].fields.some(item => item.name === 'audio'), type === 'music')
    assert.deepEqual(collectWorks().filter(work => work.type === type).map(work => work.id),
      workLists[type].map(work => work.id))
  }
})

test('Shader Shark edits a public list of canvas_item source files', () => {
  const section = sections.shaders
  assert.equal(section.type, 'file')
  assert.equal(section.path, 'public/shaders.json')
  assert.ok(section.list)
  assert.ok(Array.isArray(JSON.parse(readFileSync(section.path, 'utf8'))))
  for (const key of ['title', 'id', 'code']) assert.equal(field('shaders', key).required, true)
  assert.equal(field('shaders', 'code').type, 'code')
  for (const key of ['title', 'description']) {
    const translated = field('shaders', key + 'En')
    assert.equal(translated.type, field('shaders', key).type)
    assert.ok(!translated.required)
  }
  const id = new RegExp(field('shaders', 'id').pattern.regex)
  assert.match('water-ripple', id)
  for (const reserved of ['silk', 'sunset', 'caustics', 'pixels', 'untitled']) assert.doesNotMatch(reserved, id)
  for (const key of ['cover', 'texture']) assert.equal(field('shaders', key).options.media, 'images')
  assert.deepEqual(field('shaders', 'texture').options.extensions, ['png', 'jpg', 'jpeg'])
  assert.equal(field('shaders', 'tags').list, true)
  assert.equal(field('shaders', 'date').options.format, 'yyyy-MM-dd')
})

test('media pickers use the matching library without changing public paths', () => {
  const media = Object.fromEntries(config.media.map(item => [item.name, item]))
  for (const library of Object.values(media)) {
    assert.equal(library.input, 'public/media')
    assert.equal(library.output, '/media')
  }
  assert.deepEqual(media.images.categories, ['image'])
  assert.deepEqual(media.audio.categories, ['audio'])
  assert.deepEqual(media.pdfs.extensions, ['pdf'])
  for (const type of Object.keys(workLists)) assert.equal(field(type, 'cover').options.media, 'images')
  for (const type of ['game', 'software']) assert.equal(field(type, 'image').options.media, 'images')
  for (const key of ['audio', 'audio8bit']) assert.equal(field('music', key).options.media, 'audio')
  assert.equal(field('papers', 'pdf').options.media, 'pdfs')
})

test('mixed gallery ordering leaves category order intact and unranked entries last', () => {
  const entries = [{ id: 'a' }, { id: 'b', homeOrder: 30 }, { id: 'c', homeOrder: 10 }, { id: 'd' }]
  assert.deepEqual(orderForHome(entries).map(work => work.id), ['c', 'b', 'a', 'd'])
  assert.deepEqual(entries.map(work => work.id), ['a', 'b', 'c', 'd'])
})
