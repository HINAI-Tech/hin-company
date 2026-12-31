import { z } from "zod"

/** Isi permintaan pembuatan website, dipakai formulir dan server. */
export const WHATSAPP = "6282144137914"

export const WEBSITE_TYPES = ["Company Profile", "Landing Page", "Online Store", "Business Website", "Portfolio", "Personal Website", "School/Education Website", "Organization Website", "Website lainnya"]
export const FEATURES = ["Tombol WhatsApp", "Formulir kontak", "Blog atau artikel", "Katalog produk", "Keranjang dan pembayaran online", "Reservasi atau booking", "Galeri foto", "Peta lokasi", "Dua bahasa atau lebih", "Login anggota", "Dashboard admin", "Pengaturan SEO dasar"]

const text = (max: number) => z.string().trim().max(max, "Isian terlalu panjang").default("")
const list = z.array(z.string().trim().max(80)).max(20).default([])

const contact = {
  name: z.string().trim().min(2, "Nama lengkap belum diisi").max(120),
  business: text(160),
  whatsapp: z.string().trim().transform((v) => v.replace(/[^\d+]/g, "")).refine((v) => /^(\+?62|0)8\d{7,12}$/.test(v) || /^\+\d{8,15}$/.test(v), "Nomor WhatsApp belum benar"),
  email: z.string().trim().max(200).refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Email belum benar").default(""),
  features: list,
  notes: text(3000),
}

export const requestSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("custom"), ...contact,
    business: z.string().trim().min(2, "Nama bisnis belum diisi").max(160),
    industry: text(160), description: text(3000), audience: text(500), goal: text(500), hasLogo: text(40), primaryColor: text(40), secondaryColor: text(40), references: text(1000), styles: list, types: list, featureNotes: text(3000),
  }),
  z.object({
    kind: z.literal("template"), ...contact,
    template: z.string().regex(/^[a-z0-9-]{1,120}$/, "Pilih template dulu"), templateName: text(160), industry: text(160), description: text(3000), domain: text(160), colors: text(200), mode: z.enum(["apa-adanya", "penyesuaian"]), changes: text(3000),
  }),
])

export type WebsiteRequest = z.infer<typeof requestSchema>

const short = (value: string, max = 280) => (value.length > max ? `${value.slice(0, max)}…` : value)

/** Pesan WhatsApp dan email: hanya bagian yang diisi. */
export function requestMessage(data: WebsiteRequest, code?: string) {
  const rows: [string, string][] =
    data.kind === "custom"
      ? [
          ["Layanan", "Custom Website by HINAI Tech"], ["Nama", data.name], ["Bisnis", data.business], ["WhatsApp", data.whatsapp], ["Email", data.email], ["Bidang usaha", data.industry],
          ["Deskripsi", short(data.description)], ["Target pengunjung", short(data.audience)], ["Tujuan website", short(data.goal)], ["Jenis website", data.types.join(", ")], ["Gaya", data.styles.join(", ")], ["Logo", data.hasLogo],
          ["Warna", [data.primaryColor, data.secondaryColor].filter(Boolean).join(" dan ")], ["Referensi", short(data.references)], ["Fitur", data.features.join(", ")], ["Permintaan tambahan", short(data.featureNotes)], ["Catatan", short(data.notes)],
        ]
      : [
          ["Layanan", "Website dari template"], ["Template", data.templateName || data.template], ["Nama", data.name], ["Bisnis", data.business], ["WhatsApp", data.whatsapp], ["Email", data.email], ["Jenis bisnis", data.industry],
          ["Kebutuhan", short(data.description)], ["Domain", data.domain], ["Pilihan", data.mode === "apa-adanya" ? "Pakai template apa adanya" : "Minta penyesuaian"], ["Warna", data.colors], ["Penyesuaian", short(data.changes)],
          ["Fitur tambahan", data.features.join(", ")], ["Catatan", short(data.notes)],
        ]
  return [`Halo HINAI Tech, saya ingin membuat website.${code ? ` Kode permintaan: ${code}` : ""}`, "", ...rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)].join("\n")
}

export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
