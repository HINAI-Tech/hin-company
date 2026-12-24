"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

import { useLanguage } from "@/components/language-provider"
import { ADSENSE_CLIENT, ADSENSE_SLOT } from "@/lib/site"

// Halaman tanpa konten (login, dasbor, formulir) tidak boleh berisi iklan.
const NO_ADS = /^\/(login|register|dashboard|form|project-brief)(\/|$)/

export function AdSenseScript() {
  const pathname = usePathname() ?? "/"
  if (!ADSENSE_CLIENT || NO_ADS.test(pathname)) return null

  // Tag <script> biasa, bukan next/script: tag ini harus sudah ada di <head>
  // HTML mentah supaya terbaca saat AdSense memverifikasi situs.
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  )
}

const LABEL = { id: "Iklan", en: "Advertisement", ar: "إعلان" }

/** Satu unit iklan responsif. Tidak merender apa pun sebelum ID diisi. */
export function AdUnit({ className = "" }: { className?: string }) {
  const { language } = useLanguage()
  const requested = useRef(false)

  useEffect(() => {
    if (!ADSENSE_CLIENT || !ADSENSE_SLOT || requested.current) return
    requested.current = true
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] }
      ;(w.adsbygoogle = w.adsbygoogle ?? []).push({})
    } catch {
      // Pemblokir iklan: biarkan kosong.
    }
  }, [])

  if (!ADSENSE_CLIENT || !ADSENSE_SLOT) return null

  return (
    <aside className={`text-center ${className}`} data-no-translate>
      <p className="mb-2 text-xs text-muted-foreground">{LABEL[language]}</p>
      {/* Tinggi dipesan supaya teks tidak meloncat saat iklan muncul. */}
      <div className="min-h-[280px]">
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={ADSENSE_SLOT}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  )
}
