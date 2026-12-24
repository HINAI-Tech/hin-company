import fs from "node:fs"
import path from "node:path"

import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { ServiceCta } from "@/components/blog/service-cta"
import { AdUnit } from "@/components/ads/adsense"
import { blogArticles, getBlogArticle } from "@/data/blog-articles"
import { articleImages, renderArticle, stripFrontmatter } from "@/lib/article-markdown"
import { mainCategory } from "@/lib/blog-categories"
import { imageCredit } from "@/lib/image-credit"
import { SITE_URL } from "@/lib/site"

type Props = { params: { slug: string } }

export const dynamicParams = false

export const generateStaticParams = () => blogArticles.map(({ slug }) => ({ slug }))

const AUTHOR = "Rodhi Faisal Mufid"

const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogArticle(params.slug)
  if (!post) return {}

  const url = `${SITE_URL}/blog/${post.slug}`
  const image = { url: post.image, width: 1200, height: 675, alt: post.imageAlt }

  return {
    title: `${post.title} | HINAI Tech`,
    description: post.excerpt,
    keywords: post.keywords,
    authors: [{ name: AUTHOR }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url,
      siteName: "HINAI Tech",
      locale: "id_ID",
      publishedTime: post.date,
      modifiedTime: post.updated,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.image] },
  }
}

export default function BlogArticlePage({ params }: Props) {
  const post = getBlogArticle(params.slug)
  if (!post) notFound()

  const main = mainCategory(post.category)
  const markdown = stripFrontmatter(fs.readFileSync(path.join(process.cwd(), "content/blog", `${post.slug}.md`), "utf8"))
  const blocks = renderArticle(markdown)

  // Iklan diletakkan sebelum subjudul di sekitar tengah, tidak memotong paragraf.
  const middle = blocks.findIndex((block, index) => index >= blocks.length / 2 && block.startsWith("<h2"))
  const split = middle === -1 ? blocks.length : middle

  const url = `${SITE_URL}/blog/${post.slug}`
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      // Setiap gambar membawa keterangan pemilik dan lisensinya untuk Google Gambar.
      image: [{ src: post.image, alt: post.imageAlt }, ...articleImages(markdown)].map(imageCredit),
      articleSection: main.name,
      keywords: post.keywords.join(", "),
      datePublished: post.date,
      dateModified: post.updated,
      inLanguage: "id",
      author: { "@type": "Person", name: AUTHOR, url: `${SITE_URL}/about` },
      publisher: { "@type": "Organization", name: "HINAI Tech", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/HINAI_Tech_Logo.png` } },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "HINAI Tech", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: main.name, item: `${SITE_URL}/blog/kategori/${main.slug}` },
        { "@type": "ListItem", position: 4, name: post.title, item: url },
      ],
    },
  ]

  return (
    <article className="mx-auto max-w-3xl px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
        <span>Semua artikel</span>
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link href={`/blog/kategori/${main.slug}`} className="inline-flex rounded-full bg-primary/10 px-3 py-1 font-medium text-primary hover:bg-primary/20">
            {main.name}
          </Link>
          {post.category !== main.name && <span className="text-muted-foreground">{post.category}</span>}
        </div>
        <h1 className="mt-4 text-balance text-3xl font-bold leading-tight text-foreground md:text-5xl md:leading-[1.15]">{post.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-border py-4 text-sm text-muted-foreground">
          <span data-no-translate className="font-medium text-foreground">{AUTHOR}</span>
          <time dateTime={post.date}>{longDate(post.date)}</time>
          <span>{`${post.readTime} menit`}</span>
        </div>
      </header>

      <figure className="mt-8">
        <img src={post.image} alt={post.imageAlt} width={1200} height={675} fetchPriority="high" className="h-auto w-full rounded-2xl" />
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          <a href="/lisensi-gambar" className="underline-offset-4 hover:underline">Sumber gambar: HINAI Tech</a>
        </figcaption>
      </figure>

      <div className="article-body mt-10" dangerouslySetInnerHTML={{ __html: blocks.slice(0, split).join("") }} />
      {/* Artikel layanan berisi ajakan sendiri, jadi tanpa iklan di tengahnya. */}
      {!post.service && <AdUnit className="my-10" />}
      <div className="article-body mt-11" dangerouslySetInnerHTML={{ __html: blocks.slice(split).join("") }} />

      {post.service && <ServiceCta {...post.service} />}
    </article>
  )
}
