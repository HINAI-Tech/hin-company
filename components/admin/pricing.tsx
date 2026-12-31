"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"

import { Head, useApi } from "@/components/admin/ui"
import type { WebTemplate } from "@/data/web-templates"
import { ADDONS, advise, adviseRequest, DOMAINS, offer, pack, PACKAGES, rp, type Advice, type Domain, type PackageId } from "@/lib/pricing"

type Row = Pick<WebTemplate, "slug" | "name" | "category" | "description" | "features" | "price">

export function AdviceView({ advice, onPick }: { advice: Advice; onPick?: (id: PackageId) => void }) {
  const steps: [string, PackageId][] = ([["Hemat", advice.hemat], ["Disarankan", advice.saran], ["Bila kebutuhannya bertambah", advice.naik]] as [string, PackageId][]).filter(([, id], i) => i === 1 || id !== advice.saran)
  return (
    <div className="adm-grid" style={{ gap: 10 }}>
      <div className="adm-advice">{steps.map(([label, id]) => { const item = pack(id); return <div key={label} className={id === advice.saran ? "on" : ""}><span>{label}</span><b>{item.name}</b><strong>{rp(item.price)}</strong><small>{item.pages ? `${item.pages} halaman, ` : ""}{item.days}</small>{onPick && <button type="button" className="adm-btn sm" onClick={() => onPick(id)}>Pakai</button>}</div> })}</div>
      <p className="adm-sub">{advice.why}{advice.note && <> <b>{advice.note}</b></>}</p>
    </div>
  )
}

const copy = (text: string) => navigator.clipboard.writeText(text).then(() => toast.success("Penawaran disalin."), () => toast.error("Gagal menyalin. Blok teksnya lalu salin manual."))

/** Hitungan penawaran: harga paket, tambahan, potongan, dan sisa setelah biaya domain. */
export function Quote({ id, setId, name, business, template, whatsapp }: { id: PackageId; setId: (id: PackageId) => void; name?: string; business?: string; template?: string; whatsapp?: string }) {
  const item = pack(id)
  const [domain, setDomain] = useState<Domain | "">("")
  const [extras, setExtras] = useState<string[]>([])
  const [logo, setLogo] = useState(50_000)
  const [cut, setCut] = useState("")
  const chosen = domain || item.domain
  const rows = ADDONS.filter((row) => extras.includes(row.id)).map((row) => ({ name: row.name, price: row.id === "logo" ? logo : row.price }))
  const gross = item.price + rows.reduce((sum, row) => sum + row.price, 0)
  const discount = Math.min(gross, Number(cut.replace(/\D/g, "")) || 0)
  const text = offer({ name, business, template, item, extras: rows, discount })
  const line = (label: string, value: string, strong = false) => <tr><td>{label}</td><td className="num" style={{ whiteSpace: "nowrap" }}>{strong ? <b>{value}</b> : value}</td></tr>
  return (
    <div className="adm-quote">
      <div className="adm-grid" style={{ gap: 12, alignContent: "start" }}>
        <label className="adm-field"><span>Paket</span><select value={id} onChange={(event) => { setId(event.target.value as PackageId); setDomain("") }}>{PACKAGES.map((row) => <option key={row.id} value={row.id}>{row.name}, {rp(row.price)}</option>)}</select></label>
        <label className="adm-field"><span>Domain</span><select value={chosen} onChange={(event) => setDomain(event.target.value as Domain)}>{(Object.keys(DOMAINS) as Domain[]).map((key) => <option key={key}>{key}</option>)}</select>{DOMAINS[chosen].needs && <small>Klien perlu menyiapkan {DOMAINS[chosen].needs}.</small>}</label>
        <fieldset className="adm-list"><legend>Tambahan</legend>{ADDONS.map((row) => <label key={row.id} className="adm-check"><input type="checkbox" checked={extras.includes(row.id)} onChange={(event) => setExtras(event.target.checked ? [...extras, row.id] : extras.filter((key) => key !== row.id))} />{row.name}, {row.range ?? rp(row.price)}</label>)}</fieldset>
        {extras.includes("logo") && <label className="adm-field"><span>Harga logo: {rp(logo)}</span><input type="range" min={50_000} max={250_000} step={10_000} value={logo} onChange={(event) => setLogo(Number(event.target.value))} /></label>}
        <label className="adm-field"><span>Potongan (rupiah)</span><input inputMode="numeric" value={cut} onChange={(event) => setCut(event.target.value)} /></label>
      </div>
      <div className="adm-grid" style={{ gap: 12, alignContent: "start" }}>
        <table className="adm-table"><tbody>
          {line(item.name, rp(item.price))}{rows.map((row) => <tr key={row.name}><td>{row.name}</td><td className="num">{rp(row.price)}</td></tr>)}{discount > 0 && line("Potongan", `-${rp(discount)}`)}{line("Ditagihkan ke klien", rp(gross - discount), true)}
          {line(`Biaya domain ${chosen} tahun pertama`, `-${rp(DOMAINS[chosen].first)}`)}{line("Sisa untuk tim, sebelum biaya lain", rp(gross - discount - DOMAINS[chosen].first), true)}
        </tbody></table>
        <label className="adm-field"><span>Pesan penawaran</span><textarea readOnly rows={12} value={text} /></label>
        <div className="adm-row"><button type="button" className="adm-btn go" onClick={() => void copy(text)}>Salin penawaran</button>{whatsapp && <a className="adm-btn" target="_blank" rel="noopener" href={`https://wa.me/${whatsapp.replace(/\D/g, "").replace(/^0/, "62")}?text=${encodeURIComponent(text)}`}>Buka di WhatsApp</a>}</div>
      </div>
    </div>
  )
}

