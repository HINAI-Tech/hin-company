"use client"

import Link from "next/link"
import { useState } from "react"
import {
  ArrowUpRight, BookOpen, CalendarDays, CircleCheck, Download, Globe2, GraduationCap, HeartHandshake, MessageCircle, ReceiptText, Send, UsersRound, WalletMinimal,
} from "lucide-react"

import { useLanguage } from "@/components/language-provider"
import { CAPTIONS, type Text3 } from "@/data/portfolio-showcase"
import { getProduct, products, type Product } from "@/data/products"
import type { ProductGuide } from "@/lib/product-guide"

const ICONS = { pos: ReceiptText, drop: Send, schedule: CalendarDays, globe: Globe2, campus: GraduationCap, crm: UsersRound, wedding: HeartHandshake, finance: WalletMinimal }

const UI = {
  title: { id: "Produk HINAI Tech", en: "HINAI Tech products", ar: "منتجات HINAI Tech" },
  intro: {
    id: "Pilih produk untuk melihat isinya secara singkat, atau langsung buka situsnya.",
    en: "Choose a product for a quick look, or go straight to its site.",
    ar: "اختر منتجًا لنظرة سريعة، أو انتقل مباشرة إلى موقعه.",
  },
  open: { id: "Buka", en: "Open", ar: "افتح" },
  detail: { id: "Lihat ringkasan", en: "Quick look", ar: "نظرة سريعة" },
  ask: { id: "Tanya lewat WhatsApp", en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },
  read: { id: "Baca buku panduan", en: "Read the user guide", ar: "اقرأ دليل الاستخدام" },
  download: { id: "Unduh PDF", en: "Download PDF", ar: "تنزيل PDF" },
  price: { id: "Harga", en: "Price", ar: "السعر" },
  platforms: { id: "Bisa dipakai di", en: "Available on", ar: "متوفر على" },
  forWhom: { id: "Cocok untuk", en: "Made for", ar: "مناسب لـ" },
  points: { id: "Yang bisa Anda lakukan", en: "What you can do", ar: "ما يمكنك فعله" },
  others: { id: "Produk lainnya", en: "Other products", ar: "منتجات أخرى" },
  view: { id: "Lihat gambar", en: "View image", ar: "عرض الصورة" },
} satisfies Record<string, Text3>

const waLink = (name: string, language: "id" | "en" | "ar") => {
  const text = {
    id: `Halo HINAI Tech, saya ingin bertanya tentang ${name}.`,
    en: `Hello HINAI Tech, I have a question about ${name}.`,
    ar: `مرحبًا HINAI Tech، لدي سؤال حول ${name}.`,
  }[language]
  return `https://wa.me/6282144137914?text=${encodeURIComponent(text)}`
}

export function ProductIcon({ product, className = "flex h-11 w-11" }: { product: Product; className?: string }) {
  const Icon = ICONS[product.icon]
  return (
    <span
      aria-hidden="true"
      className={`${className} shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${product.tone}`}
    >
      <Icon className="h-1/2 w-1/2" />
    </span>
  )
}

function OpenSiteLink({ product, className }: { product: Product; className: string }) {
  const { language } = useLanguage()
  return (
    <a href={product.url} target="_blank" rel="noopener noreferrer" className={className}>
      <span>
        {UI.open[language]} <bdi>{product.host}</bdi>
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
    </a>
  )
}

