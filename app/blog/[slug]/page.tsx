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
import { isPublished } from "@/lib/blog-schedule"
import { imageCredit } from "@/lib/image-credit"
import { SITE_URL } from "@/lib/site"

type Props = { params: { slug: string } }

// Artikel terjadwal belum dibuat saat build; halamannya jadi saat dibuka setelah tanggalnya tiba.
export const dynamicParams = true
export const revalidate = 1800

const getPublished = (slug: string) => {
  const post = getBlogArticle(slug)
  return post && isPublished(post) ? post : undefined
}

/** Tautan ke artikel terjadwal baru aktif setelah artikelnya terbit. */
const linkable = (url: string) => {
  const target = getBlogArticle(url.match(/^\/blog\/([a-z0-9-]+)/)?.[1] ?? "")
  return !target || isPublished(target)
}

export const generateStaticParams = () => blogArticles.filter(isPublished).map(({ slug }) => ({ slug }))

const AUTHOR = "Rodhi Faisal Mufid"

const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export function generateMetadata({ params }: Props): Metadata {
  const post = getPublished(params.slug)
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
  const post = getPublished(params.slug)
  if (!post) notFound()

  const main = mainCategory(post.category)
  const markdown = stripFrontmatter(fs.readFileSync(path.join(process.cwd(), "content/blog", `${post.slug}.md`), "utf8"))
  const blocks = renderArticle(markdown, linkable)

  // Artikel lain yang menyebut artikel ini, terbaru lebih dulu. Bertambah sendiri saat ada artikel baru.
  const mentions = blogArticles.filter((item) => isPublished(item) && item.links.includes(post.slug) && !post.links.includes(item.slug)).slice(0, 4)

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

      {mentions.length > 0 && (
        <nav aria-labelledby="artikel-terkait" className="mt-12 rounded-2xl border border-border p-6">
          <h2 id="artikel-terkait" className="text-lg font-semibold text-foreground">Artikel terkait</h2>
          <ul className="mt-4 space-y-3">
            {mentions.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="font-medium text-primary underline-offset-4 hover:underline">{item.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {post.service && <ServiceCta {...post.service} />}
    </article>
  )
}
