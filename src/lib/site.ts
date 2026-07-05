/**
 * 站点全局配置——只在这里改一处就好
 *  - 站点名 / 描述 / 域名
 *  - 顶部导航项
 *  - 作者信息（GitHub、邮箱）
 *  - Giscus 评论预留配置（开评论时填）
 */
export const siteConfig = {
  name: "Chatter Codex",
  shortName: "Chatter",
  description: "面向 AI 技术从业者的个人博客 — 推理工程、模型评测、工具链。",
  // 域名 + 末尾必须保留 `/`，下游拼接 URL 会依赖这个斜杠
  url: "https://chatter-codex.example.com/",
  locale: "zh-CN",
  author: {
    name: "Chatter",
    // GitHub 用户名——用于底栏社交链接
    github: "your-github-username",
    // 邮箱——用于底栏联系链接
    email: "you@example.com",
  },
  nav: [
    { href: "/", label: "首页" },
    { href: "/posts/", label: "文章" },
    { href: "/tags/", label: "标签" },
    { href: "/about/", label: "关于" },
  ],
  // Giscus 评论配置——开评论时填
  // 1) 准备一个专用的 GitHub Discussions 仓库
  // 2) 打开 https://giscus.app/zh-CN，按向导拿到 repoId / categoryId
  // 3) 把下面的值填上并把 enabled 设为 true
  // 4) 在 src/app/posts/[slug]/page.tsx 的页脚上方挂 <Comments />
  giscus: {
    enabled: false,
    repo: "your-github-username/your-blog-discussions",
    repoId: "",
    category: "General",
    categoryId: "",
  },
};

export type SiteConfig = typeof siteConfig;
