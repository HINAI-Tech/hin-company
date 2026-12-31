import "server-only"

import { createHash } from "node:crypto"
import fs from "node:fs"
import path from "node:path"

import { z } from "zod"

import { audit, type Me } from "@/lib/cms/auth"
import { Fail } from "@/lib/cms/articles"
import { db, filesBase, putSite, removeSite, sitesBase, zipSite, type SiteFiles } from "@/lib/cms/db"
import { notify } from "@/lib/cms/notify"
import { hashPassword } from "@/lib/cms/password"
import { SITE_URL } from "@/lib/site"
import { builtIn } from "@/lib/site/catalog"
import { font } from "@/lib/site/fonts"
import { render, siteCss } from "@/lib/site/render"
import { RUNTIME } from "@/lib/site/runtime"
import { cleanDesign } from "@/lib/site/schema"
import type { Design } from "@/lib/site/types"

export type Site = { id: string; slug: string; name: string; template_slug: string; request_id: string | null; design: Design; rev: number; status: "draft" | "online" | "nonaktif"; published_at: string | null; published_rev: number | null; created_at: string; updated_at: string }
type Reply<T> = PromiseLike<{ data: T | null; error: { message: string; code?: string } | null }>

const take = async <T,>(query: Reply<T>) => {
  const { data, error } = await query
  if (error?.code === "23505") throw new Fail("Alamat itu sudah dipakai.", 409)
  if (error?.code === "42P01" || error?.code === "PGRST205") throw new Fail("Database di VPS perlu diperbarui. Jalankan lagi pasang.sh.", 503)
  if (error) throw new Error(error.message)
  return data as T
}
const isTeam = (me: Me) => me.role === "admin" || me.role === "editor"
const team = (me: Me) => { if (!isTeam(me)) throw new Fail("Peranmu tidak punya izin untuk tindakan ini.", 403) }
const slugSchema = z.string().trim().toLowerCase().max(60).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Alamat hanya huruf kecil, angka, dan tanda hubung")
const linkOf = (id: string, tab = "") => `/admin/situs/${id}${tab ? `?tab=${tab}` : ""}`

async function open(me: Me, id: string): Promise<Site> {
  if (!z.string().uuid().safeParse(id).success) throw new Fail("Website tidak ditemukan.", 404)
  if (!isTeam(me) && !(await take(db().from("site_members").select("site_id").eq("site_id", id).eq("user_id", me.id).maybeSingle()))) throw new Fail("Website tidak ditemukan.", 404)
  const site = await take<Site | null>(db().from("sites").select("*").eq("id", id).maybeSingle())
  if (!site) throw new Fail("Website tidak ditemukan.", 404)
  return site
}

/** Alamat yang dilihat pengunjung: domain sendiri yang aktif, kalau belum ada alamat situs.hinaitech.com. */
const addressOf = (slug: string, domains: { domain: string; status: string }[]) => {
  const own = domains.filter((item) => item.status === "aktif").sort((a, b) => a.domain.length - b.domain.length)[0]
  return own ? `https://${own.domain}/` : `${sitesBase}/${slug}/`
}

