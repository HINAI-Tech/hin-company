"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { EditorContent, mergeAttributes, Node, useEditor, type Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { TableKit } from "@tiptap/extension-table"
import Youtube from "@tiptap/extension-youtube"
import Placeholder from "@tiptap/extension-placeholder"
import { toast } from "sonner"

import { MediaPicker, uploadFiles } from "@/components/admin/media"
import { act, api, fromWibInput, Modal, Pill, slugify, State, toWibInput, useApi, when, type Me } from "@/components/admin/ui"
import { analyzeSeo, type Group } from "@/lib/seo-analyzer"
import { STATUS_LABEL, type ArticleFields, type ArticleSeo, type ArticleStatus } from "@/lib/cms/types"

type Loaded = ArticleFields & { id: string; status: ArticleStatus; publish_at: string | null; published_at: string | null; modified_at: string | null; updated_at: string; working: ArticleFields | null; working_at: string | null }
type Named = { id: string; name: string; slug: string }
type Revision = { id: number; note: string; actor: string; created_at: string; snapshot: ArticleFields }

const KEYS: (keyof ArticleFields)[] = ["slug", "title", "subtitle", "excerpt", "content", "category_id", "author_id", "featured", "image", "image_alt", "image_caption", "focus_keyword", "secondary_keywords", "seo", "tag_ids"]
const pickFields = (row: ArticleFields) => Object.fromEntries(KEYS.map((key) => [key, row[key]])) as ArticleFields

/** Gambar beserta caption-nya sebagai satu blok. */
const Figure = Node.create({
  name: "figure",
  group: "block",
  content: "inline*",
  draggable: true,
  isolating: true,
  addAttributes: () => ({ src: { default: "" }, alt: { default: "" } }),
  parseHTML: () => [
    { tag: "figure", contentElement: (el) => (el as HTMLElement).querySelector("figcaption") ?? document.createElement("figcaption"), getAttrs: (el) => { const img = (el as HTMLElement).querySelector("img"); return img ? { src: img.getAttribute("src"), alt: img.getAttribute("alt") ?? "" } : false } },
    { tag: "img[src]", getAttrs: (el) => ({ src: (el as HTMLElement).getAttribute("src"), alt: (el as HTMLElement).getAttribute("alt") ?? "" }) },
  ],
  renderHTML: ({ HTMLAttributes }) => ["figure", {}, ["img", mergeAttributes(HTMLAttributes, { contenteditable: "false" })], ["figcaption", 0]],
})

const extensions = [
  StarterKit.configure({ heading: { levels: [1, 2, 3, 4] }, link: { openOnClick: false, autolink: true, defaultProtocol: "https" } }),
  TableKit.configure({ table: { resizable: false } }),
  Youtube.configure({ nocookie: true, width: 640, height: 360 }),
  Placeholder.configure({ placeholder: "Mulai menulis di sini..." }),
  Figure,
]

const cleanOutput = (html: string) => html.replace(/ contenteditable="false"/g, "").replace(/<figcaption><\/figcaption>/g, "")

export default function ArticleEditor({ id, me }: { id: string; me: Me }) {
  const { data, error, load } = useApi<Loaded>(`artikel/${id}`)
  return <State error={error} loading={!data}>{data && <Workspace key={`${data.id}-${data.updated_at}`} row={data} me={me} reload={load} />}</State>
}

