"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, Download, Minus, Plus } from "lucide-react"

import { useLanguage } from "@/components/language-provider"
import type { Text3 } from "@/data/portfolio-showcase"

const UI = {
  title: { id: "Buku Panduan", en: "User Guide", ar: "دليل الاستخدام" },
  back: { id: "Kembali", en: "Back", ar: "رجوع" },
  download: { id: "Unduh PDF", en: "Download PDF", ar: "تنزيل PDF" },
  zoomIn: { id: "Perbesar", en: "Zoom in", ar: "تكبير" },
  zoomOut: { id: "Perkecil", en: "Zoom out", ar: "تصغير" },
  loading: { id: "Membuka panduan...", en: "Opening the guide...", ar: "جارٍ فتح الدليل..." },
  failed: {
    id: "Panduan tidak bisa ditampilkan di browser ini. Silakan unduh PDF-nya.",
    en: "The guide cannot be shown in this browser. Please download the PDF.",
    ar: "لا يمكن عرض الدليل في هذا المتصفح. يرجى تنزيل ملف PDF.",
  },
  page: { id: "Halaman", en: "Page", ar: "صفحة" },
} satisfies Record<string, Text3>

type PdfPage = {
  getViewport: (options: { scale: number }) => { width: number; height: number }
  render: (options: { canvasContext: CanvasRenderingContext2D; viewport: unknown }) => { promise: Promise<void>; cancel: () => void }
}
type PdfDocument = { numPages: number; getPage: (page: number) => Promise<PdfPage> }

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5]
const LIB = "/vendor/pdfjs"

/** Satu halaman; baru digambar saat hampir terlihat supaya ringan di HP. */
function PageCanvas({ doc, number, width, ratio, label }: { doc: PdfDocument; number: number; width: number; ratio: number; label: string }) {
  const holder = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [near, setNear] = useState(false)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "120% 0px" })
    if (holder.current) observer.observe(holder.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!near) return
    let task: { promise: Promise<void>; cancel: () => void } | undefined
    let stopped = false

    doc.getPage(number).then((page) => {
      const context = canvas.current?.getContext("2d")
      if (stopped || !canvas.current || !context) return
      const base = page.getViewport({ scale: 1 })
      const density = Math.min(window.devicePixelRatio || 1, 2)
      const viewport = page.getViewport({ scale: (width / base.width) * density })
      canvas.current.width = Math.floor(viewport.width)
      canvas.current.height = Math.floor(viewport.height)
      setHeight((width * base.height) / base.width)
      task = page.render({ canvasContext: context, viewport })
      task.promise.catch(() => {})
    })

    return () => {
      stopped = true
      task?.cancel()
    }
  }, [doc, near, number, width])

  return (
    <div ref={holder} data-page={number} className="mx-auto mb-4 bg-white shadow-lg" style={{ width, height: height || width * ratio }}>
      {near && <canvas ref={canvas} role="img" aria-label={label} className="block h-full w-full" />}
    </div>
  )
}

export function PdfReader({ file, name, backHref }: { file: string; name: string; backHref: string }) {
  const { language } = useLanguage()
  const scroller = useRef<HTMLDivElement>(null)
  const [doc, setDoc] = useState<PdfDocument | null>(null)
  const [ratio, setRatio] = useState(1.414)
  const [failed, setFailed] = useState(false)
  const [zoom, setZoom] = useState(2)
  const [fit, setFit] = useState(0)
  const [current, setCurrent] = useState(1)

  useEffect(() => {
    let stopped = false
    const open = async () => {
      const lib = await import(/* webpackIgnore: true */ `${LIB}/pdf.min.mjs` as string)
      lib.GlobalWorkerOptions.workerSrc = `${LIB}/pdf.worker.min.mjs`
      const pdf: PdfDocument = await lib.getDocument({ url: file, standardFontDataUrl: `${LIB}/standard_fonts/` }).promise
      const size = (await pdf.getPage(1)).getViewport({ scale: 1 })
      if (stopped) return
      setRatio(size.height / size.width)
      setDoc(pdf)
    }
    open().catch(() => !stopped && setFailed(true))
    return () => {
      stopped = true
    }
  }, [file])

  // Lebar halaman mengikuti layar; halaman di belakang pembaca tidak ikut bergeser.
  useEffect(() => {
    const measure = () => scroller.current && setFit(Math.min(scroller.current.clientWidth - 24, 860))
    measure()
    window.addEventListener("resize", measure)
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("resize", measure)
      document.body.style.overflow = previous
    }
  }, [])

  const trackPage = useCallback(() => {
    const box = scroller.current
    if (!box) return
    const middle = box.getBoundingClientRect().top + box.clientHeight / 2
    const pages = Array.from(box.querySelectorAll<HTMLElement>("[data-page]"))
    const found = pages.find((page) => page.getBoundingClientRect().bottom > middle)
    setCurrent(Number(found?.dataset.page ?? pages.length) || 1)
  }, [])

  const button = "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"

  return (
    <div className="fixed inset-0 z-[300] flex flex-col bg-slate-800 text-white" data-no-translate>
      <header className="flex items-center gap-1 bg-slate-900 px-2 py-2 sm:gap-2 sm:px-4">
        <Link href={backHref} className={button} aria-label={UI.back[language]}>
          <ArrowLeft className="h-5 w-5 rtl:rotate-180" aria-hidden />
          <span className="max-sm:hidden">{UI.back[language]}</span>
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-base">
          {UI.title[language]} <bdi>{name}</bdi>
        </h1>
        {doc && (
          <>
            <span className="whitespace-nowrap text-sm tabular-nums text-white/80" dir="ltr" aria-live="polite">
              {current} / {doc.numPages}
            </span>
            <button type="button" className={button} disabled={zoom === 0} onClick={() => setZoom((value) => value - 1)} aria-label={UI.zoomOut[language]}>
              <Minus className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" className={button} disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom((value) => value + 1)} aria-label={UI.zoomIn[language]}>
              <Plus className="h-5 w-5" aria-hidden />
            </button>
          </>
        )}
        <a href={file} download className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90" aria-label={UI.download[language]}>
          <Download className="h-5 w-5" aria-hidden />
          <span className="max-sm:hidden">{UI.download[language]}</span>
        </a>
      </header>

      <div ref={scroller} onScroll={trackPage} tabIndex={0} dir="ltr" className="flex-1 overflow-auto px-3 py-4 outline-none">
        {doc && fit > 0
          ? Array.from({ length: doc.numPages }, (_, index) => (
              <PageCanvas key={index} doc={doc} number={index + 1} width={Math.round(fit * ZOOMS[zoom])} ratio={ratio} label={`${UI.page[language]} ${index + 1}`} />
            ))
          : (
            <p className="mx-auto mt-24 max-w-sm text-center leading-relaxed text-white/85" role="status">
              {failed ? UI.failed[language] : UI.loading[language]}
            </p>
          )}
      </div>
    </div>
  )
}
