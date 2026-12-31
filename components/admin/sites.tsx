"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { act, api, Head, Modal, Pill, slugify, State, useApi, when, type Me } from "@/components/admin/ui"
import { FONTS } from "@/lib/site/fonts"
import { PHOTO_THEMES, pool } from "@/lib/site/photos"
import { render, sectionLabel } from "@/lib/site/render"
import { BRAND_FIELDS, cleanDesign, NAVS, newSection, SPECS, TONES, type Field } from "@/lib/site/schema"
import type { Data, Design, Section, Value } from "@/lib/site/types"

type Domain = { domain: string; status: string; message: string; checked_at: string | null }
type Row = { id: string; slug: string; name: string; template_slug: string; status: string; rev: number; published_rev: number | null; published_at: string | null; updated_at: string; site_domains: Domain[]; leads: number; url: string }
type Site = Row & { design: Design; domains: Domain[]; versions: { id: number; actor: string; created_at: string }[]; members: { user_id: string; email: string; name: string; active: boolean }[]; missing: string[] }
type TemplateRow = { slug: string; name: string; category: string; description: string }
const STATUS: Record<string, string> = { draft: "Draft", online: "Online", nonaktif: "Ditutup" }

// ---------- Daftar website ----------
export function SitesPage({ me, query }: { me: Me; query: string }) {
  const router = useRouter()
  const { data, error } = useApi<Row[]>("situs")
  const from = new URLSearchParams(query)
  const [make, setMake] = useState(false)
  const [search, setSearch] = useState("")
  useEffect(() => { if (from.get("baru") !== null) setMake(true) }, [query]) // eslint-disable-line react-hooks/exhaustive-deps
  const team = me.role !== "klien"
  // Klien dengan satu website langsung masuk ke editornya.
  useEffect(() => { if (!team && data?.length === 1) router.replace(`/admin/situs/${data[0].id}`) }, [data, team, router])
  const list = data?.filter((item) => `${item.name} ${item.slug} ${item.site_domains.map((row) => row.domain).join(" ")}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
      <Head title={team ? "Website klien" : "Website saya"} sub={team ? "Dibuat dari template, diedit di sini, lalu dionlinekan dengan alamat sendiri." : undefined}>{team && <button className="adm-btn go" onClick={() => setMake(true)}>Buat website</button>}</Head>
      {(data?.length ?? 0) > 6 && <input type="search" aria-label="Cari website" placeholder="Cari nama atau domain" value={search} onChange={(event) => setSearch(event.target.value)} style={{ marginBottom: 14, maxWidth: 380 }} />}
      <State error={error} loading={!data} empty={list?.length === 0 && (team ? "Belum ada website. Buat yang pertama dari salah satu template." : "Belum ada website yang dibagikan ke akun ini.")}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Website</th><th>Alamat</th><th>Status</th><th>Terakhir diubah</th><th className="num">Kiriman baru</th><th /></tr></thead>
          <tbody>{list?.map((item) => <tr key={item.id}><td><Link href={`/admin/situs/${item.id}`}><b>{item.name}</b></Link><br /><span className="adm-sub" style={{ fontSize: 13 }}>Template {item.template_slug}</span></td><td>{item.status === "online" ? <a href={item.url} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>{item.url.replace(/^https:\/\/|\/$/g, "")}</a> : "-"}</td><td><Pill value={item.status === "online" ? "on" : ""} label={STATUS[item.status]} />{item.status === "online" && item.rev !== item.published_rev && <><br /><span className="adm-sub" style={{ fontSize: 13 }}>Ada perubahan belum terbit</span></>}</td><td style={{ whiteSpace: "nowrap" }}>{when(item.updated_at)}</td><td className="num">{item.leads || "-"}</td><td style={{ textAlign: "right" }}><Link className="adm-btn sm" href={`/admin/situs/${item.id}`}>Edit</Link></td></tr>)}</tbody></table></div>
      </State>
      {make && team && <NewSite start={{ name: from.get("nama") ?? "", template: from.get("template") ?? "", request: from.get("permintaan") }} onClose={() => { setMake(false); if (query) router.replace("/admin/situs") }} />}
    </>
  )
}

function NewSite({ start, onClose }: { start: { name: string; template: string; request: string | null }; onClose: () => void }) {
  const router = useRouter()
  const [templates, setTemplates] = useState<TemplateRow[]>([])
  const [name, setName] = useState(start.name)
  const [slug, setSlug] = useState(slugify(start.name))
  const [template, setTemplate] = useState(start.template)
  const [category, setCategory] = useState("")
  const [busy, setBusy] = useState(false)
  // Daftar template hanya dimuat saat dialog ini dibuka.
  useEffect(() => { void import("@/data/web-templates").then(({ webTemplates }) => { setTemplates(webTemplates); setCategory(webTemplates.find((item) => item.slug === start.template)?.category ?? webTemplates[0].category) }) }, [start.template])
  const save = async () => {
    setBusy(true)
    let id = ""
    if (await act(async () => { id = (await api<{ id: string }>("situs", "POST", { name, slug, template, request_id: start.request })).id }, "Website dibuat. Tinggal ganti isinya.")) router.push(`/admin/situs/${id}`)
    else setBusy(false)
  }
  const chosen = templates.find((item) => item.slug === template)
  return (
    <Modal wide title="Buat website dari template" onClose={onClose}>
      <form className="adm-grid" onSubmit={(event) => { event.preventDefault(); void save() }}>
        <div className="adm-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          <label className="adm-field"><span>Nama usaha</span><input value={name} onChange={(event) => { if (slug === slugify(name)) setSlug(slugify(event.target.value)); setName(event.target.value) }} required /></label>
          <label className="adm-field"><span>Alamat sementara</span><input value={slug} onChange={(event) => setSlug(event.target.value)} required /><small>situs.hinaitech.com/{slug || "nama-usaha"}. Domain sendiri bisa ditambahkan nanti.</small></label>
          <label className="adm-field"><span>Kategori</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{Array.from(new Set(templates.map((item) => item.category))).map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="adm-field"><span>Template</span><select value={template} onChange={(event) => setTemplate(event.target.value)} required><option value="">Pilih template</option>{templates.filter((item) => item.category === category).map((item) => <option key={item.slug} value={item.slug}>{item.name}: {item.description.split(".")[0]}</option>)}</select></label>
        </div>
        {chosen && <Frame src={`/contoh/${chosen.slug}?kartu`} title={chosen.name} />}
        <div><button className="adm-btn go" disabled={busy || !template}>{busy ? "Membuat..." : "Buat website"}</button></div>
      </form>
    </Modal>
  )
}

/** Halaman asli yang dikecilkan sesuai lebar tempatnya. */
function Frame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)
  useEffect(() => { const watch = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1280)); if (box.current) watch.observe(box.current); return () => watch.disconnect() }, [])
  return <div ref={box} style={{ height: 720 * scale, overflow: "hidden", borderRadius: 10, border: "1px solid var(--line)" }}><iframe title={title} src={src} sandbox="allow-scripts" tabIndex={-1} style={{ width: 1280, height: 720, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0", pointerEvents: "none" }} /></div>
}

// ---------- Satu website ----------
const TABS = [["editor", "Editor"], ["kiriman", "Kiriman"], ["domain", "Domain"], ["akses", "Akses klien"], ["lainnya", "Versi dan source code"]] as const

export function SitePage({ id, me, query }: { id: string; me: Me; query: string }) {
  const { data, error, load, setData } = useApi<Site>(`situs/${id}`)
  const [tab, setTab] = useState(new URLSearchParams(query).get("tab") ?? "editor")
  const [key, setKey] = useState(0)
  useEffect(() => { const next = new URLSearchParams(query).get("tab"); if (next) setTab(next) }, [query])
  const team = me.role !== "klien"
  if (!data) return <State error={error} loading />
  const reload = async () => { await load(); setKey((now) => now + 1) }
  return (
    <>
      <Head title={data.name} sub={undefined}>
        <Pill value={data.status === "online" ? "on" : ""} label={STATUS[data.status]} />
        {data.status === "online" && <a className="adm-btn" href={data.url} target="_blank" rel="noopener">Buka website</a>}
        {team && <Link className="adm-btn" href="/admin/situs">Semua website</Link>}
      </Head>
      <div className="adm-tabs" role="tablist">{TABS.filter(([value]) => team || value === "editor" || value === "kiriman").map(([value, label]) => <button key={value} role="tab" aria-selected={tab === value} onClick={() => setTab(value)}>{label}</button>)}</div>
      {/* Editor tetap terpasang supaya perubahan yang sedang diketik tidak hilang saat pindah tab. */}
      <div hidden={tab !== "editor"}><Editor key={key} site={data} onSaved={(patch) => setData((now) => (now ? { ...now, ...patch } : now))} onPublished={load} /></div>
      {tab === "kiriman" && <Leads id={id} name={data.name} />}
      {tab === "domain" && team && <Domains site={data} onChange={load} />}
      {tab === "akses" && team && <Access site={data} onChange={load} />}
      {tab === "lainnya" && team && <Rest site={data} me={me} onChange={reload} />}
    </>
  )
}

// ---------- Editor ----------
type SaveState = "tersimpan" | "mengetik" | "menyimpan" | "gagal"
const SAVE_TEXT: Record<SaveState, string> = { tersimpan: "Tersimpan", mengetik: "Mengetik...", menyimpan: "Menyimpan...", gagal: "Belum tersimpan" }

function Editor({ site, onSaved, onPublished }: { site: Site; onSaved: (patch: Partial<Site>) => void; onPublished: () => Promise<unknown> }) {
  const [design, setDesign] = useState(site.design)
  const [panel, setPanel] = useState<"isi" | "gaya" | "merek">("isi")
  const [page, setPage] = useState("")
  const [picked, setPicked] = useState<string | null>(null)
  const [device, setDevice] = useState<"desktop" | "hp">("desktop")
  const [state, setState] = useState<SaveState>("tersimpan")
  const [problem, setProblem] = useState("")
  const [adding, setAdding] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const past = useRef<Design[]>([]), next = useRef<Design[]>([]), stamp = useRef(0)
  const rev = useRef(site.rev), latest = useRef(design), saved = useRef(design), chain = useRef<Promise<unknown>>(Promise.resolve())

  const change = useCallback((update: (now: Design) => Design) => {
    setDesign((now) => {
      const after = update(now)
      // Ketikan beruntun dihitung satu langkah saat dibatalkan.
      if (Date.now() - stamp.current > 900) past.current = [...past.current.slice(-49), now]
      stamp.current = Date.now()
      next.current = []
      return after
    })
    setState("mengetik")
  }, [])
  const step = (from: typeof past, to: typeof past) => { const item = from.current.pop(); if (item) { to.current.push(latest.current); stamp.current = 0; setDesign(item); setState("mengetik") } }

  const save = useCallback(() => {
    chain.current = chain.current.then(async () => {
      const now = latest.current
      if (now === saved.current) return
      setState("menyimpan")
      const reply = await api<{ rev: number; missing: string[] }>(`situs/${site.id}`, "PUT", { design: now, rev: rev.current })
      rev.current = reply.rev
      saved.current = now
      setProblem("")
      setState(latest.current === now ? "tersimpan" : "mengetik")
      onSaved({ rev: reply.rev, missing: reply.missing })
    }).catch((error: Error) => { setState("gagal"); setProblem(error.message) })
    return chain.current
  }, [site.id, onSaved])
  useEffect(() => { latest.current = design; if (design === saved.current) return; const timer = setTimeout(save, 1200); return () => clearTimeout(timer) }, [design, save])
  useEffect(() => {
    const guard = (event: BeforeUnloadEvent) => { if (latest.current !== saved.current) event.preventDefault() }
    window.addEventListener("beforeunload", guard)
    return () => { window.removeEventListener("beforeunload", guard); if (latest.current !== saved.current) void save() }
  }, [save])

  // ---- pratinjau ----
  const frame = useRef<HTMLIFrameElement>(null), stage = useRef<HTMLDivElement>(null)
  const [html, setHtml] = useState("")
  const [room, setRoom] = useState(0)
  useEffect(() => { const timer = setTimeout(() => setHtml(render(cleanDesign(design), { fontBase: `${window.location.origin}/templates/fonts/`, demo: true, sunting: true }, page)), 220); return () => clearTimeout(timer) }, [design, page])
  useEffect(() => { const watch = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width)); if (stage.current) watch.observe(stage.current); return () => watch.disconnect() }, [])
  useEffect(() => {
    const hear = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || typeof event.data?.pilih !== "string") return
      if (event.data.pilih === "merek") setPanel("merek")
      else { setPanel("isi"); setPicked(event.data.pilih); document.getElementById(`s-${event.data.pilih}`)?.scrollIntoView({ block: "nearest" }) }
    }
    window.addEventListener("message", hear)
    return () => window.removeEventListener("message", hear)
  }, [])
  const scrollTo = (id: string | null) => id && frame.current?.contentWindow?.postMessage({ gulir: id }, "*")
  const width = device === "hp" ? 390 : 1280
  const scale = room ? Math.min(1, room / width) : 1

  // ---- bagian ----
  const sections = page ? design.pages.find((item) => item.slug === page)?.sections ?? [] : design.sections
  const setSections = (update: (list: Section[]) => Section[]) => change((now) => (page ? { ...now, pages: now.pages.map((item) => (item.slug === page ? { ...item, sections: update(item.sections) } : item)) } : { ...now, sections: update(now.sections) }))
  const patch = (id: string, part: Partial<Section>) => setSections((list) => list.map((item) => (item.id === id ? { ...item, ...part } : item)))
  const move = (index: number, by: number) => setSections((list) => { const out = [...list], [item] = out.splice(index, 1); out.splice(index + by, 0, item); return out })

  const publish = async () => {
    setPublishing(true)
    await save()
    if (latest.current !== saved.current) { setPublishing(false); toast.error("Perubahan terakhir belum tersimpan, jadi belum diterbitkan."); return }
    const gaps = site.missing
    if (!gaps.length || window.confirm(`Masih ada yang memakai isi contoh:\n- ${gaps.join("\n- ")}\n\nTetap terbitkan?`)) if (await act(() => api(`situs/${site.id}/terbit`, "POST"), "Website sudah online dengan isi terbaru.")) await onPublished()
    setPublishing(false)
  }
  const addPage = () => {
    const title = window.prompt("Nama halaman baru, misalnya: Tentang Kami")?.trim()
    const slug = slugify(title ?? "").slice(0, 60)
    if (!title || !slug) return
    if (["aset", "foto", "font"].includes(slug) || design.pages.some((item) => item.slug === slug)) { toast.error("Nama halaman itu sudah dipakai."); return }
    const first = newSection("teks")
    first.data = { judul: title, teks: "Tulis isi halaman di sini." }
    change((now) => ({ ...now, pages: [...now.pages, { slug, title, sections: [first] }] }))
    setPage(slug); setPicked(first.id)
  }

  return (
    <div className="adm-site">
      <aside>
        <div className="adm-row" style={{ justifyContent: "space-between" }}>
          <span className={state === "gagal" ? "" : "adm-sub"} style={state === "gagal" ? { color: "var(--bad)", fontWeight: 600 } : undefined} role="status">{SAVE_TEXT[state]}</span>
          <div className="adm-row"><button className="adm-btn sm" disabled={!past.current.length} onClick={() => step(past, next)}>Batalkan</button><button className="adm-btn sm" disabled={!next.current.length} onClick={() => step(next, past)}>Ulangi</button></div>
        </div>
        {problem && <div className="adm-err" role="alert">{problem} <button style={{ textDecoration: "underline" }} onClick={() => void save()}>Coba simpan lagi</button></div>}
        <button className="adm-btn gold" disabled={publishing} onClick={publish}>{publishing ? "Menerbitkan..." : site.status === "online" ? "Terbitkan perubahan" : "Onlinekan website"}</button>
        <div className="adm-tabs" role="tablist" style={{ marginBottom: 0 }}>{([["isi", "Isi"], ["merek", "Usaha dan kontak"], ["gaya", "Warna dan huruf"]] as const).map(([value, label]) => <button key={value} role="tab" aria-selected={panel === value} onClick={() => setPanel(value)}>{label}</button>)}</div>

        {panel === "isi" && (
          <div className="adm-grid" style={{ gap: 10 }}>
            <div className="adm-row" style={{ flexWrap: "nowrap" }}><select aria-label="Halaman" value={page} onChange={(event) => { setPage(event.target.value); setPicked(null) }}><option value="">Halaman depan</option>{design.pages.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select><button className="adm-btn sm" onClick={addPage}>Halaman baru</button></div>
            {page && <button className="adm-btn sm bad" style={{ justifySelf: "start" }} onClick={() => { if (window.confirm("Hapus halaman ini beserta isinya?")) { change((now) => ({ ...now, pages: now.pages.filter((item) => item.slug !== page) })); setPage("") } }}>Hapus halaman ini</button>}
            {sections.map((item, index) => (
              <section key={item.id} id={`s-${item.id}`} className={`adm-part ${picked === item.id ? "on" : ""}`}>
                <button className="top" aria-expanded={picked === item.id} onClick={() => { const id = picked === item.id ? null : item.id; setPicked(id); scrollTo(id) }}><b style={item.hidden ? { opacity: 0.5 } : undefined}>{sectionLabel(item.type)}</b><span>{String(item.data.judul ?? "").slice(0, 34) || (item.hidden ? "Disembunyikan" : "")}</span></button>
                {picked === item.id && (
                  <div className="adm-grid" style={{ gap: 12, padding: "0 12px 14px" }}>
                    <div className="adm-row" style={{ gap: 6 }}>
                      <button className="adm-btn sm" disabled={!index} onClick={() => move(index, -1)}>Naik</button><button className="adm-btn sm" disabled={index === sections.length - 1} onClick={() => move(index, 1)}>Turun</button>
                      <button className="adm-btn sm" onClick={() => patch(item.id, { hidden: !item.hidden })}>{item.hidden ? "Tampilkan" : "Sembunyikan"}</button>
                      <button className="adm-btn sm bad" onClick={() => { if (window.confirm(`Hapus bagian ${sectionLabel(item.type)}?`)) setSections((list) => list.filter((row) => row.id !== item.id)) }}>Hapus</button>
                    </div>
                    {SPECS[item.type].variants.length > 1 && <label className="adm-field"><span>Susunan</span><select value={item.variant} onChange={(event) => patch(item.id, { variant: event.target.value })}>{SPECS[item.type].variants.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>}
                    {item.type !== "hero" && <label className="adm-field"><span>Latar</span><select value={item.tone ?? "biasa"} onChange={(event) => patch(item.id, { tone: event.target.value as Section["tone"] })}>{TONES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>}
                    <Fields site={site.id} fields={SPECS[item.type].fields.filter((field) => shown(item, field))} data={item.data} onChange={(data) => patch(item.id, { data })} />
                  </div>
                )}
              </section>
            ))}
            <button className="adm-btn" onClick={() => setAdding(true)}>Tambah bagian</button>
          </div>
        )}
        {panel === "merek" && (
          <div className="adm-grid" style={{ gap: 12 }}>
            <Fields site={site.id} fields={BRAND_FIELDS} data={design.brand as unknown as Data} onChange={(brand) => change((now) => ({ ...now, brand: brand as unknown as Design["brand"] }))} />
            <h3 style={{ marginTop: 8 }}>Hasil pencarian Google</h3>
            <Fields site={site.id} fields={[{ k: "title", label: "Judul halaman", t: "teks", help: "Kosongkan untuk memakai nama usaha." }, { k: "description", label: "Deskripsi", t: "panjang" }, { k: "image", label: "Foto saat dibagikan", t: "gambar" }]} data={design.seo} onChange={(seo) => change((now) => ({ ...now, seo: seo as Design["seo"] }))} />
          </div>
        )}
        {panel === "gaya" && <Style design={design} set={(theme) => change((now) => ({ ...now, theme: { ...now.theme, ...theme } }))} />}
      </aside>
      <div className="view">
        <div className="adm-row" style={{ marginBottom: 10 }}>{([["desktop", "Komputer"], ["hp", "HP"]] as const).map(([value, label]) => <button key={value} className={`adm-btn sm ${device === value ? "go" : ""}`} aria-pressed={device === value} onClick={() => setDevice(value)}>{label}</button>)}<span className="adm-sub">Klik bagian mana pun untuk mengubahnya.</span></div>
        <div ref={stage} style={{ display: "grid", justifyItems: "center" }}><div style={{ width: width * scale, height: "calc(100dvh - 210px)", minHeight: 480, overflow: "hidden", borderRadius: 10, border: "1px solid var(--line)", background: "#fff" }}>{html && <iframe ref={frame} title="Pratinjau website" srcDoc={html} sandbox="allow-scripts" onLoad={() => scrollTo(picked)} style={{ width, height: `calc(100% / ${scale})`, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }} />}</div></div>
      </div>
      {adding && <Modal title="Tambah bagian" onClose={() => setAdding(false)}><div className="adm-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 10 }}>{Object.entries(SPECS).map(([type, spec]) => <button key={type} className="adm-btn" onClick={() => { const item = newSection(type); setSections((list) => [...list, item]); setPicked(item.id); setAdding(false) }}>{spec.label}</button>)}</div></Modal>}
    </div>
  )
}

/** Hanya isian yang dipakai susunan yang sedang dipilih. */
function shown(item: Section, field: Field) {
  if (item.type === "hero" && field.k === "isian") return item.variant === "form" || item.variant === "cari"
  if (item.type === "hero" && (field.k === "cta2" || field.k === "ctaLink2")) return item.variant !== "cari"
  if (item.type === "hitung") return item.variant === "cicilan" ? !["pilihan", "satuan", "awal", "maks"].includes(field.k) : !["harga", "bunga"].includes(field.k)
  if (item.type === "pesan" && field.k === "foto") return item.variant === "belah"
  if (item.type === "ajakan" && field.k === "foto") return item.variant === "foto"
  return true
}

function Style({ design, set }: { design: Design; set: (theme: Partial<Design["theme"]>) => void }) {
  const theme = design.theme
  const color = (key: "primary" | "accent" | "bg" | "ink", label: string) => <label className="adm-field"><span>{label}</span><span className="adm-row" style={{ flexWrap: "nowrap" }}><input type="color" value={theme[key]} onChange={(event) => set({ [key]: event.target.value })} style={{ width: 48, height: 40, padding: 2 }} /><input value={theme[key]} aria-label={`Kode ${label}`} onChange={(event) => { if (/^#[0-9a-f]{0,6}$/i.test(event.target.value)) set({ [key]: event.target.value }) }} /></span></label>
  const pick = (key: "display" | "body", label: string) => <label className="adm-field"><span>{label}</span><select value={theme[key]} onChange={(event) => set({ [key]: event.target.value })}>{Object.keys(FONTS).sort().map((name) => <option key={name}>{name}</option>)}</select></label>
  return (
    <div className="adm-grid" style={{ gap: 12 }}>
      <div className="adm-grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 12 }}>{color("primary", "Warna utama")}{color("accent", "Warna tombol")}{color("bg", "Latar")}{color("ink", "Tulisan")}</div>
      {pick("display", "Huruf judul")}{pick("body", "Huruf isi")}
      <label className="adm-field"><span>Bentuk menu</span><select value={theme.nav} onChange={(event) => set({ nav: event.target.value })}>{NAVS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label className="adm-field"><span>Kelengkungan sudut: {theme.radius}</span><input type="range" min={0} max={40} value={theme.radius} onChange={(event) => set({ radius: Number(event.target.value) })} /></label>
      <label className="adm-field"><span>Ukuran judul: {Math.round(theme.scale * 100)}%</span><input type="range" min={0.7} max={1.4} step={0.02} value={theme.scale} onChange={(event) => set({ scale: Number(event.target.value) })} /></label>
      <label className="adm-check"><input type="checkbox" checked={theme.caps} onChange={(event) => set({ caps: event.target.checked })} />Judul huruf besar semua</label>
    </div>
  )
}

// ---------- Isian otomatis ----------
function Fields({ site, fields, data, onChange }: { site: string; fields: Field[]; data: Data; onChange: (data: Data) => void }) {
  return <>{fields.map((field) => <One key={field.k} site={site} field={field} value={data[field.k]} onChange={(value) => onChange({ ...data, [field.k]: value })} />)}</>
}

function One({ site, field, value, onChange }: { site: string; field: Field; value: Value | undefined; onChange: (value: Value) => void }) {
  const [pick, setPick] = useState(false)
  if (field.t === "daftar") return <Items site={site} field={field} rows={(Array.isArray(value) ? value : []) as Data[]} onChange={onChange} />
  if (field.t === "cek") return <label className="adm-check"><input type="checkbox" checked={value === true} onChange={(event) => onChange(event.target.checked)} />{field.label}</label>
  if (field.t === "gambar") return (
    <div className="adm-field"><span>{field.label}</span>
      {value ? <img src={thumb(String(value))} alt="" style={{ width: "100%", maxHeight: 130, objectFit: "cover", borderRadius: 8 }} /> : null}
      <div className="adm-row"><button type="button" className="adm-btn sm" onClick={() => setPick(true)}>{value ? "Ganti foto" : "Pilih foto"}</button>{value ? <button type="button" className="adm-btn sm" onClick={() => onChange("")}>Lepas</button> : null}</div>
      {pick && <Photos site={site} onClose={() => setPick(false)} onPick={(url) => { onChange(url); setPick(false) }} />}
    </div>
  )
  return (
    <label className="adm-field"><span>{field.label}</span>
      {field.t === "panjang" ? <textarea value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />
        : field.t === "pilih" ? <select value={String(value ?? "")} onChange={(event) => onChange(event.target.value)}>{field.opsi!.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
        : field.t === "angka" ? <input type="number" min={0} value={String(value ?? 0)} onChange={(event) => onChange(Number(event.target.value))} />
        : <input type={field.t === "tanggal" ? "datetime-local" : "text"} value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />}
      {field.help && <small>{field.help}</small>}
    </label>
  )
}
const thumb = (url: string) => (/images\.(unsplash|pexels)\.com/.test(url) ? url.replace(/w=\d+/, "w=400") : url)

function Items({ site, field, rows, onChange }: { site: string; field: Field; rows: Data[]; onChange: (value: Value) => void }) {
  const [open, setOpen] = useState<number | null>(null)
  const swap = (i: number, by: number) => { const out = [...rows]; [out[i], out[i + by]] = [out[i + by], out[i]]; onChange(out); setOpen(i + by) }
  const name = (row: Data) => String(row.nama ?? row.label ?? row.alt ?? row.teks ?? "").slice(0, 40)
  return (
    <fieldset className="adm-list"><legend>{field.label}</legend>
      {rows.map((row, i) => (
        <div key={i} className="row">
          <button type="button" className="top" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{typeof row.src === "string" && row.src && <img src={thumb(row.src)} alt="" />}{typeof row.foto === "string" && row.foto && <img src={thumb(row.foto)} alt="" />}<span>{name(row) || `${field.label} ${i + 1}`}</span></button>
          {open === i && <div className="adm-grid" style={{ gap: 10, padding: "4px 10px 12px" }}><Fields site={site} fields={field.isi!} data={row} onChange={(data) => onChange(rows.map((item, n) => (n === i ? data : item)))} /><div className="adm-row" style={{ gap: 6 }}><button type="button" className="adm-btn sm" disabled={!i} onClick={() => swap(i, -1)}>Naik</button><button type="button" className="adm-btn sm" disabled={i === rows.length - 1} onClick={() => swap(i, 1)}>Turun</button><button type="button" className="adm-btn sm bad" onClick={() => { onChange(rows.filter((_, n) => n !== i)); setOpen(null) }}>Hapus</button></div></div>}
        </div>
      ))}
      <button type="button" className="adm-btn sm" onClick={() => { onChange([...rows, Object.fromEntries(field.isi!.map((item) => [item.k, item.t === "angka" ? 0 : item.t === "cek" ? false : item.t === "pilih" ? item.opsi![0][0] : ""]))]); setOpen(rows.length) }}>Tambah</button>
    </fieldset>
  )
}

async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file
  const image = await createImageBitmap(file)
  const ratio = Math.min(1, 1920 / Math.max(image.width, image.height))
  if (ratio === 1 && file.size < 900_000) return file
  const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(image.width * ratio), height: Math.round(image.height * ratio) })
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.86))
  return blob ? new File([blob], file.name.replace(/\.[^.]+$/, ".webp"), { type: "image/webp" }) : file
}

function Photos({ site, onPick, onClose }: { site: string; onPick: (url: string) => void; onClose: () => void }) {
  const { data, error, load } = useApi<{ id: string; name: string; url: string; mime: string }[]>(`situs/${site}/gambar`)
  const [theme, setTheme] = useState("")
  const [busy, setBusy] = useState(false)
  const upload = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy(true)
    for (const raw of Array.from(files)) await act(async () => { const file = await shrink(raw), form = new FormData(); form.set("file", file); form.set("name", raw.name); await api(`situs/${site}/gambar`, "POST", form) }, `${raw.name} terunggah.`)
    await load()
    setBusy(false)
  }
  return (
    <Modal wide title="Pilih foto" onClose={onClose}>
      <div className="adm-row"><label className="adm-btn go" style={{ cursor: "pointer" }}>{busy ? "Mengunggah..." : "Unggah foto"}<input type="file" accept="image/*" multiple hidden disabled={busy} onChange={(event) => void upload(event.target.files)} /></label><select style={{ width: 260 }} aria-label="Foto gratis" value={theme} onChange={(event) => setTheme(event.target.value)}><option value="">Foto milik website ini</option>{PHOTO_THEMES.map((name) => <option key={name} value={name}>Foto gratis: {name}</option>)}</select></div>
      <div style={{ marginTop: 16 }}>{theme ? <div className="adm-media">{pool(theme).map((url) => <button key={url} type="button" onClick={() => onPick(url)}><img src={thumb(url)} alt="" loading="lazy" /></button>)}</div>
        : <State error={error} loading={!data} empty={data?.length === 0 && "Belum ada foto. Unggah foto usaha, atau pakai foto gratis dulu."}><div className="adm-media">{data?.filter((item) => item.mime.startsWith("image/")).map((item) => <button key={item.id} type="button" onClick={() => onPick(item.url)}><img src={item.url} alt="" loading="lazy" /><span>{item.name}</span></button>)}</div></State>}</div>
    </Modal>
  )
}

// ---------- Kiriman ----------
type Lead = { id: string; kind: string; data: Record<string, unknown>; message: string; page: string; status: string; created_at: string }
function Leads({ id, name }: { id: string; name: string }) {
  const { data, error, load } = useApi<Lead[]>(`situs/${id}/kiriman`)
  const phone = (item: Lead) => String(item.data["Nomor WhatsApp"] ?? "").replace(/\D/g, "").replace(/^0/, "62")
  const csv = () => {
    const cell = (value: string) => `"${(/^[=+\-@]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`
    const text = ["Waktu,Jenis,Status,Isi", ...(data ?? []).map((item) => [when(item.created_at), item.kind, item.status, item.message].map(cell).join(","))].join("\r\n")
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([`\ufeff${text}`], { type: "text/csv" })), download: `kiriman-${slugify(name)}.csv` })
    link.click()
    URL.revokeObjectURL(link.href)
  }
  return (
    <>
      <div className="adm-row" style={{ marginBottom: 14, justifyContent: "space-between" }}><p className="adm-sub">Isi formulir dan pesanan dari pengunjung website.</p>{!!data?.length && <button className="adm-btn sm" onClick={csv}>Unduh sebagai CSV</button>}</div>
      <State error={error} loading={!data} empty={data?.length === 0 && "Belum ada kiriman. Yang masuk dari website akan muncul di sini."}>
        <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Masuk</th><th>Isi</th><th>Status</th><th /></tr></thead><tbody>{data?.map((item) => <tr key={item.id}><td style={{ whiteSpace: "nowrap" }}>{when(item.created_at)}<br /><span className="adm-sub" style={{ fontSize: 13 }}>{item.kind === "pesanan" ? "Pesanan" : "Formulir"}</span></td><td style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", minWidth: 260 }}>{item.message.split("\n").slice(1).join("\n").trim()}</td>
          <td><select aria-label="Status" value={item.status} style={{ width: 120 }} onChange={(event) => act(() => api(`situs/${id}/kiriman`, "PUT", { id: item.id, status: event.target.value }), "Status disimpan.").then(load)}>{["baru", "dibalas", "selesai"].map((value) => <option key={value}>{value}</option>)}</select></td>
          <td><div className="adm-row" style={{ flexWrap: "nowrap", justifyContent: "flex-end" }}>{phone(item).length > 8 && <a className="adm-btn sm go" href={`https://wa.me/${phone(item)}`} target="_blank" rel="noopener">Balas</a>}<button className="adm-btn sm bad" onClick={async () => { if (window.confirm("Hapus kiriman ini?") && (await act(() => api(`situs/${id}/kiriman?kiriman=${item.id}`, "DELETE"), "Kiriman dihapus."))) await load() }}>Hapus</button></div></td></tr>)}</tbody></table></div>
      </State>
    </>
  )
}

