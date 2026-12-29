# Benjamin Lee · sudo-bcli

中英文个人主页，使用 React、TypeScript 和 Vite 构建。网站源码在 `source`，`main` 保存 GitHub Pages 的发布文件。

## 在线编辑

打开页脚的「编辑本站」，可直接进入对应的 Pages CMS 页面。首次使用按[官方指引](https://pagescms.org/docs/quick-start/)授权登录 GitHub，选择 `source` 分支。表单和媒体库由 [.pages.yml](.pages.yml) 配置。

| 内容 | 数据文件 |
| --- | --- |
| [个人资料](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/portfolio) | [profile.json](src/data/content/profile.json) |
| [游戏](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/game) | [game.json](src/data/content/game.json) |
| [软件](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/software) | [software.json](src/data/content/software.json) |
| [Shader](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/shaders) | [shaders.json](public/shaders.json) |
| [音乐](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/music) | [music.json](src/data/content/music.json) |
| [论文](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/papers) | [papers.json](src/data/content/papers.json) |
| [博客](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/collection/blog) | [src/posts](src/posts/) |

[图片](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/media/images)、[音频](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/media/audio) 和 [论文 PDF](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/media/pdfs) 分别显示对应格式。三个入口共用 [public/media](public/media/)，原有文件地址保持不变。上传论文后，去「论文」填写作者、标题等信息，在 PDF 字段中选择附件。

也可以直接在 GitHub 编辑上表中的文件。保存到 `source` 会触发原有的[发布工作流](.github/workflows/deploy.yml)。在 [Actions](https://github.com/sudo-bcli/sudo-bcli.github.io/actions) 查看构建和部署结果，再到[主页](https://sudo-bcli.github.io/)检查改动。发布会覆盖 `main` 的构建产物，请勿在那里手改内容。网站和仓库均公开，请只上传可以公开的文件。

## 内容怎么填

[内容文件](src/data/content/)里的英文补充字段以 `En` 结尾，留空时显示中文。文字支持分段，表单中直接换行，JSON 中用 `\n\n`。图片、音频和 PDF 可用完整 HTTPS 地址，或用 `/media/文件名` 引用仓库中的文件。

- `profile.json` 管理名字、账号、首页短句、自我介绍、GitHub 和留言链接。
- 游戏、软件、音乐各用一份 JSON 数组。分类由文件决定。作品 `id` 全站唯一，使用小写英文字母、数字和短横线。发布后请保持分类和标识不变，以保留链接与评论。
- 拖动条目可调整该分类的顺序。首页「全部」按 `homeOrder` 从小到大排列，空值排最后。比如在 20 和 30 之间插入一件作品，填 25 即可。
- `title` 填作品原名，`titleEn` 可填英文名。英文界面的作品卡片、详情页和播放器都会使用英文名，留空时沿用原名。
- `cover` 为卡片封面，建议宽高比 16∶9。`image` 是详情页的真实截图，省略时显示封面。首页播放器选取第一首有 `audio` 的音乐，曲名后显示 `artist` 署名。单一音源会显示首个标签。音乐作品默认署名为 `bcli`。若要更改署名，在 `artist` 中填写名字即可。没有音频时播放器自动隐藏。只收录本人确认可公开展示的曲目和署名。
- 如果钢琴曲另有时间轴相同的 8-bit 版，填写 `audio8bit` 即可启用切换。首页、音乐列表和详情页默认选钢琴。切换会保留播放位置，不会自动开始播放暂停中的曲子。
- `summary` 用一句话说清作品，`description` 可写玩法、用途或创作背景。`url` 指向试玩、下载或产品页，`repo` 指向源码。`docs` 是可选的项目文档网址。各项目的 GitHub Pages 上线并确认可访问后，填入完整 HTTPS 地址即可显示「项目文档」按钮，原有下载、试玩和源码入口会保留。
- 如果文档有独立的英文页面，在 `docsEn` 填入其网址。留空时两种语言都使用 `docs`。
- 在软件或游戏的 `windowsZip` 填入 Windows x64 便携版 ZIP 的 HTTPS 直链，首页、分类卡片和详情页就会显示下载按钮。发布新版后记得更新直链。
- `papers.json` 按列表顺序展示论文。每篇填写 `title`、`authors`、`venue`、`year`（文本）和 `url`（论文页面或 DOI 链接）。可选填 `abstract`、`abstractEn`、`pdf` 和 `code`。按希望展示的顺序排列。

## 发布 Shader

1. 在 [Shader Shark](https://sudo-bcli.github.io/shader-shark/) 测试 Godot 2D 着色器，复制完整的 `canvas_item` 源码。浏览器里的草稿和参数调整不会自动发布。
2. 打开 [Pages CMS 的 Shader 列表](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/shaders)，添加作品，填写作品名、唯一标识并粘贴源码。简介、封面、输入纹理、标签和日期都可选。纹理用 PNG 或 JPEG，建议从本站图片库选择。
3. 保存后等主页部署完成，再打开 [水波纹示例](https://sudo-bcli.github.io/shader-shark/?id=water-ripple)，把 `water-ripple` 换成自己的标识。「水波纹（示例）」可直接编辑或删除。后续更新同一条记录并保留标识，原链接就能继续使用。

英文作品名和简介可分别填写，英文界面会对留空的字段沿用中文。切换语言不会修改着色器源码。

主页的「软件」卡片链接到独立编辑器。Shader Shark 从 [shaders.json](https://sudo-bcli.github.io/shaders.json) 读取公开作品，添加作品时只需更新主页仓库。请避开保留标识 `silk`、`sunset`、`caustics`、`pixels` 和 `untitled`。

## 写博客和管理评论

在「编辑本站」打开[管理博客](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/collection/blog)，或直接在 Pages CMS 的 `source` 分支选择「博客」并新建文章。

1. 填中文标题、文章标识和发布日期。标识用小写字母、数字和短横线，例如 `learning-godot`。它决定链接 `/blog/learning-godot/` 和评论归属，请保持唯一，发布后不要更改。
2. 在「标签」里每项填一个词，例如「游戏开发」「学术」或「人生感悟」。网站会自动合并相同的标签，按日期从新到旧排列文章。标签可与年份、月份组合筛选，筛选后的网址可以直接分享。
3. 在中文正文里写 Markdown。英文标题、英文正文均可选，留空时显示对应的中文内容。每种语言可单独填摘要，省略时取正文首段。标签和评论在两种语言间共用。
4. 直接输入 Markdown 源码。用 `##` 和 `###` 生成两级目录，用 `![图片说明](/media/example.png)` 引用已上传的图片。支持表格、代码块和 KaTeX 公式。下例中的两行 `$$` 要各占一行。排版效果在网站上查看。

```md
## 瞬时速度

设位置为 $s(t)=t^2$，速度是位置对时间的导数。

$$
v(t) = \frac{ds}{dt} = 2t
$$
```

每篇文章在 [src/posts](src/posts/) 下保存为一份 Markdown，可参考 [hello-world.md](src/posts/hello-world.md)。手动编辑时，文件顶部的 YAML 包含元数据和 `bodyEn`，第二个 `---` 之后是中文正文。保存后构建脚本自动生成列表与各篇文章的静态入口。

软件、音乐、游戏和博客详情页通过 [giscus](https://giscus.app/zh-CN) 嵌入本仓库的 [GitHub Discussions](https://github.com/sudo-bcli/sudo-bcli.github.io/discussions)。读者可直接阅读，登录 GitHub 后可以评论、回复或添加表情。首次互动时创建讨论。讨论归在 General，文章按 `post:文章标识` 匹配，作品按 `work:类型/作品标识` 匹配。更换标题不影响评论。请保留 Discussions 功能及 giscus 对此仓库的授权。

## 本地开发

使用 Node.js 22.12+ 和 npm，在项目目录运行以下命令。

```sh
npm ci
npm run dev
```

`npm run lint` 检查代码。`node --test scripts/*.test.mjs` 检查分类、媒体、排序、Markdown 和公式。`npm run build` 校验内容、检查类型并为各页面生成静态入口，方便在 GitHub Pages 直接打开详情链接。`npm run preview` 在本地查看构建结果。若校验失败，查看输出中的字段和文件名，修正后重新构建。

## 素材

Shader Shark 和 Babel Bat 的封面是为本站生成的像素插画。详情图取自 [Babel Bat 使用指南](https://sudo-bcli.github.io/babel-bat/)，对话为示例内容，译文由本机 Qwen 生成。

《夕阳》是从两段弹唱录音整理的钢琴小样，由 bcli 在 Mixcraft 8 Home Studio 中重新编辑。钢琴版和 8-bit 版使用同一份 70 BPM 的谱子，时长均为 94.13 秒。为减少浏览器切换音源时的定位误差，两版均以 44.1 kHz、224 kbps 固定码率导出 MP3（FFmpeg 参数为 `-c:a libmp3lame -b:a 224k -reservoir 0`）。修改乐谱时请同步导出两版，核对起拍、停顿和尾奏。《冒险启程》和《花》也是 bcli 的钢琴作品。三首钢琴试听版都从 OGG 转成 MP3，只做了整体增益调整。《海洋》和《探索小行星带》是用 GarageBand 制作的游戏配乐，试听版调整了响度和结尾淡出。音乐列表按 `works` 中的顺序显示，点击播放另一首会暂停正在播放的曲目。

Build Bay 的详情图是 [Build Bay](https://github.com/sudo-bcli/build-bay) 0.2.0 在 Windows 上的实机截图。News Rat 的封面和菜单截图取自 [News Rat 项目站](https://sudo-bcli.github.io/news-rat/)，Ref Raven 的界面截图取自 [Ref Raven 项目站](https://sudo-bcli.github.io/ref-raven/)。首页夜景和其余作品封面是为本站生成的像素插画。游戏详情使用 [Cat Street 原始截图](https://github.com/sudo-bcli/cat_street/blob/main/docs/screenshots/street.png)。字体 Jersey 10 和 Lucide 图标的授权文件随[网站](public/licenses.txt)一起发布。
