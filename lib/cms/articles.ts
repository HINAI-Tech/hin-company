import "server-only"

import fs from "node:fs"
import path from "node:path"

import { z } from "zod"

import { blogArticles } from "@/data/blog-articles"
import { blogDates } from "@/data/blog-dates"
import { renderArticle, stripFrontmatter } from "@/lib/article-markdown"
import { isPublished } from "@/lib/blog-schedule"
import { audit, type Me } from "@/lib/cms/auth"
import { db, filesBase } from "@/lib/cms/db"
import { cleanHtml, countWords, internalLinks, plainText } from "@/lib/cms/html"
import { isLive } from "@/lib/cms/public"
import type { ArticleFields, ArticleStatus } from "@/lib/cms/types"

export class Fail extends Error {
  constructor(message: string, public status = 400) {
    super(message)
  }
}

const RESERVED = new Set(["kategori", "tag", "halaman", ...Object.keys(blogDates).filter((slug) => blogDates[slug] === "")])

/** Alamat di situs ini, https, atau berkas di penyimpanan sendiri. */
export const link = z.string().trim().max(500).refine((v) => !v || /^\/(?!\/)/.test(v) || /^https:\/\//.test(v) || v.startsWith(filesBase), "Alamat harus diawali / atau https://")

export const slugSchema = z.string().trim().max(120).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug hanya huruf kecil, angka, dan tanda hubung")

export const articleSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().max(200),
  subtitle: z.string().trim().max(300),
  excerpt: z.string().trim().max(500),
  content: z.string().max(600_000),
  category_id: z.string().uuid().nullable(),
  author_id: z.string().uuid().nullable(),
  featured: z.boolean(),
  image: link,
  image_alt: z.string().trim().max(300),
  image_caption: z.string().trim().max(300),
  focus_keyword: z.string().trim().max(120),
  secondary_keywords: z.array(z.string().trim().min(1).max(120)).max(20),
  seo: z.object({
    title: z.string().trim().max(200).optional(),
    description: z.string().trim().max(400).optional(),
    canonical: link.optional(),
    robots: z.enum(["", "index, follow", "noindex, follow", "noindex, nofollow"]).optional(),
    ogTitle: z.string().trim().max(200).optional(),
    ogDescription: z.string().trim().max(400).optional(),
    ogImage: link.optional(),
    twitterCard: z.enum(["summary", "summary_large_image"]).optional(),
    schema: z.enum(["BlogPosting", "Article", "NewsArticle"]).optional(),
  }),
  tag_ids: z.array(z.string().uuid()).max(20),
})

type Row = ArticleFields & { id: string; status: ArticleStatus; publish_at: string | null; published_at: string | null; created_by: string; tags?: { tag_id: string }[] }

const must = <T,>({ data, error }: { data: T | null; error: { message: string; code?: string } | null }): T => {
  if (error?.code === "23505") throw new Fail("Slug atau nama itu sudah dipakai.", 409)
  if (error) throw new Error(error.message)
  return data as T
}

export async function getArticle(id: string) {
  const row = must(await db().from("cms_articles").select("*, tags:cms_article_tags(tag_id)").eq("id", id).maybeSingle()) as (Row & Record<string, unknown>) | null
  if (!row) throw new Fail("Artikel tidak ditemukan.", 404)
  const { tags, ...rest } = row
  return { ...rest, tag_ids: (tags ?? []).map((item) => item.tag_id) } as Row & { working: ArticleFields | null; working_at: string | null; updated_at: string }
}

export function canEdit(me: Me, row: { created_by: string; status: string }) {
  if (me.role !== "author") return
  if (row.created_by !== me.email) throw new Fail("Kamu hanya bisa mengubah artikelmu sendiri.", 403)
  if (!["draft", "pending"].includes(row.status)) throw new Fail("Artikel yang sudah terbit hanya bisa diubah editor.", 403)
}

async function freeSlug(base: string) {
  const root = base || "artikel"
  const taken = new Set((must(await db().from("cms_articles").select("slug").like("slug", `${root}%`)) as { slug: string }[]).map((item) => item.slug))
  for (let n = 1; ; n++) {
    const slug = n === 1 ? root : `${root}-${n}`
    if (!taken.has(slug) && !RESERVED.has(slug)) return slug
  }
}

export async function createArticle(me: Me) {
  const slug = await freeSlug(`draft-${Date.now().toString(36)}`)
  const author = (await db().from("cms_authors").select("id").order("created_at").limit(1).maybeSingle()).data
  const row = must(await db().from("cms_articles").insert({ slug, title: "", author_id: author?.id ?? null, created_by: me.email }).select("id").single()) as { id: string }
  await audit(me, "membuat", "artikel", row.id)
  return row
}