/** Menyusun semua berkas sebuah website. Fotonya diunduh oleh gerbang di VPS. */
export async function bundle(site: Pick<Site, "id" | "slug" | "name">, design: Design, mode: { source?: boolean; url?: string }): Promise<SiteFiles> {
  const assets = new Map<string, string>()
  const url = mode.source ? mode.url : "https://situs.invalid/"
  const image = (root: string) => (src: string) => {
    const known = /^https:\/\/images\.(unsplash|pexels)\.com\//.test(src) || src.startsWith(`${filesBase}cms-media/`)
    if (!known) return src
    const ext = src.startsWith(filesBase) ? (src.match(/\.([a-z0-9]{2,5})$/i)?.[1].toLowerCase() ?? "jpg") : "jpg"
    if (!assets.has(src)) assets.set(src, `foto/${createHash("sha256").update(src).digest("hex").slice(0, 14)}.${ext}`)
    return root + assets.get(src)
  }
  const page = (slug: string) => render(design, { fontBase: "", root: slug ? "../" : "", linked: true, url: url && url + (slug ? `${slug}/` : ""), image: image(slug ? "../" : ""), ...(mode.source ? {} : { id: site.id, kirim: `${SITE_URL}/api/situs/kirim` }) }, slug)
  const files: SiteFiles["files"] = [
    { path: "index.html", text: page("") },
    ...design.pages.map((item) => ({ path: `${item.slug}/index.html`, text: page(item.slug) })),
    { path: "aset/style.css", text: siteCss(design) },
    { path: "aset/app.js", text: RUNTIME },
    ...Array.from(new Set([font(design.theme.display)[0], font(design.theme.body)[0]])).map((name) => ({ path: `font/${name}.woff2`, base64: fs.readFileSync(path.join(process.cwd(), "public/templates/fonts", `${name}.woff2`)).toString("base64") })),
  ]
  if (url) files.push(
    { path: "sitemap.xml", text: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...design.pages.map((item) => `${item.slug}/`)].map((part) => `<url><loc>${url}${part}</loc></url>`).join("\n")}\n</urlset>\n` },
    { path: "robots.txt", text: `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n` }
  )
  if (mode.source) files.push(
    { path: "data-website.json", text: JSON.stringify(design, null, 2) },
    { path: "README.md", text: `# ${site.name}\n\nSource code lengkap website ini: HTML, CSS, JavaScript, huruf, dan foto. Tidak butuh server khusus atau proses build.\n\n## Membuka di komputer\nKlik dua kali index.html.\n\n## Memasang di hosting\nUnggah semua isi folder ini ke public_html (cPanel), Netlify, Cloudflare Pages, atau folder web di server mana pun.\n\n## Mengubah isi\n- Tulisan dan susunan: index.html\n- Warna dan ukuran: bagian :root di aset/style.css\n- Perilaku tombol, keranjang, dan formulir: aset/app.js\n- Nomor WhatsApp: cari "wa" pada baris window.SITUS di setiap index.html\n- data-website.json adalah data asli yang dipakai editor HINAI Tech.\n\nFormulir dan keranjang di versi ini langsung membuka WhatsApp. Penyimpanan kiriman ke dashboard hanya ada di versi yang dihosting HINAI Tech.\n\nFoto contoh berasal dari Unsplash dan Pexels, gratis untuk pemakaian komersial.\n` }
  )
  return { files, assets: Array.from(assets, ([from, to]) => ({ path: to, url: from })) }
}

/** Hal yang masih memakai isi contoh, supaya tidak terbit tanpa disadari. */
export function missing(design: Design) {
  const out: string[] = []
  if (!design.brand.whatsapp) out.push("Nomor WhatsApp belum diisi")
  if (!design.brand.address) out.push("Alamat belum diisi")
  if (!design.brand.logo) out.push("Logo belum dipasang (nama usaha dipakai sebagai gantinya)")
  return out
}

