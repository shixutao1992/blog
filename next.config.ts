import type { NextConfig } from "next";

/**
 * Next.js 配置
 *  - 允许 app/ 下放 .mdx 作为路由（如未来需要将单篇文章改成自带路由）
 *  - trailingSlash 开启：让静态托管（含 GitHub Pages、Vercel 静态出口）的 URL 更稳
 *  - images.remotePatterns：按需添加允许的外部图床域名
 */
const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  trailingSlash: true,
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
