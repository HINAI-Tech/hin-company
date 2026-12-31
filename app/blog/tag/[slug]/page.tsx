import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PostCards } from "@/components/blog/post-cards"
import { publishedPosts } from "@/lib/cms/public"

type Props = { params: { slug: string } }

export const revalidate = 300

const load = async (slug: string) => {
  const posts = (await publishedPosts()).filter((post) => post.tags?.some((tag) => tag.slug === slug))
  return { posts, name: posts[0]?.tags?.find((tag) => tag.slug === slug)?.name ?? "" }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, posts } = await load(params.slug)
  return {
    title: `Artikel tentang ${name} | HINAI Tech`,
    description: `${posts.length} artikel HINAI Tech tentang ${name}.`,
    // Tag dengan satu artikel belum layak masuk indeks.
    ...(posts.length < 2 ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function TagPage({ params }: Props) {
  const { name, posts } = await load(params.slug)
  if (!posts.length) notFound()

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <h1 className="mb-10 text-4xl font-bold text-foreground">{name}</h1>
      <PostCards posts={posts} />
    </div>
  )
}
