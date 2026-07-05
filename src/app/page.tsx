import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { siteConfig } from "@/lib/site";

export default async function HomePage() {
  const posts = await getAllPosts();
  const recent = posts.slice(0, 5);

  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      <section className="py-16">
        <h1 className="text-4xl font-bold tracking-tight">{siteConfig.name}</h1>
        <p className="mt-3 max-w-prose text-lg text-[var(--muted)]">
          {siteConfig.description}
        </p>
      </section>

      <section>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">最新文章</h2>
          {posts.length > 5 && (
            <Link
              href="/posts/"
              className="text-sm text-[var(--link)] hover:underline"
            >
              全部文章 →
            </Link>
          )}
        </div>
        {recent.length === 0 ? (
          <p className="py-12 text-center text-[var(--muted)]">
            还没有文章。在 <code>content/posts/</code> 下新建一个{" "}
            <code>.mdx</code> 文件开始写。
          </p>
        ) : (
          <div>
            {recent.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
