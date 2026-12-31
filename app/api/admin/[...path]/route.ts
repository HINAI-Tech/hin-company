import { randomUUID } from "node:crypto"

import { NextResponse } from "next/server"
import { z } from "zod"

import { blogArticles } from "@/data/blog-articles"
import { webTemplates } from "@/data/web-templates"
import { allow, audit, currentAdmin, sameOrigin, type Me } from "@/lib/cms/auth"
import { autosave, changeStatus, createArticle, deleteArticle, Fail, findDuplicates, getArticle, importFiles, saveArticle, type StatusAction } from "@/lib/cms/articles"
import { db, fileUrl, listBackups, makeBackup, putFile, removeFile, signedBackup, signedFile } from "@/lib/cms/db"
import { checkPassword, hashPassword } from "@/lib/cms/password"
import { notify } from "@/lib/cms/notify"
import { refreshPublic } from "@/lib/cms/public"
import { RESOURCES } from "@/lib/cms/resources"
import { notesApi, sitesApi } from "@/lib/cms/sites"
import { readImageType } from "@/lib/cms/upload"
import { advise, pack } from "@/lib/pricing"
import { sitemapFiles } from "@/lib/sitemap"

export const dynamic = "force-dynamic"
export const maxDuration = 60

type Ctx = { params: { path: string[] } }

const ok = (data: unknown = { ok: true }) => NextResponse.json(data, { headers: { "Cache-Control": "no-store" } })
const need = (me: Me, ...roles: Me["role"][]) => {
  if (!roles.includes(me.role)) throw new Fail("Peranmu tidak punya izin untuk tindakan ini.", 403)
}
const take = async <T,>(query: PromiseLike<{ data: T | null; error: { message: string; code?: string } | null; count?: number | null }>) => {
  const { data, error } = await query
  if (error?.code === "23505") throw new Fail("Nama, slug, atau alamat itu sudah dipakai.", 409)
  if (error) throw new Error(error.message)
  return data as T
}
const uuid: (value: string | undefined) => asserts value is string = (value) => {
  if (!z.string().uuid().safeParse(value).success) throw new Fail("Alamat tidak dikenal.", 404)
}

async function overview() {
  await db().rpc("cms_publish_due")
  const [articles, requests, activity, templates] = await Promise.all([
    take(db().from("cms_articles").select("id,slug,title,status,publish_at,views,excerpt,image,image_alt,focus_keyword,seo,updated_at").order("updated_at", { ascending: false }).limit(5000)),
    take(db().from("web_requests").select("id,code,kind,name,business,created_at,consult_status").order("created_at", { ascending: false }).limit(5)),
    take(db().from("cms_audit").select("*").order("id", { ascending: false }).limit(8)),
    take(db().from("web_templates").select("slug,name,views,picks").order("views", { ascending: false }).limit(200)),
  ])
  const waiting = await db().from("web_requests").select("id", { count: "exact", head: true }).eq("consult_status", "baru")
  const list = articles as { slug: string; title: string; status: string; publish_at: string | null; views: number; excerpt: string; image: string; image_alt: string; focus_keyword: string; seo: { title?: string; description?: string } }[]
  const gone = new Set((await take<{ source: string }[]>(db().from("cms_redirects").select("source").limit(5000))).map((item) => item.source))
  const have = new Set(list.map((item) => item.slug))
  return {
    counts: list.reduce<Record<string, number>>((all, item) => ({ ...all, [item.status]: (all[item.status] ?? 0) + 1 }), {}),
    fileArticles: blogArticles.filter((item) => !have.has(item.slug) && !gone.has(`/blog/${item.slug}`)).length,
    top: [...list].sort((a, b) => b.views - a.views).filter((item) => item.views > 0).slice(0, 5),
    next: list.filter((item) => item.status === "scheduled").sort((a, b) => String(a.publish_at).localeCompare(String(b.publish_at))).slice(0, 5),
    incomplete: list.filter((item) => ["published", "scheduled"].includes(item.status) && (!item.excerpt || !item.image || !item.image_alt || !item.focus_keyword)).length,
    requests, waiting: waiting.count ?? 0, activity, templates,
  }
}

