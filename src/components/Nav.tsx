import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { SearchTrigger } from "./SearchTrigger";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-semibold tracking-tight text-[var(--foreground)] hover:text-[var(--link)]"
        >
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[var(--muted)] transition hover:text-[var(--link)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
