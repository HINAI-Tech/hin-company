import "server-only"

import { cache } from "react"

import { TEMPLATE_CATEGORIES, webTemplates, type WebTemplate } from "@/data/web-templates"
import { cached } from "@/lib/cms/db"

/**
 * Katalog dibaca dari tabel web_templates. Selama tabelnya kosong atau
 * database tidak terbaca, daftar bawaan di data/web-templates.ts yang dipakai.
 */
export type TemplateRow = WebTemplate & { views: number; picks: number }

const fallback = (): TemplateRow[] => webTemplates.map((item) => ({ ...item, views: 0, picks: 0 }))

export const templateList = cache(async (): Promise<TemplateRow[]> => {
  if (!cached) return fallback()
  const { data, error } = await cached.from("web_templates").select("*").order("sort").order("name")
  if (error) console.error("[template] memakai daftar bawaan:", error.message)
  if (error || !data?.length) return fallback()
  // Yang belum dimuat ke dashboard tetap tampil dari kode; harga dan status mengikuti dashboard.
  const rows = data as (TemplateRow & { active: boolean })[]
  const code = new Map(webTemplates.map((item) => [item.slug, item]))
  const known = new Set(rows.map((item) => item.slug))
  return [
    ...rows.filter((item) => item.active).map((item) => { const own = code.get(item.slug); return own && !item.preview_url.startsWith("/contoh/") ? { ...item, ...own, price: item.price, price_label: item.price_label } : item }),
    ...fallback().filter((item) => !known.has(item.slug)),
  ].sort((a, b) => a.sort - b.sort)
})

export const templateBySlug = async (slug: string) => (await templateList()).find((item) => item.slug === slug)

export const templateCategories = cache(async (): Promise<{ name: string; slug: string }[]> => {
  if (!cached) return TEMPLATE_CATEGORIES
  const { data, error } = await cached.from("web_template_categories").select("name,slug").order("sort")
  return error || !data?.length ? TEMPLATE_CATEGORIES : data
})

export const priceText = (item: Pick<WebTemplate, "price" | "price_label">) =>
  item.price == null ? item.price_label || "Konsultasi Penawaran" : `Mulai Rp${item.price.toLocaleString("id-ID")}`
