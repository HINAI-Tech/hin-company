import { sitemapFile } from "@/lib/sitemap"

// Disusun saat diminta, supaya artikel terjadwal langsung ikut di hari terbitnya.
export const dynamic = "force-dynamic"

export const GET = () => sitemapFile("category-sitemap.xml")
