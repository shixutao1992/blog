# Agent Instructions — Chatter Codex Blog

This is a personal technical blog. Treat it as a **content site**, not a SaaS dashboard.

## Stack

- **Next.js 16** App Router · TypeScript strict
- **MDX** via filesystem reads in `src/lib/posts.ts` (no `@next/mdx`)
- **rehype-pretty-code** (Shiki) for build-time syntax highlighting
- **Tailwind CSS v4** via `@tailwindcss/postcss` + `@tailwindcss/typography` for `prose`
- **Pagefind** for static full-text search (index built in `postbuild.mjs`)
- **Giscus** (planned V2) for comments via GitHub Discussions

## Key conventions

- Posts live in `content/posts/*.mdx` with YAML frontmatter (`title`, `description`, `date`, `tags[]`, optional `draft`).
- Frontmatter `draft: true` hides a post from production; still visible in `dev`.
- All pages are statically generated; the post detail page uses `generateStaticParams` over every `.mdx` file in `content/posts`.
- `trailingSlash: true` in `next.config.ts` — keep all internal links ending with `/`.
- Site config lives in `src/lib/site.ts` (name, url, author, nav, Giscus config). Change there, not in individual pages.
- Do not introduce a database, API routes, or server actions — this site must remain deployable to a static host.

## Patterns

- To add a post type or frontmatter field: edit `src/lib/posts.ts` (`PostFrontmatter`), then update callers; never change `gray-matter` parsing shape silently.
- Tag pages are pre-generated via `generateStaticParams` against `getAllTags()`.
- New top-level nav items go in `src/lib/site.ts` `nav` array — don't hardcode nav in `Nav.tsx`.
- Search UI lives at `src/components/SearchDialog.tsx` and is loaded via `dynamic(..., { ssr: false })`. Pagefind reads from `public/pagefind/*.pf_meta` and friends emitted by `scripts/postbuild.mjs`.
- RSS at `/feed.xml`; sitemap at `/sitemap.xml` from `src/app/sitemap.ts`.
- `metadata` in each page uses the `Metadata` API; `metadataBase` comes from `siteConfig.url`.

## Build & verify

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # eslint (excludes node_modules .d.ts noise on Windows/CJK paths)
npm run build        # next build + pagefind indexing
```

A passing build must show:
- `✓ Compiled successfully`
- `Generating static pages` with counts for `/`, `/posts`, `/posts/[slug]`, `/tags`, `/tags/[tag]`, `/about`, `/feed.xml`, `/sitemap.xml`, `/robots.txt`
- `public/pagefind/` populated with `index/`, `fragment/`, `wasm/`, `pagefind.js`, `pagefind-ui.css`

## Do not

- Do not add Server Actions, Route Handlers, or `cookies()`/`headers()` reads. Static export only.
- Do not introduce a database driver (no Prisma, Drizzle, sqlite, postgres). It must stay deployable to Vercel/Cloudflare Pages free tier.
- Do not add client-side state libraries. The only client component is the search dialog.
- Do not change `trailingSlash` to `false` without also updating every `Link href=...` and `PostCard`.
- Do not switch off `pagefind` for hero search — the search experience is the primary filter across N posts.
- Do not modify `eslint.config.mjs`'s `globalIgnores` block. Next 16's bundled `.d.ts` files produce spurious type errors under Windows + non-ASCII paths; tsc with `skipLibCheck` already covers real type errors.

## Known platform gotcha

The project lives at a path containing CJK characters (`E:\hermes项目\博客\blog`). This works but can produce odd path-encoded errors in dev server logs. If debugging a weird path error, first verify with `git status` from the actual `cwd`.
