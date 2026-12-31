"use client"

import { useEffect, useRef, useState } from "react"
import { Maximize2, Monitor, Smartphone } from "lucide-react"

const SIZE = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 780 } }

/** Template dijalankan sungguhan di dalam bingkai, bukan gambar. */
export function LivePreview({ url, name }: { url: string; name: string }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop")
  const [room, setRoom] = useState(0)
  const [full, setFull] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => { if (window.innerWidth < 700) setDevice("mobile") }, [])

  useEffect(() => {
    const measure = () => {
      const el = stage.current
      if (!el) return
      const style = getComputedStyle(el)
      setRoom(el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight))
      setFull(document.fullscreenElement === el)
    }
    const watch = new ResizeObserver(measure)
    if (stage.current) watch.observe(stage.current)
    document.addEventListener("fullscreenchange", measure)
    return () => { watch.disconnect(); document.removeEventListener("fullscreenchange", measure) }
  }, [])

  const base = SIZE[device]
  const scale = room ? Math.min(1, room / base.width) : 1
  // Layar penuh memakai ukuran layar asli.
  const height = full ? "100vh" : base.height * scale
  const width = full && device === "desktop" ? "100%" : base.width * scale

  const fullscreen = async () => {
    try {
      if (!stage.current?.requestFullscreen) throw new Error()
      await stage.current.requestFullscreen()
    } catch {
      window.open(url, "_blank", "noopener")
    }
  }

  const tab = (value: "desktop" | "mobile", label: string, Icon: typeof Monitor) => <button type="button" aria-pressed={device === value} onClick={() => { setDevice(value); setLoaded(false) }} className={`btn !min-h-[44px] ${device === value ? "navy" : "line"}`}><Icon className="h-4 w-4" aria-hidden /><span>{label}</span></button>

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2.5">{tab("desktop", "Desktop Preview", Monitor)}{tab("mobile", "Mobile Preview", Smartphone)}<button type="button" onClick={fullscreen} className="btn line !min-h-[44px]"><Maximize2 className="h-4 w-4" aria-hidden /><span>Fullscreen Preview</span></button></div>
      <div ref={stage} className="stage">
        <div className="view" style={{ width, height, position: "relative" }}>
          {!loaded && <p className="absolute inset-0 grid place-items-center text-[#566076]" role="status">Memuat preview...</p>}
          {room > 0 && <iframe key={device} title={`Preview ${name}`} src={url} onLoad={() => setLoaded(true)} sandbox="allow-scripts allow-forms allow-popups" style={full ? { width: "100%", height: "100%" } : { width: base.width, height: base.height, transform: `scale(${scale})`, transformOrigin: "0 0" }} />}
        </div>
      </div>
    </div>
  )
}