// ---------- Domain ----------
function Domains({ site, onChange }: { site: Site; onChange: () => Promise<unknown> }) {
  const [domain, setDomain] = useState("")
  const [www, setWww] = useState(true)
  const waiting = site.domains.some((item) => item.status !== "aktif")
  useEffect(() => { if (!waiting) return; const timer = setInterval(onChange, 15_000); return () => clearInterval(timer) }, [waiting, onChange])
  return (
    <div className="adm-grid" style={{ maxWidth: 820 }}>
      {site.status !== "online" && <p className="adm-card">Website ini belum online. Domain boleh ditambahkan sekarang, tetapi isinya baru terlihat setelah website dionlinekan dari Editor.</p>}
      <form className="adm-card adm-grid" onSubmit={async (event) => { event.preventDefault(); if (await act(() => api(`situs/${site.id}/domain`, "POST", { domain, www }), "Domain ditambahkan. HTTPS dipasang otomatis setelah DNS benar.")) { setDomain(""); await onChange() } }}>
        <h3>Tambah domain</h3>
        <div className="adm-row" style={{ alignItems: "end" }}><label className="adm-field" style={{ flex: "1 1 260px" }}><span>Nama domain</span><input value={domain} onChange={(event) => setDomain(event.target.value)} placeholder="tokoklien.com" required /></label><button className="adm-btn go">Tambah domain</button></div>
        <label className="adm-check"><input type="checkbox" checked={www} onChange={(event) => setWww(event.target.checked)} />Tambahkan juga alamat www</label>
      </form>
      {site.domains.length > 0 && <div className="adm-scroll"><table className="adm-table"><thead><tr><th>Domain</th><th>Status</th><th>Keterangan</th><th /></tr></thead><tbody>{site.domains.map((item) => <tr key={item.domain}><td><a href={`https://${item.domain}`} target="_blank" rel="noopener"><b>{item.domain}</b></a></td><td><Pill value={item.status === "aktif" ? "on" : item.status === "gagal" ? "batal" : "baru"} label={item.status} /></td><td>{item.message || "Sedang diperiksa, biasanya kurang dari dua menit."}{item.checked_at && <><br /><span className="adm-sub" style={{ fontSize: 13 }}>Diperiksa {when(item.checked_at)}</span></>}</td><td style={{ textAlign: "right" }}><button className="adm-btn sm bad" onClick={async () => { if (window.confirm(`Lepas ${item.domain} dari website ini?`) && (await act(() => api(`situs/${site.id}/domain?nama=${item.domain}`, "DELETE"), "Domain dilepas."))) await onChange() }}>Lepas</button></td></tr>)}</tbody></table></div>}
      <section className="adm-card"><h3>Yang diatur di tempat klien membeli domain</h3><p className="adm-sub" style={{ margin: "6px 0 12px" }}>Buka menu DNS domain itu, lalu buat dua record ini. Domainnya sendiri dibeli terpisah, tidak termasuk di sini.</p><table className="adm-table"><thead><tr><th>Type</th><th>Name</th><th>Value</th></tr></thead><tbody><tr><td>A</td><td>@</td><td>IP VPS HINAI Tech</td></tr><tr><td>A</td><td>www</td><td>IP VPS HINAI Tech</td></tr></tbody></table><p className="adm-sub" style={{ marginTop: 10 }}>IP yang tepat muncul di kolom Keterangan setelah domain diperiksa. Bila memakai Cloudflare, pilih DNS only.</p></section>
    </div>
  )
}

