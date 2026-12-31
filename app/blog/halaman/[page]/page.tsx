import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BlogPages } from "@/components/blog/blog-pages"
import { PostCards } from "@/components/blog/post-cards"
import { blogSettings, publishedPosts } from "@/lib/cms/public"

type Props = { params: { page: string } }

export const revalidate = 300

const load = async (value: string) => {
  const [posts, { perPage }] = await Promise.all([publishedPosts(), blogSettings()])
  const page = /^[1-9]\d{0,3}$/.test(value) ? Number(value) : 0
  return { page, perPage, total: posts.length, items: page ? posts.slice((page - 1) * perPage, page * perPage) : [] }
}

export const generateMetadata = ({ params }: Props): Metadata => ({
  title: `Arsip artikel halaman ${params.page} | HINAI Tech`,
  description: `Semua artikel HINAI Tech, halaman ${params.page}: website, SEO, aplikasi, AI, dan usaha kecil.`,
})

export default async function ArchivePage({ params }: Props) {
  const { page, perPage, total, items } = await load(params.page)
  if (!items.length) notFound()

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <h1 className="text-4xl font-bold text-foreground">Semua artikel</h1>
      <p className="mb-10 mt-3 text-muted-foreground">{`Halaman ${page} dari ${Math.ceil(total / perPage)}`}</p>
      <PostCards posts={items} />
      <div className="mt-12"><BlogPages total={total} perPage={perPage} current={page} /></div>
    </div>
  )
}
