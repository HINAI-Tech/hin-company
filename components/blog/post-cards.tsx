import Link from "next/link"

import type { BlogPost } from "@/lib/blog-data"

/** Kisi kartu artikel untuk halaman tag dan arsip. */
export function PostCards({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-lg">
          <img src={post.image} alt="" loading="lazy" width={1200} height={675} className="aspect-[16/9] w-full object-cover" />
          <div className="p-5">
            <p className="text-xs font-medium text-primary">{post.category}</p>
            <h2 className="mt-2 text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{post.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
