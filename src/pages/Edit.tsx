import { ArrowUpRight, PanelsTopLeft } from 'lucide-react'
import { GitHub } from '../components/Icons'
import { useText } from '../data/site'

const repo = 'sudo-bcli/sudo-bcli.github.io'

export default function Edit() {
  const t = useText()
  return (
    <div className="prose">
      <h1>{t('编辑本站', 'Edit this site')}</h1>
      <p>{t('仅限主页仓库的维护者。所有内容都保存在 source 分支，提交后由 GitHub Actions 构建并发布。', 'For repository maintainers. GitHub Actions builds and publishes the site when changes reach the source branch.')}</p>
      <section className="row">
        <h2>{t('用表单编辑', 'Edit with a form')}</h2>
        <p>{t('在 Pages CMS 里编辑个人资料、调整作品顺序或上传音频和论文。首次使用需登录 GitHub，给 Pages CMS 授权访问主页仓库，并选择 source 分支。', 'Edit your profile, reorder projects and upload media or papers. Sign in with GitHub, grant Pages CMS access to this repository and choose the source branch.')}</p>
        <a className="button solid" target="_blank" rel="noreferrer"
          href={'https://app.pagescms.org/github/' + repo + '/source/file/portfolio'}>
          <PanelsTopLeft size={18} />Pages CMS <ArrowUpRight size={16} />
        </a>
      </section>
      <section className="row">
        <h2>{t('写博客', 'Write a post')}</h2>
        <p>{t('选择「博客」新建或编辑文章。填写中英文标题、日期和自定义标签，用 Markdown 写正文。二级、三级标题生成目录，行内公式用 $...$，独立公式用 $$ 包围。', 'Open Blog to create or edit a post. Add titles, a date and your own tags. Use Markdown for both languages, ## and ### for the outline, and $...$ or $$ for math.')}</p>
        <a className="button" target="_blank" rel="noreferrer"
          href={'https://app.pagescms.org/github/' + repo + '/source/collection/blog'}>
          <PanelsTopLeft size={18} />{t('管理博客', 'Manage posts')} <ArrowUpRight size={16} />
        </a>
      </section>
      <section className="row">
        <h2>{t('直接修改内容文件', 'Edit the content file')}</h2>
        <p>{t('已有 GitHub 写入权限即可编辑 content.json。保存到 source 分支前，请检查文件格式和素材路径。', 'With GitHub write access, edit content.json directly. Check JSON formatting and media paths before committing to source.')}</p>
        <a className="button" target="_blank" rel="noreferrer"
          href={'https://github.com/' + repo + '/edit/source/src/data/content.json'}>
          <GitHub />GitHub <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}
