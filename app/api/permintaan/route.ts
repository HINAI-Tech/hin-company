import { randomBytes, randomUUID } from "node:crypto"

import { NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

import { allow, sameOrigin } from "@/lib/cms/auth"
import { cmsReady, db, putFile } from "@/lib/cms/db"
import { readImageType } from "@/lib/cms/upload"
import { requestSchema, requestMessage } from "@/lib/website-request"

export const dynamic = "force-dynamic"
export const maxDuration = 30

const ADMIN_EMAIL = process.env.REQUEST_NOTIFY_EMAIL || "almufid.business@gmail.com"
const fail = (error: string, status: number) => NextResponse.json({ error }, { status })
const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("Permintaan ditolak.", 403)
  if (!cmsReady) return fail("Penyimpanan sedang tidak tersedia.", 503)

  try {
    const form = await request.formData()
    // Kolom jebakan: tidak terlihat oleh manusia.
    if (form.get("situs")) return NextResponse.json({ code: "HIN-0000" })
    if (!(await allow("permintaan", 6, 3600))) return fail("Terlalu banyak kiriman dari jaringan ini. Coba lagi nanti atau hubungi kami lewat WhatsApp.", 429)

    let raw: unknown
    try {
      raw = JSON.parse(String(form.get("data")))
    } catch {
      return fail("Data formulir tidak terbaca.", 400)
    }
    const parsed = requestSchema.safeParse(raw)
    if (!parsed.success) return fail(parsed.error.issues[0].message, 400)
    const data = parsed.data

    const files: { name: string; path: string; mime: string; size: number }[] = []
    const logo = form.get("logo")
    if (logo instanceof File && logo.size) {
      if (logo.size > 4 * 1024 * 1024) return fail("Ukuran logo maksimal 4 MB.", 400)
      const bytes = Buffer.from(await logo.arrayBuffer())
      const type = readImageType(bytes)
      if (!type || ["avif", "gif"].includes(type.ext)) return fail("Logo harus berupa PNG, JPG, WebP, atau PDF.", 400)
      const path = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${type.ext}`
      await putFile("request-files", path, bytes, type.mime)
      files.push({ name: logo.name.slice(0, 120), path, mime: type.mime, size: bytes.length })
    }

    const code = `HIN-${randomBytes(3).toString("hex").toUpperCase()}`
    const { error } = await db().from("web_requests").insert({
      code, kind: data.kind, template_slug: data.kind === "template" ? data.template : "", name: data.name, business: data.business, whatsapp: data.whatsapp, email: data.email, data, files,
    })
    if (error) throw new Error(error.message)

    // Data sudah aman tersimpan; kegagalan di bawah ini tidak membatalkan permintaan.
    const summary = requestMessage(data, code)
    await Promise.allSettled([
      data.kind === "template" ? db().rpc("cms_bump", { p_kind: "pick", p_slug: data.template }) : null,
      process.env.RESEND_API_KEY
        ? new Resend(process.env.RESEND_API_KEY).emails.send({
            from: "HINAI Tech Website <onboarding@resend.dev>",
            to: ADMIN_EMAIL,
            ...(z.string().email().safeParse(data.email).success ? { replyTo: data.email } : {}),
            subject: `Permintaan website baru ${code}`,
            html: `<pre style="font:15px/1.6 sans-serif;white-space:pre-wrap">${escape(summary)}</pre><p><a href="https://hinaitech.com/admin/permintaan">Buka di dashboard</a></p>`,
          })
        : null,
    ]).then((results) => results.forEach((item) => item.status === "rejected" && console.error("[permintaan] notifikasi:", item.reason)))

    return NextResponse.json({ code }, { status: 201 })
  } catch (error) {
    console.error("[permintaan]", error)
    return fail("Permintaan belum tersimpan.", 500)
  }
}
