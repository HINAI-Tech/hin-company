/**
 * Pengubah Markdown kecil untuk content/blog/*.md (isi milik sendiri).
 * Mendukung: ## dan ###, paragraf, daftar, tabel, kutipan, gambar,
 * **tebal**, *miring*, `kode`, dan [tautan](url).
 */

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** Tautan ke artikel yang belum terbit ditulis sebagai teks biasa sampai harinya tiba. */
let isLinkable = (_url: string) => true

const inline = (raw: string): string =>
  raw
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith("`") && part.length > 2
        ? `<code>${escape(part.slice(1, -1))}</code>`
        : escape(part)
            .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) =>
              /^https?:/.test(url)
                ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
                : isLinkable(url)
                  ? `<a href="${url}">${label}</a>`
                  : label
            )
            .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
            .replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>")
    )
    .join("")

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim())

export const slugifyHeading = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")

/** Membuang bagian --- di atas file. */
export const stripFrontmatter = (text: string) => text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n?/, "")

export const articleImages = (markdown: string) =>
  Array.from(markdown.matchAll(/^!\[([^\]]*)\]\(([^)]+)\)$/gm)).map(([, alt, src]) => ({ src, alt }))

export function renderArticle(markdown: string, linkable: (url: string) => boolean = () => true): string[] {
  isLinkable = linkable
  const blocks: string[] = []

  for (const chunk of markdown.trim().split(/\n\s*\n/)) {
    let lines = chunk.split("\n")

    const heading = lines[0].match(/^(#{2,3}) (.+)$/)
    if (heading) {
      const level = heading[1].length
      blocks.push(`<h${level} id="${slugifyHeading(heading[2])}">${inline(heading[2])}</h${level}>`)
      lines = lines.slice(1)
      if (!lines.length) continue
    }

    const image = lines[0].match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
    if (image) {
      blocks.push(`<figure><img src="${escape(image[2])}" alt="${escape(image[1])}" loading="lazy" decoding="async" /><figcaption><span>${inline(image[1])}</span> <a href="/lisensi-gambar">Sumber gambar: HINAI Tech</a></figcaption></figure>`)
    } else if (lines[0].startsWith("|")) {
      const [head, , ...rows] = lines
      const th = cells(head).map((cell) => `<th scope="col">${inline(cell)}</th>`).join("")
      const body = rows.map((row) => `<tr>${cells(row).map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`).join("")
      blocks.push(`<div class="table-scroll" tabindex="0"><table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`)
    } else if (lines.every((line) => line.startsWith(">"))) {
      blocks.push(`<blockquote><p>${inline(lines.map((line) => line.replace(/^> ?/, "")).join(" "))}</p></blockquote>`)
    } else {
      // Paragraf boleh langsung diikuti daftar tanpa baris kosong.
      let text: string[] = []
      let list: { tag: string; items: string[] } | null = null
      const flush = () => {
        if (text.length) blocks.push(`<p>${text.map(inline).join("<br />")}</p>`)
        if (list) blocks.push(`<${list.tag}>${list.items.map((item) => `<li>${inline(item)}</li>`).join("")}</${list.tag}>`)
        text = []
        list = null
      }
      for (const line of lines) {
        const item = line.match(/^(-|\d+\.) (.+)$/)
        if (!item) {
          if (list) flush()
          text.push(line)
          continue
        }
        const tag = item[1] === "-" ? "ul" : "ol"
        if (!list || list.tag !== tag) {
          flush()
          list = { tag, items: [] }
        }
        list!.items.push(item[2])
      }
      flush()
    }
  }

  return blocks
}
