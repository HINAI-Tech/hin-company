import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import "./website.css"

const CUSTOM = ["Desain sesuai identitas brand.", "Warna dan tipografi disesuaikan.", "Layout dan struktur khusus.", "Konsultasi kebutuhan website.", "Pengembangan oleh tim HINAI Tech."]
const TEMPLATE = ["Banyak pilihan desain.", "Berbagai kategori website.", "Preview tampilan sebelum memesan.", "Pilih desain sesuai preferensi.", "Dapat mengajukan penyesuaian."]

const List = ({ items }: { items: string[] }) => (
  <ul>{items.map((item) => <li key={item}><Check className="h-4 w-4" aria-hidden /><span>{item}</span></li>)}</ul>
)

/** Meja kerja desain: logo, palet, huruf, dan kerangka halaman yang bergeser saat disorot. */
const Board = () => (
  <div className="board" aria-hidden data-no-translate>
    <div className="p1" style={{ left: 0, top: 6, width: "34%", height: 150, background: "#d9ad4a", display: "grid", placeItems: "center" }}>
      <svg viewBox="0 0 100 100" width="74"><path d="M50 8 88 30v40L50 92 12 70V30z" fill="none" stroke="#0b1a36" strokeWidth="7" /><path d="M36 34v32M64 34v32M36 50h28" stroke="#0b1a36" strokeWidth="9" /></svg>
    </div>
    <div className="p2" style={{ left: 0, top: 172, width: "34%", height: 120, display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", overflow: "hidden" }}>
      {["#2f5bb7", "#f0cf82", "#fff", "#060d1d"].map((color) => <span key={color} style={{ background: color }} />)}
    </div>
    <div className="p3" style={{ left: "38%", top: 0, width: "62%", height: 104, background: "#fff", color: "#0b1a36", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: 62, fontWeight: 800, letterSpacing: "-.06em", lineHeight: 1 }}>Aa</span>
      <span style={{ display: "grid", gap: 8, width: "52%" }}>{[100, 82, 58].map((n) => <i key={n} style={{ height: 8, width: `${n}%`, background: "#0b1a3633", borderRadius: 9 }} />)}</span>
    </div>
    <div className="p4" style={{ left: "38%", top: 120, width: "62%", height: 200, background: "#e9eef8", padding: 14 }}>
      <svg viewBox="0 0 300 170" width="100%"><g fill="none" stroke="#2f5bb7" strokeWidth="2"><path d="M2 2h296v26H2zM2 40h180v92H2zM196 40h102v40H196zM196 92h102v40H196zM2 144h296v60H2z" /><path d="m2 40 180 92M182 40 2 132" strokeWidth="1" strokeDasharray="4 5" /></g><path d="M14 11h40v8H14zM206 11h20v8h-20zM236 11h20v8h-20zM266 11h20v8h-20z" fill="#2f5bb7" /></svg>
    </div>
  </div>
)

export function TwoWays() {
  return (
    <div className="duo">
      <article className="pick a">
        <div className="art"><Board /></div>
        <div className="txt">
          <h3>Dirancang Khusus untuk Brand Anda.</h3>
          <p>Serahkan proses desain dan pengembangan kepada HINAI Tech. Kami akan menyesuaikan tampilan website berdasarkan identitas, karakter, dan kebutuhan bisnis Anda.</p>
          <List items={CUSTOM} />
          <Link href="/buat-website/custom" className="btn gold"><span>Konsultasikan Website Saya</span><ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden /></Link>
        </div>
      </article>
      <article className="pick b">
        <div className="art fan" aria-hidden>
          <img src="/templates/gambar/kirana-lookbook-desktop.webp" alt="" loading="lazy" width={1440} height={900} />
          <img src="/templates/gambar/pasar-rumah-desktop.webp" alt="" loading="lazy" width={1440} height={900} />
          <img src="/templates/gambar/rute-nusantara-desktop.webp" alt="" loading="lazy" width={1440} height={900} />
        </div>
        <div className="txt">
          <h3>Pilih Desain Website Sendiri.</h3>
          <p>Temukan desain yang paling sesuai dengan selera dan kebutuhan Anda melalui berbagai pilihan template website profesional.</p>
          <List items={TEMPLATE} />
          <Link href="/pilih-template" className="btn gold"><span>Jelajahi Template</span><ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden /></Link>
        </div>
      </article>
    </div>
  )
}

/** Bagian di beranda. */
export function WebsiteChoice() {
  return (
    <section className="web" aria-labelledby="pilih-website">
      <div className="dark" style={{ paddingBlock: "clamp(4rem, 8vw, 6.5rem)" }}>
        <div className="w">
          <h2 id="pilih-website">Website Impian Anda, Pilihan Anda.</h2>
          <p className="mb-10 mt-4 max-w-3xl text-lg leading-relaxed text-[#c5cfe4]">Kami memberikan kebebasan untuk menentukan bagaimana website Anda dibuat. Pilih layanan custom yang dirancang khusus oleh tim HINAI Tech atau tentukan sendiri desain website dari berbagai pilihan template profesional.</p>
          <TwoWays />
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#27406f] pt-7">
            <p className="text-lg font-semibold">Masih Bingung Memilih?</p>
            <a className="btn line" href="https://wa.me/6282144137914?text=Halo%20HINAI%20Tech%2C%20saya%20masih%20bingung%20memilih%20website%20custom%20atau%20template.%20Boleh%20konsultasi%3F" target="_blank" rel="noopener noreferrer">Konsultasikan Gratis dengan HINAI Tech.</a>
          </div>
        </div>
      </div>
    </section>
  )
}
