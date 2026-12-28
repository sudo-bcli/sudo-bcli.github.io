import { createContext, useContext } from 'react'
import { collectWorks, orderForHome, papers as paperData, profile as profileData } from './content.mjs'

export const categories = ['software', 'music', 'game'] as const
export type Category = typeof categories[number]
export type Work = {
  id: string
  type: Category
  homeOrder?: number
  title: string
  titleEn?: string
  summary: string
  summaryEn?: string
  description: string
  descriptionEn?: string
  cover: string
  image?: string
  audio?: string
  audio8bit?: string
  artist?: string
  windowsZip?: string
  repo?: string
  docs?: string
  docsEn?: string
  url?: string
  tags?: string[]
}
type Paper = {
  title: string
  authors: string
  venue: string
  year: string
  url: string
  abstract?: string
  abstractEn?: string
  pdf?: string
  code?: string
}
type Profile = {
  name: string
  handle: string
  github: string
  contact: string
  tagline: string
  taglineEn?: string
  bio: string
  bioEn?: string
}

// Field types and media paths are checked before every production build.
export const profile: Profile = profileData
export const papers: Paper[] = paperData
export const works = (collectWorks() as Work[]).map(work =>
  work.type === 'music' && !work.artist?.trim() ? { ...work, artist: 'bcli' } : work,
)
export const homeWorks: Work[] = orderForHome(works)

export const Language = createContext({ english: false, toggle: () => {} })

export function useText() {
  const { english } = useContext(Language)
  return (zh: string, en?: string) => english && en ? en : zh
}

export const labels: Record<Category | 'all', [string, string]> = {
  software: ['软件', 'Software'],
  music: ['音乐', 'Music'],
  game: ['游戏', 'Games'],
  all: ['全部', 'All'],
} as const
