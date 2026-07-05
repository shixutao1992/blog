import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "关于",
  description: `关于 ${siteConfig.author.name}`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">关于</h1>
      <div className="prose prose-zinc dark:prose-invert mt-6 max-w-none">
        <p>
          你好，我是 <strong>{siteConfig.author.name}</strong>。
          {siteConfig.description}
        </p>
        <p>
          这个站由我自己维护，主要写一些关于 AI 工程、推理优化、模型评测、
          工具链相关的内容。文章用 MDX 写成，构建期高亮代码、零运行时负担。
        </p>
        <p>
          想联系可以发邮件到{" "}
          <a href={`mailto:${siteConfig.author.email}`}>
            {siteConfig.author.email}
          </a>
          ，或者在 GitHub 上找我（用户名{" "}
          <code>{siteConfig.author.github}</code>）。
        </p>
        <h2>技术栈</h2>
        <ul>
          <li>Next.js（App Router）</li>
          <li>TypeScript + Tailwind CSS</li>
          <li>rehype-pretty-code（构建时语法高亮）</li>
          <li>Pagefind（静态全文搜索）</li>
          <li>Vercel 部署（或者 Cloudflare Pages）</li>
        </ul>
      </div>
    </div>
  );
}
