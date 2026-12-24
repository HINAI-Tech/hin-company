import { ADSENSE_CLIENT } from "@/lib/site"

export const dynamic = "force-static"

// Dibuat otomatis dari NEXT_PUBLIC_ADSENSE_CLIENT.
export function GET() {
  if (!ADSENSE_CLIENT) return new Response("Not found", { status: 404 })

  return new Response(`google.com, ${ADSENSE_CLIENT.replace("ca-", "")}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
