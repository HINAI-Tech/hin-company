"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Sampul template: halaman aslinya yang dikecilkan, dimuat saat mendekati layar.
 * Bila template punya gambar sendiri dari dashboard, gambar itu yang dipakai.
 */
export function LiveShot({ url, image, name, width = 1360, ratio = 0.66, frame = false }: { url: string; image?: string; name: string; width?: number; ratio?: number; frame?: boolean }) {
  const box = useRef<HTMLSpanElement>(null)
  const [near, setNear] = useState(false)
  const [scale, setScale] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el || image) return
    const size = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    size.observe(el)
    const look = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); look.disconnect() } }, { rootMargin: "300px" })
    look.observe(el)
    return () => { size.disconnect(); look.disconnect() }
  }, [image, width])
  if (image) return <img className="d" src={image} alt={`Tampilan template ${name}`} loading="lazy" />
  const src = url.startsWith("/contoh/") ? `${url}?kartu${frame ? "&rangka" : ""}` : url
  return (
    <span ref={box} className="ls" style={{ aspectRatio: `1 / ${ratio}` }}>
      {near && scale > 0 && <iframe title={`Tampilan template ${name}`} src={src} scrolling="no" sandbox="allow-scripts" loading="lazy" tabIndex={-1} aria-hidden onLoad={() => setReady(true)} style={{ width, height: width * ratio, transform: `scale(${scale})`, opacity: ready ? 1 : 0 }} />}
    </span>
  )
}
