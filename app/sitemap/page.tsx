import type { Metadata } from "next"
import Link from "next/link"

import { products } from "@/data/products"
import { sortedBlogPosts } from "@/lib/blog-data"
import { sitePages } from "@/lib/site-pages"

export const metadata: Metadata = {
  title: "Peta Situs | HINAI Tech",
  description: "Daftar lengkap halaman, layanan, produk, dan artikel di situs HINAI Tech.",
}

const linkClass = "text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"

export default function SitemapPage() {
  const groups = [
    ...sitePages,
    { title: "Produk", links: products.map((item) => ({ href: `/products/${item.slug}`, label: item.name })) },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-foreground md:text-5xl">Peta Situs</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Semua halaman HINAI Tech di satu tempat, supaya mudah ditemukan.</p>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-4 text-lg font-semibold text-foreground">{group.title}</h2>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-16 border-t border-border pt-12">
        <h2 className="mb-6 text-2xl font-semibold text-foreground">Artikel Blog</h2>
        <ul className="gap-10 space-y-3 md:columns-2">
          {sortedBlogPosts.map((post) => (
            <li key={post.slug} className="break-inside-avoid leading-relaxed">
              <Link href={`/blog/${post.slug}`} className={linkClass}>{post.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
