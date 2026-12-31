import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { groupByCategory } from "@/lib/blog-categories"
import { cmsCategories, publishedPosts } from "@/lib/cms/public"

type Props = { params: { slug: string } }

const publishedCategories = async () => {
  const [posts, custom] = await Promise.all([publishedPosts(), cmsCategories()])
  return groupByCategory(posts).map((main) => ({ ...main, description: main.description || custom.find((item) => item.name === main.name)?.description || `Artikel ${main.name} dari HINAI Tech.` }))
}

export const revalidate = 300

// Kategori baru dari dashboard langsung punya halaman; alamat asing dijawab 404 oleh middleware.ts
export const dynamicParams = true

export const generateStaticParams = async () => (await publishedCategories()).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const main = (await publishedCategories()).find((item) => item.slug === params.slug)
  return main ? { title: `Artikel ${main.name} | HINAI Tech`, description: main.description } : {}
}

export default async function BlogCategoryPage({ params }: Props) {
  const categories = await publishedCategories()
  const main = categories.find((item) => item.slug === params.slug)
  if (!main) notFound()

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
        <span>Semua artikel</span>
      </Link>

      <h1 className="mt-6 text-4xl font-bold text-foreground md:text-5xl">{main.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{main.description}</p>

      <nav aria-label="Kategori" className="mt-8 flex flex-wrap gap-2">
        {categories.map((item) => (
          <Link
            key={item.slug}
            href={`/blog/kategori/${item.slug}`}
            aria-current={item.slug === main.slug ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              item.slug === main.slug ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary hover:bg-primary/20"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {main.groups.map((sub) => (
        <section key={sub.name} className="mt-14">
          {main.groups.length > 1 && <h2 className="mb-6 text-2xl font-bold text-foreground">{sub.name}</h2>}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sub.posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-lg">
                <img src={post.image} alt="" loading="lazy" width={1200} height={675} className="aspect-[16/9] w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{post.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
