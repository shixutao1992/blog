import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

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

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group border-b border-[var(--border)] py-6">
      <Link href={`/posts/${post.slug}/`} className="block">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight transition group-hover:text-[var(--link)]">
            {post.title}
          </h2>
          <time className="shrink-0 text-sm text-[var(--muted)]">
            {formatDate(post.date)}
          </time>
        </div>
        {post.description && (
          <p className="mt-2 text-[var(--muted)]">{post.description}</p>
        )}
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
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
    </article>
  );
}
