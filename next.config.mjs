/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  eslint: {
    ignoreDuringBuilds: true,
  },
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      "/blog/**": ["./articles/**/*.md"],
      "/sitemap.xml": ["./articles/**/*.md"],
    },
  },
};

export default nextConfig;