function Workspace({ row, me, reload }: { row: Loaded; me: Me; reload: () => Promise<void> }) {
  const router = useRouter()
  const store = `hin-artikel-${row.id}`
  const [fields, setFields] = useState<ArticleFields>(() => pickFields(row.working ? { ...row, ...row.working } : row))
  const [save, setSave] = useState<{ state: "idle" | "dirty" | "saving" | "saved" | "offline"; at?: string }>(row.working_at ? { state: "saved", at: row.working_at } : { state: "idle" })
  const [lost, setLost] = useState<{ at: number; fields: ArticleFields } | null>(null)
  const [tab, setTab] = useState<"artikel" | "seo" | "nilai" | "revisi">("artikel")
  const [picker, setPicker] = useState<"image" | "body" | "og" | null>(null)
  const [preview, setPreview] = useState<"" | "hp" | "desktop">("")
  const [busy, setBusy] = useState(false)
  const [scheduleAt, setScheduleAt] = useState("")
  const [linkBox, setLinkBox] = useState<string | null>(null)
  const latest = useRef(fields)
  const pending = useRef(false)
  const live = row.status === "published" || (row.status === "scheduled" && !!row.publish_at && new Date(row.publish_at) <= new Date())
  const canPublish = me.role !== "author"

  const update = useCallback((patch: Partial<ArticleFields>) => {
    setFields((now) => {
      const next = { ...now, ...patch }
      latest.current = next
      pending.current = true
      try { localStorage.setItem(store, JSON.stringify({ at: Date.now(), fields: next })) } catch {}
      return next
    })
    setSave((now) => ({ ...now, state: "dirty" }))
  }, [store])

  const editor = useEditor({
    extensions,
    content: fields.content,
    immediatelyRender: false,
    editorProps: {
      attributes: { class: "article-body", "aria-label": "Isi artikel" },
      handleDrop: (_view, event) => dropImages(event.dataTransfer?.files, event),
      handlePaste: (_view, event) => dropImages(event.clipboardData?.files, event),
    },
    onUpdate: ({ editor }) => update({ content: cleanOutput(editor.getHTML()) }),
  })
  const editorRef = useRef<Editor | null>(null)
  editorRef.current = editor

  function insertImage(src: string, alt: string, caption = "") {
    editorRef.current?.chain().focus().insertContent({ type: "figure", attrs: { src, alt }, content: caption ? [{ type: "text", text: caption }] : [] }).run()
  }
  function dropImages(files: FileList | null | undefined, event: Event) {
    const images = Array.from(files ?? []).filter((file) => file.type.startsWith("image/"))
    if (!images.length) return false
    event.preventDefault()
    void uploadFiles(images).then((saved) => saved.forEach((item) => insertImage(item.url, item.alt)))
    return true
  }

  // Tulisan di perangkat ini yang belum sempat sampai ke server.
  useEffect(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(store) ?? "null") as { at: number; fields: ArticleFields } | null
      const server = Math.max(new Date(row.updated_at).getTime(), row.working_at ? new Date(row.working_at).getTime() : 0)
      if (kept && kept.at > server + 1500 && JSON.stringify(kept.fields) !== JSON.stringify(latest.current)) setLost(kept)
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const push = useCallback(async () => {
    if (!pending.current) return true
    pending.current = false
    setSave((now) => ({ ...now, state: "saving" }))
    try {
      const { at } = await api<{ at: string }>(`artikel/${row.id}/otomatis`, "PUT", { working: latest.current })
      if (!pending.current) try { localStorage.removeItem(store) } catch {}
      setSave({ state: pending.current ? "dirty" : "saved", at })
      return true
    } catch {
      pending.current = true
      setSave((now) => ({ ...now, state: "offline" }))
      return false
    }
  }, [row.id, store])

  useEffect(() => {
    if (save.state !== "dirty" && save.state !== "offline") return
    const timer = setTimeout(() => void push(), save.state === "offline" ? 8000 : 2500)
    return () => clearTimeout(timer)
  }, [fields, save.state, push])

  useEffect(() => {
    const leave = (event: BeforeUnloadEvent) => { if (pending.current) event.preventDefault() }
    const online = () => void push()
    window.addEventListener("beforeunload", leave)
    window.addEventListener("online", online)
    return () => { window.removeEventListener("beforeunload", leave); window.removeEventListener("online", online) }
  }, [push])

  const settle = () => { pending.current = false; try { localStorage.removeItem(store) } catch {} }
  const commit = (note: string) => api(`artikel/${row.id}`, "PUT", { fields: latest.current, note }).then(settle)

  const run = async (task: () => Promise<unknown>, done: string) => {
    setBusy(true)
    if (await act(task, done)) await reload()
    setBusy(false)
  }
  const status = (action: string, done: string, publishAt?: string) => run(async () => { await commit(done); await api(`artikel/${row.id}/status`, "POST", { action, publishAt }) }, done)

  const remove = async () => {
    const target = live || row.published_at ? window.prompt("Artikel ini pernah terbit. Isi alamat pengganti (misalnya /blog/artikel-lain) untuk pengalihan 301, atau kosongkan supaya alamat lamanya dijawab 410 (dihapus).", "") : ""
    if (target === null || !window.confirm(`Hapus "${fields.title || "Tanpa judul"}" secara permanen?`)) return
    if (await act(() => api(`artikel/${row.id}`, "DELETE", { target }), "Artikel dihapus.")) { settle(); router.push("/admin/blog/artikel") }
  }

  const setTitle = (title: string) => update({ title, ...(!live && (/^draft-[a-z0-9]+$/.test(fields.slug) || fields.slug === slugify(fields.title)) && slugify(title) ? { slug: slugify(title) } : {}) })
  const setSeo = (patch: Partial<ArticleSeo>) => update({ seo: { ...fields.seo, ...patch } })

  const saveText = { idle: "Belum ada perubahan", dirty: "Mengetik...", saving: "Menyimpan...", saved: `Tersimpan otomatis ${save.at ? when(save.at) : ""}`, offline: "Belum tersambung. Tulisanmu aman di perangkat ini." }[save.state]

  return (
    <>
      <div className="adm-head">
        <div className="adm-row">
          <a className="adm-btn sm" href="/admin/blog/artikel" onClick={(event) => { event.preventDefault(); void push().then((ok) => ok && router.push("/admin/blog/artikel")) }}>Semua artikel</a>
          <Pill value={row.status} label={STATUS_LABEL[row.status]} />
          {row.status === "scheduled" && <span className="adm-sub">Terbit {when(row.publish_at)} WIB</span>}
          <span className="adm-sub" role="status">{saveText}</span>
        </div>
        <div className="adm-row">
          <button className="adm-btn" onClick={() => document.querySelector(".adm")?.classList.toggle("adm-focus")}>Mode fokus</button>
          <button className="adm-btn" onClick={() => void push().then(() => setPreview("desktop"))}>Pratinjau</button>
          <button className="adm-btn" disabled={busy} onClick={() => run(() => commit("Disimpan"), live ? "Perubahan sudah tampil di situs." : "Draft disimpan.")}>{live ? "Perbarui artikel" : "Simpan draft"}</button>
          {!live && canPublish && <button className="adm-btn gold" disabled={busy} onClick={() => window.confirm("Terbitkan artikel ini sekarang?") && status("publish", "Artikel sudah terbit.")}>Publish</button>}
          {!canPublish && row.status === "draft" && <button className="adm-btn gold" disabled={busy} onClick={() => status("pending", "Dikirim untuk direview.")}>Minta review</button>}
          {live && <a className="adm-btn" href={`/blog/${row.slug}`} target="_blank" rel="noopener">Lihat di situs</a>}
        </div>
      </div>

      {live && row.working && <p className="adm-card" style={{ marginBottom: 14, borderColor: "var(--gold)" }}>Ada perubahan yang belum ditampilkan ke pembaca. Tekan <b>Perbarui artikel</b> untuk menayangkannya.</p>}
      {lost && (
        <div className="adm-card adm-row" style={{ marginBottom: 14, borderColor: "var(--gold)" }} role="alert">
          <span>Ada tulisan dari {when(new Date(lost.at).toISOString())} di perangkat ini yang belum sampai ke server.</span>
          <button className="adm-btn go sm" onClick={() => { update(lost.fields); editor?.commands.setContent(lost.fields.content); setLost(null) }}>Pulihkan</button>
          <button className="adm-btn sm" onClick={() => { settle(); setLost(null) }}>Buang</button>
        </div>
      )}

      <div className="adm-edit">
        <section className="adm-paper">
          {editor && <Toolbar editor={editor} image={() => setPicker("body")} link={() => setLinkBox(editor.getAttributes("link").href ?? "")} />}
          <textarea className="title" rows={1} aria-label="Judul artikel" placeholder="Judul artikel" value={fields.title} onChange={(event) => setTitle(event.target.value.replace(/\n/g, " "))} />
          <input className="subtitle" aria-label="Subjudul" placeholder="Subjudul (boleh kosong)" value={fields.subtitle} onChange={(event) => update({ subtitle: event.target.value })} />
          <EditorContent editor={editor} />
        </section>

        <aside className="adm-card">
          <div className="adm-tabs" role="tablist">
            {([["artikel", "Artikel"], ["seo", "SEO"], ["nilai", "Penilaian"], ["revisi", "Revisi"]] as const).map(([key, label]) => <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>{label}</button>)}
          </div>
          {tab === "artikel" && <ArticleTab fields={fields} update={update} pick={() => setPicker("image")} live={live} />}
          {tab === "seo" && <SeoTab fields={fields} setSeo={setSeo} update={update} pick={() => setPicker("og")} />}
          {tab === "nilai" && <ScoreTab id={row.id} fields={fields} />}
          {tab === "revisi" && <Revisions id={row.id} restore={(snapshot) => { update(pickFields({ ...latest.current, ...snapshot, slug: latest.current.slug })); editor?.commands.setContent(snapshot.content); toast.success("Versi lama dimuat ke editor. Simpan untuk memakainya.") }} />}

          <hr style={{ margin: "18px 0", borderColor: "var(--line)" }} />
          <div className="adm-grid">
            {canPublish && !live && (
              <div className="adm-grid" style={{ gap: 8 }}>
                <label className="adm-field"><span>Jadwalkan terbit (WIB)</span><input type="datetime-local" value={scheduleAt || (row.status === "scheduled" ? toWibInput(row.publish_at) : "")} onChange={(event) => setScheduleAt(event.target.value)} /></label>
                <button className="adm-btn" disabled={busy || !scheduleAt} onClick={() => status("schedule", "Artikel dijadwalkan.", fromWibInput(scheduleAt))}>{row.status === "scheduled" ? "Ubah jadwal" : "Jadwalkan"}</button>
              </div>
            )}
            <div className="adm-row">
              {canPublish && row.status === "scheduled" && !live && <button className="adm-btn sm" disabled={busy} onClick={() => status("draft", "Jadwal dibatalkan.")}>Batalkan jadwal</button>}
              {canPublish && live && <button className="adm-btn sm" disabled={busy} onClick={() => window.confirm("Tarik artikel dari situs dan kembalikan ke draft?") && status("draft", "Artikel ditarik dari situs.")}>Tarik dari situs</button>}
              {row.status === "pending" && <button className="adm-btn sm" disabled={busy} onClick={() => status("draft", "Dikembalikan ke draft.")}>Kembalikan ke draft</button>}
              {canPublish && row.status !== "archived" && <button className="adm-btn sm" disabled={busy} onClick={() => window.confirm("Arsipkan artikel ini? Artikel tidak tampil di situs.") && status("archive", "Artikel diarsipkan.")}>Arsipkan</button>}
              {row.status === "archived" && canPublish && <button className="adm-btn sm" disabled={busy} onClick={() => status("draft", "Dikembalikan ke draft.")}>Keluarkan dari arsip</button>}
              {canPublish && <button className="adm-btn sm bad" onClick={remove}>Hapus</button>}
            </div>
            <p className="adm-sub" style={{ fontSize: 13 }}>Terbit: {when(row.published_at)}<br />Diperbarui: {when(row.modified_at)}</p>
          </div>
        </aside>
      </div>

      {picker && <MediaPicker onClose={() => setPicker(null)} onPick={(item) => { if (picker === "image") update({ image: item.url, image_alt: fields.image_alt || item.alt, image_caption: fields.image_caption || item.caption }); else if (picker === "og") setSeo({ ogImage: item.url }); else insertImage(item.url, item.alt, item.caption) }} />}
      {linkBox !== null && editor && <LinkModal value={linkBox} onClose={() => setLinkBox(null)} onSave={(href) => { const chain = editor.chain().focus().extendMarkRange("link"); if (!href) chain.unsetLink().run(); else if (editor.state.selection.empty && !editor.isActive("link")) editor.chain().focus().insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] }).run(); else chain.setLink({ href }).run() }} />}
      {preview && (
        <Modal title="Pratinjau" wide onClose={() => setPreview("")}>
          <div className="adm-row"><button className={`adm-btn sm ${preview === "desktop" ? "go" : ""}`} onClick={() => setPreview("desktop")}>Desktop</button><button className={`adm-btn sm ${preview === "hp" ? "go" : ""}`} onClick={() => setPreview("hp")}>HP</button><a className="adm-btn sm" target="_blank" rel="noopener" href={`/admin/pratinjau/${row.id}`}>Buka di tab baru</a></div>
          <div className="adm-frame"><iframe title="Pratinjau artikel" src={`/admin/pratinjau/${row.id}`} style={{ width: preview === "hp" ? 390 : "100%" }} /></div>
        </Modal>
      )}
    </>
  )
}

