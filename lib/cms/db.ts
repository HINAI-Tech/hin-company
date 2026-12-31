import "server-only"

import { createHmac } from "node:crypto"

/**
 * Akses ke database CMS di VPS sendiri (lihat folder vps/). Hanya dipakai di
 * server: kuncinya membuka seluruh database.
 */
const base = process.env.HIN_DATA_URL?.replace(/\/+$/, "")
const key = process.env.HIN_DATA_KEY
const auth = { authorization: `Bearer ${key}` }

type Init = RequestInit & { next?: { tags: string[]; revalidate: number } }
type Send = (url: string, init: Init) => Promise<Response>
/* eslint-disable-next-line @typescript-eslint/no-explicit-any -- bentuk barisnya ditentukan pemanggil */
type Result = { data: any; error: { message: string; code?: string } | null; count: number | null }

const quote = (value: unknown) => `"${String(value).replace(/["\\]/g, "\\$&")}"`

/** Penyusun kueri kecil untuk PostgREST. */
class Query implements PromiseLike<Result> {
  private params = new URLSearchParams()
  private method = "GET"
  private body: unknown
  private prefer: string[] = []
  private one: "" | "single" | "maybe" = ""

  constructor(private path: string, private send: Send) {}

  static call(name: string, args: Record<string, unknown>, send: Send) {
    const query = new Query(`rpc/${name}`, send)
    query.method = "POST"
    query.body = args
    return query
  }

  select(columns = "*", options?: { count?: "exact"; head?: boolean }) {
    this.params.set("select", columns.replace(/\s+/g, ""))
    if (this.method !== "GET") this.prefer.push("return=representation")
    if (options?.count) this.prefer.push("count=exact")
    if (options?.head) this.method = "HEAD"
    return this
  }
  private write(method: string, body?: unknown) {
    this.method = method
    this.body = body
    if (Array.isArray(body)) this.params.set("columns", Array.from(new Set(body.flatMap((row) => Object.keys(row)))).map(quote).join(","))
    return this
  }
  insert(rows: unknown) { return this.write("POST", rows) }
  update(values: unknown) { return this.write("PATCH", values) }
  delete() { return this.write("DELETE") }
  upsert(rows: unknown, options?: { onConflict?: string; ignoreDuplicates?: boolean }) {
    if (options?.onConflict) this.params.set("on_conflict", options.onConflict)
    this.prefer.push(`resolution=${options?.ignoreDuplicates ? "ignore" : "merge"}-duplicates`)
    return this.write("POST", rows)
  }

  private where(column: string, rule: string) { this.params.append(column, rule); return this }
  eq(column: string, value: unknown) { return this.where(column, `eq.${value}`) }
  neq(column: string, value: unknown) { return this.where(column, `neq.${value}`) }
  gt(column: string, value: unknown) { return this.where(column, `gt.${value}`) }
  lt(column: string, value: unknown) { return this.where(column, `lt.${value}`) }
  like(column: string, value: string) { return this.where(column, `like.${value}`) }
  in(column: string, values: unknown[]) { return this.where(column, `in.(${values.map(quote).join(",")})`) }
  or(rules: string) { return this.where("or", `(${rules})`) }
  order(column: string, options?: { ascending?: boolean }) {
    const before = this.params.get("order")
    this.params.set("order", `${before ? `${before},` : ""}${column}.${options?.ascending === false ? "desc" : "asc"}`)
    return this
  }
  limit(count: number) { this.params.set("limit", String(count)); return this }
  range(from: number, to: number) { this.params.set("offset", String(from)); return this.limit(to - from + 1) }
  single() { this.one = "single"; return this }
  maybeSingle() { this.one = "maybe"; return this }

  private async run(): Promise<Result> {
    const query = this.params.toString()
    let response: Response
    try {
      response = await this.send(`${base}/rest/${this.path}${query ? `?${query}` : ""}`, {
        method: this.method,
        headers: { ...auth, ...(this.prefer.length ? { prefer: this.prefer.join(",") } : {}), ...(this.body === undefined ? {} : { "content-type": "application/json" }) },
        ...(this.body === undefined ? {} : { body: JSON.stringify(this.body) }),
      })
    } catch {
      return { data: null, count: null, error: { code: "DOWN", message: "Database tidak bisa dihubungi" } }
    }
    const text = this.method === "HEAD" ? "" : await response.text()
    let data: unknown = null
    try {
      data = text ? JSON.parse(text) : null
    } catch {
      return { data: null, count: null, error: { code: "DOWN", message: `Jawaban database tidak terbaca (${response.status})` } }
    }
    if (!response.ok) return { data: null, count: null, error: (data as Result["error"]) ?? { message: `Database menjawab ${response.status}` } }
    const total = response.headers.get("content-range")?.split("/")[1]
    if (this.one) {
      const rows = (data ?? []) as unknown[]
      if (rows.length > 1 || (this.one === "single" && !rows.length)) return { data: null, count: null, error: { message: `Diharapkan satu baris, ada ${rows.length}` } }
      data = rows[0] ?? null
    }
    return { data, error: null, count: total && total !== "*" ? Number(total) : null }
  }
  then<A = Result, B = never>(done?: ((value: Result) => A | PromiseLike<A>) | null, failed?: ((reason: unknown) => B | PromiseLike<B>) | null) {
    return this.run().then(done, failed)
  }
}

