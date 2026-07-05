import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-6xl font-bold tracking-tight">404</h1>
      <p className="mt-4 text-lg text-[var(--muted)]">
        这篇文章不存在，或者已经被作者归档了。
      </p>
      <Link
        href="/posts/"
        className="mt-8 rounded-md bg-[var(--accent)] px-4 py-2 text-sm text-white hover:opacity-90"
      >
        浏览全部文章
      </Link>
    </div>
  );
}
