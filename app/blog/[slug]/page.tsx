import fs from "node:fs"
import path from "node:path"

import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticleView, type ArticleViewData } from "@/components/blog/article-view"
import { TrackView } from "@/components/track-view"
import { blogArticles, getBlogArticle } from "@/data/blog-articles"
import { articleImages, renderArticle, stripFrontmatter } from "@/lib/article-markdown"
import { mainCategory } from "@/lib/blog-categories"
import { isPublished } from "@/lib/blog-schedule"
import { htmlImages, prepareHtml } from "@/lib/cms/html"
import { blogSettings, cmsArticle, cmsLinksTo, publishedPosts, wibDate, type Author } from "@/lib/cms/public"
import type { ArticleSeo } from "@/lib/cms/types"
import { imageCredit } from "@/lib/image-credit"
import { SITE_URL } from "@/lib/site"

type Props = { params: { slug: string } }

// Artikel dari dashboard dan artikel terjadwal dibuat saat pertama kali dibuka.
export const dynamicParams = true
export const revalidate = 300

const AUTHOR: Author = { name: "Rodhi Faisal Mufid", slug: "rodhi-faisal-mufid", title: "", bio: "", avatar: "", url: "/about" }

type Loaded = ArticleViewData & { keywords: string[]; seo: ArticleSeo; images: { src: string; alt: string }[]; links: string[]; publishedIso: string; modifiedIso: string; fromCms: boolean }

async function load(slug: string): Promise<Loaded | null> {
  const row = await cmsArticle(slug)
  if (row === false) return null

  const live = new Map((await publishedPosts()).map((post) => [post.slug, post]))
  const pointing = new Set([...(await cmsLinksTo(slug)), ...blogArticles.filter((item) => item.links.includes(slug)).map((item) => item.slug)])
  // Artikel lain yang menyebut artikel ini, terbaru lebih dulu.
  const mentionsOf = (links: string[]) =>
    Array.from(live.values())
      .filter((item) => pointing.has(item.slug) && item.slug !== slug && !links.includes(item.slug))
      .slice(0, 4)
      .map((item) => ({ slug: item.slug, title: item.title }))

  if (row) {
    const { links } = row
    const publishedIso = row.published_at ?? row.publish_at ?? new Date().toISOString()
    const modifiedIso = row.modified_at && row.modified_at > publishedIso ? row.modified_at : publishedIso
    return {
      slug, title: row.title, subtitle: row.subtitle, excerpt: row.excerpt,
      image: row.image || "/HINAI_Tech_Logo.png", imageAlt: row.image_alt || row.title, imageCaption: row.image_caption,
      category: row.category?.name ?? "Lainnya", date: wibDate(publishedIso), updated: wibDate(modifiedIso), readTime: row.read_time,
      author: row.author ?? AUTHOR, tags: row.tags.map(({ tag }) => tag), blocks: prepareHtml(row.content), service: row.service,
      mentions: mentionsOf(links), links, keywords: [row.focus_keyword, ...row.secondary_keywords].filter(Boolean), seo: row.seo ?? {},
      images: htmlImages(row.content), publishedIso, modifiedIso, fromCms: true,
    }
  }

  const post = getBlogArticle(slug)
  if (!post || !isPublished(post)) return null
  const markdown = stripFrontmatter(fs.readFileSync(path.join(process.cwd(), "content/blog", `${slug}.md`), "utf8"))
  // Tautan ke artikel yang belum terbit baru aktif setelah artikelnya terbit.
  const linkable = (url: string) => {
    const target = url.match(/^\/blog\/([a-z0-9-]+)$/)?.[1]
    return !target || live.has(target)
  }
  return {
    slug, title: post.title, excerpt: post.excerpt, image: post.image, imageAlt: post.imageAlt, category: post.category,
    date: post.date, updated: post.updated, readTime: post.readTime, author: AUTHOR, tags: [], blocks: renderArticle(markdown, linkable),
    service: post.service, mentions: mentionsOf(post.links), links: post.links, keywords: post.keywords, seo: {},
    images: articleImages(markdown), publishedIso: post.date, modifiedIso: post.updated, fromCms: false,
  }
}

export const generateStaticParams = () => blogArticles.filter(isPublished).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await load(params.slug)
  if (!post) return {}

  const { seo } = post
  const url = seo.canonical || `${SITE_URL}/blog/${post.slug}`
  const social = seo.ogImage || post.image
  const image = { url: social, width: 1200, height: 675, alt: post.imageAlt }
  const title = seo.ogTitle || seo.title || post.title
  const description = seo.ogDescription || seo.description || post.excerpt

  return {
    title: seo.title || `${post.title} | HINAI Tech`,
    description: seo.description || post.excerpt,
    keywords: post.keywords,
    authors: [{ name: post.author.name }],
    alternates: { canonical: url },
    ...(seo.robots ? { robots: seo.robots } : {}),
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "HINAI Tech",
      locale: "id_ID",
      publishedTime: post.publishedIso,
      modifiedTime: post.modifiedIso,
      images: [image],
    },
    twitter: { card: seo.twitterCard || "summary_large_image", title, description, images: [social] },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const [post, settings] = await Promise.all([load(params.slug), blogSettings()])
  if (!post) notFound()

  const main = mainCategory(post.category)
  const url = `${SITE_URL}/blog/${post.slug}`
  // Keterangan pemilik gambar hanya untuk gambar milik HINAI Tech, bukan gambar unggahan.
  const own = [{ src: post.image, alt: post.imageAlt }, ...post.images].filter((item) => item.src.startsWith("/"))
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": post.seo.schema || "BlogPosting",
      headline: post.title,
      description: post.seo.description || post.excerpt,
      image: own.length ? own.map(imageCredit) : [post.image],
      articleSection: main.name,
      keywords: post.keywords.join(", "),
      datePublished: post.publishedIso,
      dateModified: post.modifiedIso,
      inLanguage: "id",
      author: { "@type": "Person", name: post.author.name, ...(post.author.url ? { url: new URL(post.author.url, SITE_URL).href } : {}) },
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <ArticleView post={post} settings={settings} />
      {post.fromCms && <TrackView kind="article" slug={post.slug} />}
    </>
  )
}