const make = (send: Send) => (base && key ? { from: (table: string) => new Query(table, send), rpc: (name: string, args: Record<string, unknown> = {}) => Query.call(name, args, send) } : null)

/** Selalu membaca data terbaru: dashboard dan penyimpanan. */
const live = make((url, init) => fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(20_000) }))

/** Untuk halaman publik: disimpan sementara, dibuang seketika oleh refreshPublic(). */
const CACHE_SECONDS = 300
// Database mati: halaman publik langsung memakai cadangan, tidak menunggu satu per satu.
let downUntil = 0
export const cached = make(async (url, init) => {
  if (Date.now() < downUntil) throw new Error("mati")
  try {
    return await fetch(url, { ...init, next: { tags: ["cms"], revalidate: CACHE_SECONDS }, signal: AbortSignal.timeout(8000) } as Init)
  } catch (error) {
    downUntil = Date.now() + 15_000
    throw error
  }
})

export const cmsReady = Boolean(live)

export function db() {
  if (!live) throw new Error("Database belum diatur")
  return live
}

/** Tabel belum dibuat di database. */
export const missingTable = (error: { code?: string }) => error.code === "42P01" || error.code === "PGRST205"

// ---------- Berkas dan backup ----------
export type Bucket = "cms-media" | "request-files" | "project-assets"
const route = (bucket: Bucket, path: string) => `/files/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}`

export const filesBase = `${base}/files/`
export const fileUrl = (bucket: Bucket, path: string) => `${base}${route(bucket, path)}`

/** Tautan sementara untuk berkas tertutup dan backup. */
function signed(path: string, seconds: number) {
  const until = Math.floor(Date.now() / 1000) + seconds
  return `${base}${path}?sampai=${until}&tanda=${createHmac("sha256", key!).update(`${path}|${until}`).digest("hex")}`
}
export const signedFile = (bucket: Bucket, path: string, seconds = 300) => signed(route(bucket, path), seconds)
export const signedBackup = (name: string) => signed(`/backup/${encodeURIComponent(name)}`, 600)

async function ask(path: string, init: RequestInit, seconds = 25) {
  const response = await fetch(`${base}${path}`, { ...init, headers: { ...auth, ...init.headers }, cache: "no-store", signal: AbortSignal.timeout(seconds * 1000) })
  if (!response.ok) throw new Error(`Gerbang menjawab ${response.status}: ${(await response.text()).slice(0, 200)}`)
  return response.json()
}
export const putFile = (bucket: Bucket, path: string, bytes: Buffer, type: string): Promise<unknown> => ask(route(bucket, path), { method: "PUT", body: new Uint8Array(bytes), headers: { "content-type": type } })
export const removeFile = (bucket: Bucket, path: string): Promise<unknown> => ask(route(bucket, path), { method: "DELETE" })

export type Backup = { name: string; size: number; created_at: string }
export const listBackups = (): Promise<Backup[]> => ask("/backup", {})
export const makeBackup = (): Promise<Backup> => ask("/backup", { method: "POST" }, 55)

// ---------- Website klien ----------
export type SiteFiles = { files: { path: string; text?: string; base64?: string }[]; assets: { path: string; url: string }[] }
export const sitesBase = (process.env.HIN_SITUS_URL || base?.replace("//data.", "//situs.") || "").replace(/\/+$/, "")
const json = { "content-type": "application/json" }
export const putSite = (slug: string, body: SiteFiles): Promise<unknown> => ask(`/situs/${slug}`, { method: "PUT", body: JSON.stringify(body), headers: json }, 55)
export const removeSite = (slug: string): Promise<unknown> => ask(`/situs/${slug}`, { method: "DELETE" })
export async function zipSite(slug: string, body: SiteFiles) {
  const { name } = await ask("/unduh", { method: "POST", body: JSON.stringify({ slug, ...body }), headers: json }, 55)
  return signed(`/unduh/${name}`, 1800)
}
