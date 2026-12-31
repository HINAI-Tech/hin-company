import { NextResponse, type NextRequest } from "next/server"

import { blogDates } from "@/data/blog-dates"
import { isPublished } from "@/lib/blog-schedule"

/** Alamat blog yang belum waktunya terbit atau tidak ada dijawab dengan kode 404 yang sebenarnya. */
export function middleware(request: NextRequest) {
  const [, , slug, deeper] = request.nextUrl.pathname.split("/")
  if (!slug || deeper) return NextResponse.next()

  const date = Object.prototype.hasOwnProperty.call(blogDates, slug) ? blogDates[slug] : undefined
  if (date !== undefined && isPublished({ date })) return NextResponse.next()

  // Kategori yang tidak terdaftar selalu menghasilkan halaman 404 bawaan situs.
  return NextResponse.rewrite(new URL("/blog/kategori/tidak-ada", request.url))
}

export const config = { matcher: "/blog/(.*)" }
