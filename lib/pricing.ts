import { services } from "@/data/services"

/**
 * Panduan harga untuk admin. Angkanya diambil dari pricelist yang sudah tampil di
 * halaman layanan (data/services.ts dan components/services/web/web-pricing.tsx).
 * Ubah harga di sana, bukan di sini. Tidak ada harga baru yang dibuat di berkas ini.
 */
export type PackageId = "landing" | "toko-lite" | "toko-premium" | "ekonomis" | "premium" | "business" | "profesional" | "porto-starter" | "porto-elite" | "porto-premium" | "bundling"
export type Domain = ".com" | ".my.id" | ".id" | ".co.id"
export type Package = { id: PackageId; name: string; price: number; renew: number | null; pages: number; days: string; revisions: string; href: string; items: string[]; when: string; domain: Domain }

const pick = (service: string, name: string) => {
  const found = services.find((item) => item.id === service)?.packages.find((item) => item.name === name)
  const line = (pattern: RegExp) => found?.features.find((text) => pattern.test(text)) ?? ""
  return {
    name, price: Number(found?.price.replace(/\D/g, "") ?? 0), pages: Number(line(/Halaman Website/).match(/\d+/)?.[0] ?? 1),
    days: line(/Pengerjaan/).replace(/^(Waktu )?Pengerjaan /, ""), revisions: line(/^Revisi/).replace("Revisi ", ""), items: Array.from(new Set((found?.features ?? []).filter((text) => !text.includes("❌")).map((text) => text.replace(" ✔", "")))),
  }
}
const WEB = "/services/web", LP = "/services/landing-page"

export const PACKAGES: Package[] = [
  { id: "landing", ...pick("landing", "Landing Page"), renew: 400_000, href: LP, domain: ".com", when: "Satu halaman untuk satu tujuan: iklan, jasa rumahan, acara, atau usaha yang baru mulai." },
  { id: "toko-lite", ...pick("landing", "Toko Online Lite"), renew: 650_000, href: LP, domain: ".com", when: "Jualan dengan keranjang dan pesanan ke WhatsApp. Pas untuk puluhan produk." },
  { id: "toko-premium", name: "Toko Online Premium", price: 2_700_000, renew: 1_700_000, pages: 6, days: "7 sampai 14 hari kerja", revisions: "3x", href: WEB, domain: ".com", items: ["6 Halaman Website", "Gratis hosting dan domain", "Maintenance 4 jam per bulan", "Email perusahaan", "Akses admin", "Harga coret, kategori, dan variasi produk", "Laporan stok dan penjualan", "Upsell dan cross sell"], when: "Produknya banyak, ada variasi, dan pemilik ingin melihat stok serta penjualan." },
  { id: "ekonomis", ...pick("website", "Ekonomis"), renew: null, href: WEB, domain: ".com", when: "Usaha kecil yang butuh profil, layanan, dan kontak di halaman terpisah." },
  { id: "premium", ...pick("website", "Premium"), renew: null, href: WEB, domain: ".com", when: "Usaha yang sudah berjalan dan ingin ditemukan di Google, karena sudah ada artikel dan maintenance." },
  { id: "business", ...pick("website", "Business"), renew: null, href: WEB, domain: ".co.id", when: "Perusahaan, sekolah, atau klinik dengan banyak layanan dan butuh email bisnis." },
  { id: "profesional", ...pick("website", "Profesional"), renew: null, href: WEB, domain: ".co.id", when: "Perusahaan besar, kampus, atau grup usaha dengan banyak divisi atau cabang." },
  { id: "porto-starter", ...pick("website-portfolio", "Starter Portfolio"), renew: null, href: WEB, domain: ".my.id", when: "Freelancer atau pelamar kerja yang cukup dengan satu halaman." },
  { id: "porto-elite", ...pick("website-portfolio", "Elite Portfolio"), renew: null, href: WEB, domain: ".my.id", when: "Kreator yang ingin galeri karya di halaman sendiri." },
  { id: "porto-premium", ...pick("website-portfolio", "Premium Portfolio"), renew: null, href: WEB, domain: ".com", when: "Profesional yang ingin studi kasus, blog, dan domain .com." },
  { id: "bundling", name: "Bundling UMKM", price: 5_500_000, renew: null, pages: 0, days: "", revisions: "", href: WEB, domain: ".com", items: ["Website company profile", "Desain logo", "Artikel SEO", "Manajemen media sosial", "Search Console, Analytics, dan Business Profile"], when: "UMKM yang minta semuanya sekaligus: website, logo, artikel, dan media sosial." },
]
export const pack = (id: PackageId) => PACKAGES.find((item) => item.id === id)!
export const rp = (value: number) => `Rp${value.toLocaleString("id-ID")}`

