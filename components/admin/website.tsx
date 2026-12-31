"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { AdviceView, RequestAdvice } from "@/components/admin/pricing"
import { MediaPicker } from "@/components/admin/media"
import { act, api, Head, Modal, Pill, slugify, State, useApi, when } from "@/components/admin/ui"
import type { WebTemplate } from "@/data/web-templates"
import { advise, pack, rp } from "@/lib/pricing"

type Template = WebTemplate & { id: string; active: boolean; views: number; picks: number }

export function TemplatesPage({ canWrite }: { canWrite: boolean }) {
  const { data, error, load } = useApi<Template[]>("template")
  const [order, setOrder] = useState<"sort" | "views" | "picks">("sort")
  const list = data && [...data].sort((a, b) => (order === "sort" ? a.sort - b.sort : b[order] - a[order]))
  return (
    <>
      <Head title="Template website" sub="Dilihat dan dipilih dihitung dari kunjungan dan permintaan yang benar-benar masuk.">
        {canWrite && <button className="adm-btn" onClick={() => act(() => api("template/bawaan", "POST"), "200 template bawaan sudah yang terbaru.").then(load)}>Perbarui template bawaan</button>}
        {canWrite && !!data?.length && <button className="adm-btn" onClick={async () => { if (window.confirm(`Isi harga ${data.filter((item) => item.price == null).length} template yang masih kosong dengan harga paket hemat dari pricelist? Harga langsung tampil di katalog sebagai "Mulai Rp...". Harga yang sudah Anda isi tidak berubah.`)) await act(() => api("template/harga", "POST"), "Harga template sudah diisi.").then(load) }}>Isi harga dari pricelist</button>}
        {canWrite && <Link className="adm-btn go" href="/admin/template/baru">Tambah template</Link>}
      </Head>
      <label className="adm-row" style={{ marginBottom: 14 }}><span>Urutkan</span><select style={{ width: 200 }} value={order} onChange={(event) => setOrder(event.target.value as typeof order)}><option value="sort">Urutan tampil</option><option value="views">Paling banyak dilihat</option><option value="picks">Paling banyak dipilih</option></select></label>
      <State error={error} loading={!data} empty={data?.length === 0 && <>Tabel template masih kosong. Situs menampilkan template bawaan sampai kamu memuatnya ke sini.</>}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th /><th>Template</th><th>Kategori</th><th>Harga</th><th>Disarankan</th><th>Status</th><th className="num">Dilihat</th><th className="num">Dipilih</th><th /></tr></thead>
          <tbody>{list?.map((item) => <tr key={item.id}><td style={{ width: 110 }}>{item.thumbnail && <img loading="lazy" src={item.thumbnail} alt="" width={96} style={{ borderRadius: 6 }} />}</td><td><b>{item.name}</b><br /><span className="adm-sub" style={{ fontSize: 13 }}>/template/{item.slug}</span></td><td>{item.category}</td><td style={{ whiteSpace: "nowrap" }}>{item.price == null ? item.price_label : `Rp${item.price.toLocaleString("id-ID")}`}</td><td>{pack(advise(item).saran).name}<br /><span className="adm-sub" style={{ fontSize: 13 }}>{rp(pack(advise(item).saran).price)}</span></td><td><Pill value={item.active ? "on" : ""} label={item.active ? "Aktif" : "Nonaktif"} /></td><td className="num">{item.views}</td><td className="num">{item.picks}</td>
            <td><div className="adm-row" style={{ flexWrap: "nowrap", justifyContent: "flex-end" }}>{canWrite && <Link className="adm-btn sm go" href={`/admin/situs?baru&template=${item.slug}`}>Buat website</Link>}{canWrite && <Link className="adm-btn sm" href={`/admin/template/${item.id}`}>Ubah</Link>}{canWrite && <button className="adm-btn sm bad" onClick={async () => { if (window.confirm(`Hapus template "${item.name}"?`) && (await act(() => api(`template/${item.id}?nama=${encodeURIComponent(item.name)}`, "DELETE"), "Template dihapus."))) await load() }}>Hapus</button>}</div></td></tr>)}</tbody></table></div>
      </State>
    </>
  )
}

