import Link from "next/link"
import { TrendingUp } from "lucide-react"

import type { BlogPost } from "@/lib/blog-data"

/** Berdasarkan jumlah baca yang benar-benar tercatat. Tidak tampil sebelum ada datanya. */
export function BlogPopular({ posts }: { posts: BlogPost[] }) {
  const popular = posts.filter((post) => (post.views ?? 0) >= 5).sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, 5)
  const tags = Array.from(new Map(posts.flatMap((post) => post.tags ?? []).map((tag) => [tag.slug, tag])).values()).slice(0, 20)

  return (
    <>
      {popular.length >= 3 && (
        <section className="rounded-xl border border-border/50 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold"><TrendingUp className="h-5 w-5" aria-hidden /><span>Paling banyak dibaca</span></h2>
          <ol className="mt-4 space-y-3">
            {popular.map((post, i) => (
              <li key={post.slug} className="flex gap-3">
                <span className="font-semibold tabular-nums text-primary">{i + 1}</span>
                <Link href={`/blog/${post.slug}`} className="text-sm font-medium leading-snug hover:text-primary">{post.title}</Link>
              </li>
            ))}
          </ol>
        </section>
      )}
      {tags.length > 0 && (
        <section className="rounded-xl border border-border/50 p-6">
          <h2 className="text-lg font-semibold">Tag</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link key={tag.slug} href={`/blog/tag/${tag.slug}`} className="rounded-full border border-border px-3 py-1 text-xs font-medium hover:border-primary hover:text-primary">{tag.name}</Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
