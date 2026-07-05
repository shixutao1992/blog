import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

// 路由参数（Next 15+ 起 params 是个 Promise，要 await）
type Props = {
  params: Promise<{ slug: string }>;
};

// 在构建期为每个 .mdx 文件预渲染一个静态页
export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  const url = `${siteConfig.url}/posts/${slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // 文章 HTML 已经在 lib/posts.ts 里用 rehype-pretty-code 构建时高亮过
  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">{post.title}</h1>
        {post.description && (
          <p className="mt-3 text-lg text-[var(--muted)]">
            {post.description}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{post.readingTime}</span>
          {post.tags && post.tags.length > 0 && (
            <span className="flex gap-2">
              {post.tags.map((t) => (
                <Link
                  key={t}
                  href={`/tags/${encodeURIComponent(t)}/`}
                  className="rounded-full border border-[var(--border)] px-2 py-0.5 hover:border-[var(--link)] hover:text-[var(--link)]"
                >
                  #{t}
                </Link>
              ))}
            </span>
          )}
        </div>
      </header>

      <div
        className="prose prose-zinc dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      <hr className="my-12 border-[var(--border)]" />

      <footer className="text-sm text-[var(--muted)]">
        <Link href="/posts/" className="hover:text-[var(--link)]">
          ← 回到全部文章
        </Link>
      </footer>
    </article>
  );
}