/** Kotak rekomendasi di dalam permintaan klien. */
export function RequestAdvice({ data, slug, name, business, whatsapp }: { data: Record<string, unknown>; slug: string; name: string; business: string; whatsapp: string }) {
  const { data: templates } = useApi<Row[]>("template")
  const [id, setId] = useState<PackageId | null>(null)
  if (slug && !templates) return <p className="adm-sub">Menyiapkan rekomendasi harga...</p>
  const template = slug ? templates?.find((item) => item.slug === slug) : null
  const advice = adviseRequest(data, template)
  return (
    <details className="adm-card" open={!!id || undefined}>
      <summary><b>Rekomendasi: paket {pack(advice.saran).name}, {rp(pack(advice.saran).price)}</b></summary>
      <div className="adm-grid" style={{ marginTop: 14 }}>
        <AdviceView advice={advice} onPick={setId} />
        {advice.extra.length > 0 && <p className="adm-warn">Belum ada di pricelist, hitung terpisah: {advice.extra.join(", ")}.</p>}
        <Quote id={id ?? advice.saran} setId={setId} name={name} business={business} template={template?.name} whatsapp={whatsapp} />
      </div>
    </details>
  )
}

const BUILDER: [string, string, string][] = [
  ["Keranjang, tombol pesan, chat WhatsApp", "Otomatis", "Pesanan masuk ke WhatsApp dan ke tab Kiriman."],
  ["Galeri, media sosial, peta, formulir", "Otomatis", "Semua ada di editor."],
  ["Jumlah halaman", "Tambah manual", "Template dimulai dari satu halaman. Tambah lewat tombol Halaman baru sampai jumlah di paket."],
  ["Hosting dan HTTPS", "Otomatis", "Memakai VPS HINAI Tech."],
  ["Domain gratis", "Beli manual", "Beli di registrar, lalu tambahkan di tab Domain."],
  ["Copywriting dan artikel gratis", "Kerjakan manual", "Jumlah artikel mengikuti paket."],
  ["Email bisnis", "Pasang manual", "Belum tersedia di builder. Siapkan di penyedia email."],
  ["Ongkos kirim", "Lewat chat", "Belum dihitung otomatis. Tim klien mengonfirmasi di WhatsApp."],
  ["Variasi, harga coret, laporan stok dan penjualan, upsell", "Belum ada", "Dijanjikan di Toko Online Premium. Perlu pengerjaan khusus, jadi pastikan waktunya sebelum menerima."],
]
const MARKET: [string, string, string, string][] = [
  ["Rumahweb Basic, 5 halaman", "Rp786.000 tahun pertama", "Ekonomis, 3 halaman: Rp750.000", "Harga hampir sama, halaman kita lebih sedikit. Tekankan copywriting dan domain .com milik klien."],
  ["Rumahweb Pro, 10 halaman", "Rp1.584.000 tahun pertama", "Business, 10 halaman: Rp2.250.000", "Kita lebih mahal. Tekankan 6 artikel, 7 kali revisi, dan maintenance."],
  ["Rumahweb Business, 15 halaman", "Rp2.382.000 tahun pertama", "Profesional, 20 halaman: Rp3.100.000", "Kita memberi 5 halaman lebih banyak dan 10 artikel."],
  ["Agensi, landing page", "Rp3 juta sampai Rp8 juta", "Landing Page: Rp500.000", "Jauh di bawah agensi. Tidak perlu memberi potongan."],
  ["Agensi, company profile 5 sampai 10 halaman", "Rp8 juta sampai Rp25 juta", "Premium sampai Business: Rp1.500.000 sampai Rp2.250.000", "Untuk perusahaan, mulai dari Business supaya tidak terlihat terlalu murah."],
  ["Agensi, toko online", "Rp25 juta sampai Rp100 juta", "Toko Online Premium: Rp2.700.000", "Lingkupnya berbeda: agensi biasanya memasukkan pembayaran dan ongkir otomatis."],
]

