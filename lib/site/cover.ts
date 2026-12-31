import { builtIn } from "@/lib/site/catalog"
import { sized } from "@/lib/site/render"

/** Gambar untuk hasil pencarian dan saat tautan dibagikan: foto pembuka template itu sendiri. */
export const cover = (slug: string, own = "") => { const photo = builtIn(slug)?.thumb; return own || (photo ? sized(photo, 1200) : "/HINAI_Tech_Logo.png") }
