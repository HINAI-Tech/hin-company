import type { Metadata } from "next"
import Link from "next/link"

import { products } from "@/data/products"
import { groupByCategory } from "@/lib/blog-categories"
import { publishedPosts } from "@/lib/cms/public"
import { mainPages, servicePages } from "@/lib/site-pages"
import { sitemapFiles } from "@/lib/sitemap"

export const revalidate = 300

export const metadata: Metadata = {
  title: "Sitemap | HINAI Tech",
  description: "Daftar isi hinaitech.com: semua artikel menurut kategori, layanan, produk, dan halaman utama.",
}

const longDate = (date?: string) =>
  date ? new Date(`${date}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : ""

const link = "text-primary underline-offset-4 hover:underline"
const head = "py-3 pe-4 text-start font-medium text-muted-foreground"
const cell = "border-t border-border py-3 pe-4 align-top"

export default async function SitemapPage() {
  const files = await sitemapFiles()
  const categories = groupByCategory(await publishedPosts())
  const columns = [
    { title: "Layanan", links: servicePages },
    { title: "Produk", links: products.map((item) => ({ href: `/products/${item.slug}`, label: item.name })) },
    { title: "Halaman utama", links: mainPages },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-32 sm:px-6">
      <h1 className="text-4xl font-bold text-foreground">Sitemap</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Daftar isi hinaitech.com. Artikel baru masuk ke sini secara otomatis.</p>

      {/* Berkas untuk mesin pencari, seperti indeks sitemap pada umumnya */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground">Untuk mesin pencari</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          <span>Alamat yang dikirim ke Google Search Console:</span>{" "}
          <a href="/sitemap.xml" className={link}><bdi>hinaitech.com/sitemap.xml</bdi></a>
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr>
                <th scope="col" className={head}>Berkas</th>
                <th scope="col" className={head}>Isi</th>
                <th scope="col" className={head}>Jumlah alamat</th>
                <th scope="col" className={head}>Terakhir diperbarui</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file.name}>
                  <td className={cell}><a href={`/${file.name}`} className={link}><bdi>{file.name}</bdi></a></td>
                  <td className={cell}>{file.label}</td>
                  <td className={`${cell} tabular-nums`}>{file.entries.length}</td>
                  <td className={cell}>{longDate(file.lastmod) || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-foreground">Artikel</h2>
        {categories.map((main) => (
          <div key={main.slug} className="mt-10">
            <h3 className="text-lg font-semibold text-foreground">
              <Link href={`/blog/kategori/${main.slug}`} className="hover:text-primary">{main.name}</Link>
            </h3>
            <table className="mt-2 w-full text-sm">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Judul</th>
                  <th scope="col">Tanggal terbit</th>
                </tr>
              </thead>
              <tbody>
                {main.posts.map((post) => (
                  <tr key={post.slug}>
                    <td className={`${cell} leading-relaxed`}><Link href={`/blog/${post.slug}`} className="text-foreground underline-offset-4 hover:text-primary hover:underline">{post.title}</Link></td>
                    <td className={`${cell} w-40 whitespace-nowrap pe-0 text-end text-muted-foreground max-sm:hidden`}>{longDate(post.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>

      <div className="mt-16 grid gap-10 border-t border-border pt-12 sm:grid-cols-3">
        {columns.map((column) => (
          <section key={column.title}>
            <h2 className="mb-4 text-lg font-semibold text-foreground">{column.title}</h2>
            <ul className="space-y-3 text-sm">
              {column.links.map((item) => (
                <li key={item.href}><Link href={item.href} className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline">{item.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
