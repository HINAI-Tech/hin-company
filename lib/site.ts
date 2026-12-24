/** Alamat resmi situs (www dialihkan ke sini). */
export const SITE_URL = "https://hinaitech.com"

/**
 * ID penayang Google AdSense, bentuknya ca-pub-1234567890123456.
 * Isi lewat .env.local atau Environment Variables di hosting:
 *   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-...
 *   NEXT_PUBLIC_ADSENSE_SLOT=1234567890   (opsional, unit iklan di artikel)
 * Selama kosong, tidak ada skrip iklan yang dimuat.
 */
const client = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "").trim()
export const ADSENSE_CLIENT = /^ca-pub-\d{10,20}$/.test(client) ? client : ""

const slot = (process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? "").trim()
export const ADSENSE_SLOT = /^\d+$/.test(slot) ? slot : ""