/** Menyimpan isi editor sebagai versi resmi dan mencatat revisinya. */
export async function saveArticle(me: Me, id: string, input: unknown, note: string) {
  const before = await getArticle(id)
  canEdit(me, before)
  const parsed = articleSchema.safeParse(input)
  if (!parsed.success) throw new Fail(`${parsed.error.issues[0].path.join(".")}: ${parsed.error.issues[0].message}`)
  const { tag_ids, ...fields } = parsed.data
  if (RESERVED.has(fields.slug)) throw new Fail("Slug itu sudah dipakai halaman lain di situs.", 409)

  const content = cleanHtml(fields.content)
  const now = new Date().toISOString()
  const live = isLive(before)
  must(
    await db().from("cms_articles").update({
      ...fields, content, links: internalLinks(content), read_time: Math.max(1, Math.round(countWords(content) / 200)),
      working: null, working_at: null, updated_at: now, ...(live ? { modified_at: now } : {}),
    }).eq("id", id)
  )
  must(await db().from("cms_article_tags").delete().eq("article_id", id))
  if (tag_ids.length) must(await db().from("cms_article_tags").insert(tag_ids.map((tag_id) => ({ article_id: id, tag_id }))))

  // Alamat artikel yang sudah tayang berubah: alamat lama dialihkan.
  if (live && before.slug !== fields.slug) {
    await db().from("cms_redirects").delete().eq("source", `/blog/${fields.slug}`)
    must(await db().from("cms_redirects").upsert({ source: `/blog/${before.slug}`, target: `/blog/${fields.slug}`, code: 301 }, { onConflict: "source" }))
  }

  must(await db().from("cms_revisions").insert({ article_id: id, snapshot: { ...fields, content, tag_ids }, note, actor: me.email }))
  const old = must(await db().from("cms_revisions").select("id").eq("article_id", id).order("id", { ascending: false }).range(50, 200)) as { id: number }[]
  if (old.length) await db().from("cms_revisions").delete().in("id", old.map((item) => item.id))
  await audit(me, "menyimpan", "artikel", id, fields.title)
}

/** Simpan otomatis: disimpan terpisah, tidak mengubah artikel yang sedang tayang. */
export async function autosave(me: Me, id: string, working: unknown) {
  const row = await getArticle(id)
  canEdit(me, row)
  if (JSON.stringify(working ?? null).length > 900_000) throw new Fail("Artikel terlalu panjang.")
  const at = new Date().toISOString()
  must(await db().from("cms_articles").update({ working, working_at: at }).eq("id", id))
  return { at }
}

export type StatusAction = "publish" | "schedule" | "draft" | "pending" | "archive"

export async function changeStatus(me: Me, id: string, action: StatusAction, publishAt?: string) {
  const row = await getArticle(id)
  canEdit(me, row)
  if (me.role === "author" && action !== "pending" && action !== "draft") throw new Fail("Penerbitan dilakukan oleh editor atau admin.", 403)
  const now = new Date()
  let patch: Record<string, unknown>

  if (action === "publish" || action === "schedule") {
    const missing = [["judul", row.title], ["ringkasan", row.excerpt], ["isi artikel", plainText(row.content).trim()]].filter(([, value]) => !value).map(([name]) => name)
    if (missing.length) throw new Fail(`Lengkapi dulu: ${missing.join(", ")}.`)
    if (/^draft-[a-z0-9]+$/.test(row.slug)) throw new Fail("Atur slug artikel dulu.")
    if (action === "schedule") {
      const at = new Date(publishAt ?? "")
      if (Number.isNaN(at.getTime())) throw new Fail("Tanggal terbit belum benar.")
      if (at <= now) throw new Fail("Waktu terbit harus di masa depan. Pakai Publish untuk menerbitkan sekarang.")
      patch = { status: "scheduled", publish_at: at.toISOString(), published_at: null }
    } else {
      patch = { status: "published", publish_at: row.publish_at && new Date(row.publish_at) <= now ? row.publish_at : now.toISOString(), published_at: row.published_at ?? now.toISOString() }
    }
    await db().from("cms_redirects").delete().eq("source", `/blog/${row.slug}`)
  } else {
    patch = { status: { draft: "draft", pending: "pending", archive: "archived" }[action], ...(action === "archive" ? {} : { publish_at: null }) }
  }
  must(await db().from("cms_articles").update({ ...patch, updated_at: now.toISOString() }).eq("id", id))
  await audit(me, { publish: "menerbitkan", schedule: "menjadwalkan", draft: "mengembalikan ke draft", pending: "meminta review", archive: "mengarsipkan" }[action], "artikel", id, row.title)
  return { slug: row.slug }
}

