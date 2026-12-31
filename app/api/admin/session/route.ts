import { NextResponse } from "next/server"
import { z } from "zod"

import { allow, audit, currentAdmin, sameOrigin, signIn, signOut } from "@/lib/cms/auth"
import { cmsReady } from "@/lib/cms/db"

export const dynamic = "force-dynamic"

const say = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function GET() {
  if (!cmsReady) return say("Database belum diatur di server.", 503)
  const me = await currentAdmin()
  return me ? NextResponse.json({ me }) : say("Belum masuk.", 401)
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return say("Permintaan ditolak.", 403)
  if (!cmsReady) return say("Database belum diatur di server.", 503)
  const body = z.object({ email: z.string().trim().toLowerCase().email().max(200), password: z.string().min(1).max(200) }).safeParse(await request.json().catch(() => null))
  if (!body.success) return say("Isi email dan kata sandi dengan benar.", 400)
  try {
    if (!(await allow("login", 10, 900)) || !(await allow("login-akun", 10, 900, body.data.email))) return say("Terlalu banyak percobaan. Coba lagi 15 menit lagi.", 429)
    const me = await signIn(body.data.email, body.data.password)
    // Pesannya sama untuk email salah maupun kata sandi salah.
    if (!me) return say("Email atau kata sandi salah, atau akun ini belum diberi akses.", 401)
    await audit(me, "masuk", "sesi")
    return NextResponse.json({ me })
  } catch (error) {
    console.error("[admin] login:", error)
    return say("Login belum bisa diproses. Database di VPS sedang tidak bisa dihubungi.", 500)
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return say("Permintaan ditolak.", 403)
  await signOut()
  return NextResponse.json({ ok: true })
}
