# jundahe.github.io

Junda He 的个人学术主页。基于 [academicpages](https://github.com/academicpages/academicpages.github.io)
模板（MIT，本身是 [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) 的学术向分支），
删掉了模板自带的演示内容，重排了论文列表的样式。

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
| 首页顶部大标题区（身份、一句话介绍、单位、导师、头像旁的两个小标签） | `_pages/about.md` 的 front matter（`hero_*`） |
| 首页 About 正文 | `_pages/about.md` 的正文 |
| 首页 News | `_data/news.yml`（新的放最上面，首页显示前 6 条） |
| 首页研究方向卡片 | `_data/research.yml` |
| 首页精选论文 | 在论文的 front matter 里加 `selected: true` |
| 论文条目 | `_publications/` 下每篇一个 Markdown 文件 |
| CV（学历、经费、奖项、报告、教学、服务、经历、软件） | `_data/cv.yml`，`_pages/cv.md` 只负责排版 |
| 页面布局 | 首页 `_layouts/home.html`（各节在 `_includes/home/`），其他页面 `_layouts/page.html` |
| 论文条目的样式（首页、论文页、CV 共用） | `_includes/pub-item.html` |
| 论文页的筛选 / 搜索 | `assets/js/pub-filter.js` |
| 顶部导航 | `_data/navigation.yml` |
| 配色和排版 | `_sass/_custom.scss`（浅色/深色两套颜色变量都在文件开头） |
| 头像 | 覆盖 `images/profile.svg`，或换成 jpg 后同步改 `_config.yml` 的 `author.avatar` |

网站默认浅色显示（不跟随系统深色模式），访客可以用右上角按钮切换，见 `_includes/head/custom.html`。

## 加一篇论文

在 `_publications/` 下新建 `YYYY-MM-DD-短名字.md`：

```markdown
---
title: "论文标题"
collection: publications
category: first              # first（第一作者）/ collab（合作）/ preprints（预印本）
key: F8                      # CV 里的编号 [F#]/[C#]/[P#]；CV 页会显示，_data/research.yml 用它引用论文
venue_type: conference       # journal / conference / preprint，决定徽章颜色
short: "短名字"               # 可省，首页研究卡片上的标签文字；省略时显示 "会议 年份"
selected: true               # 可省，有则出现在首页的 Selected publications
permalink: /publication/2026-short-name
excerpt: "一两句话说清这篇在解决什么问题。"   # 可省
date: 2026-03-01             # 只用于排序（同一分类内倒序），页面上只显示年份
venue: "会议或期刊全称"
venue_short: "ICSE"          # 徽章上的简称
authors: "Junda He, Co Author, David Lo"   # 站主名字会自动加粗
paperurl: "https://doi.org/..."            # 出版社页面，可省
arxiv: "https://arxiv.org/abs/..."         # 可省
code: "https://github.com/..."             # 可省
award: "Distinguished Paper"               # 可省，有则显示成徽章
---

正文会渲染成这篇论文的独立页面，写点背景和主要结论。正文留空也可以：
列表里就不显示 Details 链接，标题直接指向 paperurl / arxiv。
```

`category` 的可选值和分组标题定义在 `_config.yml` 的 `publication_category`，
论文列表页 `_pages/publications.html` 和 CV 页按那个顺序分组。

## 部署

推到 `main` 就行，GitHub Pages 会自动构建（用户站点 `<用户名>.github.io` 默认走 Pages）。
`.github/workflows/jekyll-build.yml` 只是一道额外的构建校验，推错东西时能提前报警。

## 一个坑

`_sass/_custom.scss` 第一行的 `@charset "UTF-8";` 不能删。
GitHub Pages 用的还是 jekyll-sass-converter 1.x，底层 Ruby Sass 默认按 US-ASCII 读文件，
注释里有中文时会直接构建失败。
