import { RUNTIME } from "./runtime"
import { cleanUrl, SPECS } from "./schema"
import { CSS, FRAME_CSS, themeCss } from "./style"
import type { Data, Design, Section, Value } from "./types"

/**
 * Mengubah data website menjadi HTML. Murni fungsi teks, jadi hasilnya sama
 * di katalog, di pratinjau editor, dan di situs klien yang terbit.
 */
export type Options = {
  /** Awalan aset: "" untuk situs terbit di akar, "../" untuk halaman kedua. */
  fontBase: string; root?: string
  /** Mengganti alamat foto, dipakai saat terbit supaya fotonya tersimpan di situs itu sendiri. */
  image?: (url: string) => string
  linked?: boolean; demo?: boolean; id?: string; kirim?: string; pesan?: string; sunting?: boolean; kartu?: boolean; rangka?: boolean; url?: string
}

export const esc = (value: unknown) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")
const s = (data: Data, key: string) => String(data[key] ?? "")
const rows = (data: Data, key: string) => (Array.isArray(data[key]) ? (data[key] as Value[]) : []) as Data[]
const rp = (value: unknown) => `Rp${Math.round(Number(value) || 0).toLocaleString("id-ID")}`

/** Foto dari Unsplash dan Pexels diminta sesuai lebar yang dibutuhkan. */
export const sized = (url: string, width: number) => (/^https:\/\/images\.(unsplash|pexels)\.com\//.test(url) ? `${url.split("?")[0]}?${url.includes("unsplash") ? "auto=format&fit=crop&q=74" : "auto=compress&cs=tinysrgb"}&w=${width}` : url)

export const waNumber = (value: string) => value.replace(/\D/g, "").replace(/^0/, "62")
const social = (value: string, base: string) => (/^https:\/\//.test(value) ? value : value ? `https://${base}${value.replace(/^@/, "")}` : "")

export function render(design: Design, options: Options, pageSlug = "") {
  const { brand, theme } = design
  const page = design.pages.find((item) => item.slug === pageSlug)
  const all = (page ? page.sections : design.sections).filter((item) => !item.hidden)
  const sections = options.kartu ? all.slice(0, 2) : all
  const root = options.root ?? ""
  const home = page ? `${root}./` : ""
  const pic = (url: string, width: number) => { const src = sized(cleanUrl(url), width); return src && options.image ? options.image(src) : src }
  const img = (url: string, alt: string, width = 900, eager = false) => (cleanUrl(url) ? `<img src="${esc(pic(url, width))}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">` : `<img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">`)
  const fig = (url: string, alt: string, width?: number, eager?: boolean, cls = "rd") => `<figure${cls ? ` class="${cls}"` : ""}>${img(url, alt, width, eager)}</figure>`

  const wa = waNumber(brand.whatsapp)
  const waLink = (text: string) => (wa || options.demo ? `https://wa.me/${wa || "62"}?text=${encodeURIComponent(text)}` : `${home}#kontak`)
  const form = design.sections.find((item) => item.type === "pesan" && !item.hidden)
  // Tombol utama menuju formulir bila ada, selain itu langsung ke WhatsApp.
  const go = (label: string) => (form && !options.kartu ? `${home}#pesan` : waLink(`Halo ${brand.name}, ${label ? label.toLowerCase() : "saya mau bertanya"}.`))
  const btn = (label: string, cls = "", link = "") => { const href = link ? cleanUrl(link) || "#" : go(label); return label ? `<a class="b ${cls}" href="${esc(href)}"${href.startsWith("https://wa.me") ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>` : "" }
  const head = (data: Data, cls = "") => (s(data, "judul") || s(data, "teks") ? `<div class="hd ${cls}">${s(data, "judul") ? `<h2>${esc(s(data, "judul"))}</h2>` : ""}${s(data, "teks") ? `<p>${esc(s(data, "teks"))}</p>` : ""}</div>` : "")
  const price = (value: Value | undefined) => (value ? `<p class="pr">${esc(typeof value === "number" ? rp(value) : value)}</p>` : "")
  const photos = (data: Data) => rows(data, "foto").map((item) => ({ src: s(item, "src"), alt: s(item, "alt") || brand.name }))

  const input = (field: Data) => {
    const name = esc(s(field, "label")), kind = s(field, "jenis"), need = field.wajib ? " required" : ""
    const choices = s(field, "opsi").split("|").map((item) => item.trim()).filter(Boolean)
    if (kind === "select") return `<label>${name}<select name="${name}"${need}>${choices.map((item) => `<option>${esc(item)}</option>`).join("")}</select></label>`
    if (kind === "area") return `<label>${name}<textarea name="${name}"${need}></textarea></label>`
    return `<label>${name}<input type="${esc(kind || "text")}" name="${name}"${need}${kind === "number" ? ' min="1"' : ""}${kind === "tel" ? ' inputmode="tel" autocomplete="tel"' : ""}></label>`
  }
  const formBody = (data: Data, purpose: string, cta: string) => `${rows(data, "isian").map(input).join("")}<input name="situs_web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;width:1px;height:1px;min-height:0;padding:0;border:0;opacity:0"><button class="b x">${esc(cta)}</button>`

  const hero = (data: Data, variant: string) => {
    const f = photos(data), p = (i: number) => f[i] ?? f[0] ?? { src: "", alt: brand.name }
    const h1 = `<h1>${esc(s(data, "judul"))}</h1>`, lead = s(data, "teks") ? `<p class="lead">${esc(s(data, "teks"))}</p>` : ""
    const more = btn(s(data, "cta2"), "g", s(data, "ctaLink2") || "#layanan"), acts = `<div class="bs">${btn(s(data, "cta"), "x")}${more}</div>`
    const text = `${h1}${lead}${acts}`
    switch (variant) {
      case "belah": return `<div>${text}</div>${fig(p(0).src, p(0).alt, 1200, true, "")}`
      case "bingkai": return `<div class="w t"><div>${h1}</div><div>${lead}${acts}</div></div><div class="lebar">${fig(p(0).src, p(0).alt, 1700, true)}</div>`
      case "kolase": return `<div class="w"><div>${text}</div><div class="gf">${[0, 1, 2].map((i) => fig(p(i).src, p(i).alt, i ? 600 : 900, true)).join("")}</div></div>`
      case "raksasa": return `<span class="big" aria-hidden="true" style="font-size:clamp(2.6rem,${Math.min(17.5, 150 / Math.max(6, brand.name.length)).toFixed(1)}vw,17rem)">${esc(brand.name)}</span><div class="w">${fig(p(0).src, p(0).alt, 1600, true)}<div class="t">${h1}<div>${lead}${acts}</div></div></div>`
      case "kartu": return `${fig(p(0).src, p(0).alt, 1800, true, "")}<div class="w"><div class="k">${text}</div></div>`
      case "majalah": return `<div class="w"><div class="u">${h1}</div>${fig(p(0).src, p(0).alt, 1100, true, "rd f1")}<div class="s">${lead}${acts}</div>${fig(p(1).src, p(1).alt, 600, true, "rd k2")}</div>`
      case "lingkar": return `<div class="w">${text}<div class="l">${[1, 0, 2].map((i) => fig(p(i).src, p(i).alt, 800, true, "")).join("")}</div></div>`
      case "form": return `${fig(p(0).src, p(0).alt, 1800, true, "")}<div class="w"><div>${text}</div><form class="fm" data-f="saya mau dihubungi">${formBody(data, "", s(data, "cta") || "Kirim")}</form></div>`
      case "geser": return `<div data-geser style="position:absolute;inset:0">${f.slice(0, 4).map((item, i) => `<div class="sl${i ? "" : " on"}"${i ? " inert" : ""}>${fig(item.src, item.alt, 1800, !i, "")}<div class="w">${i ? `<h2>${esc(item.alt)}</h2>` : h1}${lead}${acts}</div></div>`).join("")}<div class="ds">${f.slice(0, 4).map((_, i) => `<button aria-label="Foto ${i + 1}"${i ? "" : ' class="on"'}></button>`).join("")}</div></div>`
      case "miring": return `<div>${text}</div>${fig(p(0).src, p(0).alt, 1200, true, "")}`
      case "baris": {
        const words = s(data, "judul").split(" "), cut = Math.max(1, Math.round(words.length / 3))
        const parts = [words.slice(0, cut), words.slice(cut, cut * 2), words.slice(cut * 2)].map((item) => esc(item.join(" ")))
        return `<div class="w"><h1>${parts[0]} ${img(p(0).src, "", 500, true)} ${parts[1]}${parts[2] ? ` ${img(p(1).src, "", 500, true)} ${parts[2]}` : ""}</h1><div class="t">${lead}${acts}</div></div>${fig(p(2).src, p(2).alt, 1700, true, "")}`
      }
      case "tumpuk": return `<div class="w"><div>${text}</div><div class="gf">${[0, 1].map((i) => fig(p(i).src, p(i).alt, 800, true, "")).join("")}</div></div>`
      case "cari": { const list = rows(data, "isian"); return `${fig(p(0).src, p(0).alt, 1800, true, "")}<div class="w">${h1}${lead}<form data-f="saya mencari" style="--n:${Math.max(1, list.length)}">${list.map(input).join("")}<button class="b x">${esc(s(data, "cta") || "Cari")}</button></form></div>` }
      case "produk": return `<div class="w">${text}${fig(p(0).src, p(0).alt, 1500, true)}</div>`
      default: return `${fig(p(0).src, p(0).alt, 1800, true, "")}<div class="w">${text}</div>`
    }
  }

  const body = (item: Section): string => {
    const { data, variant, id } = item
    const list = rows(data, "item")
    const line = (row: Data, cls = "") => `<li${cls}><h3>${esc(s(row, "nama"))}</h3>${s(row, "teks") ? `<p>${esc(s(row, "teks"))}</p>` : ""}</li>`
    switch (item.type) {
      case "hero": return hero(data, variant)
      case "layanan": {
        if (variant === "daftar") return `<div class="w">${head(data, "s")}<ul class="rw">${list.map((row) => `<li><h3>${esc(s(row, "nama"))}</h3><p>${esc(s(row, "teks"))}</p>${price(row.harga)}</li>`).join("")}</ul></div>`
        if (variant === "ubin") return `<div class="w">${head(data)}<ul class="bn n${list.length}">${list.map((row) => `<li>${fig(s(row, "foto"), s(row, "nama"), 900, false, "")}<div><h3>${esc(s(row, "nama"))}</h3><p>${esc(s(row, "teks"))}</p>${price(row.harga)}</div></li>`).join("")}</ul></div>`
        if (variant === "selang") return `<div class="w">${head(data)}<ul class="ps">${list.map((row) => `<li>${fig(s(row, "foto"), s(row, "nama"), 1000)}<div><h3>${esc(s(row, "nama"))}</h3><p>${esc(s(row, "teks"))}</p>${price(row.harga)}</div></li>`).join("")}</ul></div>`
        if (variant === "tab") return `<div class="w">${head(data)}<div class="tb"><div role="tablist" aria-label="${esc(s(data, "judul"))}">${list.map((row, i) => `<button role="tab" id="t${id}${i}" aria-controls="p${id}${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ""}>${esc(s(row, "nama"))}</button>`).join("")}</div>${list.map((row, i) => `<div role="tabpanel" class="pn" id="p${id}${i}" aria-labelledby="t${id}${i}"${i ? " hidden" : ""}>${fig(s(row, "foto"), s(row, "nama"), 1100)}<div><h3>${esc(s(row, "nama"))}</h3><p>${esc(s(row, "teks"))}</p>${price(row.harga)}<div class="bs">${btn(brand.cta || "Hubungi kami")}</div></div></div>`).join("")}</div></div>`
        return `<div class="w">${head(data)}<ul class="gd ly">${list.map((row) => `<li>${fig(s(row, "foto"), s(row, "nama"), 800)}<h3>${esc(s(row, "nama"))}</h3><p>${esc(s(row, "teks"))}</p>${price(row.harga)}</li>`).join("")}</ul></div>`
      }
      case "katalog": {
        const kinds = Array.from(new Set(list.map((row) => s(row, "jenis")).filter(Boolean)))
        const tools = data.cari || kinds.length > 1 ? `<div class="kt">${data.cari ? `<input type="search" placeholder="Cari" aria-label="Cari">` : ""}${kinds.length > 1 ? `<button data-j="" aria-pressed="true">Semua</button>${kinds.map((kind) => `<button data-j="${esc(kind)}" aria-pressed="false">${esc(kind)}</button>`).join("")}` : ""}</div>` : ""
        const add = (row: Data) => (Number(row.harga) ? `<button class="ad" data-beli="${esc(s(row, "nama"))}" data-harga="${Number(row.harga)}" aria-label="Tambah ${esc(s(row, "nama"))}">+</button>` : "")
        const attr = (row: Data) => `data-nama="${esc(`${s(row, "nama")} ${s(row, "teks")}`)}" data-jenis="${esc(s(row, "jenis"))}"`
        const cost = (row: Data) => (Number(row.harga) ? rp(row.harga) : "Tanya harga")
        const items = variant === "papan" ? `<ul class="pp">${list.map((row) => `<li ${attr(row)}><h3>${esc(s(row, "nama"))}</h3><div class="pr"><span>${cost(row)}</span>${add(row)}</div><p>${esc(s(row, "teks"))}</p></li>`).join("")}</ul>` : `<ul class="pg">${list.map((row) => `<li ${attr(row)}>${fig(s(row, "foto"), s(row, "nama"), 640)}<h3>${esc(s(row, "nama"))}</h3><p>${esc(s(row, "teks"))}</p><div class="bw"><p class="pr">${cost(row)}</p>${add(row)}</div></li>`).join("")}</ul>`
        return `<div class="w" data-kat>${head(data)}${tools}${items}<p class="no" hidden>Tidak ada yang cocok.</p></div>`
      }
      case "tentang": {
        const f = photos(data), points = rows(data, "poin"), text = `<h2>${esc(s(data, "judul"))}</h2>${s(data, "teks").split(/\n\s*\n/).filter(Boolean).map((part) => `<p>${esc(part)}</p>`).join("")}${points.length ? `<ul class="pt">${points.map((row) => `<li>${esc(s(row, "teks"))}</li>`).join("")}</ul>` : ""}`
        if (variant === "pernyataan") return `<div class="w"><h2 class="st">${esc(s(data, "judul"))}</h2><p>${esc(s(data, "teks"))}</p>${points.length ? `<ul class="pt">${points.map((row) => `<li>${esc(s(row, "teks"))}</li>`).join("")}</ul>` : ""}</div>`
        if (variant === "dua") return `<div class="w tt"><div class="dua">${[0, 1].map((i) => fig(f[i]?.src ?? "", f[i]?.alt ?? "", 700)).join("")}</div><div>${text}</div></div>`
        return `<div class="w tt ${variant === "kanan" ? "kn" : ""}">${fig(f[0]?.src ?? "", f[0]?.alt ?? "", 1000)}<div>${text}</div></div>`
      }
      case "galeri": { const shots = photos(data).map((item) => `<button data-lb="${esc(pic(item.src, 1600))}" aria-label="Perbesar: ${esc(item.alt)}">${img(item.src, item.alt, 900)}</button>`).join(""); return variant === "geser" ? `<div class="w">${head(data, "s")}</div><div class="gs">${shots}</div>` : `<div class="w">${head(data)}<div class="gm">${shots}</div></div>` }
      case "langkah": return variant === "garis" ? `<div class="w f2">${head(data)}<ol class="lk gr">${list.map((row) => line(row)).join("")}</ol></div>` : `<div class="w">${head(data)}<ol class="lk">${list.map((row) => line(row)).join("")}</ol></div>`
      case "janji": return `<div class="w">${head(data)}<ul class="jj ${variant === "kartu" ? "jk" : ""}">${list.map((row) => line(row)).join("")}</ul></div>`
      case "harga": return `<div class="w">${head(data, "c")}<ul class="hg">${list.map((row) => `<li${row.utama ? ' class="ut"' : ""}><h3>${esc(s(row, "nama"))}</h3><p class="n">${esc(s(row, "harga"))}</p><p>${esc(s(row, "teks"))}</p><ul class="pt">${s(row, "isi").split("\n").filter((part) => part.trim()).map((part) => `<li>${esc(part)}</li>`).join("")}</ul><a class="b" href="${esc(waLink(`Halo ${brand.name}, saya tertarik dengan ${s(row, "nama")} (${s(row, "harga")}).`))}" target="_blank" rel="noopener">${esc(s(data, "cta") || "Pilih paket")}</a></li>`).join("")}</ul></div>`
      case "jadwal": return `<div class="w f2">${head(data)}<table class="jd"><tbody>${list.map((row) => `<tr><th scope="row">${esc(s(row, "nama"))}</th><td>${esc(s(row, "teks"))}</td><td>${esc(s(row, "info"))}</td></tr>`).join("")}</tbody></table></div>`
      case "tanya": { const faq = list.map((row) => `<details><summary>${esc(s(row, "nama"))}</summary><p>${esc(s(row, "teks"))}</p></details>`).join(""); return variant === "satu" ? `<div class="w">${head(data)}<div class="fq">${faq}</div></div>` : `<div class="w f2">${head(data)}<div class="fq">${faq}</div></div>` }
      case "pesan": { const inner = `${head(data)}<form class="fm" data-f="${esc(s(data, "keperluan") || "saya mau bertanya")}">${formBody(data, "", s(data, "cta") || "Kirim")}</form>`; return variant === "kotak" ? `<div class="w"><div class="kf">${inner}</div></div>` : `<div class="w ps2">${fig(s(data, "foto"), s(data, "judul"), 1000)}<div>${inner}</div></div>` }
      case "hitung": {
        const slide = (key: string, label: string, min: number, max: number, step: number, value: number, extra = "") => `<label>${label} <b></b><input type="range" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${value}"${extra}></label>`
        const cost = Number(data.harga) || 500000000, unit = s(data, "satuan")
        const inputs = variant === "cicilan" ? slide("harga", "Harga", 100000000, Math.max(cost * 2, 1000000000), 25000000, cost, ' data-rp="1"') + slide("dp", "Uang muka", 5, 60, 5, 20, ' data-s="%"') + slide("tenor", "Lama cicilan", 1, 25, 1, 15, ' data-s=" tahun"') + slide("bunga", "Bunga per tahun", 3, 15, 0.5, Number(data.bunga) || 8, ' data-s="%"')
          : `<label>Pilihan<select data-k="pilihan">${rows(data, "pilihan").map((row) => `<option value="${Number(row.harga) || 0}">${esc(s(row, "nama"))} (${rp(row.harga)}${unit ? `/${esc(unit)}` : ""})</option>`).join("")}</select></label>${slide("jumlah", "Jumlah", 1, Number(data.maks) || 100, 1, Number(data.awal) || 1, unit ? ` data-s=" ${esc(unit)}"` : "")}`
        return `<div class="w hc" data-hitung="${esc(variant)}" data-satuan="${esc(unit)}"><div>${head(data)}<div class="fm">${inputs}</div></div><div class="jk"><p class="mu">${variant === "cicilan" ? "Perkiraan cicilan" : "Perkiraan biaya"}</p><output aria-live="polite"></output><p class="nt mu"></p><div class="bs"><button class="b">Tanyakan perhitungan ini</button></div></div></div>`
      }
      case "mundur": return `<div class="w aj">${head(data, "c")}<div class="cd" data-sampai="${esc(s(data, "sampai"))}">${["Hari", "Jam", "Menit", "Detik"].map((label) => `<div><b>0</b>${label}</div>`).join("")}</div></div>`
      case "lokasi": { const place = s(data, "peta") || brand.address; return `<div class="w lo"><div>${head(data)}<dl>${brand.address ? `<div><dt>Alamat</dt><dd>${esc(brand.address)}</dd></div>` : ""}${brand.hours ? `<div><dt>Jam buka</dt><dd>${esc(brand.hours)}</dd></div>` : ""}${brand.phone ? `<div><dt>Telepon</dt><dd><a href="tel:${esc(brand.phone.replace(/[^\d+]/g, ""))}">${esc(brand.phone)}</a></dd></div>` : ""}${brand.email ? `<div><dt>Email</dt><dd><a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></dd></div>` : ""}</dl></div>${place ? `<iframe title="Peta ${esc(place)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed"></iframe>` : ""}</div>` }
      case "ajakan": return `${variant === "foto" ? fig(s(data, "foto"), "", 1700, false, "") : ""}<div class="w"><div><h2>${esc(s(data, "judul"))}</h2>${s(data, "teks") ? `<p>${esc(s(data, "teks"))}</p>` : ""}</div><div class="bs">${btn(s(data, "cta"), "x")}</div></div>`
      case "teks": return `<div class="w tx">${s(data, "judul") ? (page ? `<h1>${esc(s(data, "judul"))}</h1>` : `<h2>${esc(s(data, "judul"))}</h2>`) : ""}${s(data, "teks").split(/\n\s*\n/).filter(Boolean).map((part) => `<p>${esc(part).replace(/\n/g, "<br>")}</p>`).join("")}</div>`
      case "video": { const code = s(data, "url").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1]; return `<div class="w">${head(data)}${code ? `<div class="vd rd"><iframe title="Video" loading="lazy" allowfullscreen src="https://www.youtube-nocookie.com/embed/${code}"></iframe></div>` : ""}</div>` }
      case "ulasan": return `<div class="w">${head(data)}<ul class="ul">${list.map((row) => `<li><p>${esc(s(row, "teks"))}</p><p>${esc(s(row, "nama"))}</p></li>`).join("")}</ul></div>`
      case "tim": return `<div class="w">${head(data)}<ul class="gd tm">${list.map((row) => `<li>${fig(s(row, "foto"), s(row, "nama"), 600)}<h3>${esc(s(row, "nama"))}</h3><p class="mu">${esc(s(row, "teks"))}</p></li>`).join("")}</ul></div>`
      case "mitra": return `<div class="w">${head(data, "c")}<div class="mt">${photos(data).map((item) => img(item.src, item.alt, 300)).join("")}</div></div>`
    }
    return ""
  }

  const anchors: Record<string, string> = { layanan: "layanan", katalog: "produk", tentang: "tentang", galeri: "galeri", harga: "harga", pesan: "pesan", lokasi: "kontak", jadwal: "jadwal", tanya: "tanya" }
  const NAMES: Record<string, string> = { layanan: "Layanan", katalog: "Produk", tentang: "Tentang", galeri: "Galeri", harga: "Harga", jadwal: "Jadwal", lokasi: "Kontak" }
  const used = new Set<string>()
  const html = sections.map((item) => {
    const anchor = anchors[item.type]
    const id = anchor && !used.has(anchor) ? (used.add(anchor), ` id="${anchor}"`) : ""
    const kind = item.type === "hero" ? `h h-${item.variant === "tengah" ? "penuh v-tengah" : item.variant}` : item.type === "ajakan" ? `aj aj-${item.variant}` : `s-${item.type === "janji" ? item.variant : item.type}`
    return `<section${id} class="${kind}${item.tone && item.tone !== "biasa" ? ` t-${item.tone}` : ""}"${options.sunting ? ` data-id="${esc(item.id)}"` : ""}>${body(item)}</section>`
  }).join("\n")

  const menu = Array.from(new Map(design.sections.filter((item) => !item.hidden && NAMES[item.type]).map((item) => [item.type, item.type === "katalog" && s(item.data, "judul").length < 16 ? s(item.data, "judul") : NAMES[item.type]])).entries()).slice(0, design.pages.length ? 4 : 5)
  const overPhoto = theme.nav === "atas" && all[0]?.type === "hero" && ["penuh", "tengah", "kartu", "form", "geser", "cari"].includes(all[0].variant)
  const navKind = theme.nav === "atas" && !overPhoto ? "bar" : theme.nav
  const logo = brand.logo ? img(brand.logo, brand.name, 400, true) : esc(brand.name)
  const nav = `<header class="nv ${navKind}"${options.sunting ? ' data-id="merek"' : ""}><div class="w"><a class="lg" href="${home || "#"}">${logo}</a><button aria-label="Menu" aria-expanded="false"><i></i></button><nav aria-label="Menu utama"><ul>${menu.map(([type, label]) => `<li><a href="${home}#${anchors[type]}">${esc(label)}</a></li>`).join("")}${design.pages.map((item) => `<li><a href="${root}${esc(item.slug)}/">${esc(item.title)}</a></li>`).join("")}<li>${btn(brand.cta || "Hubungi kami", "sm")}</li></ul></nav></div></header>`
  const links = ([[social(brand.instagram, "instagram.com/"), "Instagram"], [social(brand.facebook, "facebook.com/"), "Facebook"], [social(brand.tiktok, "tiktok.com/@"), "TikTok"], [social(brand.youtube, "youtube.com/@"), "YouTube"]] as const).filter(([href]) => href)
  const footer = `<footer${["raksasa", "baris"].includes(design.sections[0]?.variant) ? ' class="besar"' : ""}${options.sunting ? ' data-id="merek"' : ""}><div class="w"><p class="lg">${esc(brand.name)}</p><div class="kk"><div><p>${esc(brand.tagline)}</p></div>${brand.address ? `<div><b>Alamat</b><p>${esc(brand.address)}</p></div>` : ""}${brand.hours ? `<div><b>Jam buka</b><p>${esc(brand.hours)}</p></div>` : ""}<div><b>Hubungi</b><ul><li><a href="${esc(waLink(`Halo ${brand.name}, saya mau bertanya.`))}" target="_blank" rel="noopener">WhatsApp</a></li>${brand.email ? `<li><a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></li>` : ""}${links.map(([href, label]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${label}</a></li>`).join("")}</ul></div></div><p class="cr">© ${new Date().getFullYear()} ${esc(brand.name)}</p></div></footer>`

  const title = page ? `${page.title} | ${brand.name}` : design.seo.title || `${brand.name}${brand.tagline ? `: ${brand.tagline}` : ""}`
  const about = design.seo.description || s(design.sections[0]?.data ?? {}, "teks")
  const share = design.seo.image || photos(design.sections[0]?.data ?? {})[0]?.src || ""
  const absolute = (path: string) => (options.url ? new URL(path, options.url).href : path)
  const schema = { "@context": "https://schema.org", "@type": "LocalBusiness", name: brand.name, description: about, ...(options.url ? { url: options.url } : {}), ...(brand.phone || wa ? { telephone: brand.phone || `+${wa}` } : {}), ...(brand.address ? { address: brand.address } : {}), ...(brand.email ? { email: brand.email } : {}), ...(links.length ? { sameAs: links.map(([href]) => href) } : {}) }
  const config = { nama: brand.name, wa, ...(options.demo ? { demo: true, pesan: options.pesan } : {}), ...(options.id ? { id: options.id } : {}), ...(options.kirim ? { kirim: options.kirim } : {}), ...(options.sunting ? { sunting: true } : {}) }
  const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c")
  const css = options.linked ? `<link rel="stylesheet" href="${root}aset/style.css">` : `<style>${themeCss(theme, options.fontBase)}${CSS}${options.rangka ? FRAME_CSS : ""}</style>`
  const icon = brand.logo ? pic(brand.logo, 128) : `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${theme.primary}"/><text x="32" y="44" font-family="sans-serif" font-weight="700" font-size="34" text-anchor="middle" fill="${theme.accent}">${esc(brand.name.charAt(0))}</text></svg>`)}`

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about.slice(0, 200))}">
${options.demo ? '<meta name="robots" content="noindex">' : `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about.slice(0, 200))}"><meta property="og:type" content="website">${share ? `<meta property="og:image" content="${esc(absolute(pic(share, 1200)))}">` : ""}${options.url ? `<link rel="canonical" href="${esc(options.url)}">` : ""}<script type="application/ld+json">${json(schema)}</script>`}
<link rel="icon" href="${esc(icon)}">
${css}
</head>
<body>
${nav}
<main>
${html}
</main>
${options.kartu ? "" : footer}
${options.kartu || (!wa && !options.demo) ? "" : `<a class="wa" href="${esc(waLink(`Halo ${brand.name}, saya mau bertanya.`))}" target="_blank" rel="noopener" aria-label="Chat WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.7 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .1-1.200c0-.1-.2-.2-.7-.4Z"/></svg></a>`}
<script>window.SITUS=${json(config)}</script>
${options.linked ? `<script src="${root}aset/app.js"></script>` : `<script>${RUNTIME}</script>`}
</body>
</html>`
}

export const siteCss = (design: Design) => themeCss(design.theme, "../font/") + CSS
export const sectionLabel = (type: string) => SPECS[type]?.label ?? type
