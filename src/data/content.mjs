// Both the browser and GitHub Pages derive a work's category from its CMS file.
import software from './content/software.json' with { type: 'json' }
import music from './content/music.json' with { type: 'json' }
import game from './content/game.json' with { type: 'json' }

export { default as profile } from './content/profile.json' with { type: 'json' }
export { default as papers } from './content/papers.json' with { type: 'json' }

export const workLists = { software, music, game }

export function collectWorks() {
  return Object.entries(workLists).flatMap(([type, entries]) =>
    entries.map(work => ({ ...work, type })))
}

// Category pages follow drag-and-drop order. Only the mixed gallery uses homeOrder.
export function orderForHome(works) {
  return [...works].sort((a, b) => (a.homeOrder ?? Infinity) - (b.homeOrder ?? Infinity))
}