export function PricingPage() {
  const { data } = useApi<Row[]>("template")
  const [id, setId] = useState<PackageId>("ekonomis")
  const [slug, setSlug] = useState("")
  const [query, setQuery] = useState("")
  const [shown, setShown] = useState(20)
  const template = data?.find((item) => item.slug === slug)
  const list = (data ?? []).filter((item) => `${item.name} ${item.category} ${item.description.split(".")[0]} ${pack(advise(item).saran).name}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="adm-grid" style={{ gap: 22 }}>
      <Head title="Panduan harga" sub="Semua angka paket diambil dari pricelist di halaman layanan. Hanya tim yang bisa melihat halaman ini." />

      <section className="adm-card adm-grid">
        <h3>Buat penawaran</h3>
        <label className="adm-field" style={{ maxWidth: 420 }}><span>Template yang diminta klien</span><select value={slug} onChange={(event) => { const next = data?.find((item) => item.slug === event.target.value); setSlug(event.target.value); if (next) setId(advise(next).saran) }}><option value="">Belum memilih template</option>{data?.map((item) => <option key={item.slug} value={item.slug}>{item.name}: {item.description.split(".")[0]}</option>)}</select>{data?.length === 0 && <small>Template belum dimuat. Buka menu Template lalu klik Perbarui template bawaan.</small>}</label>
        {template && <AdviceView advice={advise(template)} onPick={setId} />}
        <Quote id={id} setId={setId} template={template?.name} />
      </section>

      <section className="adm-card adm-grid">
        <h3>Cara menentukan harga</h3>
        <ol className="adm-steps">
          <li><b>Tanya apakah klien berjualan produk.</b> Bila ya dan pesanan cukup lewat WhatsApp, pilih Toko Online Lite. Bila butuh stok dan variasi, pilih Toko Online Premium.</li>
          <li><b>Hitung halamannya.</b> Satu halaman masuk Landing Page, sampai 3 Ekonomis, sampai 5 Premium, sampai 10 Business, sampai 20 Profesional.</li>
          <li><b>Tawarkan yang disarankan lebih dulu.</b> Sebut paket hemat hanya bila klien keberatan dengan harganya.</li>
          <li><b>Pisahkan permintaan di luar paket.</b> Login anggota, pembayaran otomatis, dan dua bahasa belum ada di pricelist. Jangan dijanjikan gratis.</li>
          <li><b>Sebutkan biaya tahun kedua sejak awal.</b> Klien lebih mudah menerima sekarang daripada saat tagihan perpanjangan datang.</li>
        </ol>
      </section>

      <section className="adm-grid"><h3>Paket dan kapan ditawarkan</h3>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Paket</th><th className="num">Harga</th><th className="num">Perpanjangan</th><th className="num">Halaman</th><th>Tawarkan bila</th></tr></thead><tbody>{PACKAGES.map((item) => <tr key={item.id}><td><Link href={item.href} target="_blank"><b>{item.name}</b></Link></td><td className="num">{rp(item.price)}</td><td className="num">{item.renew ? rp(item.renew) : "Belum ada"}</td><td className="num">{item.pages || "-"}</td><td style={{ minWidth: 280 }}>{item.when}</td></tr>)}</tbody></table></div>
      </section>

      <section className="adm-grid"><h3>Rekomendasi untuk setiap template</h3>
        <input type="search" aria-label="Cari template atau usaha" placeholder="Cari template, jenis usaha, atau paket" style={{ maxWidth: 420 }} value={query} onChange={(event) => { setQuery(event.target.value); setShown(20) }} />
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Template</th><th>Jenis usaha</th><th>Hemat</th><th>Disarankan</th><th>Bila bertambah</th></tr></thead><tbody>{list.slice(0, shown).map((item) => { const advice = advise(item); const cell = (key: PackageId) => <>{pack(key).name}<br /><span className="adm-sub">{rp(pack(key).price)}</span></>; return <tr key={item.slug}><td><a href={`/template/${item.slug}`} target="_blank" rel="noopener"><b>{item.name}</b></a><br /><span className="adm-sub">{item.category}</span></td><td>{item.description.split(".")[0]}</td><td>{cell(advice.hemat)}</td><td><b>{cell(advice.saran)}</b></td><td>{cell(advice.naik)}</td></tr> })}</tbody></table></div>
        {list.length > shown && <div><button className="adm-btn" onClick={() => setShown(shown + 40)}>Tampilkan lebih banyak ({shown} dari {list.length})</button></div>}
      </section>

      <section className="adm-grid"><h3>Isi paket yang otomatis dan yang dikerjakan tim</h3>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Isi paket</th><th>Di builder</th><th>Catatan</th></tr></thead><tbody>{BUILDER.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table></div>
      </section>

      <section className="adm-grid"><h3>Posisi harga kita di pasar</h3>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Pembanding</th><th>Harganya</th><th>Paket kita</th><th>Cara menjelaskannya</th></tr></thead><tbody>{MARKET.map(([a, b, c, d]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody></table></div>
        <p className="adm-sub">Harga Rumahweb sudah termasuk biaya setup, dicatat 23 Oktober 2026 oleh <a href="https://forgelo.com/blog/jasa-pembuatan-website-kediri" target="_blank" rel="noopener">Forgelo</a>. Kisaran agensi dari <a href="https://next-it.co.id/blog/berapa-biaya-buat-website-profesional-di-2026-panduan-lengkap-untuk-pemilik-bisnis" target="_blank" rel="noopener">Next IT</a>. Harga domain Rumahweb per 21 Desember 2026 dari <a href="https://dooha.id/harga-domain-id/" target="_blank" rel="noopener">Dooha</a>. Cek lagi sebelum mengutipnya ke klien.</p>
      </section>

      <section className="adm-card adm-grid">
        <h3>Yang masih perlu Anda putuskan</h3>
        <ol className="adm-steps">
          <li><b>Perpanjangan empat paket website dan tiga paket portofolio belum tertulis.</b> Klien pasti bertanya di tahun kedua.</li>
          <li><b>Premium Portfolio lebih murah dari Ekonomis.</b> Rp500.000 untuk 6 halaman, sedangkan Ekonomis Rp750.000 untuk 3 halaman. Bila ditanya, jelaskan bahwa paket portofolio khusus untuk perorangan.</li>
          <li><b>Halaman reseller menyebut harga normal Rp2.500.000.</b> Angka itu tidak ada di pricelist mana pun.</li>
          <li><b>Pembayaran otomatis, dua bahasa, booking, dan login anggota belum punya harga.</b> Keempatnya bisa dicentang klien di formulir.</li>
        </ol>
      </section>
    </div>
  )
}
