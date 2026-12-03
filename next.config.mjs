const isPages = process.env.GITHUB_PAGES === "true";
const repo = "danh-cho-em";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export so the site can be hosted on GitHub Pages (or any static host).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // GitHub project pages live under /<repo>/
  basePath: isPages ? `/${repo}` : "",
  env: { NEXT_PUBLIC_BASE_PATH: isPages ? `/${repo}` : "" },
  assetPrefix: isPages ? `/${repo}/` : undefined,
};

export default nextConfig;
