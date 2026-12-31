"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { MediaPage } from "@/components/admin/media"
import { BackupPage, BriefPage } from "@/components/admin/system"
import { AccountPage, Bell, SitePage, SitesPage } from "@/components/admin/sites"
import { PricingPage } from "@/components/admin/pricing"
import { RequestsPage, TemplateEditor, TemplatesPage } from "@/components/admin/website"
import { act, api, Crud, Head, Input, Pill, State, useApi, when, type Field, type Me } from "@/components/admin/ui"
import { analyzeSeo } from "@/lib/seo-analyzer"
import { DEFAULT_SETTINGS, STATUS_LABEL, type ArticleSeo, type ArticleStatus, type BlogSettings } from "@/lib/cms/types"

const ArticleEditor = dynamic(() => import("@/components/admin/editor"), { ssr: false, loading: () => <State loading /> })

type Article = {
  id: string; slug: string; title: string; excerpt: string; status: ArticleStatus; featured: boolean; image: string; image_alt: string; focus_keyword: string; seo: ArticleSeo; views: number
  publish_at: string | null; published_at: string | null; modified_at: string | null; updated_at: string; working_at: string | null; created_by: string; category: { id: string; name: string } | null; author: { name: string } | null
}
type Overview = {
  counts: Record<string, number>; fileArticles: number; incomplete: number; waiting: number
  top: Article[]; next: Article[]; requests: { id: string; code: string; kind: string; name: string; business: string; created_at: string; consult_status: string }[]
  activity: { id: number; actor: string; action: string; entity: string; detail: string | null; created_at: string }[]; templates: { slug: string; name: string; views: number; picks: number }[]
}

const MENU: { title: string; items: [string, string, Me["role"][]?, string?][] }[] = [
  { title: "Blog", items: [["blog", "Overview"], ["blog/artikel", "Semua artikel"], ["blog/artikel?status=draft", "Draft", undefined, "draft"], ["blog/artikel?status=pending", "Menunggu review", undefined, "pending"], ["blog/artikel?status=scheduled", "Terjadwal", undefined, "scheduled"], ["blog/artikel?status=published", "Terbit", undefined, "published"], ["blog/artikel?status=archived", "Arsip", undefined, "archived"], ["blog/kategori", "Kategori"], ["blog/tag", "Tag"], ["blog/media", "Media Library"], ["blog/seo", "SEO"], ["blog/penulis", "Penulis"], ["blog/redirect", "Redirect", ["admin"]], ["blog/sitemap", "Sitemap"], ["blog/pengaturan", "Pengaturan blog", ["admin"]]] },
  { title: "Pembuatan website", items: [["situs", "Website klien", ["admin", "editor"]], ["permintaan", "Permintaan klien", ["admin", "editor"]], ["brief", "Brief proyek", ["admin", "editor"]], ["template", "Template"], ["harga", "Panduan harga", ["admin", "editor"]], ["template/kategori", "Kategori template"]] },
  { title: "Sistem", items: [["pengguna", "Pengguna dan peran", ["admin"]], ["cadangan", "Database dan backup", ["admin"]], ["aktivitas", "Log aktivitas", ["admin"]], ["akun", "Akun saya"]] },
]
const CLIENT_MENU: typeof MENU = [{ title: "Website", items: [["situs", "Website saya"], ["akun", "Akun saya"]] }]

