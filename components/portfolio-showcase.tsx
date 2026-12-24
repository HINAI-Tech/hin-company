"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  ArrowUpRight, BadgeCheck, BarChart3, Bell, BookOpen, Box, Briefcase, Calculator, CalendarDays,
  ChevronLeft, ChevronRight, CircleCheck, Clock, CreditCard, Download, FileText,
  Home, ImageIcon, LayoutDashboard, LayoutTemplate, Link2, LockKeyhole, MapPin,
  Maximize2, MessageCircle, Palette, PenTool, Newspaper, QrCode, ScanLine, Search, ShieldCheck,
  ShoppingCart, Smartphone, Sparkles, Store, Terminal, Users, X,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { useLanguage } from "@/components/language-provider"
import { ProductIcon } from "@/components/product-pages"
import { products } from "@/data/products"
import type { OwnWork } from "@/data/portfolio-own-work"
import {
  CAPTIONS, FEATURES, PROJECT_FEATURES, imageOrigin,
  type FeatureIcon, type FeatureKey, type Text3,
} from "@/data/portfolio-showcase"

const ICONS: Record<FeatureIcon, LucideIcon> = {
  bell: Bell, book: BookOpen, box: Box, briefcase: Briefcase, calculator: Calculator,
  calendar: CalendarDays, card: CreditCard, cart: ShoppingCart, chart: BarChart3,
  check: CircleCheck, clock: Clock, dashboard: LayoutDashboard, download: Download,
  file: FileText, home: Home, image: ImageIcon, layout: LayoutTemplate, link: Link2,
  lock: LockKeyhole, message: MessageCircle, palette: Palette, phone: Smartphone,
  pin: MapPin, qr: QrCode, scan: ScanLine, search: Search, shield: ShieldCheck,
  sparkles: Sparkles, store: Store, terminal: Terminal, users: Users,
}

const UI = {
  real: { id: "Tangkapan layar asli", en: "Actual screenshot", ar: "لقطة شاشة حقيقية" },
  illustration: { id: "Ilustrasi", en: "Illustration", ar: "رسم توضيحي" },
  enlarge: { id: "Perbesar gambar", en: "Enlarge image", ar: "تكبير الصورة" },
  close: { id: "Tutup", en: "Close", ar: "إغلاق" },
  prev: { id: "Gambar sebelumnya", en: "Previous image", ar: "الصورة السابقة" },
  next: { id: "Gambar berikutnya", en: "Next image", ar: "الصورة التالية" },
  features: { id: "Yang ada di proyek ini", en: "What's in this project", ar: "ما يتضمنه هذا المشروع" },
  ask: { id: "Tanya proyek serupa", en: "Ask about a similar project", ar: "اسأل عن مشروع مماثل" },
  article: { id: "Artikel terbit", en: "Published article", ar: "مقال منشور" },
  artwork: { id: "Karya asli", en: "Original work", ar: "عمل أصلي" },
  promoTitle: {
    id: "Jangan hanya lihat gambarnya. Coba produknya.",
    en: "Don't just look at pictures. Try the products.",
    ar: "لا تكتفِ بالصور. جرّب المنتجات.",
  },
  promoBody: {
    id: "Lima produk ini kami rancang, bangun, dan rilis sendiri. Buka sekarang, rasakan hasil kerjanya, lalu ceritakan apa yang ingin Anda buat.",
    en: "We designed, built, and released these five products ourselves. Open them now, feel the quality, then tell us what you want to build.",
    ar: "صممنا هذه المنتجات الخمسة وبنيناها وأطلقناها بأنفسنا. افتحها الآن وجرّب جودتها، ثم أخبرنا بما تريد بناءه.",
  },
  promoAsk: { id: "Konsultasi gratis", en: "Free consultation", ar: "استشارة مجانية" },
  promoAll: { id: "Lihat semua produk", en: "See all products", ar: "عرض كل المنتجات" },
  promoLegal: { id: "Berbadan hukum: PT Heroic Inovasi Nusantara", en: "Registered company: PT Heroic Inovasi Nusantara", ar: "شركة مسجلة: PT Heroic Inovasi Nusantara" },
  promoTeam: { id: "Desain, kode, dan konten dikerjakan satu tim", en: "Design, code, and content by one team", ar: "التصميم والبرمجة والمحتوى من فريق واحد" },
  promoAfter: { id: "Tetap didampingi setelah rilis", en: "Support continues after launch", ar: "دعم مستمر بعد الإطلاق" },
  openSite: { id: "Buka website", en: "Open website", ar: "افتح الموقع" },
  openProduct: { id: "Lihat produk", en: "View product", ar: "عرض المنتج" },
  openArticle: { id: "Baca di blog", en: "Read on the blog", ar: "اقرأ في المدونة" },
  openService: { id: "Lihat layanan", en: "View service", ar: "عرض الخدمة" },
} satisfies Record<string, Text3>

