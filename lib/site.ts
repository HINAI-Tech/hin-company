/** Alamat resmi situs (www dialihkan ke sini). */
export const SITE_URL = "https://hinaitech.com"

/**
 * ID penayang Google AdSense milik HINAI Tech. Bukan rahasia: ID ini memang
 * tampil di setiap halaman. Dipakai untuk meta tag, ads.txt, dan skrip iklan.
 * Bisa diganti lewat Environment Variables: NEXT_PUBLIC_ADSENSE_CLIENT
 *
 * Unit iklan di artikel baru tampil setelah NEXT_PUBLIC_ADSENSE_SLOT diisi.
 */
const client = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-2803925967948777").trim()
export const ADSENSE_CLIENT = /^ca-pub-\d{10,20}$/.test(client) ? client : ""

const slot = (process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? "").trim()
export const ADSENSE_SLOT = /^\d+$/.test(slot) ? slot : ""
