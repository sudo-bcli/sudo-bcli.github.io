# Benjamin Lee · sudo-bcli

中英文个人主页，使用 React、TypeScript 和 Vite 构建。网站源码在 `source`，`main` 保存 GitHub Pages 的发布文件。

## 在线编辑

打开页脚的「编辑本站」，任选一种方式。

- **中文表单**　用 GitHub 登录 [Pages CMS](https://app.pagescms.org/github/sudo-bcli/sudo-bcli.github.io/source/file/portfolio)。首次使用按[官方指引](https://pagescms.org/docs/quick-start/)安装 GitHub App，可仅授权 `sudo-bcli.github.io`。选中 `source` 分支，打开「个人主页」，修改个人资料、作品或论文后保存。表单配置保存在 [.pages.yml](.pages.yml)。
- **GitHub 网页编辑**　用有写权限的账号直接[修改 content.json](https://github.com/sudo-bcli/sudo-bcli.github.io/edit/source/src/data/content.json)，不需要额外授权。新增文件时先上传到 [public/media](https://github.com/sudo-bcli/sudo-bcli.github.io/tree/source/public/media)，再填对应路径。

保存到 `source` 会触发原有的[发布工作流](.github/workflows/deploy.yml)。在 [Actions](https://github.com/sudo-bcli/sudo-bcli.github.io/actions) 查看构建和部署结果，再到[主页](https://sudo-bcli.github.io/)检查改动。发布会覆盖 `main` 的构建产物，请勿在那里手改内容。网站和仓库均公开，请只上传可以公开的文件。

## 内容怎么填

[内容文件](src/data/content.json)里的英文补充字段以 `En` 结尾，留空时显示中文。文字支持分段，表单中直接换行，JSON 中用 `\n\n`。图片、音频和 PDF 可用完整 HTTPS 地址，或用 `/media/文件名` 引用仓库中的文件。

- `profile` 管理名字、账号、首页短句、自我介绍、GitHub 和留言链接。
- `works` 数组决定展示顺序。每件作品的 `type` 选择 `software`、`music` 或 `game`。`id` 使用小写英文字母、数字和短横线，发布后尽量不要修改，避免旧链接失效。
- `title` 填作品原名，`titleEn` 可填英文名。英文界面的作品卡片、详情页和播放器都会使用英文名，留空时沿用原名。
- `cover` 为卡片封面，建议宽高比 16∶9。`image` 是详情页的真实截图，省略时显示封面。首页播放器选取第一首有 `audio` 的音乐，曲名后显示 `artist` 署名。单一音源会显示首个标签。音乐作品默认署名为 `bcli`。若要更改署名，在 `artist` 中填写名字即可。没有音频时播放器自动隐藏。只收录本人确认可公开展示的曲目和署名。
- 如果钢琴曲另有时间轴相同的 8-bit 版，填写 `audio8bit` 即可启用切换。首页、音乐列表和详情页默认选钢琴。切换会保留播放位置，不会自动开始播放暂停中的曲子。
- `summary` 用一句话说清作品，`description` 可写玩法、用途或创作背景。`url` 指向试玩、下载或产品页，`repo` 指向源码。`docs` 是可选的项目文档网址。各项目的 GitHub Pages 上线并确认可访问后，填入完整 HTTPS 地址即可显示「项目文档」按钮，原有下载、试玩和源码入口会保留。
- `papers` 现在为空。每篇填写 `title`、`authors`、`venue`、`year`（文本）和 `url`（论文页面或 DOI 链接）。可选填 `abstract`、`abstractEn`、`pdf` 和 `code`。按希望展示的顺序排列。
- 博客文章保存在 [src/data/posts.ts](src/data/posts.ts)。新增博客地址时也应更新 [静态入口](scripts/pages.mjs)。

## 本地开发

使用 Node.js 22.12+ 和 npm，在项目目录运行以下命令。

```sh
npm ci
npm run dev
```

`npm run lint` 检查代码。`npm run build` 校验内容、检查类型并为各页面生成静态入口，方便在 GitHub Pages 直接打开详情链接。`npm run preview` 在本地查看构建结果。若校验失败，查看输出中的字段和文件名，修正后重新构建。

## 素材

《夕阳》是从两段弹唱录音整理的钢琴小样，由 bcli 在 Mixcraft 8 Home Studio 中重新编辑。钢琴版和 8-bit 版使用同一份 70 BPM 的谱子，时长均为 94.13 秒。为减少浏览器切换音源时的定位误差，两版均以 44.1 kHz、224 kbps 固定码率导出 MP3（FFmpeg 参数为 `-c:a libmp3lame -b:a 224k -reservoir 0`）。修改乐谱时请同步导出两版，核对起拍、停顿和尾奏。《冒险启程》和《花》也是 bcli 的钢琴作品。三首钢琴试听版都从 OGG 转成 MP3，只做了整体增益调整。《海洋》和《探索小行星带》是用 GarageBand 制作的游戏配乐，试听版调整了响度和结尾淡出。音乐列表按 `works` 中的顺序显示，点击播放另一首会暂停正在播放的曲目。

NewsRat 的封面和菜单截图取自 [NewsRat 项目站](https://sudo-bcli.github.io/news-rat/)，Ref Raven 的界面截图取自 [Ref Raven 项目站](https://sudo-bcli.github.io/ref-raven/)。首页夜景和其余作品封面是为本站生成的像素插画。游戏详情使用 [Cat Street 原始截图](https://github.com/sudo-bcli/cat_street/blob/main/docs/screenshots/street.png)。字体 Jersey 10 和 Lucide 图标的授权文件随[网站](public/licenses.txt)一起发布。
