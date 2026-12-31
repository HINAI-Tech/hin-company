import "server-only"

import sanitizeHtml from "sanitize-html"

import { slugifyHeading } from "@/lib/article-markdown"

/** Hanya tag yang dibuat editor yang lolos. Skrip, gaya, dan atribut on* dibuang. */
export const cleanHtml = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: ["h1", "h2", "h3", "h4", "p", "br", "hr", "strong", "b", "em", "i", "u", "s", "code", "pre", "blockquote", "ul", "ol", "li", "a",
      "table", "colgroup", "col", "thead", "tbody", "tr", "th", "td", "figure", "figcaption", "img", "iframe", "div"],
    allowedAttributes: {
      a: ["href", "target", "rel"], img: ["src", "alt", "width", "height"], iframe: ["src", "width", "height", "allowfullscreen", "title"],
      th: ["colspan", "rowspan", "scope"], td: ["colspan", "rowspan"], ol: ["start"], code: ["class"], div: ["data-youtube-video"],
    },
    allowedClasses: { code: ["language-*"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
    exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs.src,
    transformTags: {
      a: (tagName, attribs) => {
        const external = /^https?:/.test(attribs.href ?? "") && !/^https?:\/\/(www\.)?hinaitech\.com/.test(attribs.href)
        const { target: _t, rel: _r, ...rest } = attribs
        return { tagName, attribs: external ? { ...rest, target: "_blank", rel: "noopener noreferrer" } : rest }
      },
    },
  })

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " }
export const plainText = (html: string) =>
  html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<\/(p|h\d|li|td|th|blockquote|figcaption|pre)>|<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "").replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (m) => ENTITIES[m])

export const countWords = (html: string) => plainText(html).split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length

/** Menyiapkan isi dari database untuk halaman publik: id subjudul, tabel yang bisa digeser, dan gambar malas. */
export function prepareHtml(html: string) {
  const used = new Map<string, number>()
  const ready = html
    // Judul halaman sudah H1, jadi H1 di dalam isi diturunkan.
    .replace(/<(\/?)h1(?=[\s>])/g, "<$1h2")
    .replace(/<h([234])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => {
      const base = slugifyHeading(plainText(inner)) || "bagian"
      const seen = used.get(base) ?? 0
      used.set(base, seen + 1)
      return `<h${level} id="${base}${seen ? `-${seen + 1}` : ""}">${inner}</h${level}>`
    })
    .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<img /g, '<img loading="lazy" decoding="async" ')
    .replace(/<iframe /g, '<iframe loading="lazy" ')
    .replace(/<figure>(<img[^>]*src="\/(?!\/)[^>]*>)<figcaption>([\s\S]*?)<\/figcaption>/g, '<figure>$1<figcaption><span>$2</span> <a href="/lisensi-gambar">Sumber gambar: HINAI Tech</a></figcaption>')
  return ready.split(/(?=<h[23] )/)
}

export const headings = (blocks: string[]) =>
  Array.from(blocks.join("").matchAll(/<h([23]) id="([^"]*)">([\s\S]*?)<\/h\1>/g)).map(([, level, id, inner]) => ({ level: Number(level), id, text: plainText(inner).trim() }))

export const htmlImages = (html: string) => Array.from(html.matchAll(/<img [^>]*>/g)).map(([tag]) => ({ src: tag.match(/src="([^"]*)"/)?.[1] ?? "", alt: tag.match(/alt="([^"]*)"/)?.[1] ?? "" })).filter((item) => item.src)

/** Alamat artikel HINAI Tech yang ditautkan dari isi. */
export const internalLinks = (html: string) =>
  Array.from(new Set(Array.from(html.matchAll(/href="(?:https:\/\/(?:www\.)?hinaitech\.com)?\/blog\/([a-z0-9-]+)[^"]*"/g)).map((match) => match[1])))
