"use client";

import dynamic from "next/dynamic";

// Pagefind 必须 dynamic import（它要访问 window、注入自身 CSS）
// 使用 ssr: false 时按钮在首次 HTML 里不渲染是预期行为，hydration 后出现
// Pagefind 索引缺失时按钮仍显示，只是搜索无结果
const SearchDialog = dynamic(
  () => import("./SearchDialog").then((m) => m.SearchDialog),
  {
    ssr: false,
    loading: () => (
      <button
        type="button"
        className="flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]"
        aria-label="搜索文章"
      >
        <span>🔍</span>
        <span>搜索</span>
      </button>
    ),
  },
);

export function SearchTrigger() {
  return <SearchDialog />;
}