async function uploadMedia(me: Me, request: Request, folder = "") {
  const form = await request.formData()
  const file = form.get("file")
  if (!(file instanceof File) || !file.size) throw new Fail("Pilih berkas dulu.")
  if (file.size > 4 * 1024 * 1024) throw new Fail("Ukuran berkas maksimal 4 MB.")
  const bytes = Buffer.from(await file.arrayBuffer())
  // Jenis berkas dibaca dari isinya, bukan dari namanya.
  const type = readImageType(bytes)
  if (!type) throw new Fail("Format yang didukung: WebP, AVIF, PNG, JPG, GIF, dan PDF.")
  const name = String(form.get("name") || file.name).replace(/\.[^.]+$/, "").slice(0, 120) || "gambar"
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "berkas"
  const path = `${folder ? `${folder}/` : ""}${new Date().toISOString().slice(0, 7).replace("-", "/")}/${slug}-${randomUUID().slice(0, 8)}.${type.ext}`
  await putFile("cms-media", path, bytes, type.mime)
  const size = (key: string) => Math.min(20000, Math.max(0, Number(form.get(key)) || 0)) || null
  const row = await take(
    db().from("cms_media").insert({ name, path, url: fileUrl("cms-media", path), mime: type.mime, size: bytes.length, width: size("width"), height: size("height"), alt: String(form.get("alt") ?? "").slice(0, 300), actor: me.email }).select("*").single()
  )
  await audit(me, "mengunggah", "media", undefined, name)
  return row
}