/** target kosong berarti alamatnya dijawab 410 (dihapus permanen). */
export async function deleteArticle(me: Me, id: string, target: string) {
  if (me.role === "author") throw new Fail("Hanya editor atau admin yang bisa menghapus artikel.", 403)
  const row = await getArticle(id)
  if (target && !link.safeParse(target).success) throw new Fail("Tujuan pengalihan harus diawali / atau https://")
  const known = row.published_at || blogArticles.some((item) => item.slug === row.slug)
  if (known) must(await db().from("cms_redirects").upsert({ source: `/blog/${row.slug}`, target, code: target ? 301 : 410 }, { onConflict: "source" }))
  must(await db().from("cms_articles").delete().eq("id", id))
  await audit(me, "menghapus", "artikel", id, row.title)
}

const shingles = (html: string) => {
  const words = plainText(html).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
  return new Set(words.slice(0, -4).map((_, i) => words.slice(i, i + 5).join(" ")))
}

const fileHtml = (slug: string) => {
  const file = path.join(process.cwd(), "content/blog", `${slug}.md`)
  return fs.existsSync(file) ? renderArticle(stripFrontmatter(fs.readFileSync(file, "utf8"))).join("\n") : ""
}

/** Membandingkan rangkaian lima kata dengan semua artikel lain di situs ini. */
export async function findDuplicates(id: string, content: string, keyword: string) {
  const mine = shingles(content)
  const others = must(await db().from("cms_articles").select("id,slug,title,content,focus_keyword").neq("id", id)) as { id: string; slug: string; title: string; content: string; focus_keyword: string }[]
  const slugs = new Set(others.map((item) => item.slug))
  const files = blogArticles.filter((item) => !slugs.has(item.slug)).map((item) => ({ slug: item.slug, title: item.title, content: fileHtml(item.slug), focus_keyword: item.keywords[0] ?? "" }))
  const all = [...others, ...files]
  const similar = all
    .map((item) => {
      const theirs = shingles(item.content)
      let same = 0
      mine.forEach((piece) => theirs.has(piece) && same++)
      return { slug: item.slug, title: item.title, percent: mine.size ? Math.round((same / mine.size) * 100) : 0 }
    })
    .filter((item) => item.percent >= 5)
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 5)
  const key = keyword.trim().toLowerCase()
  return { checked: all.length, similar, sameKeyword: key ? all.filter((item) => item.focus_keyword.toLowerCase() === key).map(({ slug, title }) => ({ slug, title })).slice(0, 5) : [] }
}

/** Memindahkan artikel dari content/blog ke database supaya bisa diubah lewat dashboard. */
export async function importFiles(me: Me) {
  const have = new Set((must(await db().from("cms_articles").select("slug")) as { slug: string }[]).map((item) => item.slug))
  const gone = new Set((must(await db().from("cms_redirects").select("source")) as { source: string }[]).map((item) => item.source))
  const todo = blogArticles.filter((item) => !have.has(item.slug) && !gone.has(`/blog/${item.slug}`))
  if (!todo.length) return { added: 0 }

  const names = Array.from(new Set(todo.map((item) => item.category)))
  const slugOf = (name: string) => name.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  await db().from("cms_categories").upsert(names.map((name, i) => ({ name, slug: slugOf(name), sort: 100 + i })), { onConflict: "name", ignoreDuplicates: true })
  const categories = new Map((must(await db().from("cms_categories").select("id,name")) as { id: string; name: string }[]).map((item) => [item.name, item.id]))
  const author = (await db().from("cms_authors").select("id").order("created_at").limit(1).maybeSingle()).data

  const rows = todo.map((item) => {
    const content = cleanHtml(
      fileHtml(item.slug)
        .replace(/<div class="table-scroll" tabindex="0">([\s\S]*?<\/table>)<\/div>/g, "$1")
        .replace(/<figcaption><span>([\s\S]*?)<\/span>[\s\S]*?<\/figcaption>/g, "<figcaption>$1</figcaption>")
        .replace(/<(h[23]) id="[^"]*">/g, "<$1>")
    )
    const at = new Date(`${item.date}T00:00:00+07:00`).toISOString()
    const live = isPublished(item)
    return {
      slug: item.slug, title: item.title, excerpt: item.excerpt, content, links: item.links, status: live ? "published" : "scheduled",
      category_id: categories.get(item.category) ?? null, author_id: author?.id ?? null, image: item.image, image_alt: item.imageAlt,
      focus_keyword: item.keywords[0] ?? "", secondary_keywords: item.keywords.slice(1), read_time: item.readTime, service: item.service ?? null,
      publish_at: at, published_at: live ? at : null, modified_at: item.updated > item.date ? new Date(`${item.updated}T00:00:00+07:00`).toISOString() : null, created_by: me.email,
    }
  })
  for (let i = 0; i < rows.length; i += 20) must(await db().from("cms_articles").insert(rows.slice(i, i + 20)))
  await audit(me, "mengimpor", "artikel", undefined, `${rows.length} artikel dari berkas`)
  return { added: rows.length }
}
