import type { Data, Design, Section, Value } from "./types"

/** Isian setiap bagian. Formulir editor disusun otomatis dari daftar ini. */
export type Field = { k: string; label: string; t: "teks" | "panjang" | "gambar" | "angka" | "pilih" | "tanggal" | "daftar" | "cek"; opsi?: [string, string][]; isi?: Field[]; help?: string }
export type Spec = { label: string; variants: [string, string][]; fields: Field[]; awal: Data }

const t = (k: string, label: string, help?: string): Field => ({ k, label, t: "teks", help })
const a = (k: string, label: string, help?: string): Field => ({ k, label, t: "panjang", help })
const g = (k: string, label: string): Field => ({ k, label, t: "gambar" })
const n = (k: string, label: string, help?: string): Field => ({ k, label, t: "angka", help })
const l = (k: string, label: string, isi: Field[]): Field => ({ k, label, t: "daftar", isi })
const head = [t("judul", "Judul"), a("teks", "Kalimat pengantar")]
const foto = l("foto", "Foto", [g("src", "Foto"), t("alt", "Keterangan foto")])
const isian = l("isian", "Kolom formulir", [t("label", "Nama kolom"), { k: "jenis", label: "Jenis", t: "pilih", opsi: [["text", "Tulisan pendek"], ["tel", "Nomor telepon"], ["date", "Tanggal"], ["time", "Jam"], ["number", "Angka"], ["select", "Pilihan"], ["area", "Tulisan panjang"]] }, t("opsi", "Pilihan", "Pisahkan dengan garis tegak: Pagi | Siang | Sore"), { k: "wajib", label: "Wajib diisi", t: "cek" }])

