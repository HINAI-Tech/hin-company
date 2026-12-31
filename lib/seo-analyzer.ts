/**
 * Pemeriksa SEO. Setiap nilai berasal dari pemeriksaan isi artikel di sini,
 * tanpa angka karangan. Bobot tiap pemeriksaan ditulis di samping hasilnya.
 */
export type SeoInput = {
  title: string; slug: string; excerpt: string; content: string; seoTitle: string; seoDescription: string
  keyword: string; secondary: string[]; image: string; imageAlt: string; authorId: string | null; categoryId: string | null
  /** Hasil pemeriksaan kemiripan, bila sudah dijalankan. */
  duplicate?: { percent: number; sameKeyword: number }
}

export type Group = "keyword" | "konten" | "keterbacaan" | "metadata"
export type Check = { group: Group; label: string; tip: string; points: number; max: number }
export type SeoReport = { checks: Check[]; scores: Record<"seo" | "readability" | "keyword" | "quality", number | null>; stats: { words: number; density: number; avgSentence: number; headings: number; internal: number; external: number; images: number } }

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu) ?? []
const count = (text: string, phrase: string) => {
  const target = words(phrase)
  if (!target.length) return 0
  const all = words(text)
  let n = 0
  for (let i = 0; i <= all.length - target.length; i++) if (target.every((word, j) => all[i + j] === word)) n++
  return n
}
/** Semua kata kunci muncul, walau tidak berurutan. */
const covers = (text: string, phrase: string) => {
  const all = new Set(words(text))
  const target = words(phrase)
  return target.length > 0 && target.every((word) => all.has(word))
}

