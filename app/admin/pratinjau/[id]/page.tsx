import { notFound, redirect } from "next/navigation"

import { ArticleView } from "@/components/blog/article-view"
import { currentAdmin } from "@/lib/cms/auth"
import { getArticle } from "@/lib/cms/articles"
import { db } from "@/lib/cms/db"
import { cleanHtml, countWords, prepareHtml } from "@/lib/cms/html"
import { blogSettings, wibDate } from "@/lib/cms/public"

export const dynamic = "force-dynamic"

/** Tampilan artikel persis seperti di situs, termasuk perubahan yang belum disimpan. */
export default async function PreviewPage({ params }: { params: { id: string } }) {
  if (!(await currentAdmin().catch(() => null))) redirect("/admin/masuk")
  const row = await getArticle(params.id).catch(() => null)
  if (!row) notFound()

  const post = { ...row, ...(row.working ?? {}) }
  const [category, author, tags, settings] = await Promise.all([
    post.category_id ? db().from("cms_categories").select("name").eq("id", post.category_id).maybeSingle() : null,
    post.author_id ? db().from("cms_authors").select("*").eq("id", post.author_id).maybeSingle() : null,
    post.tag_ids.length ? db().from("cms_tags").select("name,slug").in("id", post.tag_ids) : null,
    blogSettings(),
  ])
  const content = cleanHtml(post.content)
  const date = wibDate(row.published_at ?? row.publish_at ?? new Date().toISOString())

  return (
    <div style={{ background: "#fff" }}>
      <ArticleView
        preview
        settings={settings}
        post={{
          slug: post.slug, title: post.title || "Tanpa judul", subtitle: post.subtitle, excerpt: post.excerpt, image: post.image || "/HINAI_Tech_Logo.png", imageAlt: post.image_alt, imageCaption: post.image_caption,
          category: category?.data?.name ?? "Lainnya", date, updated: date, readTime: Math.max(1, Math.round(countWords(content) / 200)),
          author: author?.data ?? { name: "HINAI Tech", slug: "", title: "", bio: "", avatar: "", url: "" }, tags: tags?.data ?? [], blocks: prepareHtml(content), service: null, mentions: [],
        }}
      />
    </div>
  )
}