export function ProductsOverview() {
  const { language } = useLanguage()

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:pt-40" data-no-translate>
      <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">{UI.title[language]}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{UI.intro[language]}</p>

      <ul className="mt-12 space-y-8">
        {products.map((product) => (
          <li
            key={product.slug}
            className={`grid overflow-hidden rounded-3xl bg-gradient-to-br text-white shadow-xl md:grid-cols-2 ${product.tone}`}
          >
            <div className="flex flex-col items-start p-7 sm:p-10">
              <OpenSiteLink
                product={product}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
              />
              <h2 className="mt-7 text-3xl font-bold">{product.name}</h2>
              <p className="mt-1 text-sm text-white/80">{product.kind[language]}</p>
              <p className="mt-4 text-lg leading-relaxed text-white/95">{product.headline[language]}</p>
              <p className="mt-4 text-sm font-medium text-white/85">{product.price[language]}</p>
              <Link
                href={`/products/${product.slug}`}
                className="mt-7 border-b border-white/60 pb-0.5 font-semibold transition hover:border-white"
              >
                {UI.detail[language]}
                <span className="sr-only"> {product.name}</span>
              </Link>
            </div>
            <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden="true" className="relative block min-h-56 overflow-hidden md:min-h-0">
              <img
                src={product.images[0]}
                alt=""
                loading="lazy"
                className="absolute start-6 top-6 h-full w-full max-w-none rounded-ss-xl object-cover object-left-top shadow-2xl transition duration-500 hover:-translate-y-1 md:top-10 rtl:object-right-top"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProductDetail({ slug, guide }: { slug: string; guide?: ProductGuide | null }) {
  const { language } = useLanguage()
  const [active, setActive] = useState(0)
  const product = getProduct(slug)
  if (!product) return null

  const caption = (src: string) => CAPTIONS[src]?.[language] ?? product.name
  const image = product.images[active]
  const facts: [Text3, Text3][] = [
    [UI.price, product.price],
    [UI.platforms, product.platforms],
    [UI.forWhom, product.forWhom],
  ]

  return (
    <article data-no-translate>
      <header className={`bg-gradient-to-br pb-16 pt-28 text-white lg:pb-20 lg:pt-32 ${product.tone}`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Tautan produk sengaja diletakkan paling atas */}
          <OpenSiteLink
            product={product}
            className="flex w-full items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4 text-lg font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 sm:text-xl"
          />

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="flex items-center gap-3">
                <span className="text-2xl font-bold">{product.name}</span>
                <span className="text-sm text-white/80">{product.kind[language]}</span>
              </p>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight sm:text-5xl">
                {product.headline[language]}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-white/90">{product.summary[language]}</p>
              <a
                href={waLink(product.name, language)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {UI.ask[language]}
              </a>

              {guide && (
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={`/products/${product.slug}/panduan`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#ffd43b] px-6 py-3 font-bold text-slate-900 transition hover:bg-[#ffe066]"
                  >
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                    {UI.read[language]}
                  </Link>
                  <a href={guide.file} download className="inline-flex items-center gap-2 border-b border-white/60 pb-0.5 font-semibold transition hover:border-white">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {UI.download[language]} <bdi className="font-normal text-white/80">({guide.size})</bdi>
                  </a>
                </div>
              )}
            </div>

            <figure>
              <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-white shadow-2xl">
                <img
                  key={image}
                  src={image}
                  alt={`${product.name}: ${caption(image)}`}
                  className="h-full w-full object-contain motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
                />
              </div>
              <figcaption className="mt-3 text-sm text-white/85">{caption(image)}</figcaption>
              {product.images.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.images.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`${UI.view[language]}: ${caption(src)}`}
                      aria-pressed={index === active}
                      className={`h-14 w-24 overflow-hidden rounded-lg border-2 bg-white transition ${
                        index === active ? "border-white" : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </figure>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <dl className="grid gap-8 border-b border-border pb-12 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label.en}>
              <dt className="text-sm text-muted-foreground">{label[language]}</dt>
              <dd className="mt-1.5 font-semibold leading-relaxed">{value[language]}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-3xl font-bold">{UI.points[language]}</h2>
        <ul className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {product.points.map((point) => (
            <li key={point.title.en} className="flex gap-4">
              <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold">{point.title[language]}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{point.body[language]}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-20 text-2xl font-bold">{UI.others[language]}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products
            .filter((item) => item.slug !== product.slug && !item.beforeFooter)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/products/${item.slug}`}
                  className="flex h-full items-center gap-3 rounded-2xl border border-border p-4 transition hover:border-primary"
                >
                  <ProductIcon product={item} />
                  <span>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm text-muted-foreground">{item.kind[language]}</span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </article>
  )
}
