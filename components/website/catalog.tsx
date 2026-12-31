"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"

export type CatalogItem = { slug: string; name: string; category: string; description: string; style: string; features: string[]; shot_desktop: string; shot_mobile: string; price: number | null; priceText: string; sort: number; created: string; popular: number }

const PRICE = [["", "Semua harga"], ["ada", "Harga sudah ditetapkan"], ["konsultasi", "Konsultasi penawaran"]] as const

export function Catalog({ items, categories, start }: { items: CatalogItem[]; categories: string[]; start: string }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState(categories.includes(start) ? start : "")
  const [style, setStyle] = useState("")
  const [price, setPrice] = useState("")
  const [order, setOrder] = useState("pilihan")

  const styles = useMemo(() => Array.from(new Set(items.map((item) => item.style).filter(Boolean))).sort(), [items])
  // Pilihan ini baru muncul kalau datanya memang ada.
  const hasPrice = items.some((item) => item.price !== null)
  const hasPopular = items.some((item) => item.popular > 0)
  const count = (name: string) => items.filter((item) => item.category === name).length

  const list = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return items
      .filter((item) => (!category || item.category === category) && (!style || item.style === style) && (!price || (price === "ada") === (item.price !== null)) && words.every((word) => `${item.name} ${item.category} ${item.description} ${item.style} ${item.features.join(" ")}`.toLowerCase().includes(word)))
      .sort((a, b) => (order === "terbaru" ? b.created.localeCompare(a.created) || b.sort - a.sort : order === "populer" ? b.popular - a.popular : order === "nama" ? a.name.localeCompare(b.name) : a.sort - b.sort))
  }, [items, query, category, style, price, order])

  const reset = () => { setQuery(""); setCategory(""); setStyle(""); setPrice("") }

  return (
    <div className="cat">
      <aside aria-label="Kategori template">
        <button type="button" aria-pressed={!category} onClick={() => setCategory("")}><span>Semua kategori</span><span className="tabular-nums">{items.length}</span></button>
        {categories.map((name) => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}><span>{name}</span><span className="tabular-nums opacity-60">{count(name) || ""}</span></button>)}
      </aside>
      <div>
        <div className="mb-7 grid gap-3 sm:grid-cols-2 xl:flex">
          <label className="relative xl:flex-1"><span className="sr-only">Cari template</span><Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#566076]" aria-hidden /><input type="search" placeholder="Cari template" value={query} onChange={(event) => setQuery(event.target.value)} style={{ paddingInlineStart: "2.9rem" }} /></label>
          <select className="lg:!hidden" aria-label="Kategori" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">Semua kategori</option>{categories.map((name) => <option key={name}>{name}</option>)}</select>
          <select className="xl:!w-56" aria-label="Gaya desain" value={style} onChange={(event) => setStyle(event.target.value)}><option value="">Semua gaya</option>{styles.map((name) => <option key={name}>{name}</option>)}</select>
          {hasPrice && <select className="xl:!w-56" aria-label="Harga" value={price} onChange={(event) => setPrice(event.target.value)}>{PRICE.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>}
          <select className="xl:!w-44" aria-label="Urutkan" value={order} onChange={(event) => setOrder(event.target.value)}><option value="pilihan">Pilihan kami</option><option value="terbaru">Terbaru</option>{hasPopular && <option value="populer">Paling populer</option>}<option value="nama">Nama A–Z</option></select>
        </div>

        {list.length ? (
          <div className="tpls">
            {list.map((item, i) => (
              <article key={item.slug} className="tpl">
                <Link href={`/template/${item.slug}`} className="shot" aria-label={`Preview ${item.name}`}>
                  <img className="d" src={item.shot_desktop} alt={`Tampilan desktop template ${item.name}`} width={1440} height={900} loading={i < 2 ? "eager" : "lazy"} />
                  {item.shot_mobile && <img className="m" src={item.shot_mobile} alt="" width={780} height={1688} loading="lazy" />}
                </Link>
                <div className="mt-4 flex items-baseline justify-between gap-3"><h2 data-no-translate className="!text-2xl !tracking-tight">{item.name}</h2><span className="text-sm font-semibold text-[#8a6413]">{item.priceText}</span></div>
                <p className="chip"><span>{item.category}</span> · <span>{item.style}</span></p>
                <p className="mt-2 leading-relaxed text-[#3b465c]">{item.description}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#566076]">{item.features.slice(0, 3).map((feature) => <li key={feature} className="before:me-2 before:text-[#b98a26] before:content-['✓']"><span>{feature}</span></li>)}</ul>
                <div className="mt-4 flex gap-3"><Link href={`/template/${item.slug}`} className="btn line !min-h-[44px]">Preview</Link><Link href={`/pesan-website?template=${item.slug}`} className="btn navy !min-h-[44px]">Pilih Template</Link></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#f3f5fa] px-6 py-16 text-center">
            <h2 className="!text-2xl">{category && !count(category) ? "Belum ada template di kategori ini" : "Tidak ada template yang cocok"}</h2>
            <p className="mx-auto mt-3 max-w-md text-[#566076]">Tim kami bisa merancangnya khusus untuk Anda, atau lihat kategori lain sebagai titik awal.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3"><button type="button" className="btn line" onClick={reset}>Lihat semua template</button><Link href="/buat-website/custom" className="btn gold">Minta desain custom</Link></div>
          </div>
        )}
      </div>
    </div>
  )
}
