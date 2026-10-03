# jundahe.github.io

Junda He 的个人学术主页。基于 [academicpages](https://github.com/academicpages/academicpages.github.io)
模板（MIT，本身是 [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) 的学术向分支），
单页依次展示个人介绍、教育与学术经历、研究方向、动态、联系方式和 Selected Publications。顶部导航只在页内定位，
`/publications/` 和 `/cv/` 会跳转到主页相应位置，并保留论文或履历锚点。

## 本地预览

```bash
bundle install
bundle exec jekyll serve -l -H localhost
# 打开 http://localhost:4000
```

## 平时要改的就这几个地方

| 想改什么 | 改哪个文件 |
| --- | --- |
| 姓名、邮箱、各种档案链接 | `_config.yml` 里的 `author` 段 |
| 首页身份 | `_pages/about.md` 的 front matter（`hero_role`） |
| 首屏个人简介 | `_pages/about.md` 的正文 |
| 首页 News | `_data/news.yml`（新的放最上面，默认显示前 6 条，其余原地展开） |
| 完整研究方向（折叠内容） | `_data/research.yml` |
| 首页精选论文 | 在论文的 front matter 里加 `selected: true` |
| 论文条目 | `_publications/` 下每篇一个 Markdown 文件 |
| 学术背景（学历、奖项、专业服务、软件） | `_data/cv.yml`，`_includes/home/background.html` 负责排版 |
| 页面布局 | 首页 `_layouts/home.html`（各节在 `_includes/home/`），其他页面 `_layouts/page.html` |
| 论文配图、图号、原文页码及来源 | `_data/publication_figures.yml`；图片在 `images/publications/` |
| 论文条目的结构 | `_includes/pub-item.html` |
| 首页完整论文搜索 | `assets/js/pub-filter.js` |
| 顶部导航 | `_data/navigation.yml` |
| 配色和排版 | `_sass/_single-page.scss`（单页布局和配色），基础样式在 `_sass/_custom.scss` |
| 头像 | 默认不展示字母占位图；添加真实照片后将 `_config.yml` 的 `author.avatar` 改为对应文件名 |

教育时间线和荣誉卡片紧接个人介绍，专业服务与软件在同页展开；研究方向卡片链接到对应论文，图文论文列表位于页面最后，默认展示代表作。
页面使用白色背景、亮蓝主色、珊瑚橙和紫色点缀、清晰的无衬线标题；首屏的研究图形是装饰性 SVG，不是论文图。配置真实头像后会自动替换该研究图形卡片。
网站默认浅色显示（不跟随系统深色模式），访客可以用右上角按钮切换，见 `_includes/head/custom.html`。

## 加一篇论文

在 `_publications/` 下新建 `YYYY-MM-DD-短名字.md`：

```markdown
---
title: "论文标题"
collection: publications
category: first              # first（第一作者）/ collab（合作）/ preprints（预印本）
key: F8                      # CV 里的编号 [F#]/[C#]/[P#]；页内锚点，_data/research.yml 用它引用论文
venue_type: conference       # journal / conference / preprint
short: "短名字"               # 可省，展开研究方向后的标签文字；省略时显示 "会议 年份"
selected: true               # 可省，有则出现在首页的 Selected publications
permalink: /publication/2026-short-name
excerpt: "一两句话说清这篇在解决什么问题。"   # 可省
date: 2026-03-01             # 只用于排序（同一分类内倒序），页面上只显示年份
venue: "会议或期刊全称"
venue_short: "ICSE"          # 发表信息中的简称（全称保留在悬停提示中）
authors: "Junda He, Co Author, David Lo"   # 站主名字会自动加粗
paperurl: "https://doi.org/..."            # 出版社页面，可省
arxiv: "https://arxiv.org/abs/..."         # 可省
code: "https://github.com/..."             # 可省
award: "Distinguished Paper"               # 可省，有则显示成徽章
---

正文会渲染成这篇论文的独立页面，写点背景和主要结论。正文留空也可以：
列表里就不显示 Details 链接，标题直接指向 paperurl / arxiv；缺少两者但已收集原文配图时，使用已记录的源 PDF，并提供 Paper 链接。
```

`category` 的可选值和分组标题定义在 `_config.yml` 的 `publication_category`，
主页先显示 `selected: true` 的代表作，再在原地展开其他论文；两组分别按日期倒序。
搜索覆盖所有论文，输入时自动展开匹配项，清空后恢复此前的展开状态。
研究主线摘要在 `_includes/home/research.html`，完整研究方向仍来自 `_data/research.yml`。
页内深链接会自动展开所属的折叠区域，逻辑在 `assets/js/home.js`。
News 的 `paper` 字段记录论文 key，正文中的 `#key` 链接跳转到对应论文；`source` 保留核验来源，不在页面额外显示。录用月份未核实的消息只显示年份，不把论文排序日期当作录用日期。预印本不作为已录用论文报道。

## 部署

推到 `main` 就行，GitHub Pages 会自动构建（用户站点 `<用户名>.github.io` 默认走 Pages）。
`.github/workflows/jekyll-build.yml` 只是一道额外的构建校验，推错东西时能提前报警。

## 一个坑

`_sass/_custom.scss` 第一行的 `@charset "UTF-8";` 不能删。
GitHub Pages 用的还是 jekyll-sass-converter 1.x，底层 Ruby Sass 默认按 US-ASCII 读文件，
注释里有中文时会直接构建失败。

## 论文配图

每篇有公开原文的论文选取一张方法总览图、研究路线图或核心结果图。F6、C4 的原文没有编号图，使用原文表格并明确标记为 Table。
缩略图延迟加载，点击在页内对话框查看大图；关闭后返回原位置，Source 链接指向对应论文 PDF 的页码。
`_data/publication_figures.yml` 记录了图号、说明、源 PDF、页码、截取范围和源文件 SHA-256；图片保留原文颜色与内容，未重新绘制。
图像版权归原作者或相应权利人，不适用本仓库的代码许可证。

C11（LLM4PatchCorrect）暂未获取到可用公开全文，因此保留文字条目，待获得原文后补图。
