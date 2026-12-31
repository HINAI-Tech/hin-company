import { redirect } from "next/navigation"

import { AdminApp } from "@/components/admin/app"
import { currentAdmin } from "@/lib/cms/auth"

export const dynamic = "force-dynamic"

export default async function AdminPage({ params }: { params: { path?: string[] } }) {
  const me = await currentAdmin().catch(() => null)
  if (!me) redirect("/admin/masuk")
  if (!params.path?.length) redirect(me.role === "klien" ? "/admin/situs" : "/admin/blog")
  return <AdminApp me={me} path={params.path} />
}
