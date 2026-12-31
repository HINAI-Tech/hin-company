import { NextResponse } from "next/server"
import { z } from "zod"

import { allow, sameOrigin } from "@/lib/cms/auth"
import { cmsReady, db } from "@/lib/cms/db"

export const dynamic = "force-dynamic"

const schema = z.object({ kind: z.enum(["article", "template"]), slug: z.string().regex(/^[a-z0-9-]{1,120}$/) })

export async function POST(request: Request) {
  const body = schema.safeParse(await request.json().catch(() => null))
  if (!body.success || !sameOrigin(request)) return NextResponse.json({ ok: false }, { status: 400 })
  // Robot tidak dihitung, dan satu alamat IP hanya dihitung sekali per halaman per hari.
  const robot = /bot|crawl|spider|preview|lighthouse/i.test(request.headers.get("user-agent") ?? "")
  try {
    if (cmsReady && !robot && (await allow(`lihat:${body.data.kind}:${body.data.slug}`, 1, 86400))) await db().rpc("cms_bump", { p_kind: body.data.kind, p_slug: body.data.slug })
  } catch (error) {
    console.error("[track]", error)
  }
  return NextResponse.json({ ok: true })
}
