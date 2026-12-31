import "server-only"

import { z, type ZodTypeAny } from "zod"

import type { Role } from "@/lib/cms/auth"
import { link as url, slugSchema } from "@/lib/cms/articles"

/** Tabel sederhana yang dikelola dengan formulir yang sama. */
const name = z.string().trim().min(1, "Nama belum diisi").max(120)
const list = z.array(z.string().trim().min(1).max(160)).max(40)

export type Resource = { table: string; label: string; order: string; asc?: boolean; write: Role[]; remove?: boolean; create?: boolean; schema: z.ZodObject<Record<string, ZodTypeAny>> }

const EDITORS: Role[] = ["admin", "editor"]

export const RESOURCES: Record<string, Resource> = {
  kategori: { table: "cms_categories", label: "kategori", order: "sort", asc: true, write: EDITORS, schema: z.object({ name, slug: slugSchema, description: z.string().trim().max(500), sort: z.coerce.number().int().min(0).max(9999) }) },
  tag: { table: "cms_tags", label: "tag", order: "name", asc: true, write: ["admin", "editor", "author"], schema: z.object({ name, slug: slugSchema }) },
  penulis: { table: "cms_authors", label: "penulis", order: "name", asc: true, write: EDITORS, schema: z.object({ name, slug: slugSchema, title: z.string().trim().max(160), bio: z.string().trim().max(1000), avatar: url, url }) },
  redirect: {
    table: "cms_redirects", label: "redirect", order: "created_at", write: ["admin"],
    schema: z.object({
      source: z.string().trim().max(300).regex(/^\/[^\s?#]*$/, "Alamat lama harus diawali / tanpa tanda ? atau #").refine((v) => v !== "/" && !/^\/(admin|api|_next)(\/|$)/.test(v), "Alamat itu tidak boleh dialihkan"),
      target: url, code: z.coerce.number().refine((v) => [301, 302, 410].includes(v), "Kode harus 301, 302, atau 410"),
    }),
  },
  "template-kategori": { table: "web_template_categories", label: "kategori template", order: "sort", asc: true, write: EDITORS, schema: z.object({ name, slug: slugSchema, sort: z.coerce.number().int().min(0).max(9999) }) },
  template: {
    table: "web_templates", label: "template", order: "sort", asc: true, write: EDITORS,
    schema: z.object({
      slug: slugSchema, name, category: z.string().trim().max(120), description: z.string().trim().max(1000), style: z.string().trim().max(120), features: list, pages: list,
      thumbnail: url, shot_desktop: url, shot_mobile: url, preview_url: url, price: z.number().int().min(0).max(10_000_000_000).nullable(),
      price_label: z.string().trim().max(120), active: z.boolean(), sort: z.coerce.number().int().min(0).max(9999),
    }),
  },
  // Formulir kebutuhan proyek di /project-brief: hanya dibaca dan dihapus.
  brief: { table: "project_briefs", label: "brief proyek", order: "created_at", write: EDITORS, create: false, schema: z.object({}) },
  permintaan: {
    table: "web_requests", label: "permintaan", order: "created_at", write: EDITORS, create: false,
    schema: z.object({
      consult_status: z.enum(["baru", "dihubungi", "selesai", "batal"]), quote_status: z.enum(["belum", "dikirim", "disetujui", "ditolak"]),
      work_status: z.enum(["belum", "dikerjakan", "revisi", "selesai"]), notes: z.string().trim().max(5000),
    }),
  },
}
