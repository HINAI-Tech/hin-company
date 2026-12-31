import fs from "node:fs"
import path from "node:path"

import { blogArticles } from "@/data/blog-articles"
import { products } from "@/data/products"
import { articleImages, stripFrontmatter } from "@/lib/article-markdown"
import { groupByCategory } from "@/lib/blog-categories"
import { blogPosts } from "@/lib/blog-data"
import { cmsSitemapRows, hiddenSlugs, publishedPosts } from "@/lib/cms/public"
import { templateList } from "@/lib/templates"
import { isPublished } from "@/lib/blog-schedule"
import { SITE_URL } from "@/lib/site"
import { mainPages, servicePages } from "@/lib/site-pages"

/**
 * Isi sitemap disusun dari sumber yang sama dengan halamannya:
 * - artikel baru di content/blog/*.md
 * - artikel berbentuk folder di app/blog/<slug>/page.tsx
 * Keduanya masuk sendiri saat situs dibangun.
 */
type Entry = { path: string; lastmod?: string; images?: string[] }

const bodyImages = (slug: string) => {
  const file = path.join(process.cwd(), "content/blog", `${slug}.md`)
  return fs.existsSync(file) ? articleImages(stripFrontmatter(fs.readFileSync(file, "utf8"))).map(({ src }) => src) : []
}

async function postEntries(): Promise<Entry[]> {
  const [database, hidden] = await Promise.all([cmsSitemapRows(), hiddenSlugs()])
  const listed = [
    ...database.map((item) => ({ path: `/blog/${item.slug}`, lastmod: item.updated, images: item.image ? [item.image] : [] })),
    ...blogArticles.filter((item) => isPublished(item) && !hidden.has(item.slug)).map((item) => ({ path: `/blog/${item.slug}`, lastmod: item.updated, images: [item.image, ...bodyImages(item.slug)] })),
    ...blogPosts.filter((item) => !hidden.has(item.slug)).map((item) => ({ path: `/blog/${item.slug}`, lastmod: item.date, images: [item.image] })),
  ]

  const known = new Set([...listed.map((item) => item.path), ...Array.from(hidden, (slug) => `/blog/${slug}`)])
  const folder = path.join(process.cwd(), "app/blog")
  const unlisted = fs.existsSync(folder)
    ? fs
        .readdirSync(folder)
        .filter((name) => /^[a-z0-9-]+$/.test(name) && fs.existsSync(path.join(folder, name, "page.tsx")))
        .map((name) => ({ path: `/blog/${name}` }))
        .filter((item) => !known.has(item.path))
    : []

  return [...listed, ...unlisted].sort((a: Entry, b: Entry) => (b.lastmod ?? "").localeCompare(a.lastmod ?? ""))
}

const updatedOf = (slug: string, date: string) => blogArticles.find((item) => item.slug === slug)?.updated ?? date
const newest = (entries: Entry[]) => entries.reduce((max, item) => ((item.lastmod ?? "") > max ? item.lastmod! : max), "")

export async function sitemapFiles() {
  const [posts, published, templates] = await Promise.all([postEntries(), publishedPosts(), templateList()])
  const files = [
    { name: "post-sitemap.xml", label: "Artikel blog", entries: posts },
    {
      name: "category-sitemap.xml",
      label: "Kategori blog",
      entries: groupByCategory(published).map((main): Entry => ({
        path: `/blog/kategori/${main.slug}`,
        lastmod: main.posts.map((post) => updatedOf(post.slug, post.date)).sort().at(-1),
      })),
    },
    {
      name: "page-sitemap.xml",
      label: "Halaman dan layanan",
      entries: [...mainPages, ...servicePages].map((page): Entry => ({
        path: page.href === "/" ? "" : page.href,
        lastmod: page.href === "/blog" ? newest(posts) : undefined,
      })),
    },
    {
      name: "product-sitemap.xml",
      label: "Produk",
      entries: products.map((item): Entry => ({ path: `/products/${item.slug}`, images: item.images })),
    },
    {
      name: "template-sitemap.xml",
      label: "Template website",
      entries: templates.map((item): Entry => ({ path: `/template/${item.slug}`, images: [item.shot_desktop, item.shot_mobile].filter(Boolean) })),
    },
  ]
  return files.map((file) => ({ ...file, lastmod: newest(file.entries) }))
}

const escapeXml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")
const absolute = (src: string) => escapeXml(src.startsWith("http") ? src : encodeURI(SITE_URL + src))

const respond = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } })

/** /sitemap.xml: daftar isi yang menunjuk ke file lainnya. */
export async function sitemapIndex() {
  const items = (await sitemapFiles()).map(
    ({ name, lastmod }) => `  <sitemap>\n    <loc>${SITE_URL}/${name}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n  </sitemap>`
  )
  return respond(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>`)
}

export async function sitemapFile(name: string) {
  const file = (await sitemapFiles()).find((item) => item.name === name)
  if (!file) return new Response("Not found", { status: 404 })

  const items = file.entries.map(({ path: url, lastmod, images = [] }) => {
    const unique = Array.from(new Set(images))
    return [
      "  <url>",
      `    <loc>${absolute(url)}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      ...unique.map((src) => `    <image:image><image:loc>${absolute(src)}</image:loc></image:image>`),
      "  </url>",
    ].join("\n")
  })
  return respond(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${items.join("\n")}\n</urlset>`
  )
}
