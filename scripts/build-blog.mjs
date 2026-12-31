/**
 * Membaca content/blog/*.md lalu menulis data/blog-articles.ts.
 *
 * Dijalankan otomatis oleh next.config.mjs setiap `dev` dan `build`, jadi
 * artikel baru cukup berupa satu file .md. Blog, kategori, artikel terkait,
 * pencarian, dan sitemap langsung mengikutinya.
 */
import fs from "node:fs"
import path from "node:path"

const DIR = "content/blog"
const OUT = "data/blog-articles.ts"
const DATES = "data/blog-dates.ts"

const HEADER = `/**
 * DIBUAT OTOMATIS oleh scripts/build-blog.mjs. Jangan diubah manual.
 * Untuk menambah artikel, buat satu file di content/blog/.
 * Contohnya ada di content/blog/_CONTOH.md
 */

export type BlogArticle = {
  title: string
  excerpt: string
  image: string
  imageAlt: string
  category: string
  date: string
  updated: string
  readTime: number
  slug: string
  keywords: string[]
  /** Artikel lain yang ditautkan dari isi artikel ini. */
  links: string[]
  /** Khusus artikel layanan: halaman jasa dan pesan awal WhatsApp. */
  service?: { href: string; message: string }
}

export const blogArticles: BlogArticle[] = `

const FOOTER = `

export const getBlogArticle = (slug: string) => blogArticles.find((item) => item.slug === slug)
`

export function splitFrontmatter(text) {
  const match = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: null, body: text }

  const data = {}
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":")
    if (at > 0) data[line.slice(0, at).trim()] = line.slice(at + 1).trim()
  }
  return { data, body: match[2] }
}

function readArticle(file) {
  const slug = file.replace(/\.md$/, "")
  const fail = (message) => {
    throw new Error(`[blog] ${DIR}/${file}: ${message}`)
  }

  if (!/^[a-z0-9-]+$/.test(slug)) fail("nama file hanya boleh huruf kecil, angka, dan tanda hubung, misalnya cara-membuat-logo.md")

  const { data, body } = splitFrontmatter(fs.readFileSync(path.join(DIR, file), "utf8"))
  if (!data) fail("bagian atas file harus diawali --- lalu title, date, category, dan excerpt. Lihat _CONTOH.md")
  for (const key of ["title", "date", "category", "excerpt"]) if (!data[key]) fail(`"${key}" belum diisi`)
  for (const key of ["date", "updated"]) if (data[key] && !/^\d{4}-\d{2}-\d{2}$/.test(data[key])) fail(`"${key}" harus berbentuk 2026-12-31`)
  if (data.draft === "true") return null

  const words = body.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
  const cover = `/blog-img/${slug}.webp`
  const image = data.image || (fs.existsSync(`public${cover}`) ? cover : body.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1]) || "/HINAI_Tech_Logo.png"
  const [href, message] = (data.service ?? "").split("|").map((part) => part.trim())

  return {
    title: data.title,
    excerpt: data.excerpt,
    image,
    imageAlt: data.imageAlt || data.title,
    category: data.category,
    date: data.date,
    updated: data.updated || data.date,
    readTime: Math.max(1, Math.round(words / 200)),
    slug,
    keywords: (data.keywords ?? "").split(",").map((item) => item.trim()).filter(Boolean),
    links: [...new Set([...body.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)].map((match) => match[1]))].filter((item) => item !== slug),
    ...(href ? { service: { href, message: message || "Halo HINAI Tech, saya ingin konsultasi." } } : {}),
  }
}

export function buildBlog() {
  const files = fs.readdirSync(DIR).filter((file) => file.endsWith(".md") && !file.startsWith("_"))
  const articles = files
    .map(readArticle)
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

  const next = HEADER + JSON.stringify(articles, null, 2) + FOOTER
  const previous = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : ""
  if (next !== previous) fs.writeFileSync(OUT, next)

  // Daftar ringkas alamat dan tanggalnya, dipakai middleware.ts. Halaman berbentuk folder selalu terbit.
  const folders = fs.readdirSync("app/blog").filter((name) => /^[a-z0-9-]+$/.test(name) && fs.existsSync(`app/blog/${name}/page.tsx`))
  const dates = Object.fromEntries([...folders.map((name) => [name, ""]), ...articles.map(({ slug, date }) => [slug, date])])
  const list = `// DIBUAT OTOMATIS oleh scripts/build-blog.mjs. Jangan diubah manual.\nexport const blogDates: Record<string, string> = ${JSON.stringify(dates, null, 2)}\n`
  if (!fs.existsSync(DATES) || fs.readFileSync(DATES, "utf8") !== list) fs.writeFileSync(DATES, list)
  return articles.length
}

/** Saat `dev`, artikel yang baru disimpan langsung muncul tanpa mulai ulang. */
export function watchBlog() {
  let timer
  try {
    fs.watch(DIR, () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        try {
          buildBlog()
        } catch (error) {
          console.error(error.message)
        }
      }, 200)
    }).unref()
  } catch {
    // Pemantauan tidak didukung: cukup jalankan ulang `dev`.
  }
}