const BLANK: Omit<Template, "id" | "views" | "picks"> = { slug: "", name: "", category: "", description: "", style: "", features: [], pages: [], thumbnail: "", shot_desktop: "", shot_mobile: "", preview_url: "", price: null, price_label: "Konsultasi Penawaran", active: true, sort: 50 }

export function TemplateEditor({ id, canWrite }: { id: string; canWrite: boolean }) {
  const { data, error } = useApi<Template[]>("template")
  if (!data) return <State error={error} loading />
  const found = id === "baru" ? { ...BLANK } : data.find((item) => item.id === id)
  if (!found || !canWrite) return <State empty="Template tidak ditemukan." />
  return <TemplateForm id={id} start={found} />
}

function TemplateForm({ id, start }: { id: string; start: Omit<Template, "id" | "views" | "picks"> }) {
  const router = useRouter()
  const { data: categories } = useApi<{ id: string; name: string }[]>("template-kategori")
  const [item, setItem] = useState({ ...start, features: start.features.join("\n"), pages: start.pages.join("\n"), price: start.price == null ? "" : String(start.price) })
  const [picker, setPicker] = useState<"thumbnail" | "shot_desktop" | "shot_mobile" | null>(null)
  const set = (patch: Partial<typeof item>) => setItem((now) => ({ ...now, ...patch }))
  const lines = (text: string) => text.split("\n").map((line) => line.trim()).filter(Boolean)
  const text = (key: "slug" | "name" | "style" | "preview_url" | "price_label", label: string, help?: string) => <label className="adm-field"><span>{label}</span><input value={item[key]} onChange={(event) => set({ [key]: event.target.value })} />{help && <small>{help}</small>}</label>
  const shot = (key: "thumbnail" | "shot_desktop" | "shot_mobile", label: string) => <div className="adm-field"><span>{label}</span>{item[key] && <img src={item[key]} alt="" style={{ maxHeight: 180, objectFit: "contain", objectPosition: "left top", borderRadius: 6 }} />}<div className="adm-row"><button type="button" className="adm-btn sm" onClick={() => setPicker(key)}>Pilih gambar</button>{item[key] && <button type="button" className="adm-btn sm" onClick={() => set({ [key]: "" })}>Lepas</button>}</div></div>

  const save = async () => {
    const digits = item.price.replace(/\D/g, "")
    const body = { slug: item.slug, name: item.name, category: item.category, description: item.description, style: item.style, features: lines(item.features), pages: lines(item.pages), thumbnail: item.thumbnail, shot_desktop: item.shot_desktop, shot_mobile: item.shot_mobile, preview_url: item.preview_url, price: digits ? Number(digits) : null, price_label: item.price_label, active: item.active, sort: item.sort }
    if (await act(() => (id === "baru" ? api("template", "POST", body) : api(`template/${id}`, "PUT", body)), "Template disimpan.")) router.push("/admin/template")
  }

  return (
    <>
      <Head title={id === "baru" ? "Tambah template" : item.name}><Link className="adm-btn" href="/admin/template">Kembali</Link></Head>
      <form className="adm-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", alignItems: "start" }} onSubmit={(event) => { event.preventDefault(); void save() }}>
        <section className="adm-card adm-grid">
          <label className="adm-field"><span>Nama template</span><input value={item.name} onChange={(event) => set({ name: event.target.value, ...(id === "baru" && item.slug === slugify(item.name) ? { slug: slugify(event.target.value) } : {}) })} /></label>
          {text("slug", "Slug", `hinaitech.com/template/${item.slug}`)}
          <label className="adm-field"><span>Kategori</span><select value={item.category} onChange={(event) => set({ category: event.target.value })}><option value="">Pilih kategori</option>{categories?.map((row) => <option key={row.id}>{row.name}</option>)}</select></label>
          {text("style", "Gaya desain")}
          <label className="adm-field"><span>Deskripsi</span><textarea value={item.description} onChange={(event) => set({ description: event.target.value })} /></label>
          <label className="adm-field"><span>Fitur</span><textarea rows={6} value={item.features} onChange={(event) => set({ features: event.target.value })} /><small>Satu fitur per baris. Tulis hanya yang benar-benar ada.</small></label>
          <label className="adm-field"><span>Struktur halaman</span><textarea rows={6} value={item.pages} onChange={(event) => set({ pages: event.target.value })} /><small>Satu bagian per baris.</small></label>
        </section>
        <section className="adm-card adm-grid">
          <label className="adm-field"><span>Harga (rupiah)</span><input inputMode="numeric" value={item.price} onChange={(event) => set({ price: event.target.value })} /><small>Tampil di katalog sebagai harga mulai. Kosongkan bila belum ditetapkan.</small></label>
          {item.category && <div className="adm-field"><span>Rekomendasi dari pricelist</span><AdviceView advice={advise({ slug: item.slug, category: item.category, description: item.description, features: lines(item.features) })} onPick={(id) => set({ price: String(pack(id).price) })} /></div>}
          {text("price_label", "Label saat harga kosong")}
          {text("preview_url", "Alamat pratinjau", "Halaman contoh yang ditampilkan di dalam bingkai pratinjau.")}
          {shot("thumbnail", "Thumbnail")}{shot("shot_desktop", "Screenshot desktop")}{shot("shot_mobile", "Screenshot HP")}
          <label className="adm-field"><span>Urutan tampil</span><input type="number" min={0} value={item.sort} onChange={(event) => set({ sort: Number(event.target.value) })} /></label>
          <label className="adm-check"><input type="checkbox" checked={item.active} onChange={(event) => set({ active: event.target.checked })} />Tampilkan di katalog</label>
          <div><button className="adm-btn go">Simpan template</button></div>
        </section>
      </form>
      {picker && <MediaPicker onClose={() => setPicker(null)} onPick={(media) => set({ [picker]: media.url })} />}
    </>
  )
}

