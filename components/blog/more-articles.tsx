"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"

import { AdUnit } from "@/components/ads/adsense"
import { mainCategory } from "@/lib/blog-categories"
import type { BlogPost } from "@/lib/blog-data"

/** Tiga artikel lain di bawah setiap artikel, lama maupun baru. */
export function MoreArticles({ posts: sortedBlogPosts }: { posts: Omit<BlogPost, "excerpt" | "readTime">[] }) {
  const slug = (usePathname() ?? "").match(/^\/blog\/([^/]+)/)?.[1]
  if (!slug) return null

  const index = sortedBlogPosts.findIndex((post) => post.slug === slug)
  const current = sortedBlogPosts[index]
  if (!current) return null

  // Subkategori lalu kategori utama yang sama didahulukan, lalu artikel dengan tanggal terdekat.
  const others = [...sortedBlogPosts.slice(index + 1), ...sortedBlogPosts.slice(0, index)]
  const main = mainCategory(current.category).slug
  const closeness = (category: string) => (category === current.category ? 0 : mainCategory(category).slug === main ? 1 : 2)
  const ranked = [...others].sort((a, b) => closeness(a.category) - closeness(b.category))
  // Satu tempat untuk artikel terbaru di kategori yang sama, jadi artikel lama ikut menunjuk ke yang baru.
  const newest = sortedBlogPosts.find((post, at) => at < index && closeness(post.category) < 2)
  const picks = [...(newest ? [newest] : []), ...ranked.filter((post) => post !== newest)].slice(0, 3)

  return (
    <section className="border-t border-border bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdUnit className="mx-auto mb-14 max-w-3xl" />

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Baca juga</h2>
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            <span>Semua artikel</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {picks.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-lg">
              <img src={post.image} alt="" loading="lazy" width={1200} height={675} className="aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <p className="text-xs font-medium text-primary">{post.category}</p>
                <h3 className="mt-2 font-semibold leading-snug text-foreground group-hover:text-primary">{post.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
