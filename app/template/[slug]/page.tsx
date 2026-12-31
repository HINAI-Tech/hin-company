import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Check } from "lucide-react"

import { TrackView } from "@/components/track-view"
import { LiveShot } from "@/components/website/live-shot"
import { LivePreview } from "@/components/website/live-preview"
import { SITE_URL } from "@/lib/site"
import { builtIn } from "@/lib/site/catalog"
import { cover } from "@/lib/site/cover"
import { priceText, templateBySlug, templateList } from "@/lib/templates"

import "@/components/website/website.css"

type Props = { params: { slug: string } }

export const revalidate = 300

export const generateStaticParams = async () => (await templateList()).slice(0, 24).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await templateBySlug(params.slug)
  if (!item) return {}
  return {
    title: `${item.name}: Template Website ${item.category} | HINAI Tech`,
    description: `${item.description} Coba langsung di ukuran desktop dan HP sebelum memesan.`,
    openGraph: { title: `Template ${item.name}`, description: item.description, url: `${SITE_URL}/template/${item.slug}`, type: "website", images: [cover(item.slug, item.shot_desktop)] },
  }
}

export default async function TemplatePage({ params }: Props) {
  const item = await templateBySlug(params.slug)
  if (!item) notFound()
  const all = await templateList()
  const others = [...all.filter((one) => one.slug !== item.slug && one.category === item.category), ...all.filter((one) => one.slug !== item.slug && one.category !== item.category)].slice(0, 3)
  const usaha = builtIn(item.slug)?.usaha
  const order = `/pesan-website?template=${item.slug}`
  const schema = [
    { "@context": "https://schema.org", "@type": "CreativeWork", name: `Template ${item.name}`, description: item.description, genre: item.category, image: new URL(cover(item.slug, item.shot_desktop), SITE_URL).href, url: `${SITE_URL}/template/${item.slug}`, creator: { "@type": "Organization", name: "HINAI Tech", url: SITE_URL } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Buat Website", "/buat-website"], ["Pilih Template", "/pilih-template"], [item.name, `/template/${item.slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })) },
  ]

  return (
    <div className="web">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <TrackView kind="template" slug={item.slug} />
      <div className="light pb-20 pt-28 lg:pt-36">
        <div className="w">
          <Link href="/pilih-template" className="inline-flex items-center gap-2 font-medium text-[#566076] hover:text-[#0b1a36]"><ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden /><span>Semua template</span></Link>
          <div className="mb-8 mt-5 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl"><h1 data-no-translate>{item.name}</h1>{usaha ? <p className="mt-4 text-lg leading-relaxed text-[#3b465c]"><span>Siap dipakai untuk:</span> <b>{usaha}</b></p> : <p className="mt-4 text-lg leading-relaxed text-[#3b465c]">{item.description}</p>}</div>
            <Link href={order} className="btn gold">Pilih Template</Link>
          </div>

          {item.preview_url ? <LivePreview url={item.preview_url} name={item.name} /> : item.shot_desktop && <img src={item.shot_desktop} alt={`Tampilan desktop template ${item.name}`} className="rounded-2xl border border-[#d9deea]" />}

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr_.9fr]">
            <section><h2 className="!text-2xl">Fitur yang tersedia</h2><ul className="mt-5 grid gap-3">{item.features.map((feature) => <li key={feature} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#b98a26]" aria-hidden /><span>{feature}</span></li>)}</ul></section>
            <section><h2 className="!text-2xl">Struktur halaman</h2><ol className="mt-5">{item.pages.map((page) => <li key={page} className="border-t border-[#d9deea] py-3"><span>{page}</span></li>)}</ol></section>
            <aside className="self-start rounded-2xl bg-[#0b1a36] p-7 text-white">
              <p className="text-sm text-[#c5cfe4]">Harga</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">{priceText(item)}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#c5cfe4]">Bila membutuhkan fitur atau pengembangan tambahan, biaya akhir mengikuti kebutuhan dan hasil konsultasi.</p>
              <dl className="mt-5 grid gap-3 border-t border-[#27406f] pt-5 text-sm"><div><dt className="text-[#c5cfe4]">Kategori</dt><dd className="font-semibold">{item.category}</dd></div><div><dt className="text-[#c5cfe4]">Gaya desain</dt><dd className="font-semibold">{item.style}</dd></div></dl>
              <Link href={order} className="btn gold mt-6 w-full">Pilih Template</Link>
            </aside>
          </div>

          <section className="mt-16 rounded-2xl bg-[#f3f5fa] p-7 sm:p-10">
            <h2 className="!text-2xl">Yang Anda terima</h2>
            <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">{["Tampilan sama persis dengan preview di atas, isinya diganti dengan usaha Anda", "Bisa online dengan domain Anda sendiri, lengkap dengan HTTPS", "Pesanan dan formulir masuk ke WhatsApp serta tersimpan di dashboard", "Akses untuk mengubah tulisan, foto, dan harga sendiri bila diperlukan", "Source code lengkap bisa diminta", "Tampil rapi di HP, tablet, dan komputer"].map((text) => <li key={text} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#b98a26]" aria-hidden /><span>{text}</span></li>)}</ul>
            <Link href={order} className="btn gold mt-7">Pilih Template</Link>
          </section>

          {others.length > 0 && (
            <section className="mt-16">
              <h2 className="!text-2xl">Desain lain</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">{others.map((one) => <Link key={one.slug} href={`/template/${one.slug}`} className="tpl group"><span className="shot"><LiveShot url={one.preview_url} image={one.thumbnail || one.shot_desktop} name={one.name} /></span><span data-no-translate className="mt-3 block font-semibold group-hover:underline">{one.name}</span><span className="chip">{one.category}</span></Link>)}</div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
