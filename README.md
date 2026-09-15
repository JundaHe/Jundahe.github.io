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
| 姓名、邮箱、各种档案链接、侧边栏简介 | `_config.yml` 里的 `author` 段 |
| 首页正文（自我介绍、研究方向、精选论文） | `_pages/about.md` |
| 论文条目 | `_publications/` 下每篇一个 Markdown 文件 |
| CV（学历、经历、服务） | `_pages/cv.md` |
| 顶部导航 | `_data/navigation.yml` |
| 配色和排版 | `_sass/_custom.scss` |
| 头像 | 覆盖 `images/profile.svg`，或换成 jpg 后同步改 `_config.yml` 的 `author.avatar` |

## 加一篇论文

在 `_publications/` 下新建 `YYYY-MM-DD-短名字.md`：

```markdown
---
title: "论文标题"
collection: publications
category: conferences        # manuscripts（期刊）/ conferences（会议）/ preprints（预印本）
permalink: /publication/2026-short-name
excerpt: "一两句话说清这篇在解决什么问题。"
date: 2026-03-01             # 决定排序，同一分类内按日期倒序
venue: "会议或期刊全称"
venue_short: "ICSE"
authors: "Junda He, Co Author, David Lo"   # 站主名字会自动加粗
paperurl: "https://doi.org/..."            # 出版社页面，可省
arxiv: "https://arxiv.org/abs/..."         # 可省
code: "https://github.com/..."             # 可省
award: "Distinguished Paper"               # 可省，有则显示成徽章
---

正文会渲染成这篇论文的独立页面，写点背景和主要结论。
```

`category` 的可选值和分组标题定义在 `_config.yml` 的 `publication_category`，
论文列表页 `_pages/publications.html` 按那个顺序分组。

## 部署

推到 `main` 就行，GitHub Pages 会自动构建（用户站点 `<用户名>.github.io` 默认走 Pages）。
`.github/workflows/jekyll-build.yml` 只是一道额外的构建校验，推错东西时能提前报警。

## 一个坑

`_sass/_custom.scss` 第一行的 `@charset "UTF-8";` 不能删。
GitHub Pages 用的还是 jekyll-sass-converter 1.x，底层 Ruby Sass 默认按 US-ASCII 读文件，
注释里有中文时会直接构建失败。
