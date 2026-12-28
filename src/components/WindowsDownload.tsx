import { Download } from 'lucide-react'
import { useText } from '../data/site'

export default function WindowsDownload({ href, title, compact = false }: {
  href: string
  title: string
  compact?: boolean
}) {
  const t = useText()
  const label = t('下载 Windows x64 便携版', 'Download for Windows x64')
  return (
    <a href={href} download className="button solid windows-download"
      aria-label={t(`下载 ${title} Windows x64 便携版 (ZIP)`, `Download ${title} for Windows x64 (portable ZIP)`)}>
      <Download size={compact ? 15 : 18} aria-hidden />
      {compact ? t('下载 Windows x64', 'Download for Windows') : label}
    </a>
  )
}