// ---------- Akses klien ----------
function Access({ site, onChange }: { site: Site; onChange: () => Promise<unknown> }) {
  const blank = { email: "", name: "", password: "" }
  const [form, setForm] = useState(blank)
  const set = (key: keyof typeof blank, label: string, type = "text", help?: string) => <label className="adm-field"><span>{label}</span><input type={type} autoComplete="off" value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} />{help && <small>{help}</small>}</label>
  return (
    <div className="adm-grid" style={{ maxWidth: 820 }}>
      <p className="adm-sub">Klien masuk di hinaitech.com/admin/masuk dan hanya melihat website ini: mengubah isi, menerbitkan, dan membaca kiriman. Domain, source code, dan data lain tetap di tangan tim.</p>
      {site.members.length > 0 && <div className="adm-scroll"><table className="adm-table"><tbody>{site.members.map((item) => <tr key={item.user_id}><td><b>{item.name}</b><br /><span className="adm-sub">{item.email}</span></td><td><Pill value={item.active ? "on" : ""} label={item.active ? "Aktif" : "Nonaktif"} /></td><td style={{ textAlign: "right" }}><button className="adm-btn sm bad" onClick={async () => { if (window.confirm(`Cabut akses ${item.email}?`) && (await act(() => api(`situs/${site.id}/akses?user=${item.user_id}`, "DELETE"), "Akses dicabut."))) await onChange() }}>Cabut akses</button></td></tr>)}</tbody></table></div>}
      <form className="adm-card adm-grid" autoComplete="off" onSubmit={async (event) => { event.preventDefault(); if (await act(() => api(`situs/${site.id}/akses`, "POST", form), "Akses diberikan.")) { setForm(blank); await onChange() } }}>
        <h3>Beri akses klien</h3>{set("name", "Nama")}{set("email", "Email", "email")}{set("password", "Kata sandi awal", "password", "Minimal 10 karakter. Kosongkan bila email ini sudah punya akun klien.")}
        <div><button className="adm-btn go">Beri akses</button></div>
      </form>
    </div>
  )
}