export const SPECS: Record<string, Spec> = {
  hero: {
    label: "Pembuka", variants: [["penuh", "Foto penuh"], ["tengah", "Foto penuh, teks di tengah"], ["belah", "Teks dan foto berdampingan"], ["bingkai", "Judul di atas, foto lebar"], ["kolase", "Tiga foto"], ["raksasa", "Nama usaha raksasa"], ["kartu", "Kartu di atas foto"], ["majalah", "Gaya majalah"], ["lingkar", "Foto lengkung"], ["form", "Dengan formulir"], ["geser", "Foto bergantian"], ["miring", "Foto miring"], ["baris", "Judul besar berisi foto"], ["tumpuk", "Dua foto bertumpuk"], ["cari", "Dengan pencarian cepat"], ["produk", "Fokus satu produk"]],
    fields: [t("judul", "Judul"), a("teks", "Kalimat pembuka"), t("cta", "Tombol utama"), t("cta2", "Tombol kedua"), t("ctaLink2", "Tujuan tombol kedua", "Contoh: #layanan"), foto, isian], awal: { judul: "Judul pembuka", teks: "", cta: "Hubungi kami", cta2: "", ctaLink2: "", foto: [], isian: [] },
  },
  layanan: { label: "Layanan", variants: [["kartu", "Kartu foto"], ["daftar", "Daftar baris"], ["ubin", "Ubin foto"], ["selang", "Foto berselang"], ["tab", "Tab"]], fields: [...head, l("item", "Layanan", [t("nama", "Nama"), a("teks", "Penjelasan"), t("harga", "Harga", "Boleh dikosongkan"), g("foto", "Foto")])], awal: { judul: "Layanan kami", teks: "", item: [] } },
  katalog: { label: "Produk dan keranjang", variants: [["kisi", "Kisi foto"], ["papan", "Papan menu"]], fields: [...head, { k: "cari", label: "Tampilkan pencarian", t: "cek" }, l("item", "Produk", [t("nama", "Nama"), a("teks", "Penjelasan"), n("harga", "Harga (rupiah)"), t("jenis", "Kelompok"), g("foto", "Foto")])], awal: { judul: "Produk kami", teks: "", cari: false, item: [] } },
  tentang: { label: "Tentang", variants: [["kiri", "Foto di kiri"], ["kanan", "Foto di kanan"], ["pernyataan", "Kalimat besar"], ["dua", "Dua foto"]], fields: [t("judul", "Judul"), a("teks", "Cerita"), l("poin", "Poin", [t("teks", "Isi")]), foto], awal: { judul: "Tentang kami", teks: "", poin: [], foto: [] } },
  galeri: { label: "Galeri", variants: [["mosaik", "Mosaik"], ["geser", "Geser ke samping"]], fields: [...head, foto], awal: { judul: "Galeri", teks: "", foto: [] } },
  langkah: { label: "Cara kerja", variants: [["baris", "Berjajar"], ["garis", "Garis waktu"]], fields: [...head, l("item", "Langkah", [t("nama", "Nama"), a("teks", "Penjelasan")])], awal: { judul: "Cara kerja", teks: "", item: [] } },
  janji: { label: "Keunggulan", variants: [["strip", "Strip tipis"], ["kartu", "Kartu"]], fields: [t("judul", "Judul"), l("item", "Keunggulan", [t("nama", "Nama"), a("teks", "Penjelasan")])], awal: { judul: "", item: [] } },
  harga: { label: "Paket harga", variants: [["kartu", "Kartu"]], fields: [...head, l("item", "Paket", [t("nama", "Nama paket"), t("harga", "Harga"), a("teks", "Keterangan"), a("isi", "Isi paket", "Satu baris satu isi"), { k: "utama", label: "Tonjolkan paket ini", t: "cek" }]), t("cta", "Tulisan tombol")], awal: { judul: "Pilihan paket", teks: "", item: [], cta: "Pilih paket" } },
  jadwal: { label: "Jadwal", variants: [["tabel", "Tabel"]], fields: [...head, l("item", "Jadwal", [t("nama", "Waktu atau hari"), t("teks", "Kegiatan"), t("info", "Keterangan")])], awal: { judul: "Jadwal", teks: "", item: [] } },
  tanya: { label: "Tanya jawab", variants: [["dua", "Dua kolom"], ["satu", "Satu kolom"]], fields: [...head, l("item", "Pertanyaan", [t("nama", "Pertanyaan"), a("teks", "Jawaban")])], awal: { judul: "Yang sering ditanyakan", teks: "", item: [] } },
  pesan: { label: "Formulir", variants: [["belah", "Dengan foto"], ["kotak", "Di tengah"]], fields: [...head, t("keperluan", "Kalimat pembuka pesan", "Contoh: saya mau reservasi"), isian, t("cta", "Tulisan tombol"), g("foto", "Foto")], awal: { judul: "Hubungi kami", teks: "", keperluan: "saya mau bertanya", isian: [{ label: "Nama", jenis: "text", opsi: "", wajib: true }, { label: "Nomor WhatsApp", jenis: "tel", opsi: "", wajib: true }, { label: "Pesan", jenis: "area", opsi: "", wajib: false }], cta: "Kirim", foto: "" } },
  hitung: { label: "Kalkulator", variants: [["estimasi", "Perkiraan biaya"], ["cicilan", "Simulasi cicilan"]], fields: [...head, l("pilihan", "Pilihan (perkiraan biaya)", [t("nama", "Nama"), n("harga", "Harga satuan")]), t("satuan", "Satuan", "Contoh: m², kg, orang"), n("awal", "Jumlah awal"), n("maks", "Jumlah terbanyak"), n("harga", "Harga awal (cicilan)"), n("bunga", "Bunga per tahun, persen (cicilan)")], awal: { judul: "Hitung perkiraan biaya", teks: "", pilihan: [], satuan: "", awal: 10, maks: 100, harga: 500000000, bunga: 8 } },
  mundur: { label: "Hitung mundur", variants: [["angka", "Angka besar"]], fields: [...head, { k: "sampai", label: "Sampai tanggal", t: "tanggal" }], awal: { judul: "Menuju hari istimewa", teks: "", sampai: "" } },
  lokasi: { label: "Lokasi dan kontak", variants: [["peta", "Dengan peta"]], fields: [...head, t("peta", "Pencarian peta", "Nama tempat atau alamat di Google Maps")], awal: { judul: "Kunjungi kami", teks: "", peta: "" } },
  ajakan: { label: "Ajakan", variants: [["foto", "Di atas foto"], ["polos", "Warna polos"], ["baris", "Satu baris"]], fields: [...head, t("cta", "Tulisan tombol"), g("foto", "Foto")], awal: { judul: "Siap memulai?", teks: "", cta: "Hubungi kami", foto: "" } },
  teks: { label: "Tulisan bebas", variants: [["biasa", "Biasa"]], fields: [t("judul", "Judul"), a("teks", "Isi", "Baris kosong memulai paragraf baru")], awal: { judul: "Judul", teks: "" } },
  video: { label: "Video YouTube", variants: [["biasa", "Biasa"]], fields: [...head, t("url", "Alamat video YouTube")], awal: { judul: "", teks: "", url: "" } },
  ulasan: { label: "Ulasan pelanggan", variants: [["kartu", "Kartu"]], fields: [t("judul", "Judul"), l("item", "Ulasan", [a("teks", "Isi ulasan"), t("nama", "Nama")])], awal: { judul: "Kata pelanggan", item: [] } },
  tim: { label: "Tim", variants: [["kartu", "Kartu"]], fields: [...head, l("item", "Orang", [t("nama", "Nama"), t("teks", "Jabatan"), g("foto", "Foto")])], awal: { judul: "Tim kami", teks: "", item: [] } },
  mitra: { label: "Logo mitra", variants: [["baris", "Berjajar"]], fields: [t("judul", "Judul"), foto], awal: { judul: "Dipercaya oleh", foto: [] } },
}