function usePick() {
  const { language } = useLanguage()
  return (text: Text3) => text[language]
}

/** Ajakan mencoba produk yang sudah tayang, di atas filter portofolio. */
export function PortfolioPromo() {
  const { language } = useLanguage()
  const pick = usePick()
  const live = products.filter((item) => item.slug !== "hinai-tech")

  return (
    <div
      data-no-translate
      className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-950 p-6 text-start text-white shadow-2xl sm:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">{pick(UI.promoTitle)}</h2>
          <p className="mt-4 leading-relaxed text-emerald-50/90">{pick(UI.promoBody)}</p>

          <ul className="mt-6 space-y-2.5 text-sm">
            {[UI.promoLegal, UI.promoTeam, UI.promoAfter].map((text) => (
              <li key={text.en} className="flex items-start gap-2.5">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                {pick(text)}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/6282144137914?text=${encodeURIComponent(CONSULT_TEXT[language])}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {pick(UI.promoAsk)}
            </a>
            <Link
              href="/products"
              className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              {pick(UI.promoAll)}
            </Link>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4">
          {live.map((item) => (
            <li key={item.slug} className="last:odd:col-span-2">
              <Link
                href={`/products/${item.slug}`}
                className="group block overflow-hidden rounded-2xl bg-white text-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <img
                  src={item.images[0]}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top [li:last-child:nth-child(odd)_&]:aspect-[16/5]"
                />
                <span className="flex items-center gap-2.5 p-3">
                  <ProductIcon product={item} className="hidden h-9 w-9 sm:flex" />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{item.name}</span>
                    <span className="block text-xs text-slate-600">{pick(item.kind)}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const CONSULT_TEXT: Record<"id" | "en" | "ar", string> = {
  id: "Halo HINAI Tech, saya sudah melihat portofolio Anda dan ingin konsultasi proyek.",
  en: "Hello HINAI Tech, I have seen your portfolio and would like to discuss a project.",
  ar: "مرحبًا HINAI Tech، اطلعت على أعمالكم وأرغب في استشارة حول مشروع.",
}

const ORIGIN = {
  real: { text: UI.real, Badge: BadgeCheck, tone: "bg-emerald-700" },
  artwork: { text: UI.artwork, Badge: Palette, tone: "bg-indigo-700" },
  article: { text: UI.article, Badge: Newspaper, tone: "bg-sky-800" },
  illustration: { text: UI.illustration, Badge: PenTool, tone: "bg-slate-800/90" },
} as const

/** Label keaslian, keterangan, dan tombol perbesar di atas gambar kartu. */
export function ImageOverlay({ images, index, title, onSelect }: {
  images: string[]
  index: number
  title: string
  onSelect: (index: number) => void
}) {
  const pick = usePick()
  const [open, setOpen] = useState(false)
  const src = images[index]
  const origin = ORIGIN[imageOrigin(src)]
  const caption = CAPTIONS[src]
  const Badge = origin.Badge

  return (
    <div data-no-translate>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${pick(UI.enlarge)}: ${title}`}
        className="absolute inset-0 z-20 cursor-zoom-in focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary"
      />

      <span
        className={`pointer-events-none absolute start-3 top-3 z-30 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white shadow ${
          origin.tone
        }`}
      >
        <Badge className="h-3.5 w-3.5" aria-hidden="true" />
        {pick(origin.text)}
      </span>

      <span className="pointer-events-none absolute end-3 top-3 z-30 rounded-full bg-black/60 p-2 text-white">
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
      </span>

      {caption && (
        <p
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-5 pt-12 text-sm font-medium text-white ${
            images.length > 1 ? "pb-9" : "pb-4"
          }`}
        >
          {pick(caption)}
        </p>
      )}

      {open && (
        <Lightbox images={images} index={index} title={title} onSelect={onSelect} onClose={() => setOpen(false)} />
      )}
    </div>
  )
}

function Lightbox({ images, index: initial, title, onSelect, onClose }: {
  images: string[]
  index: number
  title: string
  onSelect: (index: number) => void
  onClose: () => void
}) {
  const pick = usePick()
  // Indeks sendiri, supaya slider otomatis di kartu tidak mengganti gambar yang sedang dilihat.
  const [index, setIndex] = useState(initial)
  const closeRef = useRef<HTMLButtonElement>(null)
  const src = images[index]
  const many = images.length > 1

  const step = (delta: number) => {
    const next = (index + delta + images.length) % images.length
    setIndex(next)
    onSelect(next)
  }

  const handlers = useRef({ step, onClose })
  handlers.current = { step, onClose }

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handlers.current.onClose()
      if (event.key === "ArrowLeft") handlers.current.step(-1)
      if (event.key === "ArrowRight") handlers.current.step(1)
    }

    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  const button = "rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      dir="ltr"
      onClick={onClose}
      className="fixed inset-0 z-[200] flex flex-col bg-black/90 p-4 text-white sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-white/75">
            {CAPTIONS[src] && `${pick(CAPTIONS[src])} · `}
            {pick(ORIGIN[imageOrigin(src)].text)}
            {many && ` · ${index + 1}/${images.length}`}
          </p>
        </div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={pick(UI.close)} className={button}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center gap-3 pt-4" onClick={(e) => e.stopPropagation()}>
        {many && (
          <button type="button" onClick={() => step(-1)} aria-label={pick(UI.prev)} className={button}>
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        <img
          src={src}
          alt={CAPTIONS[src] ? `${title} – ${pick(CAPTIONS[src])}` : title}
          className="max-h-full min-w-0 max-w-full rounded-lg object-contain"
        />
        {many && (
          <button type="button" onClick={() => step(1)} aria-label={pick(UI.next)} className={button}>
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>,
    document.body
  )
}

/** Fitur utama proyek, selalu terlihat tanpa perlu membuka detail. */
export function ProjectFeatures({ id, features }: { id: number; features?: FeatureKey[] }) {
  const pick = usePick()
  const keys = features ?? PROJECT_FEATURES[id]
  if (!keys) return null

  return (
    <div data-no-translate>
      <p className="mb-3 text-sm font-semibold">{pick(UI.features)}</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {keys.map((key) => {
          const Icon = ICONS[FEATURES[key].icon]
          return (
            <li key={key} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-200">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {pick(FEATURES[key].text)}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const WA_TEXT: Record<"id" | "en" | "ar", (title: string) => string> = {
  id: (title) => `Halo HINAI Tech, saya melihat proyek "${title}" di portofolio dan tertarik membuat yang serupa.`,
  en: (title) => `Hello HINAI Tech, I saw the "${title}" project in your portfolio and would like something similar.`,
  ar: (title) => `مرحبًا HINAI Tech، رأيت مشروع "${title}" في معرض أعمالكم وأرغب في تنفيذ مشروع مماثل.`,
}

export function AskProjectLink({ title }: { title: string }) {
  const { language } = useLanguage()
  const pick = usePick()

  return (
    <a
      href={`https://wa.me/6282144137914?text=${encodeURIComponent(WA_TEXT[language](title))}`}
      target="_blank"
      rel="noopener noreferrer"
      data-no-translate
      className="relative z-40 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {pick(UI.ask)}
    </a>
  )
}

const LINK_TEXT = {
  site: UI.openSite,
  product: UI.openProduct,
  article: UI.openArticle,
  service: UI.openService,
} as const

/** Tautan ke karya aslinya, supaya pengunjung bisa memeriksa sendiri. */
export function ProjectLink({ link, title }: { link: NonNullable<OwnWork["link"]>; title: string }) {
  const pick = usePick()
  const external = link.href.startsWith("https://")

  return (
    <Link
      href={link.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${pick(LINK_TEXT[link.kind])}: ${title}`}
      data-no-translate
      className="relative z-40 inline-flex items-center gap-1.5 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
    >
      {pick(LINK_TEXT[link.kind])}
      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
    </Link>
  )
}