// ---------- Versi, source code, pengaturan ----------
function Rest({ site, me, onChange }: { site: Site; me: Me; onChange: () => Promise<unknown> }) {
  const router = useRouter()
  const [name, setName] = useState(site.name)
  const [slug, setSlug] = useState(site.slug)
  const [busy, setBusy] = useState(false)
  return (
    <div className="adm-grid" style={{ maxWidth: 820 }}>
      <section className="adm-card adm-grid"><h3>Source code</h3><p className="adm-sub">Satu ZIP berisi HTML, CSS, JavaScript, huruf, foto, dan panduan memasangnya. Bisa dipasang di hosting mana pun tanpa HINAI Tech.</p><div><button className="adm-btn go" disabled={busy} onClick={async () => { setBusy(true); await act(async () => window.location.assign((await api<{ url: string }>(`situs/${site.id}/unduh`, "POST")).url), "Unduhan dimulai."); setBusy(false) }}>{busy ? "Menyiapkan..." : "Unduh source code"}</button></div></section>
      <section className="adm-card"><h3>Versi yang pernah terbit</h3>{site.versions.length ? <table className="adm-table"><tbody>{site.versions.map((item, i) => <tr key={item.id}><td>{when(item.created_at)}</td><td>{item.actor}</td><td style={{ textAlign: "right" }}>{i ? <button className="adm-btn sm" onClick={async () => { if (window.confirm("Kembalikan isi editor ke versi ini? Website yang online belum berubah sampai Anda menerbitkannya.") && (await act(() => api(`situs/${site.id}/pulihkan`, "POST", { version: item.id }), "Versi dikembalikan ke editor."))) await onChange() }}>Kembalikan</button> : "Terbit sekarang"}</td></tr>)}</tbody></table> : <p className="adm-sub" style={{ marginTop: 8 }}>Belum pernah diterbitkan.</p>}</section>
      <form className="adm-card adm-grid" onSubmit={async (event) => { event.preventDefault(); if (await act(() => api(`situs/${site.id}/info`, "PUT", { name, slug }), "Data website disimpan.")) await onChange() }}><h3>Data website</h3><label className="adm-field"><span>Nama di dashboard</span><input value={name} onChange={(event) => setName(event.target.value)} /></label><label className="adm-field"><span>Alamat sementara</span><input value={slug} onChange={(event) => setSlug(event.target.value)} /><small>situs.hinaitech.com/{slug}</small></label><div><button className="adm-btn">Simpan</button></div></form>
      <section className="adm-card adm-row">{site.status === "online" && <button className="adm-btn" onClick={async () => { if (window.confirm("Tutup website ini? Pengunjung tidak bisa membukanya sampai diterbitkan lagi.") && (await act(() => api(`situs/${site.id}/tutup`, "POST"), "Website ditutup."))) await onChange() }}>Tutup sementara</button>}{me.role === "admin" && <button className="adm-btn bad" onClick={async () => { if (window.prompt(`Ini menghapus website, kiriman, dan domainnya secara permanen. Ketik "${site.slug}" untuk menghapus.`) === site.slug && (await act(() => api(`situs/${site.id}`, "DELETE"), "Website dihapus."))) router.push("/admin/situs") }}>Hapus website</button>}</section>
    </div>
  )
}

