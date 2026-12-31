"use client"

import { useRef } from "react"
import Link from "next/link"

import { Done, Options, SendError, Text, Trap, useDraft, useSend } from "@/components/website/form-kit"
import { FEATURES } from "@/lib/website-request"

const BLANK = { name: "", business: "", whatsapp: "", email: "", industry: "", description: "", domain: "", colors: "", mode: "", changes: "", features: [] as string[], notes: "" }
const AS_IS = "Pakai template apa adanya"
const ADJUST = "Minta penyesuaian"

export function OrderForm({ template }: { template: { slug: string; name: string } }) {
  const { value, update, clear } = useDraft("hin-pesan-template", BLANK)
  const { busy, error, field, data, sent, send } = useSend(clear)
  const trap = useRef("")
  if (sent) return <Done sent={sent}><p className="mt-8"><Link href="/pilih-template" className="font-semibold underline underline-offset-4">Kembali ke katalog</Link></p></Done>

  const text = (key: keyof typeof BLANK, label: string, extra: Partial<Parameters<typeof Text>[0]> = {}) => <Text label={label} value={value[key] as string} onChange={(next) => update({ [key]: next })} error={field === key ? error : undefined} {...extra} />
  const own = ["name", "whatsapp", "email"].includes(field ?? "")

  return (
    <form noValidate className="grid gap-8" onSubmit={(event) => { event.preventDefault(); void send({ ...value, mode: value.mode || "apa-adanya", kind: "template", template: template.slug, templateName: template.name }, null, trap.current) }}>
      <Trap onChange={(next) => { trap.current = next }} />
      <div className="grid gap-6 sm:grid-cols-2">
        {text("name", "Nama lengkap", { required: true, autoComplete: "name" })}{text("business", "Nama bisnis", { autoComplete: "organization" })}
        {text("whatsapp", "Nomor WhatsApp", { required: true, inputMode: "tel", autoComplete: "tel", placeholder: "0812 3456 7890" })}{text("email", "Email (opsional)", { inputMode: "email", autoComplete: "email" })}
        {text("industry", "Jenis bisnis", { placeholder: "Contoh: klinik gigi" })}{text("domain", "Domain yang diinginkan", { placeholder: "Contoh: tokorini.com", help: "Ketersediaannya kami periksa saat konsultasi." })}
      </div>
      {text("description", "Deskripsi kebutuhan", { area: true, placeholder: "Untuk apa website ini, dan apa yang harus bisa dilakukan pengunjung" })}
      <Options legend="Template dipakai seperti apa?" single items={[AS_IS, ADJUST]} value={[value.mode === "penyesuaian" ? ADJUST : AS_IS]} onChange={([next]) => update({ mode: next === ADJUST ? "penyesuaian" : "apa-adanya" })} />
      {value.mode === "penyesuaian" && <div className="grid gap-6">{text("colors", "Preferensi warna", { placeholder: "Contoh: hijau tua dan krem" })}{text("changes", "Permintaan modifikasi", { area: true, placeholder: "Bagian yang ingin diubah, ditambah, atau dihilangkan" })}</div>}
      <Options legend="Fitur tambahan" items={FEATURES} value={value.features} onChange={(features) => update({ features })} />
      {text("notes", "Catatan", { area: true })}
      <SendError error={own ? "" : error} data={data} />
      <div className="flex flex-wrap items-center gap-5"><button className="btn gold" disabled={busy}>{busy ? "Mengirim..." : "Ajukan Pembuatan Website"}</button><p className="max-w-sm text-sm text-[#566076]"><span>Data dipakai hanya untuk menindaklanjuti permintaan ini.</span>{" "}<Link href="/privacy-policy" className="underline">Kebijakan privasi</Link></p></div>
      {own && error && <p className="err" role="alert">{error}</p>}
    </form>
  )
}
