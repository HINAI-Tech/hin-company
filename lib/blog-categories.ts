/**
 * Kategori utama beserta subkategorinya.
 * Isi "category" di artikel memakai nama subkategori. Nama yang belum
 * terdaftar tetap tampil, masuk ke kelompok "Lainnya".
 */
export type BlogCategory = { slug: string; name: string; description: string; subs: string[] }

export const blogCategories: BlogCategory[] = [
  {
    slug: "website",
    name: "Website",
    description: "Membuat, memilih domain, dan mempercepat website usaha.",
    subs: ["Pembuatan Website", "Landing Page", "Domain & Performa"],
  },
  {
    slug: "seo-pemasaran",
    name: "SEO & Pemasaran",
    description: "Cara ditemukan di Google, beriklan, dan membuat konten yang dibaca.",
    subs: ["SEO", "Iklan & Media Sosial", "Konten & Desain"],
  },
  {
    slug: "aplikasi-ai",
    name: "Aplikasi & AI",
    description: "Membuat aplikasi, memakai AI, mengolah data, dan augmented reality.",
    subs: ["Pembuatan Aplikasi", "AI & Data", "AR & Animasi"],
  },
  {
    slug: "bisnis-toko",
    name: "Bisnis & Toko",
    description: "Kasir, stok, penjualan, dan keuangan sederhana untuk usaha kecil.",
    subs: ["Kasir & Toko", "Penjualan & Keuangan"],
  },
  {
    slug: "keamanan-digital",
    name: "Keamanan Digital",
    description: "Melindungi akun, data, dan website dari penipuan dan peretasan.",
    subs: ["Keamanan Digital"],
  },
  {
    slug: "edukasi-tips",
    name: "Edukasi & Tips",
    description: "Kuliah, karier, dan kebiasaan digital yang menghemat waktu.",
    subs: ["Kampus & Karier", "Tips Digital"],
  },
]

const OTHER: BlogCategory = { slug: "lainnya", name: "Lainnya", description: "Artikel lain dari HINAI Tech.", subs: [] }

export const mainCategory = (sub: string): BlogCategory => blogCategories.find((item) => item.subs.includes(sub)) ?? OTHER

/** Kategori utama yang punya artikel, lengkap dengan jumlah per subkategori. */
export function groupByCategory<T extends { category: string }>(posts: T[]) {
  return [...blogCategories, OTHER]
    .map((main) => {
      const items = posts.filter((post) => mainCategory(post.category).slug === main.slug)
      const subs = Array.from(new Set([...main.subs, ...items.map((post) => post.category)]))
        .map((name) => ({ name, posts: items.filter((post) => post.category === name) }))
        .filter((sub) => sub.posts.length > 0)
      return { ...main, posts: items, groups: subs }
    })
    .filter((main) => main.posts.length > 0)
}
