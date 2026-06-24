# 落地页第一版

独立全栈开发者承接面落地页，技术栈：Astro 静态站 + Vercel 部署 + Formspree 表单。

## 本地开发

```bash
cd 获客运营/landing-page
npm install
npm run dev      # 本地预览 http://localhost:4321
```

## 构建

```bash
npm run build    # 产物在 dist/
npm run preview  # 预览构建结果
```

## 部署到 Vercel

1. 把整个 `landing-page` 目录推到 GitHub 仓库
2. 在 Vercel 导入该仓库，框架选 Astro，自动识别
3. 部署后绑定自定义域名

## 老板怎么改内容

### 改服务、定位、联系方式等
编辑 `src/data/site.ts`，改完 push 即自动部署。

### 加案例
在 `src/content/cases/` 下新建 `.md` 文件，格式参考现有案例：

```markdown
---
title: 案例名
order: 4
tags: ["标签1", "标签2"]
summary: 一句话摘要
hasScreenshot: false
---

## 我做了什么
...
## 技术栈
...
## 成果
...
```

`hasScreenshot: true` 时，把截图放到 `public/cases/文件名.png`（文件名和 .md 同名）。

### 换微信二维码
把二维码图片命名为 `wechat-qr.png` 放到 `public/` 目录，覆盖占位文件。

### 启用询盘表单
1. 去 [formspree.io](https://formspree.io) 注册，新建一个表单
2. 拿到表单 endpoint（形如 `https://formspree.io/f/xxxxxxx`）
3. 编辑 `src/data/site.ts`，把 `formSpreeEndpoint` 替换为你的地址

## 目录结构

```
landing-page/
├── public/                  # 静态资源（二维码、案例截图）
│   └── wechat-qr.png
├── src/
│   ├── components/          # （预留）
│   ├── content/
│   │   ├── config.ts        # 案例 schema 定义
│   │   └── cases/           # 案例 Markdown，加案例加 .md 即可
│   ├── data/
│   │   └── site.ts          # ★ 老板改这里：服务、定位、联系方式
│   ├── layouts/
│   │   └── Layout.astro     # 页面骨架
│   ├── pages/
│   │   └── index.astro      # 主页面
│   └── styles/
│       └── global.css       # 样式
├── astro.config.mjs
├── package.json
└── README.md
```
