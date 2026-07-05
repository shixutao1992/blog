import Link from "next/link";
import { getAllTags, getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "标签",
  description: "按标签浏览文章。",
};

export default async function TagsPage() {
  const [tags, posts] = await Promise.all([getAllTags(), getAllPosts()]);

  // 这里目前没用上 posts 列表数据，但保留以便后面做"标签 → 显示该标签所有文章"
  // 这种小卡片式聚合。现在的 UI 只列出名字 + 数量。
  const byTag = new Map<string, typeof posts>();
  for (const p of posts) {
    for (const t of p.tags ?? []) {
      if (!byTag.has(t)) byTag.set(t, []);
      byTag.get(t)!.push(p);
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">标签</h1>
      {tags.length === 0 ? (
        <p className="mt-6 text-[var(--muted)]">还没有标签。</p>
      ) : (
        <div className="mt-8 flex flex-wrap gap-3">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}/`}
              className="rounded-full border border-[var(--border)] px-3 py-1 text-sm hover:border-[var(--link)] hover:text-[var(--link)]"
            >
              #{tag} <span className="ml-1 text-[var(--muted)]">({count})</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
