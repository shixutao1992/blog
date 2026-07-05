import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border)]">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-6 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.author.name}. 用 Next.js 与
          大量咖啡驱动。
        </p>
        <p className="flex gap-4">
          <a
            href={`https://github.com/${siteConfig.author.github}`}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-[var(--link)]"
          >
            GitHub
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="hover:text-[var(--link)]"
          >
            邮箱
          </a>
          <a href="/feed.xml" className="hover:text-[var(--link)]">
            订阅 RSS
          </a>
        </p>
      </div>
    </footer>
  );
}
