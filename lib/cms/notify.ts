import "server-only"

import { Resend } from "resend"

import { db } from "@/lib/cms/db"
import { SITE_URL } from "@/lib/site"

const TEAM = process.env.REQUEST_NOTIFY_EMAIL || "almufid.business@gmail.com"
const FROM = process.env.EMAIL_FROM || "HINAI Tech Website <onboarding@resend.dev>"
const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export type Note = { kind: string; title: string; body?: string; link?: string; siteId?: string | null; email?: boolean; replyTo?: string; detail?: string }

/**
 * Satu pintu untuk semua pemberitahuan: lonceng di dashboard, dan email bila
 * diminta. Kegagalan di sini tidak pernah membatalkan pekerjaan utamanya.
 */
export async function notify(note: Note) {
  const link = note.link ?? ""
  const jobs: Promise<unknown>[] = [
    db().from("notifications").insert({ kind: note.kind, title: note.title.slice(0, 200), body: (note.body ?? "").slice(0, 500), link, site_id: note.siteId ?? null }).then(({ error }) => { if (error) throw new Error(error.message) }),
  ]
  if (note.email && process.env.RESEND_API_KEY) jobs.push(mail(note, link))
  for (const result of await Promise.allSettled(jobs)) if (result.status === "rejected") console.error("[notifikasi]", note.kind, result.reason)
}

async function mail(note: Note, link: string) {
  const to = new Set([TEAM])
  // Alamat klien baru bisa dikirimi setelah domain pengirim diverifikasi di Resend.
  if (note.siteId && process.env.EMAIL_FROM) {
    const { data } = await db().from("site_members").select("cms_admins(email,active)").eq("site_id", note.siteId)
    for (const row of (data ?? []) as { cms_admins: { email: string; active: boolean } | null }[]) if (row.cms_admins?.active) to.add(row.cms_admins.email)
  }
  const text = note.detail ?? note.body ?? ""
  const resend = new Resend(process.env.RESEND_API_KEY)
  for (const address of Array.from(to)) {
    const { error } = await resend.emails.send({
      from: FROM, to: address, subject: note.title.slice(0, 150), ...(note.replyTo ? { replyTo: note.replyTo } : {}),
      html: `<pre style="font:15px/1.6 sans-serif;white-space:pre-wrap">${escape(text)}</pre>${link ? `<p><a href="${SITE_URL}${escape(link)}">Buka di dashboard</a></p>` : ""}`,
    })
    if (error) throw new Error(`${address}: ${error.message}`)
  }
}
