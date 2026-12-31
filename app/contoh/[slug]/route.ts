import { builtIn } from "@/lib/site/catalog"
import { render } from "@/lib/site/render"

/** Template yang dijalankan sungguhan, bukan gambar. ?kartu untuk sampul katalog, ?rangka untuk kerangkanya. */
export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const item = builtIn(params.slug)
  if (!item) return new Response("Template tidak ada", { status: 404 })
  const query = new URL(request.url).searchParams
  const html = render(item.design, { fontBase: "/templates/fonts/", demo: true, pesan: `/pesan-website?template=${item.slug}`, kartu: query.has("kartu"), rangka: query.has("rangka") })
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800" } })
}
