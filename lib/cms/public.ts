import "server-only"

import { cache } from "react"
import { revalidatePath, revalidateTag } from "next/cache"

import { blogArticles } from "@/data/blog-articles"
import { blogPosts, type BlogPost } from "@/lib/blog-data"
import { isPublished } from "@/lib/blog-schedule"
import { cached, missingTable } from "@/lib/cms/db"
import { DEFAULT_SETTINGS, type ArticleSeo, type BlogSettings } from "@/lib/cms/types"

/**
 * Sumber artikel ada dua: database CMS dan berkas di content/blog.
 * Bila alamatnya sama, yang dipakai adalah isi dari CMS. Bila database sedang
 * tidak bisa dihubungi, blog tetap tampil dari berkas.
 */
type Named = { name: string; slug: string }
export type Author = { name: string; slug: string; title: string; bio: string; avatar: string; url: string }

type Row = {
  id: string; slug: string; title: string; subtitle: string; excerpt: string; status: string; featured: boolean
  image: string; image_alt: string; image_caption: string; focus_keyword: string; secondary_keywords: string[]; seo: ArticleSeo
  service: { href: string; message: string } | null; links: string[]; read_time: number; views: number; publish_at: string | null; published_at: string | null
  modified_at: string | null; category: Named | null; author: Author | null; tags: { tag: Named }[]; content?: string
}

const COLUMNS =
  "id,slug,title,subtitle,excerpt,status,featured,image,image_alt,image_caption,focus_keyword,secondary_keywords,seo,service,links,read_time,views,publish_at,published_at,modified_at," +
  "category:cms_categories(name,slug),author:cms_authors(name,slug,title,bio,avatar,url),tags:cms_article_tags(tag:cms_tags(name,slug))"

export const wibDate = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600_000).toISOString().slice(0, 10)

export const isLive = (row: { status: string; publish_at: string | null }) =>
  row.status === "published" || (row.status === "scheduled" && !!row.publish_at && new Date(row.publish_at) <= new Date())

async function rows<T>(run: () => PromiseLike<{ data: unknown; error: { message: string } | null }>, fallback: T): Promise<T> {
  if (!cached) return fallback
  try {
    const { data, error } = await run()
    if (error) throw new Error(error.message)
    return (data as T) ?? fallback
  } catch (error) {
    console.error("[cms] memakai berkas karena database tidak terbaca:", (error as Error).message)
    return fallback
  }
}

const allRows = cache(() => rows<Row[]>(() => cached!.from("cms_articles").select(COLUMNS).limit(5000), []))
const goneSlugs = cache(async () => {
  const list = await rows<{ source: string }[]>(() => cached!.from("cms_redirects").select("source").like("source", "/blog/%"), [])
  return new Set(list.map((item) => item.source.slice(6)))
})

const dateOf = (row: Row) => wibDate(row.published_at ?? row.publish_at ?? new Date().toISOString())

const toPost = (row: Row): BlogPost => ({
  title: row.title,
  excerpt: row.excerpt,
  image: row.image || "/HINAI_Tech_Logo.png",
  category: row.category?.name ?? "Lainnya",
  date: dateOf(row),
  readTime: row.read_time,
  slug: row.slug,
  tags: row.tags.map(({ tag }) => tag),
  ...(row.author ? { author: row.author.name } : {}),
  ...(row.featured ? { featured: true } : {}),
  ...(row.views ? { views: row.views } : {}),
})

/** Semua artikel yang sudah terbit, terbaru lebih dulu. */
export const publishedPosts = cache(async (): Promise<BlogPost[]> => {
  const [database, gone] = await Promise.all([allRows(), goneSlugs()])
  const taken = new Set(database.map((row) => row.slug))
  const files = [...blogArticles, ...blogPosts]
    .filter((post) => isPublished(post) && !taken.has(post.slug) && !gone.has(post.slug))
    .map(({ title, excerpt, image, category, date, readTime, slug }) => ({ title, excerpt, image, category, date, readTime, slug }))
  return [...database.filter(isLive).map(toPost), ...files].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
})

/** Isi satu artikel dari CMS. null: tidak ada di CMS. false: ada tetapi tidak boleh tampil. */
export const cmsArticle = cache(async (slug: string): Promise<(Row & { content: string }) | null | false> => {
  if (!cached) return null
  const { data, error } = await cached.from("cms_articles").select(`${COLUMNS},content`).eq("slug", slug).limit(1)
  // Tabel belum dibuat, atau artikelnya ada di berkas: pakai berkas. Selain itu gagal sementara,
  // supaya halaman yang tersimpan tidak tergantikan oleh "tidak ditemukan".
  if (error) {
    if (missingTable(error) || blogArticles.some((item) => item.slug === slug) || blogPosts.some((item) => item.slug === slug)) return null
    throw new Error(`Artikel tidak terbaca: ${error.message}`)
  }
  const row = (data as unknown as (Row & { content: string })[])[0]
  if (!row) return (await goneSlugs()).has(slug) ? false : null
  return isLive(row) ? row : false
})

/** Artikel CMS yang menautkan ke alamat ini. */
export const cmsLinksTo = async (slug: string) => (await allRows()).filter((row) => isLive(row) && row.links.includes(slug)).map((row) => row.slug)

/** Tanggal perubahan dan gambar untuk sitemap. */
export const cmsSitemapRows = async () =>
  (await allRows()).filter((row) => isLive(row) && !/noindex/.test(row.seo?.robots ?? "")).map((row) => ({ slug: row.slug, image: row.image, updated: wibDate(row.modified_at ?? row.published_at ?? row.publish_at ?? new Date().toISOString()) }))

export const hiddenSlugs = async () => new Set([...(await allRows()).map((row) => row.slug), ...(await goneSlugs())])

export const cmsCategories = cache(() => rows<{ name: string; slug: string; description: string }[]>(() => cached!.from("cms_categories").select("name,slug,description").order("sort"), []))

export const blogSettings = cache(async (): Promise<BlogSettings> => {
  const [row] = await rows<{ value: Partial<BlogSettings> }[]>(() => cached!.from("cms_settings").select("value").eq("key", "blog"), [])
  return { ...DEFAULT_SETTINGS, ...row?.value }
})

/** Dipanggil setelah setiap perubahan: halaman terkait dibuat ulang pada kunjungan berikutnya. */
export function refreshPublic() {
  revalidateTag("cms")
  revalidatePath("/blog", "layout")
  revalidatePath("/sitemap")
  // Halaman ini mungkin dibangun saat database belum terjangkau, jadi tidak cukup mengandalkan tag.
  for (const path of ["/pilih-template", "/pesan-website", "/buat-website"]) revalidatePath(path)
  revalidatePath("/template/[slug]", "page")
}
