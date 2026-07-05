import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import { getAllTags, getPostsByTag } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map(({ tag }) => ({ tag: encodeURIComponent(tag) }));
}

export async function generateMetadata({ params }: Props) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return { title: `#${decoded}`, description: `关于 ${decoded} 的文章` };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const posts = await getPostsByTag(decoded);
  if (posts.length === 0) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <header className="mb-2">
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-[var(--link)]">#</span>
          {decoded}
        </h1>
        <p className="mt-2 text-[var(--muted)]">
          {posts.length} 篇文章
        </p>
      </header>
      <section>
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </section>
    </div>
  );
}
