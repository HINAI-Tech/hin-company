import type { MetadataRoute } from "next"

import { blogArticles } from "@/data/blog-articles"
import { products } from "@/data/products"
import { blogPosts } from "@/lib/blog-data"
import { SITE_URL } from "@/lib/site"
import { sitePages } from "@/lib/site-pages"

// Artikel dan produk baru ikut masuk otomatis dari datanya.
export default function sitemap(): MetadataRoute.Sitemap {
  const newest = blogArticles.reduce((max, item) => (item.updated > max ? item.updated : max), "")

  return [
    ...sitePages.flatMap((group) => group.links).map(({ href }) => (href === "/" ? "" : href)).map((path) => ({
      url: SITE_URL + path,
      ...(path === "/blog" ? { lastModified: newest } : {}),
    })),
    ...products.map((item) => ({ url: `${SITE_URL}/products/${item.slug}` })),
    ...blogArticles.map((item) => ({
      url: `${SITE_URL}/blog/${item.slug}`,
      lastModified: item.updated,
    })),
    ...blogPosts.map((item) => ({ url: `${SITE_URL}/blog/${item.slug}`, lastModified: item.date })),
  ]
}
