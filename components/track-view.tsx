"use client"

import { useEffect } from "react"

/** Mencatat satu kunjungan per halaman per sesi. Tanpa data pribadi. */
export function TrackView({ kind, slug }: { kind: "article" | "template"; slug: string }) {
  useEffect(() => {
    const key = `lihat:${kind}:${slug}`
    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem(key)) return
        sessionStorage.setItem(key, "1")
      } catch {}
      void fetch("/api/track", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, slug }), keepalive: true }).catch(() => {})
    }, 4000)
    return () => clearTimeout(timer)
  }, [kind, slug])
  return null
}
