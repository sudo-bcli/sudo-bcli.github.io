import { CodeXml, Gamepad2, Music2 } from 'lucide-react'
import type { Category } from '../data/site'

export function CategoryIcon({ type }: { type: Category }) {
  const Icon = { software: CodeXml, game: Gamepad2, music: Music2 }[type]
  return <Icon size={17} aria-hidden />
}

export function Sparkles() {
  return (
    <svg width="31" height="30" viewBox="0 0 31 30" fill="currentColor" aria-hidden>
      <path d="M9 3h3v5h2v4h4v2h3v3h-4v2h-3v3h-2v6H9v-5H7v-4H4v-2H0v-3h4v-2h3V8h2zM23 0h2v4h2v1h4v2h-4v2h-2v4h-2V9h-2V7h-3V5h3V4h2zM25 20h2v3h3v2h-3v3h-2v-3h-3v-2h3z" />
    </svg>
  )
}

export function GitHub() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.55l-.02-2.16c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.26.73-1.55-2.57-.29-5.28-1.28-5.28-5.73 0-1.27.46-2.3 1.2-3.11-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.8 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.84 1.2 3.11 0 4.46-2.71 5.43-5.3 5.72.42.36.79 1.07.79 2.16l-.02 3.17c0 .31.21.67.8.55A11.6 11.6 0 0 0 12 .7Z"/>
    </svg>
  )
}
