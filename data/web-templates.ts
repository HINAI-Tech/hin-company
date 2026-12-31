import { TEMPLATES } from "@/lib/site/catalog"

/**
 * Data katalog untuk 200 template bawaan. Rancangannya ada di lib/site/catalog-a.ts
 * dan catalog-b.ts, dan halaman hidupnya di /contoh/<slug>.
 */
export type WebTemplate = {
  slug: string; name: string; category: string; description: string; style: string; features: string[]; pages: string[]
  thumbnail: string; shot_desktop: string; shot_mobile: string; preview_url: string
  /** null: belum ditetapkan, jadi yang tampil adalah price_label. */
  price: number | null; price_label: string; sort: number
}

export const webTemplates: WebTemplate[] = TEMPLATES.map((item, i) => ({
  slug: item.slug, name: item.name, category: item.category, description: `${item.usaha}. ${item.design.seo.description}`, style: item.style, features: item.features, pages: item.pages,
  thumbnail: "", shot_desktop: "", shot_mobile: "", preview_url: `/contoh/${item.slug}`, price: null, price_label: "Konsultasi Penawaran", sort: i + 1,
}))

export const TEMPLATE_CATEGORIES = [
  "Business & Company Profile", "Corporate & Enterprise", "Landing Page", "Online Store & E-Commerce", "Restaurant & Cafe", "Education & School", "Personal & Portfolio", "Creative Agency", "Technology & Startup",
  "Healthcare & Clinic", "Property & Real Estate", "Travel & Tourism", "Wedding & Event", "Organization & Community", "Automotive", "Finance & Consulting", "Beauty & Fashion", "Hotel & Hospitality", "Construction & Architecture", "Other & Custom",
].map((name) => ({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") }))
