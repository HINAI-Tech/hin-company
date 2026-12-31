import "server-only"

import { createHash, randomBytes } from "node:crypto"
import { cookies, headers } from "next/headers"

import { db } from "@/lib/cms/db"
import { checkPassword } from "@/lib/cms/password"

export type Role = "admin" | "editor" | "author" | "klien"
export type Me = { id: string; email: string; name: string; role: Role }

export const SESSION_COOKIE = "hin_admin"
const DAYS = 7

const hash = (value: string) => createHash("sha256").update(value).digest("hex")

export const clientIp = () => {
  const head = headers()
  return head.get("x-real-ip") || head.get("x-forwarded-for")?.split(",")[0].trim() || "local"
}

/** Batas percobaan per alamat IP. IP disimpan sebagai hash. */
export async function allow(name: string, max: number, seconds: number, id = clientIp()) {
  const { data, error } = await db().rpc("cms_allow", { p_key: `${name}:${hash(id).slice(0, 24)}`, p_max: max, p_seconds: seconds })
  if (error) throw new Error(error.message)
  return data === true
}

export async function signIn(email: string, password: string): Promise<Me | null> {
  const { data: admin, error: failed } = await db().from("cms_admins").select("user_id,email,name,role,active,password_hash").eq("email", email).maybeSingle()
  if (failed) throw new Error(failed.message)
  if (!(await checkPassword(password, admin?.password_hash)) || !admin.active) return null

  const token = randomBytes(32).toString("base64url")
  const expires = new Date(Date.now() + DAYS * 86400_000)
  await db().from("cms_sessions").delete().lt("expires_at", new Date().toISOString())
  const { error } = await db().from("cms_sessions").insert({ token_hash: hash(token), user_id: admin.user_id, expires_at: expires.toISOString() })
  if (error) throw new Error(error.message)

  cookies().set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", expires })
  return { id: admin.user_id, email: admin.email, name: admin.name, role: admin.role }
}

export async function signOut() {
  const token = cookies().get(SESSION_COOKIE)?.value
  if (token) await db().from("cms_sessions").delete().eq("token_hash", hash(token))
  cookies().delete(SESSION_COOKIE)
}

export async function currentAdmin(): Promise<Me | null> {
  const token = cookies().get(SESSION_COOKIE)?.value
  if (!token) return null
  const { data } = await db()
    .from("cms_sessions")
    .select("expires_at, cms_admins(user_id,email,name,role,active)")
    .eq("token_hash", hash(token))
    .gt("expires_at", new Date().toISOString())
    .maybeSingle()
  const admin = data?.cms_admins as unknown as { user_id: string; email: string; name: string; role: Role; active: boolean } | undefined
  return admin?.active ? { id: admin.user_id, email: admin.email, name: admin.name, role: admin.role } : null
}

/** Permintaan yang mengubah data harus berasal dari situs ini sendiri. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return false
  try {
    return new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))
  } catch {
    return false
  }
}

export async function audit(me: Me | string, action: string, entity: string, id?: string, detail?: string) {
  await db().from("cms_audit").insert({ actor: typeof me === "string" ? me : me.email, action, entity, entity_id: id ?? null, detail: detail?.slice(0, 300) ?? null })
}