export const TONES: [string, string][] = [["biasa", "Latar biasa"], ["lembut", "Latar lembut"], ["gelap", "Latar gelap"], ["utama", "Warna utama"]]
export const NAVS: [string, string][] = [["bar", "Garis tipis"], ["pil", "Melayang"], ["tengah", "Logo di tengah"], ["atas", "Di atas foto"], ["garis", "Garis tebal"], ["warna", "Warna utama"]]
export const BRAND_FIELDS: Field[] = [t("name", "Nama usaha"), t("tagline", "Kalimat singkat"), g("logo", "Logo"), t("whatsapp", "Nomor WhatsApp", "Semua tombol dan formulir menuju nomor ini"), t("phone", "Telepon"), t("email", "Email"), a("address", "Alamat"), a("hours", "Jam buka"), t("instagram", "Instagram", "Alamat lengkap atau nama akun"), t("facebook", "Facebook"), t("tiktok", "TikTok"), t("youtube", "YouTube"), t("cta", "Tulisan tombol di menu")]

export const newId = () => Math.random().toString(36).slice(2, 9)
export const newSection = (type: string): Section => ({ id: newId(), type, variant: SPECS[type].variants[0][0], data: JSON.parse(JSON.stringify(SPECS[type].awal)) })

// ---------- Pembersihan: apa pun yang datang dari luar dipaksa ke bentuk yang dikenal ----------
const str = (value: unknown, max: number) => (typeof value === "string" ? value : typeof value === "number" ? String(value) : "").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").slice(0, max)
export const cleanUrl = (value: unknown) => {
  const url = str(value, 600).trim()
  return /^(https:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(url) || /^http:\/\/localhost[:/]/.test(url) ? url : ""
}
function cleanField(field: Field, value: unknown): Value {
  if (field.t === "daftar") return (Array.isArray(value) ? value : []).slice(0, 80).map((row) => cleanData(field.isi!, (row ?? {}) as Data))
  if (field.t === "angka") return Math.max(0, Math.min(1e12, Number(value) || 0))
  if (field.t === "cek") return value === true
  if (field.t === "gambar") return cleanUrl(value)
  if (field.t === "pilih") return field.opsi!.some(([key]) => key === value) ? (value as string) : field.opsi![0][0]
  if (field.t === "tanggal") return /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(String(value)) ? String(value) : ""
  return str(value, field.t === "panjang" ? 6000 : 300)
}
const cleanData = (fields: Field[], data: Data): Data => Object.fromEntries(fields.map((field) => [field.k, cleanField(field, data?.[field.k])]))
const cleanSections = (list: unknown): Section[] => {
  const seen = new Set<string>()
  return (Array.isArray(list) ? list : []).slice(0, 40).flatMap((raw) => {
    const item = raw as Section
    const spec = Object.prototype.hasOwnProperty.call(SPECS, item?.type) ? SPECS[item.type] : null
    if (!spec) return []
    let id = /^[a-z0-9]{1,16}$/.test(item.id) ? item.id : newId()
    if (seen.has(id)) id = newId()
    seen.add(id)
    return [{ id, type: item.type, variant: spec.variants.some(([key]) => key === item.variant) ? item.variant : spec.variants[0][0], ...(TONES.some(([key]) => key === item.tone) && item.tone !== "biasa" ? { tone: item.tone } : {}), ...(item.hidden === true ? { hidden: true } : {}), data: cleanData(spec.fields, item.data) }]
  })
}
const hex = (value: unknown, back: string) => (/^#[0-9a-f]{6}$/i.test(String(value)) ? String(value) : back)

export function cleanDesign(raw: unknown): Design {
  const from = (raw ?? {}) as Design
  const theme = (from.theme ?? {}) as Design["theme"]
  const slugs = new Set<string>()
  return {
    v: 1,
    brand: cleanData(BRAND_FIELDS, (from.brand ?? {}) as unknown as Data) as unknown as Design["brand"],
    seo: { title: str(from.seo?.title, 120), description: str(from.seo?.description, 300), image: cleanUrl(from.seo?.image) },
    theme: {
      primary: hex(theme.primary, "#1f3a5f"), accent: hex(theme.accent, "#d99a2b"), bg: hex(theme.bg, "#ffffff"), ink: hex(theme.ink, "#14181f"), display: str(theme.display, 40), body: str(theme.body, 40),
      radius: Math.max(0, Math.min(40, Number(theme.radius) || 0)), nav: NAVS.some(([key]) => key === theme.nav) ? theme.nav : "bar", scale: Math.max(0.7, Math.min(1.4, Number(theme.scale) || 1)), caps: theme.caps === true,
    },
    sections: cleanSections(from.sections),
    pages: (Array.isArray(from.pages) ? from.pages : []).slice(0, 12).flatMap((page) => {
      const slug = str(page?.slug, 60)
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || ["aset", "foto", "font"].includes(slug) || slugs.has(slug)) return []
      slugs.add(slug)
      return [{ slug, title: str(page.title, 80) || slug, sections: cleanSections(page.sections) }]
    }),
  }
}