export function analyzeSeo(input: SeoInput): SeoReport {
  const doc = new DOMParser().parseFromString(input.content || "", "text/html")
  const blocks = Array.from(doc.body.querySelectorAll("p,li,blockquote,td,th")).map((el) => el.textContent?.trim() ?? "").filter(Boolean)
  const paragraphs = Array.from(doc.body.querySelectorAll("p")).map((el) => el.textContent?.trim() ?? "").filter(Boolean)
  const heads = Array.from(doc.body.querySelectorAll("h1,h2,h3,h4")).map((el) => ({ level: Number(el.tagName[1]), text: el.textContent ?? "" }))
  const links = Array.from(doc.body.querySelectorAll("a[href]")).map((el) => el.getAttribute("href") ?? "")
  const images = Array.from(doc.body.querySelectorAll("img"))
  const body = [...blocks, ...heads.map((item) => item.text)].join(". ")
  const total = words(body).length
  const internal = links.filter((href) => (href.startsWith("/") && !href.startsWith("//")) || /^https?:\/\/(www\.)?hinaitech\.com/.test(href)).length
  const external = links.filter((href) => /^https?:/.test(href)).length - links.filter((href) => /^https?:\/\/(www\.)?hinaitech\.com/.test(href)).length
  const sentences = paragraphs.join(" ").split(/(?<=[.!?])\s+/).map((item) => words(item).length).filter((n) => n > 0)
  const avg = sentences.length ? sentences.reduce((a, b) => a + b, 0) / sentences.length : 0
  const long = sentences.length ? sentences.filter((n) => n > 25).length / sentences.length : 0
  const longParagraphs = paragraphs.filter((item) => words(item).length > 90).length
  const keyword = input.keyword.trim()
  const hits = count(body, keyword)
  const density = total ? (hits * words(keyword).length * 100) / total : 0
  const seoTitle = input.seoTitle || input.title
  const description = input.seoDescription || input.excerpt
  const jump = heads.some((item, i) => i > 0 && item.level - heads[i - 1].level > 1)
  const h2 = heads.filter((item) => item.level === 2)

  const checks: Check[] = []
  const add = (group: Group, label: string, max: number, value: number | boolean, good: string, bad: string) => {
    const share = typeof value === "boolean" ? (value ? 1 : 0) : Math.max(0, Math.min(1, value))
    checks.push({ group, label, max, points: Math.round(max * share * 10) / 10, tip: share === 1 ? good : bad })
  }

  // Metadata
  const t = seoTitle.length
  add("metadata", "Panjang SEO title", 6, t >= 30 && t <= 65 ? 1 : t >= 15 && t <= 80 ? 0.5 : 0, `${t} karakter, pas.`, `${t} karakter. Usahakan 30 sampai 65 supaya tidak terpotong.`)
  const d = description.length
  add("metadata", "Panjang meta description", 6, d >= 90 && d <= 165 ? 1 : d >= 50 && d <= 200 ? 0.5 : 0, `${d} karakter, pas.`, `${d} karakter. Usahakan 90 sampai 165.`)
  add("metadata", "Gambar utama dan alt text", 6, (input.image ? 0.5 : 0) + (input.imageAlt.length >= 10 ? 0.5 : 0), "Lengkap.", input.image ? "Tulis alt text yang menjelaskan isi gambarnya." : "Pilih gambar utama.")
  add("metadata", "Kategori dan penulis", 4, (input.categoryId ? 0.5 : 0) + (input.authorId ? 0.5 : 0), "Sudah dipilih.", "Pilih kategori dan penulis.")
  add("metadata", "Panjang slug", 3, input.slug.length > 0 && input.slug.length <= 75 && !/^draft-/.test(input.slug), "Singkat dan jelas.", "Pakai slug pendek yang menyebut isi artikelnya.")

  // Kata kunci
  if (keyword) {
    add("keyword", "Kata kunci di judul", 10, count(seoTitle, keyword) ? 1 : covers(seoTitle, keyword) ? 0.7 : 0, "Ada di judul.", "Masukkan kata kunci ke judul secara wajar.")
    add("keyword", "Kata kunci di slug", 6, covers(input.slug.replace(/-/g, " "), keyword) ? 1 : words(keyword).some((word) => input.slug.includes(word)) ? 0.4 : 0, "Ada di alamat.", "Alamat belum memuat kata kuncinya.")
    add("keyword", "Kata kunci di meta description", 5, count(description, keyword) || covers(description, keyword) ? 1 : 0, "Ada di deskripsi.", "Sebutkan kata kunci sekali di deskripsi.")
    add("keyword", "Kata kunci di pembuka", 5, covers(words(body).slice(0, 120).join(" "), keyword), "Muncul di 120 kata pertama.", "Sebutkan topiknya lebih awal.")
    add("keyword", "Kata kunci di subjudul", 4, heads.some((item) => covers(item.text, keyword)), "Ada di salah satu subjudul.", "Pakai kata kunci di satu subjudul bila cocok.")
    add("keyword", "Kepadatan kata kunci", 6, hits === 0 ? 0 : density <= 2.5 ? (hits >= 2 ? 1 : 0.6) : density <= 4 ? 0.4 : 0, `Muncul ${hits} kali (${density.toFixed(1)}%), wajar.`, density > 2.5 ? `Muncul ${hits} kali (${density.toFixed(1)}%). Terlalu sering, kurangi.` : `Muncul ${hits} kali. Sebutkan lagi di tempat yang memang perlu.`)
    if (input.secondary.length) {
      const found = input.secondary.filter((item) => covers(body, item)).length
      add("keyword", "Kata kunci pendukung", 3, found / input.secondary.length, "Semua terbahas.", `${found} dari ${input.secondary.length} terbahas di isi.`)
    }
  }

  // Isi
  add("konten", "Panjang artikel", 8, total >= 700 ? 1 : total / 700, `${total} kata.`, `${total} kata. Untuk topik ini, bahasan di atas 700 kata biasanya lebih lengkap.`)
  add("konten", "Struktur subjudul", 7, h2.length >= 3 && !jump && !heads.some((item) => item.level === 1) ? 1 : h2.length ? 0.5 : 0, `${h2.length} subjudul H2, urutannya rapi.`, heads.some((item) => item.level === 1) ? "Judul halaman sudah H1. Mulai isi dari H2." : jump ? "Ada tingkat subjudul yang terlewat, misalnya H2 langsung ke H4." : "Tambahkan subjudul H2, minimal tiga.")
  add("konten", "Tautan ke halaman sendiri", 6, internal >= 2 ? 1 : internal / 2, `${internal} tautan internal.`, "Tautkan minimal dua halaman atau artikel lain di situs ini.")
  add("konten", "Tautan ke sumber luar", 3, external >= 1, `${external} tautan luar.`, "Tambahkan satu sumber resmi bila artikelnya memuat fakta atau angka.")
  if (images.length) {
    const named = images.filter((img) => (img.getAttribute("alt") ?? "").trim().length >= 5).length
    add("konten", "Alt text gambar di isi", 4, named / images.length, "Semua gambar punya alt text.", `${named} dari ${images.length} gambar punya alt text.`)
  }
  if (input.duplicate) add("konten", "Keaslian di situs ini", 8, input.duplicate.percent >= 30 ? 0 : input.duplicate.percent >= 12 || input.duplicate.sameKeyword ? 0.5 : 1, "Tidak ada artikel yang mirip.", input.duplicate.percent >= 12 ? `Paling mirip ${input.duplicate.percent}% dengan artikel lain.` : "Kata kunci utamanya sama dengan artikel lain, keduanya bisa bersaing di Google.")

  // Keterbacaan
  if (sentences.length) {
    add("keterbacaan", "Rata-rata panjang kalimat", 6, avg <= 16 ? 1 : avg <= 22 ? 0.6 : 0.2, `${avg.toFixed(0)} kata per kalimat.`, `${avg.toFixed(0)} kata per kalimat. Pecah yang terlalu panjang.`)
    add("keterbacaan", "Kalimat di atas 25 kata", 5, long <= 0.1 ? 1 : long <= 0.25 ? 0.5 : 0, `${Math.round(long * 100)}% kalimat.`, `${Math.round(long * 100)}% kalimat terlalu panjang.`)
    add("keterbacaan", "Panjang paragraf", 4, longParagraphs === 0 ? 1 : longParagraphs <= 2 ? 0.5 : 0, "Paragraf mudah dibaca.", `${longParagraphs} paragraf lebih dari 90 kata.`)
    add("keterbacaan", "Jarak antarsubjudul", 4, heads.length ? Math.min(1, 300 / (total / heads.length)) : 0, "Pembaca sering diberi jeda.", "Ada bagian panjang tanpa subjudul.")
    add("keterbacaan", "Daftar atau tabel", 3, Boolean(doc.body.querySelector("ul,ol,table")), "Ada.", "Ubah rincian yang berderet menjadi daftar atau tabel.")
  }

  const score = (list: Check[]) => (list.length ? Math.round((list.reduce((sum, item) => sum + item.points, 0) / list.reduce((sum, item) => sum + item.max, 0)) * 100) : null)
  const group = (name: Group) => checks.filter((item) => item.group === name)
  return {
    checks,
    scores: { seo: score(checks), readability: score(group("keterbacaan")), keyword: score(group("keyword")), quality: score(group("konten")) },
    stats: { words: total, density, avgSentence: avg, headings: heads.length, internal, external, images: images.length },
  }
}
