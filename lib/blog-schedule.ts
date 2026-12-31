/**
 * Jadwal terbit artikel.
 * Artikel tampil mulai pukul 00.00 WIB pada "date" di frontmatter. Sebelum itu
 * artikel tidak muncul di mana pun: daftar, kategori, sitemap, maupun tautan.
 * Halaman blog dibuat ulang berkala (revalidate), jadi tidak perlu push lagi.
 */
export const todayInJakarta = () => new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10)

export const isPublished = (post: { date: string }) => post.date <= todayInJakarta()