export function AdminApp({ me, path }: { me: Me; path: string[] }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [counts, setCounts] = useState<Record<string, number>>({})
  const here = path.join("/")

  useEffect(() => { setQuery(window.location.search); setOpen(false); document.querySelector(".adm")?.classList.remove("adm-focus") }, [here])
  useEffect(() => { if (me.role !== "klien") api<Overview>("ringkasan").then((data) => setCounts({ ...data.counts, permintaan: data.waiting })).catch(() => {}) }, [here, me.role])

  const write = async () => {
    try {
      const { id } = await api<{ id: string }>("artikel", "POST")
      router.push(`/admin/blog/artikel/${id}`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return (
    <div className="adm-shell">
      <div className="adm-top"><b>HINAI Tech</b><button onClick={() => setOpen(true)} aria-expanded={open}>Menu</button></div>
      <nav className={`adm-side ${open ? "open" : ""}`} aria-label="Menu dashboard">
        <div className="adm-row" style={{ justifyContent: "space-between", padding: "0 10px 14px" }}><b style={{ fontSize: 18 }}>HINAI Tech</b>{open && <button style={{ width: "auto" }} onClick={() => setOpen(false)}>Tutup</button>}</div>
        {me.role !== "klien" && <button className="adm-btn gold" style={{ justifyContent: "center", color: "var(--navy)" }} onClick={write}>Tulis artikel baru</button>}
        <Bell />
        {(me.role === "klien" ? CLIENT_MENU : MENU).map((group) => (
          <div key={group.title}>
            <h2>{group.title}</h2>
            {group.items.filter(([, , roles]) => !roles || roles.includes(me.role)).map(([href, label, , status]) => {
              const [base, search = ""] = href.split("?")
              const active = (here === base || (base === "situs" && here.startsWith("situs/"))) && (query ? `?${search}` === query : !search)
              const n = status ? counts[status] : href === "permintaan" ? counts.permintaan : undefined
              return <Link key={href} href={`/admin/${href}`} aria-current={active ? "page" : undefined} onClick={() => { setQuery(search ? `?${search}` : ""); setOpen(false) }}>{label}{n ? <span className="n">{n}</span> : null}</Link>
            })}
          </div>
        ))}
        <h2>{me.name || me.email}</h2>
        <a href="/blog" target="_blank" rel="noopener">Buka situs</a>
        <button onClick={() => fetch("/api/admin/session", { method: "DELETE" }).then(() => window.location.assign("/admin/masuk"))}>Keluar</button>
      </nav>
      <main className="adm-main"><Screen me={me} path={path} query={query} write={write} /></main>
    </div>
  )
}

function Screen({ me, path, query, write }: { me: Me; path: string[]; query: string; write: () => void }) {
  const [area, page, id] = path
  const editor = me.role !== "author"
  if (area === "situs") return page ? <SitePage key={page} id={page} me={me} query={query} /> : <SitesPage me={me} query={query} />
  if (area === "akun") return <AccountPage me={me} />
  if (me.role === "klien") return <SitesPage me={me} query="" />
  if (area === "blog") {
    if (!page) return <OverviewPage me={me} write={write} />
    if (page === "artikel") return id ? <ArticleEditor key={id} id={id} me={me} /> : <ArticlesPage status={new URLSearchParams(query).get("status") ?? ""} write={write} />
    if (page === "media") return <MediaPage />
    if (page === "seo") return <SeoPage />
    if (page === "sitemap") return <SitemapPage />
    if (page === "pengaturan") return <SettingsPage />
    const nameSlug: Field[] = [{ key: "name", label: "Nama" }, { key: "slug", label: "Slug", from: "name" }]
    if (page === "kategori") return <Crud path="kategori" title="Kategori artikel" sub="Setiap kategori punya halaman sendiri di /blog/kategori begitu ada artikelnya." noun="Kategori" canWrite={editor} blank={{ name: "", slug: "", description: "", sort: 50 }} fields={[...nameSlug, { key: "description", label: "Deskripsi", type: "area" }, { key: "sort", label: "Urutan", type: "number" }]} columns={[["Nama", (item) => <b>{String(item.name)}</b>], ["Slug", (item) => String(item.slug)], ["Deskripsi", (item) => String(item.description || "-")]]} />
    if (page === "tag") return <Crud path="tag" title="Tag artikel" noun="Tag" blank={{ name: "", slug: "" }} fields={nameSlug} columns={[["Nama", (item) => <b>{String(item.name)}</b>], ["Slug", (item) => String(item.slug)]]} />
    if (page === "penulis") return <Crud path="penulis" title="Penulis" sub="Biodata tampil di bawah artikel bila diisi." noun="Penulis" canWrite={editor} blank={{ name: "", slug: "", title: "", bio: "", avatar: "", url: "" }} fields={[...nameSlug, { key: "title", label: "Jabatan" }, { key: "bio", label: "Biodata", type: "area" }, { key: "avatar", label: "Alamat foto", help: "Salin dari Media Library." }, { key: "url", label: "Halaman profil", help: "Contoh: /about" }]} columns={[["Nama", (item) => <b>{String(item.name)}</b>], ["Jabatan", (item) => String(item.title || "-")]]} />
    if (page === "redirect") return <Crud path="redirect" title="Redirect" sub="Dibuat otomatis saat slug artikel terbit diubah atau artikel dihapus. Perubahan berlaku paling lambat 30 detik." noun="Redirect" blank={{ source: "", target: "", code: 301 }} fields={[{ key: "source", label: "Alamat lama", help: "Diawali garis miring, misalnya /promo-lama" }, { key: "target", label: "Tujuan", help: "Kosongkan untuk kode 410." }, { key: "code", label: "Jenis", type: "select", options: [["301", "301 pindah permanen"], ["302", "302 sementara"], ["410", "410 dihapus"]] }]} columns={[["Alamat lama", (item) => String(item.source)], ["Tujuan", (item) => String(item.target || "-")], ["Kode", (item) => String(item.code)]]} />
  }
  if (area === "permintaan") return <RequestsPage />
  if (area === "harga" && editor) return <PricingPage />
  if (area === "template") {
    if (page === "kategori") return <Crud path="template-kategori" title="Kategori template" noun="Kategori template" canWrite={editor} blank={{ name: "", slug: "", sort: 50 }} fields={[{ key: "name", label: "Nama" }, { key: "slug", label: "Slug", from: "name" }, { key: "sort", label: "Urutan", type: "number" }]} columns={[["Nama", (item) => <b>{String(item.name)}</b>], ["Slug", (item) => String(item.slug)], ["Urutan", (item) => String(item.sort)]]} />
    return page ? <TemplateEditor key={page} id={page} canWrite={editor} /> : <TemplatesPage canWrite={editor} />
  }
  if (area === "pengguna") return <UsersPage />
  if (area === "cadangan") return <BackupPage />
  if (area === "brief") return <BriefPage />
  if (area === "aktivitas") return <ActivityPage />
  return <State empty={<>Halaman ini tidak ada. <Link className="adm-btn" href="/admin/blog">Ke overview</Link></>} />
}

const Panel = ({ title, children, empty }: { title: string; children: ReactNode; empty?: string | false }) => <section className="adm-card"><h3 style={{ marginBottom: 8 }}>{title}</h3>{empty ? <p className="adm-sub">{empty}</p> : children}</section>

function OverviewPage({ me, write }: { me: Me; write: () => void }) {
  const { data, error, load } = useApi<Overview>("ringkasan")
  const [busy, setBusy] = useState(false)
  if (!data) return <><Head title="Overview" /><State error={error} loading /></>
  const importAll = async () => { setBusy(true); await act(() => api("artikel/impor", "POST"), "Artikel lama sudah bisa dikelola di sini."); await load(); setBusy(false) }
  return (
    <div className="adm-grid">
      <Head title="Overview"><button className="adm-btn go" onClick={write}>Tulis artikel baru</button></Head>
      {data.fileArticles > 0 && me.role !== "author" && (
        <div className="adm-card adm-row" style={{ borderColor: "var(--gold)", justifyContent: "space-between" }}>
          <p className="adm-sub"><b style={{ color: "var(--ink)" }}>{data.fileArticles} artikel masih berupa berkas kode.</b> Pindahkan ke dashboard supaya bisa diubah di sini, termasuk yang terjadwal. Alamat dan tampilannya tidak berubah. Beberapa artikel lama yang dibuat sebagai halaman khusus tetap di kode.</p>
          <button className="adm-btn gold" disabled={busy} onClick={importAll}>{busy ? "Memindahkan..." : "Pindahkan artikel"}</button>
        </div>
      )}
      <div className="adm-scroll"><table className="adm-table"><tbody><tr>{(["published", "scheduled", "draft", "pending", "archived"] as const).map((key) => <td key={key}><Link href={`/admin/blog/artikel?status=${key}`}><span className="adm-sub">{STATUS_LABEL[key]}</span><br /><b style={{ fontSize: 26, fontVariantNumeric: "tabular-nums" }}>{data.counts[key] ?? 0}</b></Link></td>)}</tr></tbody></table></div>
      <div className="adm-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
        <Panel title="Terbit berikutnya" empty={!data.next.length && "Tidak ada artikel terjadwal."}><ul className="adm-checks">{data.next.map((item) => <li key={item.id} style={{ gridTemplateColumns: "1fr" }}><Link href={`/admin/blog/artikel/${item.id}`}>{item.title}<small>{when(item.publish_at)} WIB</small></Link></li>)}</ul></Panel>
        <Panel title="Paling banyak dibaca" empty={!data.top.length && "Belum ada kunjungan yang tercatat."}><ul className="adm-checks">{data.top.map((item) => <li key={item.id} style={{ gridTemplateColumns: "1fr auto" }}><Link href={`/admin/blog/artikel/${item.id}`}>{item.title}</Link><b>{item.views}</b></li>)}</ul></Panel>
        <Panel title="Permintaan website terbaru" empty={!data.requests.length && "Belum ada permintaan."}><ul className="adm-checks">{data.requests.map((item) => <li key={item.id} style={{ gridTemplateColumns: "1fr auto" }}><Link href="/admin/permintaan">{item.business || item.name}<small>{item.code}, {when(item.created_at)}</small></Link><Pill value={item.consult_status} /></li>)}</ul></Panel>
        <Panel title="Aktivitas terakhir" empty={!data.activity.length && "Belum ada aktivitas."}><ul className="adm-checks">{data.activity.map((item) => <li key={item.id} style={{ gridTemplateColumns: "1fr" }}><span>{item.actor} {item.action} {item.entity}{item.detail && `: ${item.detail}`}<small>{when(item.created_at)}</small></span></li>)}</ul></Panel>
      </div>
      {data.incomplete > 0 && <p className="adm-sub">{data.incomplete} artikel terbit atau terjadwal belum lengkap datanya. <Link href="/admin/blog/seo" style={{ textDecoration: "underline" }}>Lihat di halaman SEO</Link></p>}
    </div>
  )
}

function ArticlesPage({ status, write }: { status: string; write: () => void }) {
  const { data, error } = useApi<Article[]>("artikel")
  const [query, setQuery] = useState("")
  const [shown, setShown] = useState(50)
  const list = useMemo(() => data?.filter((item) => (!status || item.status === status) && `${item.title} ${item.slug} ${item.category?.name ?? ""} ${item.focus_keyword}`.toLowerCase().includes(query.toLowerCase())), [data, status, query])
  return (
    <>
      <Head title={status ? `Artikel: ${STATUS_LABEL[status as ArticleStatus] ?? status}` : "Semua artikel"}><button className="adm-btn go" onClick={write}>Tulis artikel baru</button></Head>
      <input type="search" aria-label="Cari artikel" placeholder="Cari judul, slug, kategori, atau kata kunci" value={query} onChange={(event) => setQuery(event.target.value)} style={{ marginBottom: 14, maxWidth: 460 }} />
      <State error={error} loading={!list} empty={list?.length === 0 && (query ? "Tidak ada artikel yang cocok." : "Belum ada artikel di sini.")}>
        <div className="adm-scroll"><table className="adm-table">
          <thead><tr><th>Judul</th><th>Status</th><th>Kategori</th><th>Penulis</th><th>Tanggal</th><th className="num">Dibaca</th></tr></thead>
          <tbody>{list?.slice(0, shown).map((item) => (
            <tr key={item.id}>
              <td style={{ minWidth: 260 }}><Link href={`/admin/blog/artikel/${item.id}`}><b>{item.title || "Tanpa judul"}</b></Link><br /><span className="adm-sub" style={{ fontSize: 13 }}>/blog/{item.slug}{item.working_at && " · ada perubahan belum disimpan"}</span></td>
              <td><Pill value={item.status} label={STATUS_LABEL[item.status]} /></td><td>{item.category?.name ?? "-"}</td><td>{item.author?.name ?? "-"}</td>
              <td style={{ whiteSpace: "nowrap" }}>{when(item.status === "scheduled" ? item.publish_at : item.published_at ?? item.updated_at)}</td><td className="num">{item.views}</td>
            </tr>))}</tbody>
        </table></div>
        {list && list.length > shown && <button className="adm-btn" style={{ marginTop: 14 }} onClick={() => setShown((n) => n + 50)}>Tampilkan {Math.min(50, list.length - shown)} lagi</button>}
      </State>
    </>
  )
}

/** Kelengkapan data SEO semua artikel, dan penilaian penuh saat diminta. */
function SeoPage() {
  const { data, error } = useApi<Article[]>("artikel")
  const [scores, setScores] = useState<Record<string, number | null>>({})
  const [busy, setBusy] = useState("")
  const list = useMemo(() => (data ?? []).filter((item) => item.status !== "archived").map((item) => {
    const title = (item.seo.title || item.title).length
    const description = (item.seo.description || item.excerpt).length
    return { ...item, issues: [!item.focus_keyword && "focus keyword kosong", (title < 30 || title > 65) && `judul ${title} karakter`, (description < 90 || description > 165) && `deskripsi ${description} karakter`, !item.image && "tanpa gambar utama", item.image && !item.image_alt && "alt text kosong", /noindex/.test(item.seo.robots ?? "") && "noindex"].filter(Boolean) as string[] }
  }).sort((a, b) => b.issues.length - a.issues.length), [data])
  const scan = async () => {
    for (const [i, item] of list.entries()) {
      setBusy(`${i + 1}/${list.length}`)
      try {
        const full = await api<{ title: string; slug: string; excerpt: string; content: string; seo: ArticleSeo; focus_keyword: string; secondary_keywords: string[]; image: string; image_alt: string; author_id: string; category_id: string }>(`artikel/${item.id}`)
        const report = analyzeSeo({ title: full.title, slug: full.slug, excerpt: full.excerpt, content: full.content, seoTitle: full.seo.title ?? "", seoDescription: full.seo.description ?? "", keyword: full.focus_keyword, secondary: full.secondary_keywords, image: full.image, imageAlt: full.image_alt, authorId: full.author_id, categoryId: full.category_id })
        setScores((now) => ({ ...now, [item.id]: report.scores.seo }))
      } catch (problem) { toast.error((problem as Error).message); break }
    }
    setBusy("")
  }
  return (
    <>
      <Head title="SEO" sub="Kelengkapan data setiap artikel. Nilai dihitung dari isi artikel saat tombolnya ditekan."><button className="adm-btn" disabled={!!busy || !list.length} onClick={scan}>{busy ? `Memeriksa ${busy}` : "Nilai semua artikel"}</button></Head>
      <State error={error} loading={!data} empty={data && !list.length && "Belum ada artikel."}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Artikel</th><th>Focus keyword</th><th>Yang perlu dibenahi</th><th className="num">Nilai</th></tr></thead>
          <tbody>{list.map((item) => <tr key={item.id}><td style={{ minWidth: 240 }}><Link href={`/admin/blog/artikel/${item.id}`}><b>{item.title || "Tanpa judul"}</b></Link><br /><Pill value={item.status} label={STATUS_LABEL[item.status]} /></td><td>{item.focus_keyword || "-"}</td><td>{item.issues.length ? item.issues.join(", ") : "Lengkap"}</td><td className="num"><b>{scores[item.id] ?? "-"}</b></td></tr>)}</tbody></table></div>
      </State>
    </>
  )
}

function SitemapPage() {
  const { data, error, setData } = useApi<{ name: string; label: string; count: number; lastmod: string }[]>("sitemap")
  return (
    <>
      <Head title="Sitemap" sub="Disusun langsung dari database setiap kali diminta. Artikel dengan noindex tidak dimasukkan. Kapan Google mengindeksnya tetap keputusan Google."><button className="adm-btn" onClick={() => act(async () => setData(await api("sitemap", "POST")), "Cache halaman publik dibersihkan.")}>Perbarui sekarang</button><a className="adm-btn" target="_blank" rel="noopener" href="/sitemap.xml">Buka sitemap.xml</a></Head>
      <State error={error} loading={!data}><div className="adm-scroll"><table className="adm-table"><thead><tr><th>Berkas</th><th>Isi</th><th className="num">Alamat</th><th>Terakhir berubah</th></tr></thead><tbody>{data?.map((item) => <tr key={item.name}><td><a href={`/${item.name}`} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>{item.name}</a></td><td>{item.label}</td><td className="num">{item.count}</td><td>{item.lastmod || "-"}</td></tr>)}</tbody></table></div></State>
    </>
  )
}

function SettingsPage() {
  const { data, error } = useApi<Partial<BlogSettings>>("pengaturan")
  const [value, setValue] = useState<BlogSettings | null>(null)
  useEffect(() => { if (data) setValue({ ...DEFAULT_SETTINGS, ...data }) }, [data])
  const fields: Field[] = [{ key: "perPage", label: "Artikel per halaman arsip", type: "number" }, { key: "showPopular", label: "Tampilkan artikel populer dan tag di samping daftar blog", type: "check" }, { key: "showShare", label: "Tampilkan tombol bagikan di artikel", type: "check" }, { key: "ctaTitle", label: "Judul ajakan di akhir artikel", help: "Kosongkan untuk menyembunyikan ajakan." }, { key: "ctaText", label: "Kalimat ajakan", type: "area" }, { key: "ctaButton", label: "Tulisan tombol" }, { key: "ctaLink", label: "Tujuan tombol" }]
  return (
    <>
      <Head title="Pengaturan blog" />
      <State error={error} loading={!value}>{value && (
        <div className="adm-grid" style={{ maxWidth: 640 }}>
          <form className="adm-card adm-grid" onSubmit={(event) => { event.preventDefault(); void act(() => api("pengaturan", "PUT", value), "Pengaturan disimpan.") }}>
            {fields.map((field) => <Input key={field.key} field={field} value={value[field.key as keyof BlogSettings]} onChange={(next) => setValue({ ...value, [field.key]: next })} />)}
            <div><button className="adm-btn go">Simpan</button></div>
          </form>
        </div>
      )}</State>
    </>
  )
}

const ROLES: [string, string][] = [["admin", "Admin: semua akses"], ["editor", "Editor: artikel, template, permintaan"], ["author", "Penulis: menulis dan meminta review"], ["klien", "Klien: hanya website miliknya"]]
const UsersPage = () => (
  <Crud path="pengguna" idKey="user_id" title="Pengguna dan peran" noun="Pengguna" canDelete={false} blank={{ email: "", name: "", role: "author", password: "" }}
    fields={[{ key: "email", label: "Email", type: "email", onlyNew: true }, { key: "name", label: "Nama" }, { key: "role", label: "Peran", type: "select", options: ROLES }, { key: "password", label: "Kata sandi awal", type: "password", onlyNew: true, help: "Minimal 10 karakter. Berikan langsung ke orangnya." }, { key: "password", label: "Ganti kata sandi", type: "password", onlyOld: true, help: "Kosongkan bila tidak diganti. Orangnya perlu masuk ulang." }, { key: "active", label: "Akun aktif", type: "check", onlyOld: true }]}
    columns={[["Nama", (item) => <><b>{String(item.name)}</b><br /><span className="adm-sub">{String(item.email)}</span></>], ["Peran", (item) => String(item.role)], ["Status", (item) => <Pill value={item.active ? "on" : ""} label={item.active ? "Aktif" : "Nonaktif"} />]]} />
)

function ActivityPage() {
  const { data, error } = useApi<Overview["activity"]>("aktivitas")
  return <><Head title="Log aktivitas" sub="300 tindakan terakhir." /><State error={error} loading={!data} empty={data?.length === 0 && "Belum ada aktivitas."}><div className="adm-scroll"><table className="adm-table"><thead><tr><th>Waktu</th><th>Pengguna</th><th>Tindakan</th><th>Keterangan</th></tr></thead><tbody>{data?.map((item) => <tr key={item.id}><td style={{ whiteSpace: "nowrap" }}>{when(item.created_at)}</td><td>{item.actor}</td><td>{item.action} {item.entity}</td><td>{item.detail ?? "-"}</td></tr>)}</tbody></table></div></State></>
}
