import { NextResponse, type NextRequest } from "next/server"

import { blogDates } from "@/data/blog-dates"
import { webTemplates } from "@/data/web-templates"
import { isPublished } from "@/lib/blog-schedule"

/**
 * 1. /admin tanpa sesi diarahkan ke halaman masuk.
 * 2. Redirect yang dibuat di dashboard (301, 302, 410).
 * 3. Alamat blog dan template yang belum terbit atau tidak ada dijawab dengan kode 404 yang sebenarnya.
 */
const base = process.env.HIN_DATA_URL?.replace(/\/+$/, "")
const key = process.env.HIN_DATA_KEY

const read = async <T>(query: string): Promise<T[] | null> => {
  if (!base || !key) return null
  try {
    const response = await fetch(`${base}/rest/${query}`, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(2500) })
    if (response.status === 404) return [] // tabelnya belum dibuat
    return response.ok ? ((await response.json()) as T[]) : null
  } catch {
    return null
  }
}

type Redirect = { source: string; target: string; code: number }
const KEEP = 30_000
let redirects: { at: number; list: Map<string, Redirect> } = { at: 0, list: new Map() }

async function findRedirect(path: string) {
  if (Date.now() - redirects.at > KEEP) {
    const rows = await read<Redirect>("cms_redirects?select=source,target,code&limit=5000")
    redirects = { at: Date.now(), list: rows ? new Map(rows.map((row) => [row.source, row])) : redirects.list }
  }
  return redirects.list.get(path)
}

const notFound = (request: NextRequest) => NextResponse.rewrite(new URL("/tidak-ditemukan-404", request.url))

const STATIC_CATEGORIES = new Set(["website", "seo-pemasaran", "aplikasi-ai", "bisnis-toko", "keamanan-digital", "edukasi-tips", "lainnya"])

async function blog(request: NextRequest, slug: string, deeper?: string) {
  const safe = /^[a-z0-9-]+$/
  if (slug === "kategori" || slug === "tag") {
    if (!deeper || !safe.test(deeper)) return notFound(request)
    if (slug === "kategori" && STATIC_CATEGORIES.has(deeper)) return NextResponse.next()
    const rows = await read(`${slug === "tag" ? "cms_tags" : "cms_categories"}?select=slug&slug=eq.${deeper}`)
    return rows?.length ? NextResponse.next() : notFound(request)
  }
  if (slug === "halaman") return NextResponse.next()

  const date = Object.prototype.hasOwnProperty.call(blogDates, slug) ? blogDates[slug] : undefined
  if (date === "") return NextResponse.next()
  // Isi dari dashboard didahulukan daripada berkas dengan alamat yang sama.
  const rows = safe.test(slug) ? await read<{ status: string; publish_at: string | null }>(`cms_articles?select=status,publish_at&slug=eq.${slug}`) : null
  if (base && key && rows === null && date === undefined && safe.test(slug)) return NextResponse.next() // database mati: halaman yang tersimpan tetap dilayani
  const row = rows?.[0]
  const live = row
    ? row.status === "published" || (row.status === "scheduled" && !!row.publish_at && new Date(row.publish_at) <= new Date())
    : date !== undefined && isPublished({ date })
  return live ? NextResponse.next() : notFound(request)
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const [, first, second, third] = path.split("/")

  if (first === "admin") {
    if (second === "masuk" || request.cookies.has("hin_admin")) {
      const response = NextResponse.next()
      response.headers.set("X-Robots-Tag", "noindex, nofollow")
      response.headers.set("Cache-Control", "no-store")
      return response
    }
    return NextResponse.redirect(new URL("/admin/masuk", request.url))
  }

  let plain = path
  try {
    plain = decodeURI(path)
  } catch {}
  const found = await findRedirect(plain.replace(/(.)\/$/, "$1"))
  if (found?.code === 410) return new NextResponse("<!doctype html><meta charset=utf-8><meta name=robots content=noindex><title>Halaman sudah dihapus</title><body style='font:18px/1.6 system-ui;max-width:34rem;margin:20vh auto;padding:0 1.5rem'><h1>Halaman ini sudah dihapus</h1><p><a href='/blog'>Lihat artikel lain</a></p>", { status: 410, headers: { "content-type": "text/html; charset=utf-8" } })
  if (found) return NextResponse.redirect(new URL(found.target, request.url), found.code === 302 ? 302 : 301)

  if (first === "template" && second) {
    const rows = /^[a-z0-9-]+$/.test(second) ? await read<{ active: boolean }>(`web_templates?select=active&slug=eq.${second}`) : null
    const shown = rows?.length ? rows[0].active : webTemplates.some((item) => item.slug === second)
    return shown ? NextResponse.next() : notFound(request)
  }
  return first === "blog" && second ? blog(request, second, third) : NextResponse.next()
}

// Berkas, API, dan gambar tidak lewat sini.
export const config = { matcher: ["/((?!api/|_next/|.*\\..*).*)"] }
