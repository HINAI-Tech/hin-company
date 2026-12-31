import type { Metadata } from "next"

import { Catalog } from "@/components/website/catalog"
import { SITE_URL } from "@/lib/site"
import { priceText, templateCategories, templateList } from "@/lib/templates"

import "@/components/website/website.css"

export const revalidate = 300

export const metadata: Metadata = {
  title: "Pilih Template Website | HINAI Tech",
  description: "Katalog template website untuk toko, restoran, sekolah, klinik, properti, portofolio, dan lainnya. Coba langsung sebelum memesan.",
  keywords: ["template website", "contoh desain website", "template toko online", "template company profile", "pilih desain website"],
  openGraph: { title: "Pilih Template Website", description: "Coba langsung setiap desain sebelum memesan.", url: `${SITE_URL}/pilih-template`, type: "website", images: ["/templates/gambar/pasar-rumah-desktop.webp"] },
}

export default async function PilihTemplatePage() {
  const [templates, categories] = await Promise.all([templateList(), templateCategories()])
  const items = templates.map((item) => ({ slug: item.slug, name: item.name, category: item.category, description: item.description, style: item.style, features: item.features, shot_desktop: item.thumbnail || item.shot_desktop, shot_mobile: item.shot_mobile, price: item.price, priceText: priceText(item), sort: item.sort, created: (item as { created_at?: string }).created_at ?? "", popular: item.picks * 5 + item.views }))
  const names = Array.from(new Set([...categories.map((item) => item.name), ...items.map((item) => item.category)])).filter(Boolean)
  const schema = { "@context": "https://schema.org", "@type": "ItemList", name: "Template website HINAI Tech", itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: `${SITE_URL}/template/${item.slug}` })) }

  return (
    <div className="web">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="dark pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="w grid items-end gap-6 lg:grid-cols-[1.25fr_1fr]"><h1>Pilih desain, coba langsung, lalu pesan</h1><p className="text-lg leading-relaxed text-[#c5cfe4]">Setiap template punya susunan dan cara kerja sendiri. Buka preview-nya, tekan tombolnya, dan lihat di ukuran HP sebelum memutuskan.</p></div>
      </section>
      <section className="light py-12 lg:py-16"><div className="w"><Catalog items={items} categories={names} start="" /></div></section>
    </div>
  )
}
