// Gerbang database HINAI Tech. Satu-satunya pintu dari internet:
//   /rest/...           data (perlu kunci)
//   /files/<tempat>/... berkas: cms-media terbuka, sisanya perlu tautan bertanda tangan
//   /situs/<slug>       menerbitkan website klien (PUT, DELETE; perlu kunci)
//   /unduh              menyiapkan ZIP source code
//   Host lain           website klien, dari alamat situs.* atau domain sendiri
//   /backup             daftar, pembuatan, dan unduhan backup (perlu kunci atau tautan)
// Tidak memakai pustaka luar.
const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")
const { createHash, createHmac, timingSafeEqual, randomUUID } = require("node:crypto")
const { deflateRawSync } = require("node:zlib")
const { spawn } = require("node:child_process")
const { pipeline } = require("node:stream/promises")

const KEY = process.env.KEY || ""
if (KEY.length < 32) throw new Error("KEY belum diatur atau terlalu pendek")
const REST = new URL(process.env.REST_URL || "http://api:3000")
const DATA = process.env.DATA_DIR || "/data"
const FILES = path.join(DATA, "files")
const BACKUP = path.join(DATA, "backup")
const SITUS_DOMAIN = (process.env.SITUS_DOMAIN || "").toLowerCase()
const KEEP = Number(process.env.SIMPAN_BACKUP) || 14
const HOUR = 2 // WIB
const MAX = 25 * 1024 * 1024

const TYPES = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp", avif: "image/avif", pdf: "application/pdf" }
const NAME = /^hinaitech-\d{4}-\d{2}-\d{2}-\d{6}(-manual)?\.tar\.gz$/
const PLACE = /^(cms-media|request-files|project-assets)\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*$/

const same = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b))
  return x.length === y.length && timingSafeEqual(x, y)
}
const hasKey = (request) => same(request.headers.authorization || "", `Bearer ${KEY}`)
const signed = (url) => {
  const until = Number(url.searchParams.get("sampai"))
  return until > Date.now() / 1000 && same(url.searchParams.get("tanda") || "", createHmac("sha256", KEY).update(`${url.pathname}|${until}`).digest("hex"))
}
const say = (response, code, data) => {
  response.writeHead(code, { "content-type": "application/json", "cache-control": "no-store" })
  response.end(JSON.stringify(data))
}

function send(response, file, headers) {
  const stat = fs.statSync(file, { throwIfNoEntry: false })
  if (!stat?.isFile()) return say(response, 404, { message: "Berkas tidak ditemukan" })
  response.writeHead(200, { "content-length": stat.size, "x-content-type-options": "nosniff", ...headers })
  if (response.req.method === "HEAD") return response.end()
  fs.createReadStream(file).on("error", () => response.destroy()).pipe(response)
}

async function files(request, response, url, key) {
  const name = decodeURIComponent(url.pathname.slice(7))
  if (!PLACE.test(name)) return say(response, 404, { message: "Berkas tidak ditemukan" })
  const file = path.join(FILES, name)
  if (request.method === "GET" || request.method === "HEAD") {
    const open = name.startsWith("cms-media/")
    if (!open && !key && !signed(url)) return say(response, 403, { message: "Tautan tidak berlaku" })
    const type = TYPES[path.extname(name).slice(1).toLowerCase()]
    return send(response, file, {
      "content-type": type || "application/octet-stream",
      "content-disposition": type ? "inline" : "attachment",
      "content-security-policy": "default-src 'none'; sandbox",
      "cache-control": open ? "public, max-age=31536000, immutable" : "private, no-store",
    })
  }
  if (!key) return say(response, 401, { message: "Kunci salah" })
  if (request.method === "DELETE") {
    fs.rmSync(file, { force: true })
    return say(response, 200, { ok: true })
  }
  if (request.method !== "PUT") return say(response, 405, { message: "Tidak didukung" })
  if (Number(request.headers["content-length"]) > MAX) return say(response, 413, { message: "Berkas terlalu besar" })
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const part = `${file}.${randomUUID()}.part`
  let size = 0
  try {
    await pipeline(request, async function* (source) {
      for await (const chunk of source) {
        if ((size += chunk.length) > MAX) throw new Error("terlalu besar")
        yield chunk
      }
    }, fs.createWriteStream(part))
    fs.renameSync(part, file)
  } catch (error) {
    fs.rmSync(part, { force: true })
    throw error
  }
  say(response, 200, { ok: true })
}