/** Template menjadi website baru: rancangannya sama persis, data usahanya dikosongkan. */
function start(template: string, name: string, request?: Record<string, unknown> | null): Design {
  const from = builtIn(template)
  if (!from) throw new Fail("Pilih template dulu.")
  // Nama contoh diganti dengan nama klien di seluruh isi.
  const swap = (value: unknown): unknown => (typeof value === "string" ? value.split(from.name).join(name) : Array.isArray(value) ? value.map(swap) : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([key, part]) => [key, swap(part)])) : value)
  const design = cleanDesign(swap(from.design))
  Object.assign(design.brand, { name, address: "", hours: "" })
  for (const item of design.sections) if (item.type === "lokasi") item.data.peta = ""
  const data = (request?.data ?? {}) as Record<string, unknown>
  if (request) {
    design.brand.whatsapp = String(request.whatsapp ?? "")
    design.brand.email = String(request.email ?? "")
    for (const [key, target] of [["primaryColor", "primary"], ["secondaryColor", "accent"]] as const) { const hex = String(data[key] ?? "").match(/#[0-9a-f]{6}/i)?.[0]; if (hex) design.theme[target] = hex }
  }
  return design
}

async function publishSite(me: Me, site: Site) {
  const design = cleanDesign(site.design)
  try {
    await putSite(site.slug, await bundle(site, design, {}))
  } catch (error) {
    console.error("[situs] terbit:", error)
    throw new Fail(`Website belum bisa diterbitkan. ${(error as Error).message.replace(/^Gerbang menjawab \d+: /, "").slice(0, 200)}`, 502)
  }
  const now = new Date().toISOString(), first = !site.published_at
  await take(db().from("sites").update({ status: "online", published_at: now, published_rev: site.rev }).eq("id", site.id))
  await take(db().from("site_versions").insert({ site_id: site.id, design, actor: me.email }))
  const old = await take<{ id: number }[]>(db().from("site_versions").select("id").eq("site_id", site.id).order("id", { ascending: false }).range(20, 200))
  if (old.length) await db().from("site_versions").delete().in("id", old.map((item) => item.id))
  if (first && site.request_id) await db().from("web_requests").update({ work_status: "selesai", updated_at: now }).eq("id", site.request_id)
  await audit(me, "menerbitkan", "website", site.id, site.name)
  await notify({ kind: "situs", title: first ? `Website ${site.name} sudah online` : `Website ${site.name} diperbarui`, body: `Oleh ${me.name || me.email}`, link: linkOf(site.id), siteId: site.id })
}

type Call = { method: string; id?: string; sub?: string; query: URLSearchParams; body: <S extends z.ZodTypeAny>(schema: S) => Promise<z.output<S>>; upload: (folder: string) => Promise<unknown> }

export async function sitesApi(me: Me, { method, id, sub, query, body, upload }: Call): Promise<unknown> {
  if (!id) {
    if (method === "GET") {
      const mine = isTeam(me) ? null : (await take<{ site_id: string }[]>(db().from("site_members").select("site_id").eq("user_id", me.id))).map((item) => item.site_id)
      if (mine && !mine.length) return []
      const list = db().from("sites").select("id,slug,name,template_slug,status,rev,published_rev,published_at,updated_at,site_domains(domain,status),site_leads(count)").eq("site_leads.status", "baru").order("updated_at", { ascending: false }).limit(1000)
      const rows = await take<{ slug: string; site_domains: { domain: string; status: string }[]; site_leads: { count: number }[] }[]>(mine ? list.in("id", mine) : list)
      return rows.map(({ site_leads, ...row }) => ({ ...row, leads: site_leads[0]?.count ?? 0, url: addressOf(row.slug, row.site_domains) }))
    }
    if (method === "POST") {
      team(me)
      const data = await body(z.object({ name: z.string().trim().min(2, "Nama usaha belum diisi").max(80), slug: slugSchema, template: z.string().max(80), request_id: z.string().uuid().nullable().default(null) }))
      const request = data.request_id ? await take<Record<string, unknown> | null>(db().from("web_requests").select("*").eq("id", data.request_id).maybeSingle()) : null
      const made = await take<{ id: string }>(db().from("sites").insert({ slug: data.slug, name: data.name, template_slug: data.template, request_id: request ? data.request_id : null, design: start(data.template, data.name, request), created_by: me.email }).select("id").single())
      if (request) await db().from("web_requests").update({ work_status: "dikerjakan", ...(request.consult_status === "baru" ? { consult_status: "dihubungi" } : {}), updated_at: new Date().toISOString() }).eq("id", data.request_id)
      await audit(me, "membuat", "website", made.id, `${data.name} (${data.template})`)
      await notify({ kind: "situs", title: `Website ${data.name} mulai dikerjakan`, body: `Dari template ${data.template}`, link: linkOf(made.id), siteId: made.id })
      return made
    }
    throw new Fail("Tindakan tidak dikenal.", 405)
  }

  const site = await open(me, id)
  const domains = () => take<{ domain: string; status: string; message: string; checked_at: string | null }[]>(db().from("site_domains").select("domain,status,message,checked_at").eq("site_id", id).order("created_at"))

  if (!sub && method === "GET") {
    const [own, versions, members] = await Promise.all([
      domains(),
      take(db().from("site_versions").select("id,actor,created_at").eq("site_id", id).order("id", { ascending: false }).limit(20)),
      isTeam(me) ? take<{ cms_admins: unknown }[]>(db().from("site_members").select("cms_admins(user_id,email,name,active)").eq("site_id", id)) : Promise.resolve([]),
    ])
    return { ...site, design: cleanDesign(site.design), domains: own, versions, members: members.map((item) => item.cms_admins), url: addressOf(site.slug, own), missing: missing(site.design) }
  }
  if (!sub && method === "PUT") {
    const data = await body(z.object({ design: z.unknown(), rev: z.number().int() }))
    const design = cleanDesign(data.design)
    if (JSON.stringify(design).length > 900_000) throw new Fail("Isi website terlalu besar.")
    // Hanya tersimpan bila tidak ada orang lain yang menyimpan lebih dulu.
    const saved = await take<{ rev: number }[]>(db().from("sites").update({ design, rev: data.rev + 1, updated_at: new Date().toISOString() }).eq("id", id).eq("rev", data.rev).select("rev"))
    if (!saved.length) throw new Fail("Website ini baru saja diubah orang lain. Muat ulang halaman untuk melihat versi terbarunya.", 409)
    return { rev: data.rev + 1, missing: missing(design) }
  }
  if (!sub && method === "DELETE") {
    if (me.role !== "admin") throw new Fail("Hanya admin yang bisa menghapus website.", 403)
    await removeSite(site.slug)
    await take(db().from("sites").delete().eq("id", id))
    await audit(me, "menghapus", "website", id, site.name)
    await notify({ kind: "situs", title: `Website ${site.name} dihapus`, body: `Oleh ${me.name || me.email}` })
    return { ok: true }
  }
  if (sub === "info" && method === "PUT") {
    team(me)
    const data = await body(z.object({ name: z.string().trim().min(2).max(80), slug: slugSchema }))
    await take(db().from("sites").update({ ...data, updated_at: new Date().toISOString() }).eq("id", id))
    if (data.slug !== site.slug && site.status === "online") { await publishSite(me, { ...site, ...data }); await removeSite(site.slug) }
    return { ok: true }
  }
  if (sub === "terbit" && method === "POST") { await publishSite(me, site); return { ok: true, url: addressOf(site.slug, await domains()) } }
  if (sub === "tutup" && method === "POST") {
    team(me)
    await removeSite(site.slug)
    await take(db().from("sites").update({ status: "nonaktif" }).eq("id", id))
    await audit(me, "menutup", "website", id, site.name)
    await notify({ kind: "situs", title: `Website ${site.name} ditutup sementara`, link: linkOf(id), siteId: id })
    return { ok: true }
  }
  if (sub === "pulihkan" && method === "POST") {
    const { version } = await body(z.object({ version: z.number().int() }))
    const row = await take<{ design: Design } | null>(db().from("site_versions").select("design").eq("id", version).eq("site_id", id).maybeSingle())
    if (!row) throw new Fail("Versi itu tidak ada.", 404)
    await take(db().from("sites").update({ design: row.design, rev: site.rev + 1, updated_at: new Date().toISOString() }).eq("id", id))
    return { ok: true }
  }
  if (sub === "unduh" && method === "POST") {
    team(me)
    const own = (await domains()).find((item) => item.status === "aktif")
    const url = await zipSite(site.slug, await bundle(site, cleanDesign(site.design), { source: true, url: own ? `https://${own.domain}/` : undefined }))
    await audit(me, "mengunduh", "source code website", id, site.name)
    return { url }
  }
  if (sub === "domain") {
    team(me)
    if (method === "GET") return domains()
    if (method === "POST") {
      const data = await body(z.object({ domain: z.string().trim().toLowerCase().transform((v) => v.replace(/^https?:\/\//, "").replace(/\/.*$/, "")).pipe(z.string().max(120).regex(/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/, "Domain belum benar, contoh: tokoklien.com")), www: z.boolean().default(false) }))
      const list = [data.domain, ...(data.www && !data.domain.startsWith("www.") ? [`www.${data.domain}`] : [])]
      if (list.some((item) => /(^|\.)hinaitech\.com$/.test(item))) throw new Fail("Alamat hinaitech.com dipakai untuk layanan HINAI Tech sendiri.")
      await take(db().from("site_domains").insert(list.map((domain) => ({ domain, site_id: id }))))
      await audit(me, "menambah", "domain", id, list.join(", "))
      await notify({ kind: "domain", title: `Domain ${data.domain} ditambahkan`, body: "Menunggu DNS mengarah ke VPS.", link: linkOf(id, "domain"), siteId: id })
      return domains()
    }
    if (method === "DELETE") {
      await take(db().from("site_domains").delete().eq("site_id", id).eq("domain", query.get("nama") ?? ""))
      await audit(me, "menghapus", "domain", id, query.get("nama") ?? "")
      return domains()
    }
  }
  if (sub === "akses") {
    team(me)
    if (method === "POST") {
      const data = await body(z.object({ email: z.string().trim().toLowerCase().email("Email belum benar"), name: z.string().trim().min(1, "Nama belum diisi").max(120), password: z.string().max(72) }))
      let user = await take<{ user_id: string; role: string } | null>(db().from("cms_admins").select("user_id,role").eq("email", data.email).maybeSingle())
      if (user && user.role !== "klien") throw new Fail("Email itu milik anggota tim, aksesnya sudah penuh.", 409)
      if (!user) {
        if (data.password.length < 10) throw new Fail("Kata sandi minimal 10 karakter.")
        user = await take<{ user_id: string; role: string }>(db().from("cms_admins").insert({ email: data.email, name: data.name, role: "klien", password_hash: await hashPassword(data.password) }).select("user_id,role").single())
      }
      await take(db().from("site_members").upsert({ site_id: id, user_id: user.user_id }, { ignoreDuplicates: true }))
      await audit(me, "memberi akses", "website", id, data.email)
      await notify({ kind: "akses", title: `${data.name} mendapat akses ke website ${site.name}`, link: linkOf(id), siteId: id })
      return { ok: true }
    }
    if (method === "DELETE") {
      await take(db().from("site_members").delete().eq("site_id", id).eq("user_id", query.get("user") ?? ""))
      await audit(me, "mencabut akses", "website", id)
      return { ok: true }
    }
  }
  if (sub === "kiriman") {
    if (method === "GET") return take(db().from("site_leads").select("*").eq("site_id", id).order("created_at", { ascending: false }).limit(1000))
    if (method === "PUT") {
      const data = await body(z.object({ id: z.string().uuid(), status: z.enum(["baru", "dibalas", "selesai"]) }))
      await take(db().from("site_leads").update({ status: data.status }).eq("id", data.id).eq("site_id", id))
      return { ok: true }
    }
    if (method === "DELETE") { await take(db().from("site_leads").delete().eq("id", query.get("kiriman") ?? "").eq("site_id", id)); return { ok: true } }
  }
  if (sub === "gambar") {
    if (method === "GET") return take(db().from("cms_media").select("id,name,url,mime,width,height,alt").like("path", `situs/${id}/%`).order("created_at", { ascending: false }).limit(500))
    if (method === "POST") return upload(`situs/${id}`)
  }
  throw new Fail("Tindakan tidak dikenal.", 404)
}

export async function notesApi(me: Me, method: string) {
  const scope = () => {
    const list = db().from("notifications").select("*").order("id", { ascending: false }).limit(40)
    return me.role === "admin" || me.role === "editor" ? list : null
  }
  let list = scope()
  if (me.role === "author") list = db().from("notifications").select("*").eq("kind", "artikel").order("id", { ascending: false }).limit(40)
  if (me.role === "klien") {
    const mine = (await take<{ site_id: string }[]>(db().from("site_members").select("site_id").eq("user_id", me.id))).map((item) => item.site_id)
    if (!mine.length) return { items: [], unread: 0, last: 0 }
    list = db().from("notifications").select("*").in("site_id", mine).order("id", { ascending: false }).limit(40)
  }
  const [items, seen] = await Promise.all([take<{ id: number }[]>(list!), take<{ last_id: number } | null>(db().from("notification_reads").select("last_id").eq("user_id", me.id).maybeSingle())])
  const last = items[0]?.id ?? 0
  if (method === "POST") { await take(db().from("notification_reads").upsert({ user_id: me.id, last_id: last }, { onConflict: "user_id" })); return { ok: true } }
  return { items, unread: items.filter((item) => item.id > (seen?.last_id ?? 0)).length, last }
}
