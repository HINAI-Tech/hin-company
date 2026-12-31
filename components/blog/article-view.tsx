import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"

import { AdUnit } from "@/components/ads/adsense"
import { ServiceCta } from "@/components/blog/service-cta"
import { ShareLinks } from "@/components/blog/share-links"
import { mainCategory } from "@/lib/blog-categories"
import { headings } from "@/lib/cms/html"
import type { Author } from "@/lib/cms/public"
import type { BlogSettings } from "@/lib/cms/types"
import { SITE_URL } from "@/lib/site"

export type ArticleViewData = {
  slug: string
  title: string
  subtitle?: string
  excerpt: string
  image: string
  imageAlt: string
  imageCaption?: string
  category: string
  date: string
  updated: string
  readTime: number
  author: Author
  tags: { name: string; slug: string }[]
  blocks: string[]
  service?: { href: string; message: string } | null
  mentions: { slug: string; title: string }[]
}

const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export function ArticleView({ post, settings, preview = false }: { post: ArticleViewData; settings: BlogSettings; preview?: boolean }) {
  const main = mainCategory(post.category)
  const toc = headings(post.blocks).filter((item) => item.level === 2)

  // Iklan diletakkan sebelum subjudul di sekitar tengah, tidak memotong paragraf.
  const middle = post.blocks.findIndex((block, index) => index >= post.blocks.length / 2 && block.startsWith("<h2"))
  const split = middle === -1 ? post.blocks.length : middle

  return (
    <article className="mx-auto max-w-3xl px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
        <span>Semua artikel</span>
      </Link>

      <nav aria-label="Breadcrumb" className="mt-4 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Beranda</Link>
        <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
        <Link href="/blog" className="hover:text-primary">Blog</Link>
        <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
        <Link href={`/blog/kategori/${main.slug}`} className="hover:text-primary">{main.name}</Link>
      </nav>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link href={`/blog/kategori/${main.slug}`} className="inline-flex rounded-full bg-primary/10 px-3 py-1 font-medium text-primary hover:bg-primary/20">
            {main.name}
          </Link>
          {post.category !== main.name && <span className="text-muted-foreground">{post.category}</span>}
        </div>
        <h1 className="mt-4 text-balance text-3xl font-bold leading-tight text-foreground md:text-5xl md:leading-[1.15]">{post.title}</h1>
        {post.subtitle && <p className="mt-4 text-xl font-medium leading-snug text-foreground/80 md:text-2xl">{post.subtitle}</p>}
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-border py-4 text-sm text-muted-foreground">
          <span data-no-translate className="font-medium text-foreground">{post.author.name}</span>
          <time dateTime={post.date}>{longDate(post.date)}</time>
          <span>{`${post.readTime} menit`}</span>
          {post.updated > post.date && (
            <span className="flex gap-1"><span>Diperbarui</span> <time dateTime={post.updated}>{longDate(post.updated)}</time></span>
          )}
        </div>
      </header>

      <figure className="mt-8">
        <img src={post.image} alt={post.imageAlt} width={1200} height={675} fetchPriority="high" className="h-auto w-full rounded-2xl" />
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {post.imageCaption || <a href="/lisensi-gambar" className="underline-offset-4 hover:underline">Sumber gambar: HINAI Tech</a>}
        </figcaption>
      </figure>

      {toc.length >= 3 && (
        <details className="group mt-10 rounded-2xl border border-border p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-foreground">
            <span>Daftar isi</span>
            <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" aria-hidden />
          </summary>
          <ol className="mt-4 space-y-2 text-sm">
            {toc.map((item) => (
              <li key={item.id}><a href={`#${item.id}`} className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline">{item.text}</a></li>
            ))}
          </ol>
        </details>
      )}

      <div className="article-body mt-10" dangerouslySetInnerHTML={{ __html: post.blocks.slice(0, split).join("") }} />
      {/* Artikel layanan berisi ajakan sendiri, jadi tanpa iklan di tengahnya. */}
      {!post.service && !preview && <AdUnit className="my-10" />}
      <div className="article-body mt-11" dangerouslySetInnerHTML={{ __html: post.blocks.slice(split).join("") }} />

      {(post.tags.length > 0 || settings.showShare) && (
        <div className="mt-12 space-y-6 border-t border-border pt-6">
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link key={tag.slug} href={`/blog/tag/${tag.slug}`} className="rounded-full border border-border px-3 py-1 text-sm hover:border-primary hover:text-primary">{tag.name}</Link>
              ))}
            </div>
          )}
          {settings.showShare && <ShareLinks url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />}
        </div>
      )}

      {post.author.bio && (
        <aside className="mt-10 flex gap-4 rounded-2xl border border-border p-6">
          {post.author.avatar && <img src={post.author.avatar} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />}
          <div>
            <p data-no-translate className="font-semibold text-foreground">{post.author.name}</p>
            {post.author.title && <p className="text-sm text-muted-foreground">{post.author.title}</p>}
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.author.bio}</p>
          </div>
        </aside>
      )}

      {post.mentions.length > 0 && (
        <nav aria-labelledby="artikel-terkait" className="mt-12 rounded-2xl border border-border p-6">
          <h2 id="artikel-terkait" className="text-lg font-semibold text-foreground">Artikel terkait</h2>
          <ul className="mt-4 space-y-3">
            {post.mentions.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="font-medium text-primary underline-offset-4 hover:underline">{item.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {post.service ? (
        <ServiceCta {...post.service} />
      ) : (
        settings.ctaTitle && (
          <aside className="mt-12 rounded-2xl bg-[#0b1a36] p-7 text-white sm:p-9">
            <h2 className="text-2xl font-bold">{settings.ctaTitle}</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-white/75">{settings.ctaText}</p>
            <Link href={settings.ctaLink} className="mt-6 inline-flex rounded-lg bg-[#d9ad4a] px-5 py-3 font-semibold text-[#0b1a36] transition-colors hover:bg-[#e8c36c]">{settings.ctaButton}</Link>
          </aside>
        )
      )}
    </article>
  )
}