function rest(request, response, url) {
  const headers = { ...request.headers }
  for (const name of ["host", "authorization", "connection"]) delete headers[name]
  const proxy = http.request({ host: REST.hostname, port: REST.port, method: request.method, path: request.url.slice(5), headers, timeout: 20_000 }, (result) => {
    response.writeHead(result.statusCode, result.headers)
    result.pipe(response)
  })
  proxy.on("timeout", () => proxy.destroy(new Error("terlalu lama")))
  proxy.on("error", () => (response.headersSent ? response.destroy() : say(response, 502, { code: "DOWN", message: "Database tidak bisa dihubungi" })))
  request.pipe(proxy)
}

// ---------- Website klien ----------
const SITUS = path.join(DATA, "situs")
const ASET = path.join(DATA, "aset")
const UNDUH = path.join(DATA, "unduh")
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const PART = /^(?:[a-z0-9][a-z0-9_-]*\/)*[A-Za-z0-9][A-Za-z0-9._-]*$/
const PHOTO_HOSTS = new Set(["images.unsplash.com", "images.pexels.com"])
const WEB = { ...TYPES, html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "application/javascript; charset=utf-8", json: "application/json", woff2: "font/woff2", xml: "application/xml", txt: "text/plain; charset=utf-8", md: "text/plain; charset=utf-8", ico: "image/x-icon" }

async function readJson(request, max) {
  const parts = []
  let size = 0
  for await (const chunk of request) {
    if ((size += chunk.length) > max) throw new Error("terlalu besar")
    parts.push(chunk)
  }
  return JSON.parse(Buffer.concat(parts).toString("utf8"))
}

/** Foto diunduh sekali lalu disimpan, supaya situs klien tidak bergantung pada server lain. */
async function asset(url) {
  const own = url.match(/\/files\/(cms-media\/[^?#]+)$/)
  if (own) {
    const name = decodeURIComponent(own[1])
    const file = path.join(FILES, name)
    if (!PLACE.test(name) || !fs.existsSync(file)) throw new Error(`Berkas tidak ada: ${name}`)
    return file
  }
  const target = new URL(url)
  if (target.protocol !== "https:" || !PHOTO_HOSTS.has(target.hostname)) throw new Error(`Sumber foto tidak didukung: ${target.hostname}`)
  const file = path.join(ASET, `${createHash("sha256").update(url).digest("hex").slice(0, 24)}.jpg`)
  if (!fs.existsSync(file)) {
    const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(20_000), headers: { accept: "image/jpeg,image/webp;q=0.5" } })
    if (!response.ok || !/^image\//.test(response.headers.get("content-type") || "")) throw new Error(`Foto gagal diunduh (${response.status}): ${target.pathname}`)
    const bytes = Buffer.from(await response.arrayBuffer())
    if (bytes.length > 12 * 1024 * 1024) throw new Error("Foto terlalu besar")
    const part = `${file}.${randomUUID()}`
    fs.writeFileSync(part, bytes)
    fs.renameSync(part, file)
  }
  return file
}

async function fill(folder, { files, assets }) {
  for (const { path: name, text, base64 } of files) {
    if (!PART.test(name)) throw new Error(`Nama berkas ditolak: ${name}`)
    const file = path.join(folder, name)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, base64 ? Buffer.from(base64, "base64") : text)
  }
  const queue = [...assets]
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let item = queue.shift(); item; item = queue.shift()) {
      if (!PART.test(item.path)) throw new Error(`Nama berkas ditolak: ${item.path}`)
      const from = await asset(item.url)
      const file = path.join(folder, item.path)
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.copyFileSync(from, file)
    }
  }))
}

async function publish(request, response, slug) {
  if (!SLUG.test(slug)) return say(response, 404, { message: "Alamat situs tidak benar" })
  const live = path.join(SITUS, slug)
  if (request.method === "DELETE") {
    fs.rmSync(live, { recursive: true, force: true })
    return say(response, 200, { ok: true })
  }
  if (request.method !== "PUT") return say(response, 405, { message: "Tidak didukung" })
  const body = await readJson(request, MAX)
  const next = fs.mkdtempSync(path.join(SITUS, ".baru-"))
  const old = path.join(SITUS, `.lama-${randomUUID()}`)
  try {
    await fill(next, body)
    fs.chmodSync(next, 0o755)
    // Ditukar sekaligus: pengunjung tidak pernah melihat situs setengah jadi.
    if (fs.existsSync(live)) fs.renameSync(live, old)
    fs.renameSync(next, live)
  } catch (error) {
    if (!fs.existsSync(live) && fs.existsSync(old)) fs.renameSync(old, live)
    return say(response, 422, { message: error.message })
  } finally {
    fs.rmSync(next, { recursive: true, force: true })
    fs.rmSync(old, { recursive: true, force: true })
  }
  say(response, 200, { ok: true })
}

