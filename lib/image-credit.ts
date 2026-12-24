import { SITE_URL } from "@/lib/site"

/** Data terstruktur pemilik gambar: tampil sebagai "Licensable" di Google Gambar. */
export const imageCredit = ({ src, alt }: { src: string; alt: string }) => ({
  "@type": "ImageObject",
  url: encodeURI(SITE_URL + src),
  contentUrl: encodeURI(SITE_URL + src),
  caption: alt,
  creditText: "HINAI Tech",
  copyrightNotice: "© 2026 PT Heroic Inovasi Nusantara (HINAI Tech)",
  creator: { "@type": "Organization", name: "HINAI Tech", url: SITE_URL },
  license: `${SITE_URL}/lisensi-gambar`,
  acquireLicensePage: `${SITE_URL}/contact`,
})