/** hemat: paling murah yang pantas ditawarkan. saran: ditawarkan pertama. naik: bila kebutuhannya bertambah. */
export type Advice = { hemat: PackageId; saran: PackageId; naik: PackageId; why: string; note?: string }

const KECIL = { hemat: "landing", saran: "ekonomis", naik: "premium" } as const
const SEDANG = { hemat: "ekonomis", saran: "premium", naik: "business" } as const
const BESAR = { hemat: "premium", saran: "business", naik: "profesional" } as const
const PORTO = { hemat: "porto-starter", saran: "porto-elite", naik: "porto-premium" } as const
const TOKO = { hemat: "toko-lite", saran: "toko-lite", naik: "toko-premium" } as const

const kecil = "Pelanggannya biasanya memutuskan lewat WhatsApp, jadi beberapa halaman yang jelas sudah cukup."
const sedang = "Calon pelanggan membandingkan dulu sebelum menghubungi. Halaman layanan terpisah dan artikel membantu mereka percaya dan membantu Google menemukannya."
const besar = "Yang menilai adalah tim pengadaan, mitra, atau orang tua murid. Mereka mencari legalitas, divisi, dan email resmi."
const CATEGORY: Record<string, Omit<Advice, "note">> = {
  "Business & Company Profile": { ...SEDANG, why: sedang }, "Corporate & Enterprise": { ...BESAR, why: besar },
  "Landing Page": { hemat: "landing", saran: "landing", naik: "ekonomis", why: "Dipakai untuk satu penawaran dan biasanya dipasangkan dengan iklan. Satu halaman justru lebih baik." },
  "Online Store & E-Commerce": { ...TOKO, why: "" }, "Restaurant & Cafe": { ...KECIL, why: kecil }, "Education & School": { ...SEDANG, why: "Orang tua dan calon siswa mencari program, biaya, dan kegiatan di halaman yang berbeda." },
  "Personal & Portfolio": { ...PORTO, why: "Dipakai untuk memperkenalkan satu orang, jadi paket portofolio lebih tepat daripada paket perusahaan." }, "Creative Agency": { ...SEDANG, why: "Klien agensi menilai dari karya. Setiap proyek sebaiknya punya halaman sendiri." },
  "Technology & Startup": { ...SEDANG, why: "Produk digital perlu halaman fitur, harga, dan artikel untuk menjelaskan manfaatnya." }, "Healthcare & Clinic": { ...SEDANG, why: "Pasien mencari layanan, jadwal, dan dokter secara terpisah sebelum membuat janji." },
  "Property & Real Estate": { ...SEDANG, why: "Setiap tipe atau unit lebih mudah dijual bila punya halaman sendiri." }, "Travel & Tourism": { ...SEDANG, why: "Setiap paket perjalanan perlu rincian jadwal dan biaya sendiri." }, "Wedding & Event": { ...KECIL, why: kecil },
  "Organization & Community": { ...KECIL, why: "Kebutuhannya profil, kegiatan, dan cara bergabung. Anggarannya sering terbatas." }, Automotive: { ...KECIL, why: kecil }, "Finance & Consulting": { ...SEDANG, why: "Klien menyerahkan urusan penting, jadi profil tim, layanan, dan artikel yang menjawab pertanyaan sangat membantu." },
  "Beauty & Fashion": { ...KECIL, why: kecil }, "Hotel & Hospitality": { ...SEDANG, why: "Tamu ingin melihat kamar, fasilitas, dan lokasi sebelum menghubungi langsung." }, "Construction & Architecture": { ...SEDANG, why: "Nilai proyeknya besar, jadi calon klien ingin melihat pekerjaan sebelumnya dan prosesnya." }, "Other & Custom": { ...KECIL, why: kecil },
}
const BIG = /perguruan tinggi|pengembang perumahan|hotel bisnis|resort|kontraktor sipil|konferensi|pondok|pesantren|penyedia internet|rumah sakit/i
const SMALL = /jasa kebersihan|rumah kos|homestay|hostel|jasa taman|pendakian|atap dan|aluminium|bimbingan belajar/i
const MIDDLE = /dealer|gedung|spa|coworking|ruang kerja/i

type Input = { category: string; description?: string; features: string[]; slug?: string }

export function advise({ category, description = "", features, slug = "" }: Input): Advice {
  const usaha = `${description.split(".")[0]} ${slug}`
  if (/undangan/i.test(usaha)) return { hemat: "landing", saran: "landing", naik: "ekonomis", why: "Template ini cocok bila pasangan ingin alamat dengan domain sendiri.", note: "Bila hanya butuh undangan biasa, tawarkan NIKAHIN Digital (nikah.hinaitech.com) mulai Rp49.000. Lebih murah untuk klien dan tidak menyita waktu tim." }
  if (features.some((text) => /keranjang/i.test(text))) return { ...TOKO, why: "Template ini punya keranjang dan pesanan ke WhatsApp, persis isi paket Toko Online Lite.", note: /makan|kopi|resto|roti|pizza|sate|steak|es krim|kuliner|dapur/i.test(usaha) ? "Untuk kasir dan stok di tempat, tawarkan juga HINPOS." : undefined }
  const base = CATEGORY[category] ?? CATEGORY["Other & Custom"]
  const level = BIG.test(usaha) ? { ...BESAR, why: besar } : MIDDLE.test(usaha) ? { ...SEDANG, why: sedang } : SMALL.test(usaha) ? { ...KECIL, why: kecil } : null
  return level && base.hemat !== "porto-starter" && category !== "Landing Page" ? level : base
}