/** Menulis ZIP biasa, bisa dibuka di Windows, Mac, dan HP. */
function zip(folder, file) {
  const names = fs.readdirSync(folder, { recursive: true }).map(String).filter((name) => fs.statSync(path.join(folder, name)).isFile()).sort()
  const out = fs.openSync(file, "w")
  const list = []
  let at = 0
  const put = (bytes) => { fs.writeSync(out, bytes); at += bytes.length }
  for (const name of names) {
    const raw = fs.readFileSync(path.join(folder, name))
    const small = deflateRawSync(raw, { level: 6 })
    const packed = small.length < raw.length
    const body = packed ? small : raw
    const label = Buffer.from(name.split(path.sep).join("/"))
    const head = Buffer.alloc(26)
    head.writeUInt16LE(20, 0); head.writeUInt16LE(0x0800, 2); head.writeUInt16LE(packed ? 8 : 0, 4)
    head.writeUInt16LE(0, 6); head.writeUInt16LE(0x5c21, 8)
    head.writeUInt32LE(crc(raw), 10); head.writeUInt32LE(body.length, 14); head.writeUInt32LE(raw.length, 18); head.writeUInt16LE(label.length, 22)
    list.push({ head, label, at })
    put(Buffer.concat([Buffer.from("PK\x03\x04", "latin1"), head, label, body]))
  }
  const start = at
  for (const { head, label, at: offset } of list) {
    const tail = Buffer.alloc(14)
    tail.writeUInt32LE(offset, 10)
    put(Buffer.concat([Buffer.from("PK\x01\x02\x14\x00", "latin1"), head, tail, label]))
  }
  const end = Buffer.alloc(18)
  end.writeUInt16LE(list.length, 4); end.writeUInt16LE(list.length, 6); end.writeUInt32LE(at - start, 8); end.writeUInt32LE(start, 12)
  put(Buffer.concat([Buffer.from("PK\x05\x06", "latin1"), end]))
  fs.closeSync(out)
}
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = (bytes) => { let c = 0xffffffff; for (const byte of bytes) c = CRC[(c ^ byte) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }

async function source(request, response, url, key) {
  const name = url.pathname.slice(7)
  if (name) {
    if (request.method !== "GET" || !/^[a-z0-9-]+-[0-9a-f]{12}\.zip$/.test(name) || (!key && !signed(url))) return say(response, 403, { message: "Tautan tidak berlaku" })
    return send(response, path.join(UNDUH, name), { "content-type": "application/zip", "content-disposition": `attachment; filename="${name.replace(/-[0-9a-f]{12}(?=\.zip$)/, "")}"`, "cache-control": "private, no-store" })
  }
  if (!key) return say(response, 401, { message: "Kunci salah" })
  if (request.method !== "POST") return say(response, 405, { message: "Tidak didukung" })
  const body = await readJson(request, MAX)
  if (!SLUG.test(body.slug)) return say(response, 422, { message: "Alamat situs tidak benar" })
  // Berkas unduhan lama dibuang setelah satu jam.
  for (const old of fs.readdirSync(UNDUH)) if (Date.now() - fs.statSync(path.join(UNDUH, old)).mtimeMs > 3600_000) fs.rmSync(path.join(UNDUH, old), { recursive: true, force: true })
  const temp = fs.mkdtempSync(path.join(UNDUH, ".kerja-"))
  const file = `${body.slug}-${randomUUID().replace(/-/g, "").slice(0, 12)}.zip`
  try {
    await fill(temp, body)
    zip(temp, path.join(UNDUH, file))
  } catch (error) {
    return say(response, 422, { message: error.message })
  } finally {
    fs.rmSync(temp, { recursive: true, force: true })
  }
  say(response, 201, { name: file })
}

// Domain sendiri -> situs, dibaca ulang tiap 20 detik. Bila database mati, daftar terakhir dipakai.
let hosts = { at: 0, map: new Map(), main: new Map() }
async function siteOf(host) {
  if (Date.now() - hosts.at > 20_000) {
    hosts.at = Date.now()
    try {
      const response = await fetch(new URL("/site_domains?select=domain,status,sites(slug)", REST), { signal: AbortSignal.timeout(4000) })
      if (response.ok) {
        const rows = await response.json()
        hosts.map = new Map(rows.map((row) => [row.domain, row.sites?.slug]))
        // Alamat utama sebuah situs: domain aktif tanpa www bila ada.
        hosts.main = new Map(rows.filter((row) => row.status === "aktif").sort((a, b) => b.domain.length - a.domain.length).map((row) => [row.sites?.slug, row.domain]))
      }
    } catch {}
  }
  return hosts.map.get(host)
}

function visit(request, response, slug, rest, custom) {
  if (request.method !== "GET" && request.method !== "HEAD") return say(response, 405, { message: "Tidak didukung" })
  const root = path.join(SITUS, slug)
  const missing = (code = 404) => {
    response.writeHead(code, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" })
    response.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Halaman tidak ada</title><body style="font:18px/1.6 system-ui;max-width:32rem;margin:22vh auto;padding:0 1.5rem"><h1>Halaman ini tidak ada</h1><p><a href="${custom ? "/" : `/${slug}/`}">Kembali ke halaman depan</a></p>`)
  }
  if (!SLUG.test(slug) || !fs.existsSync(path.join(root, "index.html"))) return missing()
  let name = rest
  if (name && !/\.[a-z0-9]+$/i.test(name) && !name.endsWith("/")) {
    response.writeHead(301, { location: `${custom ? "" : `/${slug}`}/${name}/` })
    return response.end()
  }
  if (!name || name.endsWith("/")) name += "index.html"
  if (!PART.test(name)) return missing()
  const file = path.join(root, name)
  if (!fs.existsSync(file)) return missing()
  const kind = path.extname(name).slice(1).toLowerCase()
  if (!WEB[kind]) return missing()
  const main = hosts.main.get(slug)
  const headers = {
    "content-type": WEB[kind],
    "cache-control": kind === "html" ? "no-cache" : /^(foto|font)\//.test(name) ? "public, max-age=2592000" : "public, max-age=300",
    "referrer-policy": "strict-origin-when-cross-origin",
    ...(kind === "html" ? { "x-frame-options": "SAMEORIGIN" } : {}),
  }
  if (!["html", "xml", "txt"].includes(kind)) return send(response, file, headers)
  // Alamat situs diisi saat dibuka, jadi tetap benar setelah domainnya aktif.
  const text = Buffer.from(fs.readFileSync(file, "utf8").replaceAll("https://situs.invalid", main ? `https://${main}` : `https://${SITUS_DOMAIN}/${slug}`))
  response.writeHead(200, { "content-length": text.length, "x-content-type-options": "nosniff", ...headers })
  response.end(request.method === "HEAD" ? undefined : text)
}

// ---------- Backup ----------
const run = (command, args) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ["ignore", "ignore", "pipe"] })
    let error = ""
    child.stderr.on("data", (chunk) => (error = (error + chunk).slice(-800)))
    child.on("error", reject)
    child.on("close", (code) => (code ? reject(new Error(`${command}: ${error.trim()}`)) : resolve()))
  })
