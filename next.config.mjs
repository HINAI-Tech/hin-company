import { buildBlog, watchBlog } from "./scripts/build-blog.mjs"

// Artikel di content/blog dibaca ulang setiap `dev` dan `build`.
buildBlog()
if (process.env.NODE_ENV === "development") watchBlog()

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // HINCRM berganti nama menjadi HINOS: alamat lama tetap sampai ke halaman baru.
  async redirects() {
    return [{ source: "/products/hincrm/:path*", destination: "/products/hinos/:path*", permanent: true }]
  },
}

export default nextConfig
