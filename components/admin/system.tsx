"use client"

import { useState } from "react"

import { act, api, Head, Modal, State, useApi, when } from "@/components/admin/ui"

type Backup = { name: string; size: number; created_at: string }
const weight = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`)

export function BackupPage() {
  const { data, error, load } = useApi<Backup[]>("cadangan")
  const [busy, setBusy] = useState(false)
  const make = async () => {
    setBusy(true)
    if (await act(() => api("cadangan", "POST"), "Backup selesai dibuat.")) await load()
    setBusy(false)
  }
  const download = (item: Backup) => act(async () => window.location.assign((await api<{ url: string }>(`cadangan/${item.name}`)).url), "Unduhan dimulai.")
  return (
    <>
      <Head title="Database dan backup" sub="Backup otomatis dibuat setiap hari sekitar pukul 02.00 WIB. Yang disimpan di VPS: 14 backup otomatis dan 14 backup manual terakhir."><button className="adm-btn go" disabled={busy} onClick={make}>{busy ? "Membuat backup..." : "Buat backup sekarang"}</button></Head>
      <State error={error} loading={!data} empty={data?.length === 0 && "Belum ada backup. Buat yang pertama sekarang."}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Waktu</th><th>Berkas</th><th>Jenis</th><th>Ukuran</th><th /></tr></thead>
          <tbody>{data?.map((item) => <tr key={item.name}><td style={{ whiteSpace: "nowrap" }}>{when(item.created_at)}</td><td>{item.name}</td><td>{item.name.includes("-manual") ? "Manual" : "Otomatis"}</td><td>{weight(item.size)}</td><td style={{ textAlign: "right" }}><button className="adm-btn sm" onClick={() => download(item)}>Unduh</button></td></tr>)}</tbody></table></div>
      </State>
      <p className="adm-sub" style={{ marginTop: 14, maxWidth: 720 }}>Satu berkas berisi seluruh database dan semua gambar serta lampiran. Isinya memuat data pribadi klien, jadi simpan di tempat yang aman. Unduh secara berkala: backup di VPS ikut hilang bila VPS-nya rusak.</p>
    </>
  )
}

type Brief = Record<string, unknown> & { id: string; created_at: string; company_name: string | null; pic_name: string | null; project_name: string | null; service_type: string | null; whatsapp: string | null; assets: { originalName: string }[] }
const LABELS: Record<string, string> = {
  service_type: "Layanan", pic_name: "Penanggung jawab", position: "Jabatan", company_name: "Perusahaan", email: "Email", whatsapp: "WhatsApp", company_address: "Alamat", operational_area: "Area operasional", current_website: "Website saat ini",
  social_media: "Media sosial", project_name: "Nama proyek", business_description: "Deskripsi bisnis", project_goals: "Tujuan proyek", launch_target: "Target peluncuran", target_audience: "Target audiens", competitors: "Kompetitor", references: "Referensi",
  reference_reason: "Alasan referensi", visual_style: "Gaya visual", primary_color: "Warna utama", tagline: "Tagline", additional_notes: "Catatan tambahan", agreements: "Persetujuan",
}
const words = (value: unknown) => (Array.isArray(value) ? value.join(", ") : value && typeof value === "object" ? JSON.stringify(value) : String(value ?? ""))

export function BriefPage() {
  const { data, error, load } = useApi<Brief[]>("brief")
  const [open, setOpen] = useState<Brief | null>(null)
  return (
    <>
      <Head title="Brief proyek" sub="Kiriman dari formulir kebutuhan proyek di situs." />
      <State error={error} loading={!data} empty={data?.length === 0 && "Belum ada brief yang masuk."}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Klien</th><th>Proyek</th><th>Layanan</th><th>Masuk</th><th /></tr></thead>
          <tbody>{data?.map((item) => <tr key={item.id}><td><b>{item.company_name || item.pic_name || "-"}</b><br /><span className="adm-sub" style={{ fontSize: 13 }}>{item.pic_name}</span></td><td>{item.project_name || "-"}</td><td>{item.service_type || "-"}</td><td style={{ whiteSpace: "nowrap" }}>{when(item.created_at)}</td><td><button className="adm-btn sm" onClick={() => setOpen(item)}>Buka</button></td></tr>)}</tbody></table></div>
      </State>
      {open && (
        <Modal title={open.company_name || open.pic_name || "Brief proyek"} onClose={() => setOpen(null)}>
          {open.whatsapp && <div className="adm-row"><a className="adm-btn go" href={`https://wa.me/${open.whatsapp.replace(/\D/g, "").replace(/^0/, "62")}`} target="_blank" rel="noopener">WhatsApp {open.whatsapp}</a></div>}
          <table className="adm-table"><tbody>
            {Object.entries(LABELS).map(([key, label]) => words(open[key]) && <tr key={key}><td style={{ width: 170 }}>{label}</td><td style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{words(open[key])}</td></tr>)}
            {open.assets.map((file, i) => <tr key={i}><td>Berkas</td><td><button className="adm-btn sm" onClick={() => act(async () => { const { url } = await api<{ url: string }>(`brief/${open.id}/berkas?n=${i}`); window.open(url, "_blank", "noopener") }, "Berkas dibuka.")}>{file.originalName}</button></td></tr>)}
          </tbody></table>
          <div><button className="adm-btn bad" onClick={async () => { if (window.confirm("Hapus brief ini secara permanen?") && (await act(() => api(`brief/${open.id}?nama=${encodeURIComponent(open.company_name ?? "")}`, "DELETE"), "Brief dihapus."))) { setOpen(null); await load() } }}>Hapus brief</button></div>
        </Modal>
      )}
    </>
  )
}
