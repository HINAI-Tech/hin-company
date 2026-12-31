"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

import { Done, Options, SendError, Text, Trap, useDraft, useSend } from "@/components/website/form-kit"
import { FEATURES, WEBSITE_TYPES } from "@/lib/website-request"

const BLANK = { business: "", industry: "", description: "", audience: "", goal: "", hasLogo: "", primaryColor: "", secondaryColor: "", references: "", styles: [] as string[], types: [] as string[], features: [] as string[], featureNotes: "", notes: "", name: "", whatsapp: "", email: "" }
const STEPS = ["Bisnis", "Brand", "Gaya", "Jenis", "Fitur", "Kirim"]
const FIELD_STEP: Record<string, number> = { business: 0, industry: 0, description: 0, audience: 0, goal: 0, name: 5, whatsapp: 5, email: 5 }

/** Contoh kecil tiap gaya: susunan, bentuk, dan warnanya berbeda. */
const STYLES: [string, JSX.Element][] = [
  ["Modern Minimalist", <><path fill="#fff" d="M0 0h120v74H0z" /><path fill="#111" d="M10 26h52v7H10zM10 38h34v3H10z" /><path fill="#dcdcdc" d="M80 12h30v50H80z" /></>],
  ["Premium Corporate", <><path fill="#0b1a36" d="M0 0h120v74H0z" /><path fill="#d9ad4a" d="M10 14h4v28h-4z" /><path fill="#fff" d="M20 16h56v6H20zM20 28h40v6H20z" /><path fill="#1d3768" d="M0 54h120v20H0z" /></>],
  ["Elegant Luxury", <><path fill="#221a17" d="M0 0h120v74H0z" /><circle cx="60" cy="32" r="20" fill="none" stroke="#c9a36a" /><path fill="#c9a36a" d="M52 31h16v2H52zM40 62h40v1.5H40z" /></>],
  ["Creative & Colorful", <><path fill="#ff5d5d" d="M0 0h60v74H0z" /><path fill="#ffd34d" d="M60 0h60v37H60z" /><path fill="#3f6ee8" d="M60 37h60v37H60z" /><circle cx="60" cy="37" r="17" fill="#fff" /></>],
  ["Professional Business", <><path fill="#f1f4f9" d="M0 0h120v74H0z" /><path fill="#1c4fa1" d="M0 0h120v11H0z" /><path fill="#1b2330" d="M10 22h48v6H10z" /><path fill="#fff" d="M10 40h30v24H10zM45 40h30v24H45zM80 40h30v24H80z" /></>],
  ["Futuristic Technology", <><path fill="#0b0a1c" d="M0 0h120v74H0z" /><path d="M0 60 30 44l20 8 26-30 44 14" fill="none" stroke="#c8ff4d" strokeWidth="2.5" /><path fill="#5b3df5" d="M10 12h34v7H10z" /></>],
  ["Classic & Elegant", <><path fill="#fbf8f1" d="M0 0h120v74H0z" /><path stroke="#2a2a2a" d="M8 8h104M8 11h104" /><path fill="#2a2a2a" d="M34 17h52v6H34z" /><path fill="#9b9484" d="M8 32h30v2H8zM8 37h30v2H8zM8 42h30v2H8zM45 32h30v2H45zM45 37h30v2H45zM45 42h30v2H45zM82 32h30v2H82zM82 37h30v2H82z" /></>],
  ["Playful & Friendly", <><path fill="#bfe8ff" d="M0 0h120v74H0z" /><circle cx="28" cy="40" r="17" fill="#ff9f43" /><rect x="52" y="22" width="56" height="13" rx="6.5" fill="#fff" /><rect x="52" y="42" width="34" height="13" rx="6.5" fill="#3f6ee8" /></>],
  ["Custom Style", <><path fill="#eef1f7" d="M0 0h120v74H0z" /><path d="M20 58c14-50 30 4 44-24s22 12 38-16" fill="none" stroke="#0b1a36" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" /></>],
]

export function CustomWizard() {
  const { value, update, clear } = useDraft("hin-custom-website", BLANK)
  const { busy, error, field, data, sent, send } = useSend(clear)
  const [step, setStep] = useState(0)
  const [logo, setLogo] = useState<File | null>(null)
  const [logoError, setLogoError] = useState("")
  const [missing, setMissing] = useState("")
  const trap = useRef("")
  const top = useRef<HTMLDivElement>(null)

  const go = (next: number) => {
    if (step === 0 && next > 0 && value.business.trim().length < 2) return setMissing("Nama bisnis belum diisi")
    setMissing("")
    setStep(next)
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  useEffect(() => { if (field && FIELD_STEP[field] !== undefined) setStep(FIELD_STEP[field]) }, [field])

  if (sent) return <Done sent={sent}><p className="mt-8"><Link href="/pilih-template" className="font-semibold underline underline-offset-4">Lihat juga katalog template</Link></p></Done>

  const text = (key: keyof typeof BLANK, label: string, extra: Partial<Parameters<typeof Text>[0]> = {}) => <Text label={label} value={value[key] as string} onChange={(next) => update({ [key]: next })} error={field === key ? error : undefined} {...extra} />
  const color = (key: "primaryColor" | "secondaryColor", label: string) => (
    <div className="f"><span>{label}</span><div className="flex gap-3"><input type="color" aria-label={label} value={/^#[0-9a-f]{6}$/i.test(value[key]) ? value[key] : "#0b1a36"} onChange={(event) => update({ [key]: event.target.value })} className="h-[50px] w-[62px] shrink-0 cursor-pointer rounded-lg border border-[#bcc5d6] bg-white p-1" /><input aria-label={`${label} (tulis)`} value={value[key]} placeholder="Contoh: biru tua atau #0b1a36" onChange={(event) => update({ [key]: event.target.value })} /></div></div>
  )
  const pickLogo = (file: File | null) => {
    const problem = file && file.size > 4 * 1024 * 1024 ? "Ukuran logo maksimal 4 MB." : file && !/^(image\/(png|jpeg|webp)|application\/pdf)$/.test(file.type) ? "Logo harus berupa PNG, JPG, WebP, atau PDF." : ""
    setLogoError(problem)
    setLogo(problem ? null : file)
  }
  const summary: [string, string][] = [
    ["Nama bisnis", value.business], ["Bidang usaha", value.industry], ["Deskripsi bisnis", value.description], ["Target pengunjung", value.audience], ["Website yang ingin dibuat", value.goal], ["Logo", logo ? logo.name : value.hasLogo],
    ["Warna", [value.primaryColor, value.secondaryColor].filter(Boolean).join(", ")], ["Gaya visual", value.styles.join(", ")], ["Referensi desain", value.references], ["Jenis website", value.types.join(", ")], ["Fitur", value.features.join(", ")], ["Penjelasan tambahan", value.featureNotes],
  ]

  return (
    <div ref={top} className="scroll-mt-28">
      <ol className="steps mb-9" aria-label="Tahapan formulir">
        {STEPS.map((label, i) => <li key={label} className={i === step ? "on" : i < step ? "done" : ""} aria-current={i === step ? "step" : undefined}><b className="tabular-nums">{i + 1}</b> <span>{label}</span></li>)}
      </ol>

      <form onSubmit={(event) => { event.preventDefault(); if (step < 5) go(step + 1); else void send({ ...value, kind: "custom" }, logo, trap.current) }} noValidate>
        <Trap onChange={(next) => { trap.current = next }} />
        <div className="grid gap-7" key={step}>
          {step === 0 && <>
            <h2>Ceritakan bisnis Anda</h2>
            <div className="grid gap-6 sm:grid-cols-2">{text("business", "Nama bisnis atau perusahaan", { required: true, autoComplete: "organization", error: missing || (field === "business" ? error : undefined) })}{text("industry", "Bidang usaha", { placeholder: "Contoh: katering kantor" })}</div>
            {text("description", "Deskripsi bisnis", { area: true, placeholder: "Apa yang dijual, sejak kapan, dan apa yang membuatnya berbeda" })}
            {text("audience", "Target pengunjung", { placeholder: "Contoh: kantor di Bandar Lampung dengan 20 sampai 100 karyawan" })}
            {text("goal", "Website yang ingin dibuat", { placeholder: "Contoh: orang bisa melihat menu dan memesan lewat WhatsApp" })}
          </>}
          {step === 1 && <>
            <h2>Identitas brand</h2>
            <Options legend="Apakah sudah mempunyai logo?" single items={["Sudah ada", "Belum ada", "Ada, tetapi ingin diperbarui"]} value={value.hasLogo ? [value.hasLogo] : []} onChange={([next]) => update({ hasLogo: next })} />
            {value.hasLogo && value.hasLogo !== "Belum ada" && <label className="f"><span>Upload logo</span><input type="file" accept="image/png,image/jpeg,image/webp,application/pdf" onChange={(event) => pickLogo(event.target.files?.[0] ?? null)} className="rounded-lg border border-dashed border-[#8f9bb3] bg-white p-4" />{logoError ? <span className="err" role="alert">{logoError}</span> : <small>PNG, JPG, WebP, atau PDF, maksimal 4 MB.</small>}</label>}
            <div className="grid gap-6 sm:grid-cols-2">{color("primaryColor", "Warna utama brand")}{color("secondaryColor", "Warna sekunder")}</div>
            {text("references", "Referensi desain", { area: true, placeholder: "Tempel alamat website yang Anda suka, dan sebutkan bagian yang disukai" })}
          </>}
          {step === 2 && <>
            <h2>Gaya mana yang terasa seperti Anda?</h2>
            <p className="text-[#566076]">Boleh lebih dari satu. Gambarnya hanya petunjuk arah, bukan hasil akhir.</p>
            <fieldset><legend className="sr-only">Pilihan gaya visual</legend><div className="styles">{STYLES.map(([name, art]) => <label key={name} className="opt"><input type="checkbox" checked={value.styles.includes(name)} onChange={() => update({ styles: value.styles.includes(name) ? value.styles.filter((one) => one !== name) : [...value.styles, name] })} /><svg viewBox="0 0 120 74" aria-hidden>{art}</svg><span>{name}</span></label>)}</div></fieldset>
          </>}
          {step === 3 && <><h2>Website seperti apa yang dibutuhkan?</h2><Options legend="Jenis website" items={WEBSITE_TYPES} value={value.types} onChange={(types) => update({ types })} /></>}
          {step === 4 && <>
            <h2>Fitur dan kebutuhan tambahan</h2>
            <Options legend="Fitur yang dibutuhkan" items={FEATURES} value={value.features} onChange={(features) => update({ features })} />
            {text("featureNotes", "Penjelasan tambahan", { area: true, placeholder: "Hal lain yang perlu kami tahu" })}
            <p className="text-sm text-[#566076]">Biaya akhir mengikuti kebutuhan dan hasil konsultasi.</p>
          </>}
          {step === 5 && <>
            <h2>Periksa, lalu kirim</h2>
            <div className="grid gap-6 sm:grid-cols-2">{text("name", "Nama lengkap", { required: true, autoComplete: "name" })}{text("whatsapp", "Nomor WhatsApp", { required: true, inputMode: "tel", autoComplete: "tel", placeholder: "0812 3456 7890" })}</div>
            {text("email", "Email (opsional)", { inputMode: "email", autoComplete: "email" })}
            <table className="sum"><tbody>{summary.filter(([, content]) => content).map(([label, content]) => <tr key={label}><td>{label}</td><td>{content}</td></tr>)}</tbody></table>
            {!logo && value.hasLogo && value.hasLogo !== "Belum ada" && <p className="rounded-xl bg-[#fbf3df] p-4 text-sm"><span>Berkas logo belum dilampirkan. Anda bisa memilihnya di langkah Brand, atau mengirimnya nanti lewat WhatsApp.</span>{" "}<button type="button" className="font-semibold underline" onClick={() => go(1)}>Pilih logo</button></p>}
            <SendError error={!field || !["name", "whatsapp", "email", "business"].includes(field) ? error : ""} data={data} />
            <p className="text-sm text-[#566076]"><span>Data dipakai hanya untuk menindaklanjuti permintaan ini.</span>{" "}<Link href="/privacy-policy" className="underline">Kebijakan privasi</Link></p>
          </>}
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-3">
          {step > 0 ? <button type="button" className="btn line" onClick={() => go(step - 1)}>Kembali</button> : <span />}
          <button className={`btn ${step === 5 ? "gold" : "navy"}`} disabled={busy}>{step < 5 ? "Lanjut" : busy ? "Mengirim..." : "Kirim Permintaan Custom Website"}</button>
        </div>
      </form>
    </div>
  )
}
