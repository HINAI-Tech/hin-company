import type { ReactNode } from "react"

import { MoreArticles } from "@/components/blog/more-articles"
import { publishedPosts } from "@/lib/cms/public"

// Halaman blog dibuat ulang paling lama tiap 5 menit, supaya artikel terjadwal terbit sendiri.
export const revalidate = 300

export default async function BlogLayout({ children }: { children: ReactNode }) {
  const posts = (await publishedPosts()).map(({ title, image, category, date, slug }) => ({ title, image, category, date, slug }))
  return (
    <>
      {children}
      <MoreArticles posts={posts} />
    </>
  )
}
