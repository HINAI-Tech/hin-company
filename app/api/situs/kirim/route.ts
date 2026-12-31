import { NextResponse } from "next/server"
import { z } from "zod"

import { allow } from "@/lib/cms/auth"
import { cmsReady, db } from "@/lib/cms/db"
import { notify } from "@/lib/cms/notify"

export const dynamic = "force-dynamic"

/** Formulir dan pesanan dari website klien, yang alamatnya berbeda-beda. */
const headers = { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" }
const say = (body: object, status = 200) => NextResponse.json(body, { status, headers })
const schema = z.object({ situs: z.string().uuid(), jenis: z.enum(["formulir", "pesanan"]), data: z.record(z.unknown()), pesan: z.string().max(6000), halaman: z.string().max(300).default("") })

export async function POST(request: Request) {
  if (!cmsReady) return say({ error: "Penyimpanan tidak tersedia." }, 503)
  try {
    const text = await request.text()
    if (text.length > 20_000) return say({ error: "Terlalu panjang." }, 413)
    const parsed = schema.safeParse(JSON.parse(text))
    if (!parsed.success) return say({ error: "Data tidak lengkap." }, 400)
    const { situs, jenis, data, pesan, halaman } = parsed.data
    if (!(await allow(`kiriman:${situs}`, 15, 3600))) return say({ error: "Terlalu banyak kiriman." }, 429)
    const { data: site } = await db().from("sites").select("id,name,status").eq("id", situs).maybeSingle()
    if (site?.status !== "online") return say({ error: "Website tidak aktif." }, 404)
    const { error } = await db().from("site_leads").insert({ site_id: situs, kind: jenis, data, message: pesan, page: halaman })
    if (error) throw new Error(error.message)
    const who = String(data["Nama"] ?? data["Nama peserta"] ?? "").slice(0, 80)
    await notify({ kind: "kiriman", title: `${jenis === "pesanan" ? "Pesanan" : "Kiriman"} baru di ${site.name}${who ? `: ${who}` : ""}`, body: pesan.split("\n").slice(1, 4).join(", "), detail: pesan, link: `/admin/situs/${situs}?tab=kiriman`, siteId: situs, email: true })
    return say({ ok: true }, 201)
  } catch (error) {
    console.error("[situs] kiriman:", error)
    return say({ error: "Belum tersimpan." }, 500)
  }
}