type Request = { id: string; code: string; kind: "custom" | "template"; template_slug: string; name: string; business: string; whatsapp: string; email: string; data: Record<string, unknown>; files: { name: string }[]; consult_status: string; quote_status: string; work_status: string; notes: string; created_at: string }

const FLOWS = [
  ["consult_status", "Konsultasi", ["baru", "dihubungi", "selesai", "batal"]],
  ["quote_status", "Penawaran", ["belum", "dikirim", "disetujui", "ditolak"]],
  ["work_status", "Pengerjaan", ["belum", "dikerjakan", "revisi", "selesai"]],
] as const
const LABELS: Record<string, string> = { industry: "Bidang usaha", description: "Deskripsi kebutuhan", audience: "Target pengunjung", goal: "Tujuan website", hasLogo: "Logo", primaryColor: "Warna utama", secondaryColor: "Warna sekunder", references: "Referensi", styles: "Gaya", types: "Jenis website", features: "Fitur", featureNotes: "Penjelasan fitur", notes: "Catatan", templateName: "Template", domain: "Domain", colors: "Warna", mode: "Pilihan", changes: "Permintaan penyesuaian" }

export function RequestsPage() {
  const { data, error, load } = useApi<Request[]>("permintaan")
  const [open, setOpen] = useState<Request | null>(null)
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("")
  const list = data?.filter((item) => (!filter || item.consult_status === filter) && `${item.code} ${item.name} ${item.business} ${item.whatsapp} ${item.email} ${item.template_slug}`.toLowerCase().includes(query.toLowerCase()))
  const wa = (item: Request) => `https://wa.me/${item.whatsapp.replace(/\D/g, "").replace(/^0/, "62")}?text=${encodeURIComponent(`Halo ${item.name}, terima kasih sudah mengirim permintaan ${item.code} ke HINAI Tech.`)}`
  return (
    <>
      <Head title="Permintaan klien" sub="Custom website dan pesanan template yang masuk dari situs." />
      <div className="adm-row" style={{ marginBottom: 14 }}><input style={{ maxWidth: 380 }} type="search" aria-label="Cari permintaan" placeholder="Cari kode, nama, bisnis, atau kontak" value={query} onChange={(event) => setQuery(event.target.value)} /><select style={{ width: 190 }} aria-label="Status konsultasi" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="">Semua status</option>{FLOWS[0][2].map((item) => <option key={item}>{item}</option>)}</select></div>
      <State error={error} loading={!data} empty={list?.length === 0 && (data?.length ? "Tidak ada yang cocok." : "Belum ada permintaan. Yang dikirim lewat /buat-website akan muncul di sini.")}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Klien</th><th>Layanan</th><th>Konsultasi</th><th>Penawaran</th><th>Pengerjaan</th><th>Masuk</th><th /></tr></thead>
          <tbody>{list?.map((item) => <tr key={item.id}><td><b>{item.business || item.name}</b><br /><span className="adm-sub" style={{ fontSize: 13 }}>{item.name}, {item.code}</span></td><td>{item.kind === "custom" ? "Custom website" : `Template ${item.template_slug}`}</td><td><Pill value={item.consult_status} /></td><td><Pill value={item.quote_status} /></td><td><Pill value={item.work_status} /></td><td style={{ whiteSpace: "nowrap" }}>{when(item.created_at)}</td><td><button className="adm-btn sm" onClick={() => setOpen({ ...item })}>Buka</button></td></tr>)}</tbody></table></div>
      </State>
      {open && (
        <Modal title={`${open.code}: ${open.business || open.name}`} onClose={() => setOpen(null)}>
          <div className="adm-row"><a className="adm-btn go" href={wa(open)} target="_blank" rel="noopener">WhatsApp {open.whatsapp}</a>{open.email && <a className="adm-btn" href={`mailto:${open.email}`}>{open.email}</a>}<Link className="adm-btn gold" href={`/admin/situs?baru&permintaan=${open.id}&nama=${encodeURIComponent(open.business || open.name)}&template=${open.template_slug}`}>Buat website dari permintaan ini</Link></div>
          <table className="adm-table"><tbody>
            <tr><td style={{ width: 170 }}>Nama</td><td>{open.name}</td></tr>
            {Object.entries(LABELS).map(([key, label]) => { const value = open.data[key]; const text = Array.isArray(value) ? value.join(", ") : String(value ?? ""); return text && <tr key={key}><td>{label}</td><td style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{text}</td></tr> })}
            {open.files.map((file, i) => <tr key={file.name}><td>Berkas</td><td><button className="adm-btn sm" onClick={() => act(async () => { const { url } = await api<{ url: string }>(`permintaan/${open.id}/berkas?n=${i}`); window.open(url, "_blank", "noopener") }, "Berkas dibuka.")}>{file.name}</button></td></tr>)}
          </tbody></table>
          <RequestAdvice key={open.id} data={open.data} slug={open.kind === "template" ? open.template_slug : ""} name={open.name} business={open.business} whatsapp={open.whatsapp} />
          <form className="adm-grid" onSubmit={async (event) => { event.preventDefault(); if (await act(() => api(`permintaan/${open.id}`, "PUT", { consult_status: open.consult_status, quote_status: open.quote_status, work_status: open.work_status, notes: open.notes }), "Status disimpan.")) { setOpen(null); await load() } }}>
            <div className="adm-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>{FLOWS.map(([key, label, options]) => <label key={key} className="adm-field"><span>{label}</span><select value={open[key]} onChange={(event) => setOpen({ ...open, [key]: event.target.value })}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>)}</div>
            <label className="adm-field"><span>Catatan tim</span><textarea value={open.notes} onChange={(event) => setOpen({ ...open, notes: event.target.value })} /></label>
            <div className="adm-row" style={{ justifyContent: "space-between" }}><button className="adm-btn go">Simpan</button><button type="button" className="adm-btn bad" onClick={async () => { if (window.confirm(`Hapus permintaan ${open.code} secara permanen?`) && (await act(() => api(`permintaan/${open.id}?nama=${open.code}`, "DELETE"), "Permintaan dihapus."))) { setOpen(null); await load() } }}>Hapus permintaan</button></div>
          </form>
        </Modal>
      )}
    </>
  )
}
