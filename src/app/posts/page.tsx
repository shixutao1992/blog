import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";

export const metadata = {
  title: "全部文章",
  description: "所有文章索引，按发布时间倒序。",
};

export default async function PostsPage() {
  const posts = await getAllPosts();

  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      <header className="py-12">
        <h1 className="text-3xl font-bold tracking-tight">全部文章</h1>
        <p className="mt-2 text-[var(--muted)]">共 {posts.length} 篇</p>
      </header>
      <section>
        {posts.length === 0 ? (
          <p className="py-12 text-center text-[var(--muted)]">
            还没有文章。
          </p>
        ) : (
          <div>
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