/** Fitur yang bisa dicentang klien tetapi belum punya harga di pricelist. */
export const UNPRICED = ["Login anggota", "Dashboard admin", "Dua bahasa atau lebih", "Reservasi atau booking", "Keranjang dan pembayaran online"]

export function adviseRequest(data: Record<string, unknown>, template?: Input | null): Advice & { extra: string[] } {
  const list = (value: unknown) => (Array.isArray(value) ? value.map(String) : [])
  const types = list(data.types).join(" "), features = list(data.features)
  const base: Advice = template ? advise(template)
    : /Online Store/.test(types) || features.some((text) => /Keranjang|Katalog/.test(text)) ? { hemat: "toko-lite", saran: "toko-premium", naik: "toko-premium", why: "Klien meminta desain custom dengan toko atau katalog produk." }
    : /Portfolio|Personal/.test(types) ? { hemat: "porto-elite", saran: "porto-premium", naik: "premium", why: "Klien meminta website pribadi atau portofolio." }
    : /Landing/.test(types) && !/Company|Business|School|Organization/.test(types) ? { hemat: "landing", saran: "landing", naik: "ekonomis", why: "Klien hanya membutuhkan satu halaman." }
    : { ...(features.length > 5 || /School/.test(types) ? BESAR : SEDANG), why: features.length > 5 ? "Fitur yang diminta cukup banyak, jadi mulai dari paket yang lebih besar." : sedang }
  const asked = [features.join(" "), String(data.changes ?? ""), String(data.featureNotes ?? "")].join(" ")
  return { ...base, extra: UNPRICED.filter((text) => features.includes(text) && !(text.startsWith("Keranjang") && /toko/.test(base.saran))).concat(/midtrans|xendit|payment gateway/i.test(asked) ? ["Pembayaran otomatis"] : []) }
}

/** Harga domain di Rumahweb, dicatat 21 Desember 2026. Dipakai untuk menghitung sisa, bukan untuk ditagihkan. */
export const DOMAINS: Record<Domain, { first: number; next: number; needs: string }> = {
  ".com": { first: 163_000, next: 225_000, needs: "" }, ".my.id": { first: 25_000, next: 25_000, needs: "KTP" }, ".id": { first: 219_000, next: 219_000, needs: "KTP" }, ".co.id": { first: 300_000, next: 300_000, needs: "KTP dan dokumen usaha seperti NIB" },
}

/** Tambahan yang sudah punya harga di pricelist jasa desain dan artikel. */
export const ADDONS: { id: string; name: string; price: number; range?: string }[] = [
  { id: "logo", name: "Desain logo", price: 50_000, range: "Rp50.000 sampai Rp250.000" }, { id: "compro", name: "Company profile PDF 5 sampai 8 halaman", price: 150_000 }, { id: "compro2", name: "Company profile PDF 9 sampai 20 halaman", price: 250_000 },
  { id: "katalog", name: "Katalog produk PDF sampai 8 halaman", price: 100_000 }, { id: "artikel", name: "10 artikel SEO 1.000 kata", price: 300_000 }, { id: "artikel1", name: "1 artikel SEO 1.000 kata", price: 35_000 },
]

export function offer({ name, business, template, item, extras = [], discount = 0 }: { name?: string; business?: string; template?: string; item: Package; extras?: { name: string; price: number }[]; discount?: number }) {
  const total = item.price + extras.reduce((sum, row) => sum + row.price, 0) - discount
  return [
    `Halo${name ? ` ${name}` : ""}, terima kasih sudah menghubungi HINAI Tech.`, "",
    `Untuk ${business || "usaha Anda"}, kami menyarankan paket ${item.name}${template ? ` dengan template ${template}` : ""}.`, "",
    ...item.items.map((text) => `- ${text}`), "",
    `Harga paket: ${rp(item.price)}`, ...extras.map((row) => `${row.name}: ${rp(row.price)}`), ...(discount ? [`Potongan: ${rp(discount)}`] : []), `Total: ${rp(total)}`,
    ...(item.renew ? [`Perpanjangan tahun berikutnya: ${rp(item.renew)}`] : []), "", "Apakah paket ini sudah sesuai, atau ada kebutuhan lain yang ingin ditambahkan?",
  ].join("\n")
}
