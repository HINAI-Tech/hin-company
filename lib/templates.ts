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
  return (data as (TemplateRow & { active: boolean })[]).filter((item) => item.active)
})

export const templateBySlug = async (slug: string) => (await templateList()).find((item) => item.slug === slug)

export const templateCategories = cache(async (): Promise<{ name: string; slug: string }[]> => {
  if (!cached) return TEMPLATE_CATEGORIES
  const { data, error } = await cached.from("web_template_categories").select("name,slug").order("sort")
  return error || !data?.length ? TEMPLATE_CATEGORIES : data
})

export const priceText = (item: Pick<WebTemplate, "price" | "price_label">) =>
  item.price == null ? item.price_label || "Konsultasi Penawaran" : `Rp${item.price.toLocaleString("id-ID")}`
