"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { CheckCircle2, MessageCircle } from "lucide-react"

import { requestMessage, requestSchema, whatsappLink, type WebsiteRequest } from "@/lib/website-request"

export function Text({ label, value, onChange, error, help, area, type = "text", placeholder, required, autoComplete, inputMode }: { label: string; value: string; onChange: (value: string) => void; error?: string; help?: string; area?: boolean; type?: string; placeholder?: string; required?: boolean; autoComplete?: string; inputMode?: "tel" | "email" }) {
  const shared = { value, placeholder, "aria-invalid": Boolean(error), "aria-required": required, onChange: (event: { target: { value: string } }) => onChange(event.target.value) }
  return (
    <label className="f">
      <span>{label}</span>
      {area ? <textarea {...shared} /> : <input {...shared} type={type} autoComplete={autoComplete} inputMode={inputMode} />}
      {error ? <span className="err" role="alert">{error}</span> : help && <small>{help}</small>}
    </label>
  )
}

export function Options({ legend, items, value, onChange, single }: { legend: string; items: string[]; value: string[]; onChange: (value: string[]) => void; single?: boolean }) {
  return (
    <fieldset>
      <legend className="mb-3">{legend}</legend>
      <div className="opts">
        {items.map((item) => (
          <label key={item} className="opt">
            <input type={single ? "radio" : "checkbox"} name={legend} checked={value.includes(item)} onChange={() => onChange(single ? [item] : value.includes(item) ? value.filter((one) => one !== item) : [...value, item])} />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Isian disimpan di perangkat pengunjung sampai benar-benar terkirim. */
export function useDraft<T extends object>(key: string, blank: T) {
  const [value, setValue] = useState<T>(blank)
  const ready = useRef(false)
  useEffect(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(key) ?? "null")
      if (kept) setValue((now) => ({ ...now, ...kept }))
    } catch {}
    ready.current = true
  }, [key])
  const update = useCallback((patch: Partial<T>) => setValue((now) => {
    const next = { ...now, ...patch }
    if (ready.current) try { localStorage.setItem(key, JSON.stringify(next)) } catch {}
    return next
  }), [key])
  const clear = useCallback(() => { try { localStorage.removeItem(key) } catch {} }, [key])
  return { value, update, clear }
}

export type Sent = { code: string; data: WebsiteRequest }

export function useSend(clear: () => void) {
  const [state, setState] = useState<{ busy: boolean; error: string; field?: string; data?: WebsiteRequest; sent?: Sent }>({ busy: false, error: "" })
  const send = async (raw: unknown, logo: File | null, trap: string) => {
    const parsed = requestSchema.safeParse(raw)
    if (!parsed.success) {
      setState({ busy: false, error: parsed.error.issues[0].message, field: String(parsed.error.issues[0].path[0]) })
      return
    }
    setState({ busy: true, error: "" })
    const form = new FormData()
    form.set("data", JSON.stringify(parsed.data))
    form.set("situs", trap)
    if (logo) form.set("logo", logo)
    try {
      const response = await fetch("/api/permintaan", { method: "POST", body: form })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error)
      clear()
      setState({ busy: false, error: "", sent: { code: result.code, data: parsed.data } })
    } catch (problem) {
      const message = (problem as Error).message
      setState({ busy: false, data: parsed.data, error: !message || message === "Failed to fetch" ? "Koneksi terputus. Isian Anda masih tersimpan di perangkat ini." : message })
    }
  }
  return { ...state, send }
}

export function SendError({ error, data }: { error: string; data?: WebsiteRequest }) {
  if (!error) return null
  return (
    <div role="alert" className="rounded-xl border border-[#e3aaa5] bg-[#fdf1f0] p-4">
      <p className="font-semibold text-[#8f1d16]">{error}</p>
      {data && <p className="mt-2 text-sm"><span>Isian Anda belum hilang. Coba kirim lagi, atau</span>{" "}<a className="font-semibold underline" href={whatsappLink(requestMessage(data))} target="_blank" rel="noopener noreferrer">kirim lewat WhatsApp</a></p>}
    </div>
  )
}

export function Done({ sent, children }: { sent: Sent; children?: ReactNode }) {
  useEffect(() => window.scrollTo(0, 0), [])
  return (
    <div className="mx-auto max-w-2xl py-6 text-center" role="status">
      <CheckCircle2 className="mx-auto h-16 w-16 text-[#b98a26]" aria-hidden />
      <h1 className="mt-5 !text-4xl sm:!text-5xl">Permintaan Anda sudah kami terima</h1>
      <p className="mt-5 text-lg"><span>Kode permintaan:</span> <b data-no-translate className="tabular-nums">{sent.code}</b></p>
      <p className="mt-2 text-[#566076]">Data sudah tersimpan di sistem kami. Lanjutkan lewat WhatsApp supaya konsultasinya lebih cepat. Pesannya sudah terisi otomatis.</p>
      <a className="btn gold mt-7" href={whatsappLink(requestMessage(sent.data, sent.code))} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" aria-hidden /><span>Lanjutkan ke WhatsApp</span></a>
      {children}
    </div>
  )
}

/** Tidak terlihat oleh pengunjung; hanya robot yang mengisinya. */
export const Trap = ({ onChange }: { onChange: (value: string) => void }) => (
  <div aria-hidden style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}><input tabIndex={-1} autoComplete="off" name="situs" onChange={(event) => onChange(event.target.value)} /></div>
)