async function handle(request: Request, path: string[], me: Me): Promise<unknown> {
  const [area, id, sub] = path
  const method = request.method
  const query = new URL(request.url).searchParams
  const body = async <S extends z.ZodTypeAny>(schema: S): Promise<z.output<S>> => {
    const parsed = schema.safeParse(await request.json().catch(() => null))
    if (!parsed.success) throw new Fail(parsed.error.issues[0]?.message ?? "Data belum lengkap.")
    return parsed.data
  }

  if (area === "notifikasi") return notesApi(me, method)
  if (area === "situs") return sitesApi(me, { method, id, sub, query, body, upload: (folder) => uploadMedia(me, request, folder) })
  if (area === "akun" && method === "PUT") {
    const data = await body(z.object({ lama: z.string().max(200), baru: z.string().min(10, "Kata sandi minimal 10 karakter").max(72) }))
    if (!(await allow("ganti-sandi", 8, 900, me.id))) throw new Fail("Terlalu banyak percobaan. Coba lagi 15 menit lagi.", 429)
    const row = await take<{ password_hash: string }>(db().from("cms_admins").select("password_hash").eq("user_id", me.id).single())
    if (!(await checkPassword(data.lama, row.password_hash))) throw new Fail("Kata sandi lama salah.", 400)
    await take(db().from("cms_admins").update({ password_hash: await hashPassword(data.baru) }).eq("user_id", me.id))
    await db().from("cms_sessions").delete().eq("user_id", me.id)
    await audit(me, "mengganti", "kata sandi")
    return { ok: true }
  }
  // Klien hanya bisa membuka websitenya sendiri; sisanya milik tim.
  if (me.role === "klien") throw new Fail("Halaman ini hanya untuk tim HINAI Tech.", 403)

  if (area === "ringkasan" && method === "GET") return overview()

  if (area === "artikel") {
    if (!id && method === "GET") {
      await db().rpc("cms_publish_due")
      return take(db().from("cms_articles").select("id,slug,title,excerpt,status,featured,image,image_alt,focus_keyword,seo,views,publish_at,published_at,modified_at,updated_at,working_at,read_time,created_by,category:cms_categories(id,name),author:cms_authors(name)").order("updated_at", { ascending: false }).limit(5000))
    }
    if (!id && method === "POST") return createArticle(me)
    if (id === "impor" && method === "POST") {
      need(me, "admin", "editor")
      const result = await importFiles(me)
      refreshPublic()
      return result
    }
    uuid(id)
    if (!sub && method === "GET") return getArticle(id)
    if (!sub && method === "PUT") {
      const data = await body(z.object({ fields: z.unknown(), note: z.string().max(200).default("Disimpan") }))
      await saveArticle(me, id, data.fields, data.note)
      refreshPublic()
      return getArticle(id)
    }
    if (!sub && method === "DELETE") {
      await deleteArticle(me, id, (await body(z.object({ target: z.string().trim().max(500).default("") }))).target)
      refreshPublic()
      return { ok: true }
    }
    if (sub === "otomatis" && method === "PUT") return autosave(me, id, (await body(z.object({ working: z.unknown() }))).working)
    if (sub === "status" && method === "POST") {
      const data = await body(z.object({ action: z.enum(["publish", "schedule", "draft", "pending", "archive"]), publishAt: z.string().optional() }))
      const result = await changeStatus(me, id, data.action as StatusAction, data.publishAt)
      const told: Partial<Record<StatusAction, string>> = { publish: "Artikel terbit", pending: "Artikel menunggu review", schedule: "Artikel dijadwalkan" }
      if (told[data.action as StatusAction]) {
        const row = await take<{ title: string } | null>(db().from("cms_articles").select("title").eq("id", id).maybeSingle())
        await notify({ kind: "artikel", title: told[data.action as StatusAction]!, body: `${row?.title ?? ""}, oleh ${me.name || me.email}`, link: `/admin/blog/artikel/${id}` })
      }
      refreshPublic()
      return result
    }
    if (sub === "revisi" && method === "GET") return take(db().from("cms_revisions").select("id,note,actor,created_at,snapshot").eq("article_id", id).order("id", { ascending: false }).limit(50))
    if (sub === "duplikat" && method === "POST") {
      const data = await body(z.object({ content: z.string().max(600_000), keyword: z.string().max(120) }))
      return findDuplicates(id, data.content, data.keyword)
    }
  }

  if (area === "media") {
    if (!id && method === "GET") return take(db().from("cms_media").select("*").order("created_at", { ascending: false }).limit(1000))
    if (!id && method === "POST") return uploadMedia(me, request)
    uuid(id)
    if (method === "PUT") return take(db().from("cms_media").update(await body(z.object({ name: z.string().trim().min(1).max(120), alt: z.string().trim().max(300), caption: z.string().trim().max(300) }))).eq("id", id).select("*").single())
    if (method === "DELETE") {
      need(me, "admin", "editor")
      const row = await take<{ path: string; url: string; name: string } | null>(db().from("cms_media").select("path,url,name").eq("id", id).maybeSingle())
      if (!row) throw new Fail("Berkas tidak ditemukan.", 404)
      const used = await take<{ title: string }[]>(db().from("cms_articles").select("title").or(`image.eq."${row.url}",content.ilike."%${row.path}%"`).limit(3))
      if (used.length && query.get("paksa") !== "1") throw new Fail(`Masih dipakai di: ${used.map((item) => item.title).join(", ")}.`, 409)
      await removeFile("cms-media", row.path)
      await take(db().from("cms_media").delete().eq("id", id))
      await audit(me, "menghapus", "media", id, row.name)
      return { ok: true }
    }
  }

  if (area === "pengaturan") {
    if (method === "GET") return (await take<{ value: unknown } | null>(db().from("cms_settings").select("value").eq("key", "blog").maybeSingle()))?.value ?? {}
    if (method === "PUT") {
      need(me, "admin")
      const value = await body(
        z.object({
          perPage: z.coerce.number().int().min(6, "Artikel per halaman minimal 6").max(48), showPopular: z.boolean(), showShare: z.boolean(), ctaTitle: z.string().trim().max(120), ctaText: z.string().trim().max(400),
          ctaButton: z.string().trim().max(60), ctaLink: z.string().trim().max(300).refine((v) => v.startsWith("/") || v.startsWith("https://"), "Tautan tombol harus diawali / atau https://"),
        })
      )
      await take(db().from("cms_settings").upsert({ key: "blog", value, updated_at: new Date().toISOString() }))
      await audit(me, "mengubah", "pengaturan blog")
      refreshPublic()
      return { ok: true }
    }
  }

  if (area === "sitemap") {
    if (method === "POST") refreshPublic()
    return (await sitemapFiles()).map(({ name, label, entries, lastmod }) => ({ name, label, count: entries.length, lastmod }))
  }

  if (area === "aktivitas" && method === "GET") {
    need(me, "admin")
    return take(db().from("cms_audit").select("*").order("id", { ascending: false }).limit(300))
  }

  if (area === "cadangan") {
    need(me, "admin")
    if (!id && method === "GET") return listBackups()
    if (!id && method === "POST") {
      const made = await makeBackup()
      await audit(me, "membuat", "backup", undefined, made.name)
      return made
    }
    if (id && method === "GET") {
      await audit(me, "mengunduh", "backup", undefined, id)
      return { url: signedBackup(id) }
    }
  }

  if (area === "pengguna") {
    need(me, "admin")
    if (method === "GET") return take(db().from("cms_admins").select("user_id,email,name,role,active,created_at").order("created_at"))
    const role = z.enum(["admin", "editor", "author", "klien"])
    if (method === "POST") {
      const data = await body(z.object({ email: z.string().trim().toLowerCase().email("Email belum benar"), name: z.string().trim().min(1, "Nama belum diisi").max(120), role, password: z.string().min(10, "Kata sandi minimal 10 karakter").max(72) }))
      const made = await take<{ user_id: string }>(db().from("cms_admins").insert({ email: data.email, name: data.name, role: data.role, password_hash: await hashPassword(data.password) }).select("user_id").single())
      await audit(me, "menambah", "pengguna", made.user_id, `${data.email} (${data.role})`)
      return { ok: true }
    }
    uuid(id)
    if (method === "PUT") {
      const { password, ...data } = await body(z.object({ name: z.string().trim().min(1).max(120), role, active: z.boolean(), password: z.string().max(72).refine((v) => !v || v.length >= 10, "Kata sandi minimal 10 karakter").optional() }))
      if (id === me.id && (data.role !== "admin" || !data.active)) throw new Fail("Kamu tidak bisa mencabut aksesmu sendiri.")
      await take(db().from("cms_admins").update({ ...data, ...(password ? { password_hash: await hashPassword(password) } : {}) }).eq("user_id", id))
      // Sesi lama ditutup saat akun dimatikan atau kata sandinya diganti.
      if (!data.active || password) await db().from("cms_sessions").delete().eq("user_id", id)
      await audit(me, "mengubah", "pengguna", id, `${data.role}${data.active ? "" : ", nonaktif"}${password ? ", kata sandi diganti" : ""}`)
      return { ok: true }
    }
  }

  if (area === "template" && id === "harga" && method === "POST") {
    need(me, "admin", "editor")
    // Hanya template tanpa harga; harga yang sudah ditetapkan admin tidak disentuh.
    const rows = ((await take<{ id: string; slug: string; category: string; description: string; features: string[]; price: number | null }[]>(db().from("web_templates").select("id,slug,category,description,features,price").limit(2000))) ?? []).filter((item) => item.price == null)
    const groups = new Map<number, string[]>()
    for (const row of rows) { const { price } = pack(advise(row).hemat); groups.set(price, [...(groups.get(price) ?? []), row.id]) }
    for (const [price, ids] of Array.from(groups)) for (let i = 0; i < ids.length; i += 50) await take(db().from("web_templates").update({ price, updated_at: new Date().toISOString() }).in("id", ids.slice(i, i + 50)))
    await audit(me, "mengisi", "harga template dari pricelist", undefined, `${rows.length} template`)
    refreshPublic()
    return { count: rows.length }
  }
  if (area === "template" && id === "bawaan" && method === "POST") {
    need(me, "admin", "editor")
    // Harga, status aktif, dan jumlah kunjungan yang sudah ada tidak ikut tertimpa.
    const rows = webTemplates.map(({ slug, name, category, description, style, features, pages, thumbnail, shot_desktop, shot_mobile, preview_url, sort }) => ({ slug, name, category, description, style, features, pages, thumbnail, shot_desktop, shot_mobile, preview_url, sort, updated_at: new Date().toISOString() }))
    for (let i = 0; i < rows.length; i += 50) await take(db().from("web_templates").upsert(rows.slice(i, i + 50), { onConflict: "slug" }))
    await audit(me, "memperbarui", "template bawaan", undefined, `${rows.length} template`)
    refreshPublic()
    return { count: rows.length }
  }
  if (area === "template" && method === "DELETE") {
    need(me, "admin", "editor")
    uuid(id)
    const row = await take<{ slug: string } | null>(db().from("web_templates").select("slug").eq("id", id).maybeSingle())
    // Template bawaan disembunyikan, bukan dihapus, supaya tidak muncul lagi dari kode.
    if (row && webTemplates.some((item) => item.slug === row.slug)) {
      await take(db().from("web_templates").update({ active: false }).eq("id", id))
      await audit(me, "menyembunyikan", "template", id, row.slug)
      refreshPublic()
      return { ok: true }
    }
  }

  if ((area === "permintaan" || area === "brief") && id && sub === "berkas" && method === "GET") {
    need(me, "admin", "editor")
    uuid(id)
    const row = await take<{ files: { path: string }[] } | null>(area === "brief" ? db().from("project_briefs").select("files:assets").eq("id", id).maybeSingle() : db().from("web_requests").select("files").eq("id", id).maybeSingle())
    const file = row?.files[Number(query.get("n")) || 0]
    if (!file) throw new Fail("Berkas tidak ditemukan.", 404)
    return { url: signedFile(area === "brief" ? "project-assets" : "request-files", file.path) }
  }

  const resource = RESOURCES[area]
  if (resource) {
    const table = () => db().from(resource.table)
    if (method === "GET") {
      if (area === "permintaan" || area === "brief") need(me, "admin", "editor")
      return take(table().select("*").order(resource.order, { ascending: resource.asc ?? false }).limit(5000))
    }
    need(me, ...resource.write)
    if (method !== "POST") uuid(id)
    if (method === "DELETE") {
      await take(table().delete().eq("id", id))
      await audit(me, "menghapus", resource.label, id, query.get("nama") ?? undefined)
    } else {
      const data = await body(resource.schema)
      if (area === "redirect" && data.code !== 410 && !data.target) throw new Fail("Isi alamat tujuannya.")
      if (area === "redirect" && data.source === data.target) throw new Fail("Alamat lama dan tujuan tidak boleh sama.")
      const stamp = "web_templates web_requests".includes(resource.table) ? { updated_at: new Date().toISOString() } : {}
      if (method === "POST" && resource.create !== false) await take(table().insert({ ...data, ...stamp }))
      else if (method === "PUT") await take(table().update({ ...data, ...stamp }).eq("id", id))
      else throw new Fail("Tindakan tidak dikenal.", 405)
      await audit(me, method === "POST" ? "menambah" : "mengubah", resource.label, id, String(data.name ?? data.source ?? ""))
    }
    refreshPublic()
    return { ok: true }
  }

  throw new Fail("Alamat tidak dikenal.", 404)
}

async function run(request: Request, { params }: Ctx) {
  try {
    if (request.method !== "GET" && !sameOrigin(request)) throw new Fail("Permintaan ditolak.", 403)
    const me = await currentAdmin()
    if (!me) throw new Fail("Sesi berakhir. Silakan masuk lagi.", 401)
    return ok(await handle(request, params.path, me))
  } catch (error) {
    if (error instanceof Fail) return NextResponse.json({ error: error.message }, { status: error.status })
    console.error("[admin]", request.method, params.path.join("/"), error)
    return NextResponse.json({ error: "Server gagal memproses. Coba lagi." }, { status: 500 })
  }
}

export { run as GET, run as POST, run as PUT, run as DELETE }