const list = () =>
  fs.readdirSync(BACKUP).filter((name) => NAME.test(name)).sort().reverse().map((name) => {
    const stat = fs.statSync(path.join(BACKUP, name))
    return { name, size: stat.size, created_at: stat.mtime.toISOString() }
  })
const wib = () => new Date(Date.now() + 7 * 3600_000).toISOString()

let working = null
function backup(manual) {
  working ??= (async () => {
    const naming = () => `hinaitech-${wib().slice(0, 10)}-${wib().slice(11, 19).replace(/:/g, "")}${manual ? "-manual" : ""}.tar.gz`
    let name = naming()
    while (fs.existsSync(path.join(BACKUP, name))) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      name = naming()
    }
    const temp = fs.mkdtempSync(path.join(BACKUP, ".kerja-"))
    try {
      await run("pg_dump", ["--clean", "--if-exists", "--no-owner", "-f", path.join(temp, "database.sql")])
      await run("tar", ["-czf", path.join(temp, name), "-C", temp, "database.sql", "-C", DATA, "files"])
      fs.renameSync(path.join(temp, name), path.join(BACKUP, name))
    } finally {
      fs.rmSync(temp, { recursive: true, force: true })
    }
    // Yang otomatis dan yang manual dihitung terpisah.
    for (const kind of [true, false]) for (const old of list().filter((item) => item.name.includes("-manual") === kind).slice(KEEP)) fs.rmSync(path.join(BACKUP, old.name), { force: true })
    console.log("backup selesai:", name)
    return list().find((item) => item.name === name)
  })().finally(() => (working = null))
  return working
}
async function nightly() {
  const now = wib()
  const today = `hinaitech-${now.slice(0, 10)}`
  if (Number(now.slice(11, 13)) < HOUR || list().some((item) => item.name.startsWith(today) && !item.name.includes("-manual"))) return
  await backup(false)
}

