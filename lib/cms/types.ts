export type ArticleStatus = "draft" | "pending" | "scheduled" | "published" | "archived"

export type ArticleSeo = {
  title?: string
  description?: string
  canonical?: string
  robots?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  twitterCard?: "summary" | "summary_large_image"
  schema?: "BlogPosting" | "Article" | "NewsArticle"
}

/** Bagian artikel yang ditulis di editor. */
export type ArticleFields = {
  slug: string
  title: string
  subtitle: string
  excerpt: string
  content: string
  category_id: string | null
  author_id: string | null
  featured: boolean
  image: string
  image_alt: string
  image_caption: string
  focus_keyword: string
  secondary_keywords: string[]
  seo: ArticleSeo
  tag_ids: string[]
}

export type BlogSettings = {
  perPage: number
  showPopular: boolean
  showShare: boolean
  ctaTitle: string
  ctaText: string
  ctaButton: string
  ctaLink: string
}

export const DEFAULT_SETTINGS: BlogSettings = {
  perPage: 12,
  showPopular: true,
  showShare: true,
  ctaTitle: "Butuh website untuk usahamu?",
  ctaText: "Pilih desain dari katalog, atau minta tim HINAI Tech merancangnya khusus untuk brand kamu.",
  ctaButton: "Mulai buat website",
  ctaLink: "/buat-website",
}

export const STATUS_LABEL: Record<ArticleStatus, string> = {
  draft: "Draft",
  pending: "Menunggu review",
  scheduled: "Terjadwal",
  published: "Terbit",
  archived: "Arsip",
}
