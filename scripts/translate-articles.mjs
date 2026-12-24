/**
 * Membuat kamus terjemahan untuk isi artikel blog dan halaman metodologi.
 *
 *   GOOGLE_TRANSLATE_API_KEY=... node scripts/translate-articles.mjs
 *   node scripts/translate-articles.mjs --dry      (hanya hitung karakter)
 *
 * Memakai Google Cloud Translation API resmi. Hasilnya disimpan di
 * public/i18n/articles-{en,ar}.json, jadi tidak ada biaya saat situs dibuka.
 * Teks yang sudah ada di kamus dilewati; aman dijalankan ulang setelah
 * menambah artikel baru.
 */
import fs from "node:fs"
import path from "node:path"
import ts from "typescript"

const DRY = process.argv.includes("--dry")
const KEY = process.env.GOOGLE_TRANSLATE_API_KEY
const API = process.env.GOOGLE_TRANSLATE_API_URL ?? "https://translation.googleapis.com/language/translate/v2"
const OUT = "public/i18n"

const files = [
  "app/methodology/page.tsx",
  ...fs
    .readdirSync("app/blog", { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join("app/blog", entry.name, "page.tsx"))
    .filter((file) => fs.existsSync(file)),
]

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", ndash: "–", mdash: "—", hellip: "…", rarr: "→", copy: "©" }
const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (all, name) => ENTITIES[name] ?? all)

const isProse = (text) =>
  /\p{L}{3}/u.test(text) &&
  !/^(https?:|\/|#|@\/|use client$)/.test(text) &&
  !/(^|\s)(flex|grid|absolute|relative|rounded|border|(hover|dark|sm|md|lg):|(text|bg|px|py|mt|mb|w|h|from|to)-[\w[])/.test(text) &&
  (/\s/.test(text) || /^\p{Lu}/u.test(text))

const SKIP_ATTRS = new Set(["className", "href", "src", "id", "type", "name", "d", "viewBox"])
const found = new Set()

for (const file of files) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

  const visit = (node) => {
    if (ts.isImportDeclaration(node)) return
    if (ts.isJsxAttribute(node) && SKIP_ATTRS.has(node.name.getText())) return

    let text = null
    if (ts.isJsxText(node)) text = decode(node.text)
    else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) text = node.text

    if (text !== null) {
      const clean = text.replace(/\s+/g, " ").trim()
      if (isProse(clean)) found.add(clean)
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}

// Artikel di content/blog/*.md: pakai pengubah yang sama dengan situsnya,
// supaya potongan teksnya persis seperti yang tampil di halaman.
const code = ts.transpile(fs.readFileSync("lib/article-markdown.ts", "utf8"), { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 })
const { renderArticle, stripFrontmatter } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`)

if (fs.existsSync("content/blog")) {
  for (const name of fs.readdirSync("content/blog").filter((item) => item.endsWith(".md") && !item.startsWith("_"))) {
    const html = renderArticle(stripFrontmatter(fs.readFileSync(path.join("content/blog", name), "utf8"))).join("")
    const texts = html.replace(/<code>.*?<\/code>/g, "<i>").split(/<[^>]+>/)
    for (const alt of html.matchAll(/alt="([^"]*)"/g)) texts.push(alt[1])
    for (const text of texts) {
      const clean = decode(text).replace(/\s+/g, " ").trim()
      if (/\p{L}{2}/u.test(clean)) found.add(clean)
    }
  }
}

const read = (name) => {
  const file = path.join(OUT, `${name}.json`)
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {}
}

if (!DRY && !KEY) {
  console.error("GOOGLE_TRANSLATE_API_KEY belum diisi. Pakai --dry untuk menghitung karakter saja.")
  process.exit(1)
}

for (const lang of ["en", "ar"]) {
  const core = read(lang)
  const dict = read(`articles-${lang}`)
  const todo = [...found].filter((text) => !(text in core) && !(text in dict))
  const chars = todo.reduce((sum, text) => sum + text.length, 0)
  console.log(`${lang}: ${todo.length} teks, ${chars.toLocaleString("id-ID")} karakter`)
  if (DRY) continue

  const batches = []
  let batch = []
  let size = 0
  for (const text of todo) {
    if (batch.length === 100 || size + text.length > 4500) {
      batches.push(batch)
      batch = []
      size = 0
    }
    batch.push(text)
    size += text.length
  }
  if (batch.length) batches.push(batch)

  for (const [index, q] of batches.entries()) {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-goog-api-key": KEY },
      body: JSON.stringify({ q, source: "id", target: lang, format: "text" }),
    })
    if (!res.ok) {
      console.error(`Gagal (${res.status}): ${(await res.text()).slice(0, 300)}`)
      process.exit(1)
    }

    const { data } = await res.json()
    data.translations.forEach((item, i) => {
      if (item.translatedText && item.translatedText !== q[i]) dict[q[i]] = item.translatedText
    })
    // Simpan tiap langkah supaya bisa dilanjutkan bila terputus.
    fs.writeFileSync(path.join(OUT, `articles-${lang}.json`), JSON.stringify(dict))
    console.log(`  ${index + 1}/${batches.length}`)
  }
}
