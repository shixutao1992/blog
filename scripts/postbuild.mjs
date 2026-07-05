#!/usr/bin/env node
/**
 * Next.js 构建完成后，跑 Pagefind 给预渲染好的 HTML 建索引。
 *  - 源目录：.next/server/app（Next 静态渲染的产物都在这里）
 *  - 产物目录：public/pagefind（Pagefind 全部静态资源；前端 SearchDialog 会加载）
 *
 * 注意：
 *  - 仅当 .next/server/app 存在时才有意义（dev 不跑这个脚本）
 *  - 索引生成失败不应该让 build 失败——搜不到但内容仍然能访问
 */
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const sitePath = path.join(root, ".next", "server", "app");
const outPath = path.join(root, "public", "pagefind");

if (!existsSync(sitePath)) {
  console.error("[postbuild] .next/server/app 不存在，跳过 Pagefind 索引");
  process.exit(0);
}

try {
  execSync(
    `npx pagefind --site "${sitePath}" --output-path "${outPath}"`,
    { stdio: "inherit", cwd: root },
  );
  console.log("[postbuild] Pagefind 索引已写入 public/pagefind");
} catch (err) {
  // 索引失败不应该让 build 失败
  console.warn("[postbuild] Pagefind 索引失败（不影响站点运行）：", err.message);
}
