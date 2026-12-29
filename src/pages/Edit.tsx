import {
  AppWindow, ArrowUpRight, BookOpenText, CodeXml, FileText, Gamepad2, Headphones,
  Image, Music2, NotebookPen, UserRound,
} from 'lucide-react'
import { GitHub } from '../components/Icons'
import { useText } from '../data/site'
import './Edit.css'

const repo = 'sudo-bcli/sudo-bcli.github.io'
const cms = 'https://app.pagescms.org/github/' + repo + '/source/'
const content = [
  ['file/portfolio', '个人资料', 'Profile', UserRound],
  ['file/game', '游戏', 'Games', Gamepad2],
  ['file/software', '软件', 'Software', AppWindow],
  ['file/shaders', 'Shader', 'Shaders', CodeXml],
  ['file/music', '音乐', 'Music', Music2],
  ['file/papers', '论文', 'Papers', BookOpenText],
  ['collection/blog', '博客', 'Blog', NotebookPen],
] as const
const media = [
  ['media/images', '图片', 'Images', Image],
  ['media/audio', '音频', 'Audio', Headphones],
  ['media/pdfs', '论文 PDF', 'Paper PDFs', FileText],
] as const

function Shortcuts({ items }: { items: typeof content | typeof media }) {
  const t = useText()
  return (
    <div className="cms-links">
      {items.map(([path, zh, en, Icon]) => (
        <a key={path} href={cms + path} target="_blank" rel="noreferrer">
          <Icon size={21} aria-hidden />{t(zh, en)}<ArrowUpRight size={16} aria-hidden />
        </a>
      ))}
    </div>
  )
}

export default function Edit() {
  const t = useText()
  return (
    <div className="prose cms-edit">
      <h1>{t('编辑本站', 'Edit this site')}</h1>
      <p>{t('使用有仓库权限的 GitHub 账号登录 Pages CMS。保存到 source 分支后，GitHub Actions 会自动构建并发布网站。', 'Sign in to Pages CMS with a GitHub account that has access to this repository. Saving to the source branch triggers a site build and deployment.')}</p>
      <section>
        <h2>{t('内容', 'Content')}</h2>
        <Shortcuts items={content} />
      </section>
      <section>
        <h2>{t('媒体', 'Media')}</h2>
        <Shortcuts items={media} />
      </section>
      <details>
        <summary>{t('作品排序与博客写作', 'Ordering work and writing posts')}</summary>
        <p>{t('在游戏、软件或音乐里拖动作品，可以调整该分类的顺序。「首页排序」决定首页「全部」里的混排顺序，数字越小越靠前。', 'Drag items to reorder each category. Home order controls the combined gallery, with smaller numbers first.')}</p>
        <p>{t('在博客里填写中英文标题、日期和自定义标签，用 Markdown 写正文。二级、三级标题生成目录，行内公式用 $...$，独立公式用上下各一行的 $$ 包围。', 'Add titles, a date and custom tags in Blog. Write in Markdown using ## and ### for the outline, $...$ for inline math and $$ on separate lines for display math.')}</p>
      </details>
      <a className="button" target="_blank" rel="noreferrer"
        href={'https://github.com/' + repo + '/tree/source/src/data/content'}>
        <GitHub />{t('在 GitHub 编辑资料和作品', 'Edit profile and work on GitHub')} <ArrowUpRight size={16} />
      </a>
    </div>
  )
}
