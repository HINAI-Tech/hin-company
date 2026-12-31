// Gerbang database HINAI Tech. Satu-satunya pintu dari internet:
//   /rest/...           data (perlu kunci)
//   /files/<tempat>/... berkas: cms-media terbuka, sisanya perlu tautan bertanda tangan
//   /backup             daftar, pembuatan, dan unduhan backup (perlu kunci atau tautan)
// Tidak memakai pustaka luar.
const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")
const { createHmac, timingSafeEqual, randomUUID } = require("node:crypto")
const { spawn } = require("node:child_process")
const { pipeline } = require("node:stream/promises")

const KEY = process.env.KEY || ""
if (KEY.length < 32) throw new Error("KEY belum diatur atau terlalu pendek")
const REST = new URL(process.env.REST_URL || "http://api:3000")
const DATA = process.env.DATA_DIR || "/data"
const FILES = path.join(DATA, "files")
const BACKUP = path.join(DATA, "backup")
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
fs.mkdirSync(BACKUP, { recursive: true })
for (const name of fs.readdirSync(BACKUP)) if (name.startsWith(".kerja-")) fs.rmSync(path.join(BACKUP, name), { recursive: true, force: true })

const safely = () => nightly().catch((error) => console.error("backup gagal:", error.message))
setTimeout(safely, 60_000)
setInterval(safely, 15 * 60_000)

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://gerbang")
    if (url.pathname === "/sehat") return say(response, 200, { ok: true })
    const key = hasKey(request)
    if (url.pathname.startsWith("/files/")) return await files(request, response, url, key)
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
