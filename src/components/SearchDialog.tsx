"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type PagefindResult = {
  url: string;
  meta: { title: string };
  excerpt: string;
};

type PagefindAPI = {
  search: (q: string) => Promise<{
    results: Array<{ id: string; data: () => Promise<PagefindResult> }>;
  }>;
};

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PagefindResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Cmd+K / Ctrl+K 打开，Esc 关闭
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // 打开时：让输入框拿到焦点 + 加载 Pagefind（仅一次）
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      import(/* @vite-ignore */ "/pagefind/pagefind.js" as string).catch(
        () => null,
      );
    }
  }, [open]);

  // 输入有变化时——debounce 后调用 Pagefind 检索
  useEffect(() => {
    if (!query.trim()) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const pf = (window as { pagefind?: PagefindAPI }).pagefind;
        if (!pf) return;
        const search = await pf.search(query);
        if (cancelled) return;
        const top = (search?.results ?? []).slice(0, 8);
        const detailed = await Promise.all(
          top.map((r: { id: string; data: () => Promise<PagefindResult> }) =>
            r.data(),
          ),
        );
        if (!cancelled) setResults(detailed);
      } catch {
        // 静默吞错：搜索失败不影响 UI
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query]);

  // 空查询时展示空列表——派生而不是 effect set（避免 cascading renders）
  const visibleResults = useMemo(
    () => (query.trim() ? results : []),
    [query, results],
  );
  const showLoading = loading && query.trim().length > 0;
  const showEmpty =
    query.trim().length > 0 && !loading && visibleResults.length === 0;

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)] hover:border-[var(--link)] hover:text-[var(--link)]"
        aria-label="搜索文章（Ctrl+K）"
      >
        <span>🔍</span>
        <span>搜索</span>
        <kbd className="rounded bg-[var(--code-bg)] px-1 text-[10px]">Ctrl + K</kbd>
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-24"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-lg border border-[var(--border)] bg-[var(--background)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[var(--border)] px-4 py-3">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文章（标题/正文/标签）…"
            className="w-full bg-transparent text-base outline-none placeholder:text-[var(--muted)]"
          />
        </div>
        <div className="max-h-80 overflow-y-auto px-2 py-2 text-sm">
          {!query && (
            <p className="px-3 py-6 text-center text-[var(--muted)]">
              输入关键词开始搜索
            </p>
          )}
          {showLoading && (
            <p className="px-3 py-6 text-center text-[var(--muted)]">搜索中…</p>
          )}
          {showEmpty && (
            <p className="px-3 py-6 text-center text-[var(--muted)]">
              没有匹配的文章
            </p>
          )}
          {visibleResults.map((r) => (
            <Link
              key={r.url}
              href={r.url}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 hover:bg-[var(--code-bg)]"
            >
              <div className="font-medium">{r.meta?.title}</div>
              <div
                className="mt-1 text-xs text-[var(--muted)]"
                dangerouslySetInnerHTML={{ __html: r.excerpt }}
              />
            </Link>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 text-xs text-[var(--muted)]">
          <span>
            <kbd className="rounded bg-[var(--code-bg)] px-1">Esc</kbd> 关闭
          </span>
          <span>由 Pagefind 提供</span>
        </div>
      </div>
    </div>
  );
}
