import type { ReactNode } from "react"

import { MoreArticles } from "@/components/blog/more-articles"
import { publishedPosts } from "@/lib/blog-data"

// Halaman blog dibuat ulang paling lama tiap 30 menit, supaya artikel terjadwal terbit sendiri.
export const revalidate = 1800

export default function BlogLayout({ children }: { children: ReactNode }) {
  const posts = publishedPosts().map(({ title, image, category, date, slug }) => ({ title, image, category, date, slug }))
  return (
    <>
      {children}
      <MoreArticles posts={posts} />
    </>
  )
}
