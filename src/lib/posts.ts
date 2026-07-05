import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { unified } from "unified";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";

/** 文章 frontmatter 字段约定 */
export type PostFrontmatter = {
  /** 文章标题 */
  title: string;
  /** 摘要，会用于列表、卡片、SEO description */
  description?: string;
  /** 发布日期，ISO 字符串（推荐形如 2026-07-05） */
  date: string;
  /** 标签数组 */
  tags?: string[];
  /** 是否草稿——生产环境会被过滤掉 */
  draft?: boolean;
};

/** 列表卡片需要的元数据（不含 HTML） */
export type PostMeta = PostFrontmatter & {
  /** 由文件名推导出的 URL slug */
  slug: string;
  /** 估算阅读时长，形如 "2 min read" */
  readingTime: string;
};

/** 文章详情，包含已渲染好的高亮 HTML */
export type Post = PostMeta & {
  /** 构建期通过 rehype-pretty-code 渲染好的 HTML 字符串 */
  html: string;
};

// 约定所有 MDX 都放在 <仓库根>/content/posts 下
const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** 列出 posts 目录下所有 .md / .mdx 文件名 */
function listMdxFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
}

/** 由文件名去掉扩展名得到 slug */
function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, "");
}

/**
 * 用 unified 把 Markdown 渲染成高亮过的 HTML
 *  - GFM（表格、任务列表）
 *  - rehype-slug 给标题加 id
 *  - rehype-autolink-headings 把标题包成锚点链接
 *  - rehype-pretty-code 用 Shiki 构建期高亮代码（双主题：github-light / github-dark-dimmed）
 */
async function renderMarkdownToHtml(raw: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "wrap",
      properties: { className: "heading-anchor" },
    })
    .use(rehypePrettyCode, {
      theme: { light: "github-light", dark: "github-dark-dimmed" },
      keepBackground: false,
      defaultLang: "plaintext",
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(raw);
  return String(file);
}

/** 读指定 slug 的全文+ frontmatter，若不存在返回 null；草稿在生产环境被过滤 */
async function loadPost(slug: string): Promise<Post | null> {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const altPath = path.join(POSTS_DIR, `${slug}.md`);
  const finalPath = fs.existsSync(filePath)
    ? filePath
    : fs.existsSync(altPath)
      ? altPath
      : null;
  if (!finalPath) return null;

  const raw = fs.readFileSync(finalPath, "utf8");
  const { data, content } = matter(raw);

  // 草稿文章不发布（dev 环境仍可见，方便本地预览）
  if (data.draft && process.env.NODE_ENV === "production") return null;

  const frontmatter = data as PostFrontmatter;
  const rt = readingTime(content);
  const html = await renderMarkdownToHtml(content);

  return {
    ...frontmatter,
    slug,
    readingTime: rt.text,
    html,
  };
}

/** 取得所有文章的列表元数据（按发布日期倒序）；已过滤生产草稿 */
export async function getAllPosts(): Promise<PostMeta[]> {
  const files = listMdxFiles();
  const metas: PostMeta[] = [];
  for (const f of files) {
    const slug = slugFromFilename(f);
    const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf8");
    const { data, content } = matter(raw);
    if (data.draft && process.env.NODE_ENV === "production") continue;
    const rt = readingTime(content);
    metas.push({
      ...(data as PostFrontmatter),
      slug,
      readingTime: rt.text,
    });
  }
  // 按发布日期倒序
  metas.sort((a, b) => (a.date < b.date ? 1 : -1));
  return metas;
}

/** 按 slug 读取完整文章（含已渲染 HTML）；不存在或生产草稿则返回 null */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  return loadPost(slug);
}

/** 取得所有文章的 slug——用于 generateStaticParams */
export async function getAllSlugs(): Promise<string[]> {
  const files = listMdxFiles();
  // 这里不过滤草稿，让 Next 把它们也预渲染成 HTML；
  // 真正的访问会被 loadPost() 的 draft 判断拦下，命中 notFound()
  return files.map(slugFromFilename);
}

/** 统计所有标签 + 出现次数，按出现次数降序 */
export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const posts = await getAllPosts();
  const map = new Map<string, number>();
  for (const p of posts) {
    for (const t of p.tags ?? []) {
      map.set(t, (map.get(t) ?? 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

/** 按标签筛文章（精确匹配） */
export async function getPostsByTag(tag: string): Promise<PostMeta[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => (p.tags ?? []).includes(tag));
}