async function backups(request, response, url, key) {
  const name = url.pathname.slice(8)
  if (name) {
    if (request.method !== "GET" || !NAME.test(name)) return say(response, 404, { message: "Backup tidak ditemukan" })
    if (!key && !signed(url)) return say(response, 403, { message: "Tautan tidak berlaku" })
    return send(response, path.join(BACKUP, name), { "content-type": "application/gzip", "content-disposition": `attachment; filename="${name}"`, "cache-control": "private, no-store" })
  }
  if (!key) return say(response, 401, { message: "Kunci salah" })
  if (request.method === "GET") return say(response, 200, list())
  if (request.method === "POST") return say(response, 201, await backup(true))
  say(response, 405, { message: "Tidak didukung" })
}

fs.mkdirSync(FILES, { recursive: true })
for (const folder of [BACKUP, SITUS, ASET, UNDUH]) fs.mkdirSync(folder, { recursive: true })
for (const name of fs.readdirSync(SITUS)) if (name.startsWith(".")) fs.rmSync(path.join(SITUS, name), { recursive: true, force: true })
for (const name of fs.readdirSync(BACKUP)) if (name.startsWith(".kerja-")) fs.rmSync(path.join(BACKUP, name), { recursive: true, force: true })

let told = ""
const safely = () => nightly().catch((error) => {
  console.error("backup gagal:", error.message)
  // Dicoba lagi tiap 15 menit, tetapi diberitahukan sekali sehari.
  if (told === wib().slice(0, 10)) return
  told = wib().slice(0, 10)
  fetch(new URL("/notifications", REST), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "backup", title: "Backup otomatis gagal", body: error.message.slice(0, 200), link: "/admin/cadangan" }) }).catch(() => {})
})
setTimeout(safely, 60_000)
setInterval(safely, 15 * 60_000)

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://gerbang")
    if (url.pathname === "/sehat") return say(response, 200, { ok: true })
    const host = (request.headers.host || "").split(":")[0].toLowerCase()
    const own = await siteOf(host)
    if (SITUS_DOMAIN && host === SITUS_DOMAIN) {
      const [, slug = "", ...rest] = decodeURIComponent(url.pathname).split("/")
      if (!slug) { response.writeHead(302, { location: "https://hinaitech.com/pilih-template" }); return response.end() }
      if (!rest.length) { response.writeHead(301, { location: `/${slug}/` }); return response.end() }
      return visit(request, response, slug, rest.join("/"), false)
    }
    if (own) return visit(request, response, own, decodeURIComponent(url.pathname.slice(1)), true)
    const key = hasKey(request)
    if (url.pathname.startsWith("/files/")) return await files(request, response, url, key)
    if (url.pathname.startsWith("/situs/")) return key ? await publish(request, response, url.pathname.slice(7)) : say(response, 401, { message: "Kunci salah" })
    if (url.pathname === "/unduh" || url.pathname.startsWith("/unduh/")) return await source(request, response, url, key)
    if (url.pathname === "/backup" || url.pathname.startsWith("/backup/")) return await backups(request, response, url, key)
    if (!url.pathname.startsWith("/rest/")) return say(response, 404, { message: "Tidak ada" })
    if (!key) return say(response, 401, { message: "Kunci salah" })
    rest(request, response, url)
  } catch (error) {
    console.error(request.method, request.url.split("?")[0], error.message)
    if (response.headersSent) response.destroy()
    else say(response, 500, { message: "Gerbang gagal memproses" })
  }
})
server.listen(Number(process.env.PORT) || 8787, () => console.log("gerbang siap"))
for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => process.exit(0))
