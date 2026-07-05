# Chatter Codex

> 一个面向 AI 技术从业者的个人博客，使用 **Next.js 16（App Router） + MDX + Tailwind CSS v4 + rehype-pretty-code + Pagefind**。

## 快速开始

```bash
npm install
npm run dev          # 本地开发 http://localhost:3000
npm run build        # 构建静态站点（末尾会自动跑 Pagefind 索引）
npm run typecheck    # 类型检查
npm run lint         # 代码检查
```

## 写一篇文章

在 `content/posts/<slug>.mdx` 里新建一个文件：

```mdx
---
title: 文章标题
description: 摘要，搜索和社交分享用
date: 2026-07-05
tags: ["llm", "tools"]
---

正文用 Markdown / MDX 写。代码块指定语言即可高亮：

\`\`\`ts title="示例.ts"
const x: number = 1;
\`\`\`
```

发完保存即可——`npm run dev` 会立即看到，部署一次后会出现在搜索和 RSS 里。

## 部署到 Vercel

1. 把这个目录推到 GitHub
2. 到 Vercel 选 "Import Project" → 选择这个 repo
3. 保持默认设置即可（自动识别为 Next.js）
4. 第一次部署完成后到 Project Settings 把 `NEXT_PUBLIC_SITE_URL` 改成真域名

## 部署到 Cloudflare Pages

1. Pages → Create → Direct Upload 或 Git
2. Build command: `npm run build`
3. Build output: `.next`
4. Environment variables: `NODE_VERSION=20`（Cloudflare 默认 18，构建会失败）

## 目录结构

```
content/posts/         # 所有文章
src/app/               # Next.js App Router
  ├─ page.tsx          # 首页
  ├─ posts/            # /posts 列表、/posts/[slug] 详情
  ├─ tags/             # /tags 列表、/tags/[tag] 标签详情
  ├─ about/            # 关于
  ├─ feed.xml/         # RSS feed
  ├─ sitemap.ts        # sitemap.xml
  └─ robots.ts         # robots.txt
src/components/        # 公共组件：Nav、Footer、PostCard、SearchDialog...
src/lib/               # 站点配置、posts 解析
public/pagefind/       # 构建后自动生成的搜索索引
```

## 后续路线

| 阶段 | 加什么 |
| --- | --- |
| V1（现在） | 内容 + 列表 + 详情 + 标签 + 搜索 + RSS + SEO |
| V2 | Giscus 评论（基于 GitHub Discussions） |
| V3 | 暗色主题切换、Newsletter、KaTeX 公式、代码复制按钮 |
| V4 | View Transitions、ISR 增量构建（如换成 Cloudflare 改造） |

## License

默认 MIT。如要换 License 在 LICENSE 文件里改。
