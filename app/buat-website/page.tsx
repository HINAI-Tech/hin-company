import type { Metadata } from "next"
import Link from "next/link"

import { Compare } from "@/components/website/compare"
import { TwoWays } from "@/components/website/two-ways"
import { SITE_URL } from "@/lib/site"
import { cover } from "@/lib/site/cover"
import { whatsappLink } from "@/lib/website-request"

import "@/components/website/website.css"

export const metadata: Metadata = {
  title: "Buat Website: Custom atau Pilih Template | HINAI Tech",
  description: "Dua cara membuat website bersama HINAI Tech: desain khusus untuk brand Anda, atau pilih sendiri dari katalog template yang bisa dicoba langsung.",
  keywords: ["buat website", "jasa pembuatan website", "template website", "custom website", "website umkm"],
  openGraph: { title: "Wujudkan Website Sesuai Keinginan Anda", description: "Pilih desain custom atau tentukan sendiri dari katalog template.", url: `${SITE_URL}/buat-website`, type: "website", images: [cover("huni-properti")] },
}

const ROWS = [
  ["Yang menentukan desain", "Tim HINAI Tech bersama Anda", "Anda sendiri, dari katalog"],
  ["Titik awal", "Kosong, disusun dari kebutuhan brand", "Desain yang sudah bisa dicoba"],
  ["Struktur halaman", "Dirancang khusus", "Mengikuti template, bisa disesuaikan"],
  ["Cocok bila", "Brand sudah punya karakter kuat atau butuh alur khusus", "Sudah tahu selera dan ingin cepat memutuskan"],
  ["Biaya", "Mengikuti kebutuhan dan hasil konsultasi", "Mengikuti template dan penyesuaian yang diminta"],
]

const STEPS = [
  ["Pilih caranya", "Custom atau template. Keduanya bisa dibicarakan dulu lewat WhatsApp."],
  ["Isi kebutuhan", "Formulir singkat. Isiannya tersimpan di perangkat Anda sampai dikirim."],
  ["Konsultasi dan penawaran", "Tim kami menghubungi Anda untuk memastikan kebutuhan dan biayanya."],
  ["Website dikerjakan", "Pengerjaan dimulai setelah Anda menyetujui penawaran."],
]

export default function BuatWebsitePage() {
  const schema = {
    "@context": "https://schema.org", "@type": "Service", name: "Jasa Pembuatan Website", serviceType: "Pembuatan website", url: `${SITE_URL}/buat-website`, areaServed: "ID",
    provider: { "@type": "Organization", name: "HINAI Tech", url: SITE_URL, logo: `${SITE_URL}/HINAI_Tech_Logo.png` },
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Cara pembuatan", itemListElement: [{ "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Website by HINAI Tech", url: `${SITE_URL}/buat-website/custom` } }, { "@type": "Offer", itemOffered: { "@type": "Service", name: "Choose Your Own Template", url: `${SITE_URL}/pilih-template` } }] },
  }
  return (
    <div className="web">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="dark pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="w grid items-center gap-10 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
          <div className="in">
            <h1>Wujudkan Website Sesuai Keinginan Anda.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#c5cfe4]">Setiap bisnis memiliki karakter dan kebutuhan yang berbeda. Karena itu, HINAI Tech memberikan dua cara untuk mewujudkan website impian Anda. Pilih desain yang dibuat khusus untuk brand Anda atau tentukan sendiri dari koleksi template profesional kami.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#cara" className="btn gold">Mulai Buat Website</a>
              <Link href="/pilih-template" className="btn line">Lihat Pilihan Template</Link>
            </div>
          </div>
          <Compare />
        </div>
      </section>

      <section id="cara" className="scroll-mt-24 bg-[#060d1d] py-16 text-white lg:py-20">
        <div className="w">
          <h2 className="mb-9">Pilih cara yang paling nyaman</h2>
          <TwoWays />
        </div>
      </section>

      <section className="light py-16 lg:py-20">
        <div className="w">
          <h2>Bedanya di mana?</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-start">
              <thead><tr className="border-b-2 border-[#0b1a36]"><th className="py-3 pe-4" /><th scope="col" className="py-3 pe-6 text-start text-lg">Custom Website</th><th scope="col" className="py-3 text-start text-lg">Pilih Template</th></tr></thead>
              <tbody>{ROWS.map(([label, a, b]) => <tr key={label} className="border-b border-[#d9deea] align-top"><th scope="row" className="w-[24%] py-4 pe-4 text-start font-medium text-[#566076]">{label}</th><td className="w-[38%] py-4 pe-6">{a}</td><td className="py-4">{b}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-6 text-[#566076]"><span>Paket harga pembuatan website yang berlaku ada di</span>{" "}<Link href="/services/web" className="font-semibold text-[#0b1a36] underline underline-offset-4">halaman layanan website</Link></p>
        </div>
      </section>

      <section className="bg-[#f3f5fa] py-16 text-[#0d1424] lg:py-20">
        <div className="w grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <h2>Dari pilihan sampai website jadi</h2>
          <ol className="grid gap-0">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[3.2rem_1fr] border-t border-[#c6cede] py-5"><span className="text-2xl font-bold tabular-nums text-[#a67c1f]">{i + 1}</span><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-1 text-[#566076]">{text}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dark py-14">
        <div className="w flex flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-2xl">Masih Bingung Memilih?</h2>
          <a className="btn gold" href={whatsappLink("Halo HINAI Tech, saya masih bingung memilih website custom atau template. Boleh konsultasi?")} target="_blank" rel="noopener noreferrer">Konsultasikan Gratis dengan HINAI Tech.</a>
        </div>
      </section>
    </div>
  )
}