function Toolbar({ editor, image, link }: { editor: Editor; image: () => void; link: () => void }) {
  const [, tick] = useState(0)
  useEffect(() => { const redraw = () => tick((n) => n + 1); editor.on("transaction", redraw); return () => { editor.off("transaction", redraw) } }, [editor])
  const chain = () => editor.chain().focus()
  const B = ({ on, label, run, children }: { on?: boolean; label: string; run: () => void; children: React.ReactNode }) => <button type="button" className={on ? "on" : ""} aria-pressed={on} aria-label={label} title={label} onMouseDown={(event) => event.preventDefault()} onClick={run}>{children}</button>
  const level = [1, 2, 3, 4].find((n) => editor.isActive("heading", { level: n })) ?? 0
  const video = () => { const url = window.prompt("Tempel tautan video YouTube"); if (url && !chain().setYoutubeVideo({ src: url }).run()) toast.error("Tautan YouTube tidak dikenali.") }
  return (
    <div className="adm-bar" role="toolbar" aria-label="Format tulisan">
      <select aria-label="Jenis teks" value={level} onChange={(event) => { const n = Number(event.target.value) as 0 | 1 | 2 | 3 | 4; if (n) chain().setHeading({ level: n }).run(); else chain().setParagraph().run() }}>
        <option value={0}>Paragraf</option><option value={1}>Heading 1</option><option value={2}>Heading 2</option><option value={3}>Heading 3</option><option value={4}>Heading 4</option>
      </select>
      <i />
      <B label="Tebal" on={editor.isActive("bold")} run={() => chain().toggleBold().run()}><b>B</b></B>
      <B label="Miring" on={editor.isActive("italic")} run={() => chain().toggleItalic().run()}><em>I</em></B>
      <B label="Garis bawah" on={editor.isActive("underline")} run={() => chain().toggleUnderline().run()}><u>U</u></B>
      <B label="Tautan" on={editor.isActive("link")} run={link}>Tautan</B>
      <i />
      <B label="Daftar titik" on={editor.isActive("bulletList")} run={() => chain().toggleBulletList().run()}>• Daftar</B>
      <B label="Daftar angka" on={editor.isActive("orderedList")} run={() => chain().toggleOrderedList().run()}>1. Daftar</B>
      <B label="Kutipan" on={editor.isActive("blockquote")} run={() => chain().toggleBlockquote().run()}>Kutipan</B>
      <B label="Blok kode" on={editor.isActive("codeBlock")} run={() => chain().toggleCodeBlock().run()}>{"</>"}</B>
      <B label="Garis pemisah" run={() => chain().setHorizontalRule().run()}>Garis</B>
      <i />
      <B label="Sisipkan gambar" run={image}>Gambar</B>
      <B label="Sisipkan video" run={video}>Video</B>
      <B label="Sisipkan tabel" run={() => chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Tabel</B>
      {editor.isActive("table") && <><B label="Tambah baris" run={() => chain().addRowAfter().run()}>+ Baris</B><B label="Tambah kolom" run={() => chain().addColumnAfter().run()}>+ Kolom</B><B label="Hapus baris" run={() => chain().deleteRow().run()}>− Baris</B><B label="Hapus kolom" run={() => chain().deleteColumn().run()}>− Kolom</B><B label="Hapus tabel" run={() => chain().deleteTable().run()}>Hapus tabel</B></>}
      {editor.isActive("figure") && <B label="Alt text gambar" run={() => { const alt = window.prompt("Alt text: jelaskan isi gambarnya", editor.getAttributes("figure").alt); if (alt !== null) chain().updateAttributes("figure", { alt }).run() }}>Alt text</B>}
      <i />
      <B label="Urungkan" run={() => chain().undo().run()}>↺</B>
      <B label="Ulangi" run={() => chain().redo().run()}>↻</B>
    </div>
  )
}

function LinkModal({ value, onClose, onSave }: { value: string; onClose: () => void; onSave: (href: string) => void }) {
  const [href, setHref] = useState(value)
  const { data } = useApi<{ id: string; slug: string; title: string; status: string }[]>("artikel")
  const words = href.toLowerCase().split(/\s+/).filter(Boolean)
  const found = /^(\/|https?:|mailto:|tel:)/.test(href) ? [] : (data ?? []).filter((item) => ["published", "scheduled"].includes(item.status) && words.every((word) => `${item.title} ${item.slug}`.toLowerCase().includes(word))).slice(0, 8)
  return (
    <Modal title="Tautan" onClose={onClose}>
      <form className="adm-grid" onSubmit={(event) => { event.preventDefault(); if (href && !/^(\/|https?:\/\/|mailto:|tel:)/.test(href)) return void toast.error("Pilih artikel dari daftar, atau isi alamat lengkap dengan https://"); onSave(href.trim()); onClose() }}>
        <label className="adm-field"><span>Alamat, atau cari artikel di situs ini</span><input autoFocus value={href} onChange={(event) => setHref(event.target.value)} placeholder="https:// atau kata di judul artikel" /></label>
        {found.length > 0 && <ul className="adm-grid" style={{ gap: 4 }}>{found.map((item) => <li key={item.id}><button type="button" className="adm-btn sm" style={{ whiteSpace: "normal", textAlign: "left" }} onClick={() => { onSave(`/blog/${item.slug}`); onClose() }}>{item.title}</button></li>)}</ul>}
        <div className="adm-row"><button className="adm-btn go">Pakai alamat</button>{value && <button type="button" className="adm-btn bad" onClick={() => { onSave(""); onClose() }}>Hapus tautan</button>}</div>
      </form>
    </Modal>
  )
}

function ArticleTab({ fields, update, pick, live }: { fields: ArticleFields; update: (patch: Partial<ArticleFields>) => void; pick: () => void; live: boolean }) {
  const categories = useApi<Named[]>("kategori").data
  const authors = useApi<Named[]>("penulis").data
  const tags = useApi<Named[]>("tag")
  const [tag, setTag] = useState("")
  const addTag = async () => {
    const name = tag.trim()
    if (!name) return
    let found = tags.data?.find((item) => item.name.toLowerCase() === name.toLowerCase())
    if (!found) {
      if (!(await act(() => api("tag", "POST", { name, slug: slugify(name) }), "Tag baru dibuat."))) return
      const list = await api<Named[]>("tag")
      tags.setData(list)
      found = list.find((item) => item.name === name)
    }
    if (found && !fields.tag_ids.includes(found.id)) update({ tag_ids: [...fields.tag_ids, found.id] })
    setTag("")
  }
  return (
    <div className="adm-grid">
      <label className="adm-field"><span>Slug</span><input value={fields.slug} onChange={(event) => update({ slug: event.target.value })} onBlur={() => update({ slug: slugify(fields.slug) || fields.slug })} /><small>hinaitech.com/blog/{fields.slug}{live && ". Bila diubah, alamat lama otomatis dialihkan."}</small></label>
      <label className="adm-field"><span>Ringkasan</span><textarea value={fields.excerpt} onChange={(event) => update({ excerpt: event.target.value })} /><small>{fields.excerpt.length} karakter. Tampil di daftar artikel dan Google.</small></label>
      <div className="adm-field"><span>Gambar utama</span>
        {fields.image && <img src={fields.image} alt="" style={{ borderRadius: 8, aspectRatio: "16/9", objectFit: "cover", width: "100%" }} />}
        <div className="adm-row"><button type="button" className="adm-btn sm" onClick={pick}>{fields.image ? "Ganti gambar" : "Pilih gambar"}</button>{fields.image && <button type="button" className="adm-btn sm" onClick={() => update({ image: "" })}>Lepas</button>}</div>
      </div>
      <label className="adm-field"><span>Alt text gambar utama</span><input value={fields.image_alt} onChange={(event) => update({ image_alt: event.target.value })} /></label>
      <label className="adm-field"><span>Caption gambar utama</span><input value={fields.image_caption} onChange={(event) => update({ image_caption: event.target.value })} /></label>
      <label className="adm-field"><span>Kategori</span><select value={fields.category_id ?? ""} onChange={(event) => update({ category_id: event.target.value || null })}><option value="">Pilih kategori</option>{categories?.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label className="adm-field"><span>Penulis</span><select value={fields.author_id ?? ""} onChange={(event) => update({ author_id: event.target.value || null })}><option value="">Pilih penulis</option>{authors?.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <div className="adm-field"><span>Tag</span>
        {fields.tag_ids.length > 0 && <div className="adm-row" style={{ gap: 6 }}>{fields.tag_ids.map((id) => <button type="button" key={id} className="adm-btn sm" title="Lepas tag" onClick={() => update({ tag_ids: fields.tag_ids.filter((item) => item !== id) })}>{tags.data?.find((item) => item.id === id)?.name ?? "..."} ×</button>)}</div>}
        <div className="adm-row" style={{ flexWrap: "nowrap" }}><input list="adm-tag" aria-label="Tambah tag" placeholder="Ketik nama tag" value={tag} onChange={(event) => setTag(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); void addTag() } }} /><button type="button" className="adm-btn" onClick={() => void addTag()}>Tambah</button></div>
        <datalist id="adm-tag">{tags.data?.map((item) => <option key={item.id} value={item.name} />)}</datalist>
      </div>
      <label className="adm-check"><input type="checkbox" checked={fields.featured} onChange={(event) => update({ featured: event.target.checked })} />Tampilkan di Artikel Unggulan</label>
    </div>
  )
}

function SeoTab({ fields, setSeo, update, pick }: { fields: ArticleFields; setSeo: (patch: Partial<ArticleSeo>) => void; update: (patch: Partial<ArticleFields>) => void; pick: () => void }) {
  const { seo } = fields
  const [second, setSecond] = useState(fields.secondary_keywords.join(", "))
  const title = seo.title || fields.title
  const description = seo.description || fields.excerpt
  const input = (key: "title" | "description" | "canonical" | "ogTitle" | "ogDescription", label: string, help: string, area = false) => (
    <label className="adm-field"><span>{label}</span>{area ? <textarea value={seo[key] ?? ""} onChange={(event) => setSeo({ [key]: event.target.value })} /> : <input value={seo[key] ?? ""} onChange={(event) => setSeo({ [key]: event.target.value })} />}<small>{help}</small></label>
  )
  return (
    <div className="adm-grid">
      <div className="adm-serp"><span>hinaitech.com › blog › {fields.slug}</span><b>{(title || "Judul artikel").slice(0, 65)}</b><span>{(description || "Deskripsi akan tampil di sini.").slice(0, 165)}</span></div>
      <label className="adm-field"><span>Focus keyword</span><input value={fields.focus_keyword} onChange={(event) => update({ focus_keyword: event.target.value })} /></label>
      <label className="adm-field"><span>Secondary keywords</span><input value={second} onChange={(event) => { setSecond(event.target.value); update({ secondary_keywords: event.target.value.split(",").map((item) => item.trim()).filter(Boolean).slice(0, 20) }) }} /><small>Pisahkan dengan koma.</small></label>
      {input("title", "SEO title", `${title.length} karakter. Kosong berarti memakai judul artikel.`)}
      {input("description", "Meta description", `${description.length} karakter. Kosong berarti memakai ringkasan.`, true)}
      {input("canonical", "Canonical URL", "Kosongkan kecuali artikel ini salinan dari halaman lain.")}
      <label className="adm-field"><span>Meta robots</span><select value={seo.robots ?? ""} onChange={(event) => setSeo({ robots: event.target.value })}><option value="">index, follow (bawaan)</option><option value="noindex, follow">noindex, follow</option><option value="noindex, nofollow">noindex, nofollow</option></select></label>
      <label className="adm-field"><span>Article schema</span><select value={seo.schema ?? "BlogPosting"} onChange={(event) => setSeo({ schema: event.target.value as ArticleSeo["schema"] })}><option>BlogPosting</option><option>Article</option><option>NewsArticle</option></select></label>
      {input("ogTitle", "Open Graph title", "Judul saat dibagikan. Kosong berarti sama dengan SEO title.")}
      {input("ogDescription", "Open Graph description", "Kosong berarti sama dengan meta description.", true)}
      <div className="adm-field"><span>Open Graph image</span>{(seo.ogImage || fields.image) && <img src={seo.ogImage || fields.image} alt="" style={{ borderRadius: 8, width: "100%" }} />}<div className="adm-row"><button type="button" className="adm-btn sm" onClick={pick}>Pilih gambar</button>{seo.ogImage && <button type="button" className="adm-btn sm" onClick={() => setSeo({ ogImage: "" })}>Pakai gambar utama</button>}</div></div>
      <label className="adm-field"><span>Twitter card</span><select value={seo.twitterCard ?? "summary_large_image"} onChange={(event) => setSeo({ twitterCard: event.target.value as ArticleSeo["twitterCard"] })}><option value="summary_large_image">Gambar besar</option><option value="summary">Gambar kecil</option></select></label>
    </div>
  )
}

type Duplicate = { checked: number; similar: { slug: string; title: string; percent: number }[]; sameKeyword: { slug: string; title: string }[] }
const GROUPS: [Group, string][] = [["keyword", "Kata kunci"], ["konten", "Isi"], ["keterbacaan", "Keterbacaan"], ["metadata", "Metadata"]]

function ScoreTab({ id, fields }: { id: string; fields: ArticleFields }) {
  const [duplicate, setDuplicate] = useState<Duplicate | null>(null)
  const [busy, setBusy] = useState(false)
  const report = useMemo(() => analyzeSeo({
    title: fields.title, slug: fields.slug, excerpt: fields.excerpt, content: fields.content, seoTitle: fields.seo.title ?? "", seoDescription: fields.seo.description ?? "", keyword: fields.focus_keyword, secondary: fields.secondary_keywords,
    image: fields.image, imageAlt: fields.image_alt, authorId: fields.author_id, categoryId: fields.category_id, duplicate: duplicate ? { percent: duplicate.similar[0]?.percent ?? 0, sameKeyword: duplicate.sameKeyword.length } : undefined,
  }), [fields, duplicate])
  const cell = (label: string, value: number | null) => <div key={label}><span>{label}</span><br /><b>{value ?? "–"}</b>{value !== null ? <meter min={0} max={100} low={50} high={75} optimum={100} value={value} /> : <small style={{ display: "block" }}>Isi focus keyword dulu</small>}</div>
  return (
    <div className="adm-grid">
      <div className="adm-score">{cell("SEO Score", report.scores.seo)}{cell("Readability", report.scores.readability)}{cell("Keyword", report.scores.keyword)}{cell("Content Quality", report.scores.quality)}</div>
      <p className="adm-sub" style={{ fontSize: 13 }}>{report.stats.words} kata, {report.stats.headings} subjudul, {report.stats.internal} tautan internal, {report.stats.external} tautan luar. Nilai dihitung dari pemeriksaan di bawah, bukan penilaian Google.</p>
      <div className="adm-grid" style={{ gap: 8 }}>
        <button type="button" className="adm-btn" disabled={busy} onClick={async () => { setBusy(true); await act(async () => setDuplicate(await api<Duplicate>(`artikel/${id}/duplikat`, "POST", { content: fields.content, keyword: fields.focus_keyword })), "Pemeriksaan selesai."); setBusy(false) }}>{busy ? "Membandingkan..." : "Periksa duplikasi"}</button>
        {duplicate && <div style={{ fontSize: 14 }}>
          <p>Dibandingkan dengan {duplicate.checked} artikel lain di situs ini.</p>
          {duplicate.similar.length ? duplicate.similar.map((item) => <p key={item.slug}><b>{item.percent}%</b> mirip: {item.title}</p>) : <p>Tidak ada yang mirip.</p>}
          {duplicate.sameKeyword.map((item) => <p key={item.slug}>Focus keyword sama: {item.title}</p>)}
        </div>}
      </div>
      {GROUPS.map(([group, label]) => {
        const list = report.checks.filter((item) => item.group === group)
        return list.length > 0 && <div key={group}><h3>{label}</h3><ul className="adm-checks">{list.map((item) => <li key={item.label} className={item.points === item.max ? "full" : item.points > 0 ? "mid" : ""}><i aria-hidden /><span>{item.label}<small>{item.tip}</small></span><span style={{ fontVariantNumeric: "tabular-nums" }}>{item.points}/{item.max}</span></li>)}</ul></div>
      })}
    </div>
  )
}

function Revisions({ id, restore }: { id: string; restore: (snapshot: ArticleFields) => void }) {
  const { data, error } = useApi<Revision[]>(`artikel/${id}/revisi`)
  return (
    <State error={error} loading={!data} empty={data?.length === 0 && "Revisi tercatat setiap kali artikel disimpan."}>
      <ul className="adm-checks">{data?.map((item) => <li key={item.id} style={{ gridTemplateColumns: "1fr auto" }}><span>{when(item.created_at)}<small>{item.note} oleh {item.actor}</small></span><button type="button" className="adm-btn sm" onClick={() => window.confirm("Muat versi ini ke editor? Tulisan yang sekarang tetap ada di riwayat bila sudah disimpan.") && restore(item.snapshot)}>Pulihkan</button></li>)}</ul>
    </State>
  )
}