export function AccountPage({ me }: { me: Me }) {
  const [lama, setLama] = useState(""), [baru, setBaru] = useState("")
  return (
    <><Head title="Akun saya" sub={me.email} />
      <form className="adm-card adm-grid" style={{ maxWidth: 480 }} onSubmit={async (event) => { event.preventDefault(); if (await act(() => api("akun", "PUT", { lama, baru }), "Kata sandi diganti. Silakan masuk lagi.")) window.location.assign("/admin/masuk") }}>
        <h3>Ganti kata sandi</h3>
        <label className="adm-field"><span>Kata sandi sekarang</span><input type="password" autoComplete="current-password" value={lama} onChange={(event) => setLama(event.target.value)} required /></label>
        <label className="adm-field"><span>Kata sandi baru</span><input type="password" autoComplete="new-password" minLength={10} value={baru} onChange={(event) => setBaru(event.target.value)} required /><small>Minimal 10 karakter.</small></label>
        <div><button className="adm-btn go">Ganti kata sandi</button></div>
      </form></>
  )
}

// ---------- Lonceng ----------
type Note = { id: number; kind: string; title: string; body: string; link: string; created_at: string }
export function Bell() {
  const [data, setData] = useState<{ items: Note[]; unread: number; last: number }>({ items: [], unread: 0, last: 0 })
  const [open, setOpen] = useState(false)
  const last = useRef<number | null>(null)
  const load = useCallback(async () => {
    try {
      const now = await api<typeof data>("notifikasi")
      if (last.current !== null && now.last > last.current) {
        const fresh = now.items.filter((item) => item.id > last.current!)
        for (const item of fresh.slice(0, 3).reverse()) {
          toast(item.title, { description: item.body, ...(item.link ? { action: { label: "Buka", onClick: () => window.location.assign(item.link) } } : {}) })
          if (document.hidden && "Notification" in window && Notification.permission === "granted") new Notification(item.title, { body: item.body })
        }
        // Halaman yang sedang terbuka ikut memuat data terbarunya.
        window.dispatchEvent(new Event("hin:baru"))
      }
      last.current = now.last
      setData(now)
    } catch {}
  }, [])
  useEffect(() => {
    void load()
    const timer = setInterval(() => { if (!document.hidden || ("Notification" in window && Notification.permission === "granted")) void load() }, 20_000)
    const back = () => { if (!document.hidden) void load() }
    document.addEventListener("visibilitychange", back)
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", back) }
  }, [load])
  useEffect(() => { document.title = `${data.unread ? `(${data.unread}) ` : ""}Dashboard HINAI Tech` }, [data.unread])
  const show = () => { setOpen(!open); if (!open && data.unread) void api("notifikasi", "POST").then(() => setData((now) => ({ ...now, unread: 0 }))).catch(() => {}) }
  const canAsk = useMemo(() => typeof window !== "undefined" && "Notification" in window && Notification.permission === "default", [open]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="adm-bell">
      <button onClick={show} aria-expanded={open}><span>Notifikasi</span>{data.unread > 0 && <span className="dot">{data.unread}</span>}</button>
      {open && <div className="list" role="region" aria-label="Notifikasi">
        <div className="adm-row" style={{ justifyContent: "space-between", padding: "12px 14px" }}><b>Notifikasi</b><button className="adm-btn sm" onClick={() => setOpen(false)}>Tutup</button></div>
        {canAsk && <button className="adm-btn sm" style={{ margin: "0 14px 10px", width: "auto" }} onClick={() => void Notification.requestPermission().then(() => setOpen(false))}>Izinkan pemberitahuan di layar</button>}
        {data.items.length ? data.items.map((item) => <a key={item.id} href={item.link || undefined}><b>{item.title}</b>{item.body && <span>{item.body}</span>}<small>{when(item.created_at)}</small></a>) : <p className="adm-sub" style={{ padding: 14 }}>Belum ada notifikasi.</p>}
      </div>}
    </div>
  )
}
