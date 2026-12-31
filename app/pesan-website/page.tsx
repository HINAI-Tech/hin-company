import type { Metadata } from "next"
import Link from "next/link"

import { OrderForm } from "@/components/website/order-form"
import { priceText, templateBySlug, templateList } from "@/lib/templates"

import "@/components/website/website.css"

export const metadata: Metadata = {
  title: "Pesan Website dari Template | HINAI Tech",
  description: "Ajukan pembuatan website memakai template pilihan Anda, apa adanya atau dengan penyesuaian.",
  // Isinya sama untuk setiap template, jadi cukup katalognya yang diindeks.
  robots: { index: false, follow: true },
  alternates: { canonical: "/pesan-website" },
}

export default async function PesanWebsitePage({ searchParams }: { searchParams: { template?: string | string[] } }) {
  const slug = typeof searchParams.template === "string" ? searchParams.template : ""
  const item = slug ? await templateBySlug(slug) : undefined

  if (!item) {
    const list = await templateList()
    return (
      <div className="web"><div className="light pb-24 pt-32 lg:pt-40"><div className="w">
        <h1>Pilih templatenya dulu</h1>
        <p className="mt-4 text-lg text-[#566076]">{slug ? "Template itu sudah tidak tersedia. Pilih salah satu di bawah ini." : "Tekan salah satu desain untuk melanjutkan pemesanan."}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((one) => <Link key={one.slug} href={`/pesan-website?template=${one.slug}`} className="tpl group"><span className="shot"><img className="d" src={one.thumbnail || one.shot_desktop} alt="" width={1440} height={900} loading="lazy" /></span><span data-no-translate className="mt-3 block text-lg font-semibold group-hover:underline">{one.name}</span><span className="chip">{one.category}</span></Link>)}</div>
      </div></div></div>
    )
  }

  return (
    <div className="web"><div className="light pb-24 pt-32 lg:pt-40"><div className="w grid items-start gap-12 lg:grid-cols-[1fr_400px]">
      <div className="order-2 lg:order-1"><h1 className="mb-9 !text-4xl sm:!text-5xl">Ajukan pembuatan website</h1><OrderForm template={{ slug: item.slug, name: item.name }} /></div>
      <aside className="order-1 overflow-hidden rounded-2xl bg-[#0b1a36] text-white lg:sticky lg:top-28 lg:order-2">
        <img src={item.thumbnail || item.shot_desktop} alt={`Tampilan template ${item.name}`} width={1440} height={900} className="w-full" />
        <div className="p-6">
          <p className="text-sm text-[#c5cfe4]">Template pilihan Anda</p><p data-no-translate className="mt-1 text-2xl font-bold tracking-tight">{item.name}</p><p className="mt-1 text-[#c5cfe4]">{item.category}</p>
          <p className="mt-4 text-lg font-semibold text-[#f0cf82]">{priceText(item)}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#c5cfe4]">Bila membutuhkan fitur atau pengembangan tambahan, biaya akhir mengikuti kebutuhan dan hasil konsultasi.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold"><Link href={`/template/${item.slug}`} className="underline underline-offset-4">Lihat preview</Link><Link href="/pilih-template" className="underline underline-offset-4">Ganti template</Link></div>
        </div>
      </aside>
    </div></div></div>
  )
}
